"use strict";(()=>{var Ff=0,mh=1,Of=2;var qu=1,Mc=2,gi=3,Vi=0,tn=1,In=2;var Jn=0,Bi=1,js=2,gh=3,xh=4,Bf=5,ls=100,Hf=101,Vf=102,vh=103,yh=104,Gf=200,Wf=201,Xf=202,qf=203,zl=204,Fl=205,Yf=206,jf=207,$f=208,Kf=209,Zf=210,Jf=211,Qf=212,tp=213,ep=214,np=0,ip=1,sp=2,Ua=3,rp=4,ap=5,Sc=6,op=7,Yu=0,lp=1,cp=2,Hi=0,Ec=1,wc=2,Tc=3,Wr=4,hp=5,Ac=6;var ju=300,$s=301,Ks=302,Ol=303,Bl=304,co=306,Hl=1e3,bn=1001,Vl=1002,qe=1003,bh=1004;var al=1005;var Ye=1006,up=1007;var Nr=1008;var Qn=1009,dp=1010,fp=1011,Rc=1012,$u=1013,zi=1014,Fi=1015,un=1016,Ku=1017,Zu=1018,hs=1020,pp=1021,Fn=1023,mp=1024,gp=1025,us=1026,Zs=1027,Xr=1028,Ju=1029,xp=1030,Qu=1031,td=1033,ol=33776,ll=33777,cl=33778,hl=33779,_h=35840,Mh=35841,Sh=35842,Eh=35843,ed=36196,wh=37492,Th=37496,Ah=37808,Rh=37809,Ch=37810,Ph=37811,Ih=37812,Lh=37813,kh=37814,Dh=37815,Uh=37816,Nh=37817,zh=37818,Fh=37819,Oh=37820,Bh=37821,ul=36492,Hh=36494,Vh=36495,vp=36283,Gh=36284,Wh=36285,Xh=36286;var Na=2300,za=2301,dl=2302,qh=2400,Yh=2401,jh=2402;var nd=3e3,ds=3001,yp=3200,qr=3201,id=0,bp=1,Ln="",Ne="srgb",bi="srgb-linear",Cc="display-p3",ho="display-p3-linear",Fa="linear",ue="srgb",Oa="rec709",Ba="p3";var Kn=7680,sd=7681;var rd=517;var Ha=519,_p=512,Mp=513,Sp=514,ad=515,Ep=516,wp=517,Tp=518,Ap=519,$h=35044,od=35048;var Kh="300 es",Gl=1035,yi=2e3,Va=2001,Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Lr=Math.PI/180,zr=180/Math.PI;function or(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Qe(s,t,e){return Math.max(t,Math.min(e,s))}function Pc(s,t){return(s%t+t)%t}function Rp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Cp(s,t,e){return s!==t?(e-s)/(t-s):0}function kr(s,t,e){return(1-e)*s+e*t}function Pp(s,t,e,n){return kr(s,t,1-Math.exp(-e*n))}function Ip(s,t=1){return t-Math.abs(Pc(s,t*2)-t)}function Lp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function kp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Dp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Up(s,t){return s+Math.random()*(t-s)}function Np(s){return s*(.5-Math.random())}function zp(s){s!==void 0&&(Zh=s);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fp(s){return s*Lr}function Op(s){return s*zr}function Wl(s){return(s&s-1)===0&&s!==0}function Bp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ga(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xe={DEG2RAD:Lr,RAD2DEG:zr,generateUUID:or,clamp:Qe,euclideanModulo:Pc,mapLinear:Rp,inverseLerp:Cp,lerp:kr,damp:Pp,pingpong:Ip,smoothstep:Lp,smootherstep:kp,randInt:Dp,randFloat:Up,randFloatSpread:Np,seededRandom:zp,degToRad:Fp,radToDeg:Op,isPowerOfTwo:Wl,ceilPowerOfTwo:Bp,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Hp,normalize:ln,denormalize:Vs},xt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=i[0],g=i[3],m=i[6],y=i[1],v=i[4],b=i[7],T=i[2],E=i[5],R=i[8];return r[0]=a*x+o*y+l*T,r[3]=a*g+o*v+l*E,r[6]=a*m+o*b+l*R,r[1]=c*x+h*y+u*T,r[4]=c*g+h*v+u*E,r[7]=c*m+h*b+u*R,r[2]=d*x+p*y+f*T,r[5]=d*g+p*v+f*E,r[8]=d*m+p*b+f*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fl.makeScale(t,e)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new Zt;function ld(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vp(){let s=Wa("canvas");return s.style.display="block",s}var Jh={};function Dr(s){s in Jh||(Jh[s]=!0,console.warn(s))}var Qh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),tu=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),la={[bi]:{transfer:Fa,primaries:Oa,toReference:s=>s,fromReference:s=>s},[Ne]:{transfer:ue,primaries:Oa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ho]:{transfer:Fa,primaries:Ba,toReference:s=>s.applyMatrix3(tu),fromReference:s=>s.applyMatrix3(Qh)},[Cc]:{transfer:ue,primaries:Ba,toReference:s=>s.convertSRGBToLinear().applyMatrix3(tu),fromReference:s=>s.applyMatrix3(Qh).convertLinearToSRGB()}},Gp=new Set([bi,ho]),re={enabled:!0,_workingColorSpace:bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Gp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=la[t].toReference,i=la[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return la[s].primaries},getTransfer:function(s){return s===Ln?Fa:la[s].transfer}};function qs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,Xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Wa("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=qs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qs(e[n]/255)*255):e[n]=qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=or(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ml(i[a].image)):r.push(ml(i[a]))}else r=ml(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,_n=class s extends Gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bn,i=bn,r=Ye,a=Nr,o=Fn,l=Qn,c=s.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=or(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ds?Ne:Ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ne?ds:nd}set encoding(t){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ds?Ne:Ln}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ju;_n.DEFAULT_ANISOTROPY=1;var We=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(p+1)/2,T=(m+1)/2,E=(h+d)/4,R=(u+x)/4,U=(f+g)/4;return v>b&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=R/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=U/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=R/r,i=U/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-f)*(g-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ds?Ne:Ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ya=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ql=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==f){let g=1-o,m=l*d+c*p+h*f+u*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,m*y);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T}let b=o*y;if(l=l*g+d*b,c=c*g+p*b,h=h*g+f*b,u=u*g+x*b,g===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gl=new k,eu=new ti,_i=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),ha.subVectors(this.max,Tr),As.subVectors(t.a,Tr),Rs.subVectors(t.b,Tr),Cs.subVectors(t.c,Tr),Li.subVectors(Rs,As),ki.subVectors(Cs,Rs),is.subVectors(As,Cs);let e=[0,-Li.z,Li.y,0,-ki.z,ki.y,0,-is.z,is.y,Li.z,0,-Li.x,ki.z,0,-ki.x,is.z,0,-is.x,-Li.y,Li.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return!xl(e,As,Rs,Cs,ha)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,As,Rs,Cs,ha))?!1:(ua.crossVectors(Li,ki),e=[ua.x,ua.y,ua.z],xl(e,As,Rs,Cs,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new k,new k,new k,new k,new k,new k,new k,new k],Un=new k,ca=new _i,As=new k,Rs=new k,Cs=new k,Li=new k,ki=new k,is=new k,Tr=new k,ha=new k,ua=new k,ss=new k;function xl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ss.fromArray(s,r);let o=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qp=new _i,Ar=new k,vl=new k,On=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(vl)),this.expandByPoint(Ar.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new k,yl=new k,da=new k,Di=new k,bl=new k,fa=new k,_l=new k,Js=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yl.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=Di.dot(this.direction),l=-Di.dot(da),c=Di.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yl).addScaledVector(da,d),p}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,i,r){bl.subVectors(e,t),fa.subVectors(n,t),_l.crossVectors(bl,fa);let a=this.direction.dot(_l),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(Di,fa));if(l<0)return null;let c=o*this.direction.dot(bl.cross(Di));if(c<0||l+c>a)return null;let h=-o*Di.dot(_l);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,jp)}lookAt(t,e,n){let i=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ui.crossVectors(n,vn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ui.crossVectors(n,vn)),Ui.normalize(),pa.crossVectors(vn,Ui),i[0]=Ui.x,i[4]=pa.x,i[8]=vn.x,i[1]=Ui.y,i[5]=pa.y,i[9]=vn.y,i[2]=Ui.z,i[6]=pa.z,i[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],g=n[10],m=n[14],y=n[3],v=n[7],b=n[11],T=n[15],E=i[0],R=i[4],U=i[8],_=i[12],w=i[1],F=i[5],V=i[9],Z=i[13],L=i[2],M=i[6],I=i[10],N=i[14],z=i[3],B=i[7],H=i[11],Y=i[15];return r[0]=a*E+o*w+l*L+c*z,r[4]=a*R+o*F+l*M+c*B,r[8]=a*U+o*V+l*I+c*H,r[12]=a*_+o*Z+l*N+c*Y,r[1]=h*E+u*w+d*L+p*z,r[5]=h*R+u*F+d*M+p*B,r[9]=h*U+u*V+d*I+p*H,r[13]=h*_+u*Z+d*N+p*Y,r[2]=f*E+x*w+g*L+m*z,r[6]=f*R+x*F+g*M+m*B,r[10]=f*U+x*V+g*I+m*H,r[14]=f*_+x*Z+g*N+m*Y,r[3]=y*E+v*w+b*L+T*z,r[7]=y*R+v*F+b*M+T*B,r[11]=y*U+v*V+b*I+T*H,r[15]=y*_+v*Z+b*N+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15];return f*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],y=u*g*c-x*d*c+x*l*p-o*g*p-u*l*m+o*d*m,v=f*d*c-h*g*c-f*l*p+a*g*p+h*l*m-a*d*m,b=h*x*c-f*u*c+f*o*p-a*x*p-h*o*m+a*u*m,T=f*u*l-h*x*l-f*o*d+a*x*d+h*o*g-a*u*g,E=e*y+n*v+i*b+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=y*R,t[1]=(x*d*r-u*g*r-x*i*p+n*g*p+u*i*m-n*d*m)*R,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*m+n*l*m)*R,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*R,t[4]=v*R,t[5]=(h*g*r-f*d*r+f*i*p-e*g*p-h*i*m+e*d*m)*R,t[6]=(f*l*r-a*g*r-f*i*c+e*g*c+a*i*m-e*l*m)*R,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*p+e*l*p)*R,t[8]=b*R,t[9]=(f*u*r-h*x*r-f*n*p+e*x*p+h*n*m-e*u*m)*R,t[10]=(a*x*r-f*o*r+f*n*c-e*x*c-a*n*m+e*o*m)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=T*R,t[13]=(h*x*i-f*u*i+f*n*d-e*x*d-h*n*g+e*u*g)*R,t[14]=(f*o*i-a*x*i-f*n*l+e*x*l+a*n*g-e*o*g)*R,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,g=a*u,m=o*u,y=l*c,v=l*h,b=l*u,T=n.x,E=n.y,R=n.z;return i[0]=(1-(x+m))*T,i[1]=(p+b)*T,i[2]=(f-v)*T,i[3]=0,i[4]=(p-b)*E,i[5]=(1-(d+m))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(f+v)*R,i[9]=(g-y)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ps.set(i[0],i[1],i[2]).length(),a=Ps.set(i[4],i[5],i[6]).length(),o=Ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);let c=1/r,h=1/a,u=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=yi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,f;if(o===yi)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===Va)p=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=yi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,p=(n+i)*h,f,x;if(o===yi)f=(a+r)*u,x=-2*u;else if(o===Va)f=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new k,Nn=new te,Yp=new k(0,0,0),jp=new k(1,1,1),Ui=new k,pa=new k,vn=new k,nu=new te,iu=new ti,Qs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qs.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$p=0,su=new k,Is=new ti,fi=new te,ma=new k,Rr=new k,Kp=new k,Zp=new ti,ru=new k(1,0,0),au=new k(0,1,0),ou=new k(0,0,1),Jp={type:"added"},Qp={type:"removed"},se=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Qs,n=new ti,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ma.copy(t):ma.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Rr,ma,this.up):fi.lookAt(ma,Rr,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(fi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Jp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};se.DEFAULT_UP=new k(0,1,0);se.DEFAULT_MATRIX_AUTO_UPDATE=!0;se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new k,pi=new k,Ml=new k,mi=new k,Ls=new k,ks=new k,lu=new k,Sl=new k,El=new k,wl=new k,ga=!1,Gs=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){zn.subVectors(i,e),pi.subVectors(n,e),Ml.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(pi),l=zn.dot(Ml),c=pi.dot(pi),h=pi.dot(Ml),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(t,e,n,i,r,a,o,l){return ga===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ga=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),pi.subVectors(t,e),zn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return ga===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ga=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ls.subVectors(i,n),ks.subVectors(r,n),Sl.subVectors(t,n);let l=Ls.dot(Sl),c=ks.dot(Sl);if(l<=0&&c<=0)return e.copy(n);El.subVectors(t,i);let h=Ls.dot(El),u=ks.dot(El);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ls,a);wl.subVectors(t,r);let p=Ls.dot(wl),f=ks.dot(wl);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ks,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return lu.subVectors(r,i),o=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(lu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(Ls,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Tl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Pc(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=pl(t.r),this.g=pl(t.g),this.b=pl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return re.fromWorkingColorSpace(Je.copy(this),t),Math.round(Qe(Je.r*255,0,255))*65536+Math.round(Qe(Je.g*255,0,255))*256+Math.round(Qe(Je.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Je.copy(this),e);let n=Je.r,i=Je.g,r=Je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ne){re.fromWorkingColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,i=Je.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(xa);let n=kr(Ni.h,xa.h,e),i=kr(Ni.s,xa.s,e),r=kr(Ni.l,xa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new it;it.NAMES=cd;var tm=0,Mi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Bi,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Fl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ua&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Le=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vi=em();function em(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function nm(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Qe(s,-65504,65504),vi.floatView[0]=s;let t=vi.uint32View[0],e=t>>23&511;return vi.baseTable[e]+((t&8388607)>>vi.shiftTable[e])}function im(s){let t=s>>10;return vi.uint32View[0]=vi.mantissaTable[vi.offsetTable[t]+(s&1023)]+vi.exponentTable[t],vi.floatView[0]}var hd={toHalfFloat:nm,fromHalfFloat:im},Ie=new k,va=new xt,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$h&&(t.usage=this.usage),t}};var ja=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $a=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}};var sm=0,Pn=new te,Al=new se,Ds=new k,yn=new _i,Cr=new _i,Ge=new k,ce=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?$a:ja)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(yn.min,Cr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,Cr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(Cr.min),yn.expandByPoint(Cr.max))}yn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),Ge.add(Ds)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new k,h[w]=new k;let u=new k,d=new k,p=new k,f=new xt,x=new xt,g=new xt,m=new k,y=new k;function v(w,F,V){u.fromArray(i,w*3),d.fromArray(i,F*3),p.fromArray(i,V*3),f.fromArray(a,w*2),x.fromArray(a,F*2),g.fromArray(a,V*2),d.sub(u),p.sub(u),x.sub(f),g.sub(f);let Z=1/(x.x*g.y-g.x*x.y);isFinite(Z)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(p,-x.y).multiplyScalar(Z),y.copy(p).multiplyScalar(x.x).addScaledVector(d,-g.x).multiplyScalar(Z),c[w].add(m),c[F].add(m),c[V].add(m),h[w].add(y),h[F].add(y),h[V].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,F=b.length;w<F;++w){let V=b[w],Z=V.start,L=V.count;for(let M=Z,I=Z+L;M<I;M+=3)v(n[M+0],n[M+1],n[M+2])}let T=new k,E=new k,R=new k,U=new k;function _(w){R.fromArray(r,w*3),U.copy(R);let F=c[w];T.copy(F),T.sub(R.multiplyScalar(R.dot(F))).normalize(),E.crossVectors(U,F);let Z=E.dot(h[w])<0?-1:1;l[w*4]=T.x,l[w*4+1]=T.y,l[w*4+2]=T.z,l[w*4+3]=Z}for(let w=0,F=b.length;w<F;++w){let V=b[w],Z=V.start,L=V.count;for(let M=Z,I=Z+L;M<I;M+=3)_(n[M+0]),_(n[M+1]),_(n[M+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new te,rs=new Js,ya=new On,hu=new k,Us=new k,Ns=new k,zs=new k,Rl=new k,ba=new k,_a=new xt,Ma=new xt,Sa=new xt,uu=new k,du=new k,fu=new k,Ea=new k,wa=new k,Qt=class extends se{constructor(t=new ce,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Rl.fromBufferAttribute(u,t),a?ba.addScaledVector(Rl,h):ba.addScaledVector(Rl.sub(e),h))}e.add(ba)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ya.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ya,hu)===null||rs.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,T=v;b<T;b+=3){let E=o.getX(b),R=o.getX(b+1),U=o.getX(b+2);i=Ta(this,m,t,n,c,h,u,E,R,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=o.getX(g),v=o.getX(g+1),b=o.getX(g+2);i=Ta(this,a,t,n,c,h,u,y,v,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let g=d[f],m=a[g.materialIndex],y=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=y,T=v;b<T;b+=3){let E=b,R=b+1,U=b+2;i=Ta(this,m,t,n,c,h,u,E,R,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let y=g,v=g+1,b=g+2;i=Ta(this,a,t,n,c,h,u,y,v,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function rm(s,t,e,n,i,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Vi,o),l===null)return null;wa.copy(o),wa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:s}}function Ta(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Us),s.getVertexPosition(l,Ns),s.getVertexPosition(c,zs);let h=rm(s,t,e,n,Us,Ns,zs,Ea);if(h){i&&(_a.fromBufferAttribute(i,o),Ma.fromBufferAttribute(i,l),Sa.fromBufferAttribute(i,c),h.uv=Gs.getInterpolation(Ea,Us,Ns,zs,_a,Ma,Sa,new xt)),r&&(_a.fromBufferAttribute(r,o),Ma.fromBufferAttribute(r,l),Sa.fromBufferAttribute(r,c),h.uv1=Gs.getInterpolation(Ea,Us,Ns,zs,_a,Ma,Sa,new xt),h.uv2=h.uv1),a&&(uu.fromBufferAttribute(a,o),du.fromBufferAttribute(a,l),fu.fromBufferAttribute(a,c),h.normal=Gs.getInterpolation(Ea,Us,Ns,zs,uu,du,fu,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Gs.getNormal(Us,Ns,zs,u.normal),h.face=u}return h}var Si=class s extends ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function f(x,g,m,y,v,b,T,E,R,U,_){let w=b/R,F=T/U,V=b/2,Z=T/2,L=E/2,M=R+1,I=U+1,N=0,z=0,B=new k;for(let H=0;H<I;H++){let Y=H*F-Z;for(let et=0;et<M;et++){let j=et*w-V;B[x]=j*y,B[g]=Y*v,B[m]=L,c.push(B.x,B.y,B.z),B[x]=0,B[g]=0,B[m]=E>0?1:-1,h.push(B.x,B.y,B.z),u.push(et/R),u.push(1-H/U),N+=1}}for(let H=0;H<U;H++)for(let Y=0;Y<R;Y++){let et=d+Y+M*H,j=d+Y+M*(H+1),J=d+(Y+1)+M*(H+1),ut=d+(Y+1)+M*H;l.push(et,j,ut),l.push(j,J,ut),z+=6}o.addGroup(p,z,_),p+=z,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function cn(s){let t={};for(let e=0;e<s.length;e++){let n=tr(s[e]);for(let i in n)t[i]=n[i]}return t}function am(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ud(s){return s.getRenderTarget()===null?s.outputColorSpace:re.workingColorSpace}var Xi={clone:tr,merge:cn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ka=class extends se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hn=class extends Ka{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Os=1,Yl=class extends se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Fs,Os,t,e);i.layers=this.layers,this.add(i);let r=new hn(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new hn(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new hn(Fs,Os,t,e);o.layers=this.layers,this.add(o);let l=new hn(Fs,Os,t,e);l.layers=this.layers,this.add(l);let c=new hn(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Za=class extends _n{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ds?Ne:Ln),this.texture=new Za(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Si(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Jn});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Nr&&(e.minFilter=Ye),new Yl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Cl=new k,cm=new k,hm=new Zt,xi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cl.subVectors(n,e).cross(cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hm.getNormalMatrix(t),i=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new On,Aa=new k,Or=class{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,a=new xi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],x=i[10],g=i[11],m=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,g-p,b-m).normalize(),n[1].setComponents(l+r,d+c,g+p,b+m).normalize(),n[2].setComponents(l+a,d+h,g+f,b+y).normalize(),n[3].setComponents(l-a,d-h,g-f,b-y).normalize(),n[4].setComponents(l-o,d-u,g-x,b-v).normalize(),e===yi)n[5].setComponents(l+o,d+u,g+x,b+v).normalize();else if(e===Va)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Aa.x=i.normal.x>0?t.max.x:t.min.x,Aa.y=i.normal.y>0?t.max.y:t.min.y,Aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function um(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,p=u.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,f=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&f.length===0&&s.bufferSubData(u,0,d),f.length!==0){for(let x=0,g=f.length;x<g;x++){let m=f[x];e?s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var ke=class s extends ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let v=0;v<c;v++){let b=v*u-r;f.push(b,-y,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let v=y+c*m,b=y+c*(m+1),T=y+1+c*(m+1),E=y+1+c*m;p.push(v,b,E),p.push(b,T,E)}this.setIndex(p),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Um=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Wm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,r0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,d0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,A0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ag=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,yg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ig=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kg=`#define PHONG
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
}`,Dg=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zg=`#define TOON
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
}`,Fg=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Wg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Wt={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:ym,batching_pars_vertex:bm,batching_vertex:_m,begin_vertex:Mm,beginnormal_vertex:Sm,bsdfs:Em,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Im,color_pars_fragment:Lm,color_pars_vertex:km,color_vertex:Dm,common:Um,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Hm,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:r0,envmap_vertex:jm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Qm,lightmap_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:b0,map_particle_fragment:_0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:E0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:L0,normal_vertex:k0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:j0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:vg,distanceRGBA_vert:yg,distanceRGBA_frag:bg,equirect_vert:_g,equirect_frag:Mg,linedashed_vert:Sg,linedashed_frag:Eg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Ig,meshnormal_frag:Lg,meshphong_vert:kg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:zg,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:Hg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Wg},ct={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Zn={basic:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:cn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:cn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:cn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:cn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:cn([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:cn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:cn([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:cn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:cn([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:cn([ct.common,ct.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:cn([ct.lights,ct.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Zn.physical={uniforms:cn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Ra={r:0,b:0,g:0};function Xg(s,t,e,n,i,r,a){let o=new it(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function f(g,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===co)?(h===void 0&&(h=new Qt(new Si(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:tr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=re.getTransfer(v.colorSpace)!==ue,(u!==v||d!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qt(new ke(2,2),new de({name:"BackgroundMaterial",uniforms:tr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=re.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,m){g.getRGB(Ra,ud(s)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:f}}function qg(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(L,M,I,N,z){let B=!1;if(a){let H=x(N,I,M);c!==H&&(c=H,p(c.object)),B=m(L,N,I,z),B&&y(L,N,I,z)}else{let H=M.wireframe===!0;(c.geometry!==N.id||c.program!==I.id||c.wireframe!==H)&&(c.geometry=N.id,c.program=I.id,c.wireframe=H,B=!0)}z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(B||h)&&(h=!1,U(L,M,I,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function f(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,M,I){let N=I.wireframe===!0,z=o[L.id];z===void 0&&(z={},o[L.id]=z);let B=z[M.id];B===void 0&&(B={},z[M.id]=B);let H=B[N];return H===void 0&&(H=g(d()),B[N]=H),H}function g(L){let M=[],I=[],N=[];for(let z=0;z<i;z++)M[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function m(L,M,I,N){let z=c.attributes,B=M.attributes,H=0,Y=I.getAttributes();for(let et in Y)if(Y[et].location>=0){let J=z[et],ut=B[et];if(ut===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),J===void 0||J.attribute!==ut||ut&&J.data!==ut.data)return!0;H++}return c.attributesNum!==H||c.index!==N}function y(L,M,I,N){let z={},B=M.attributes,H=0,Y=I.getAttributes();for(let et in Y)if(Y[et].location>=0){let J=B[et];J===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let ut={};ut.attribute=J,J&&J.data&&(ut.data=J.data),z[et]=ut,H++}c.attributes=z,c.attributesNum=H,c.index=N}function v(){let L=c.newAttributes;for(let M=0,I=L.length;M<I;M++)L[M]=0}function b(L){T(L,0)}function T(L,M){let I=c.newAttributes,N=c.enabledAttributes,z=c.attributeDivisors;I[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),z[L]!==M&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,M),z[L]=M)}function E(){let L=c.newAttributes,M=c.enabledAttributes;for(let I=0,N=M.length;I<N;I++)M[I]!==L[I]&&(s.disableVertexAttribArray(I),M[I]=0)}function R(L,M,I,N,z,B,H){H===!0?s.vertexAttribIPointer(L,M,I,z,B):s.vertexAttribPointer(L,M,I,N,z,B)}function U(L,M,I,N){if(n.isWebGL2===!1&&(L.isInstancedMesh||N.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let z=N.attributes,B=I.getAttributes(),H=M.defaultAttributeValues;for(let Y in B){let et=B[Y];if(et.location>=0){let j=z[Y];if(j===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let J=j.normalized,ut=j.itemSize,vt=e.get(j);if(vt===void 0)continue;let yt=vt.buffer,Dt=vt.type,Nt=vt.bytesPerElement,Lt=n.isWebGL2===!0&&(Dt===s.INT||Dt===s.UNSIGNED_INT||j.gpuType===$u);if(j.isInterleavedBufferAttribute){let ie=j.data,G=ie.stride,rn=j.offset;if(ie.isInstancedInterleavedBuffer){for(let Rt=0;Rt<et.locationSize;Rt++)T(et.location+Rt,ie.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Rt=0;Rt<et.locationSize;Rt++)b(et.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let Rt=0;Rt<et.locationSize;Rt++)R(et.location+Rt,ut/et.locationSize,Dt,J,G*Nt,(rn+ut/et.locationSize*Rt)*Nt,Lt)}else{if(j.isInstancedBufferAttribute){for(let ie=0;ie<et.locationSize;ie++)T(et.location+ie,j.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<et.locationSize;ie++)b(et.location+ie);s.bindBuffer(s.ARRAY_BUFFER,yt);for(let ie=0;ie<et.locationSize;ie++)R(et.location+ie,ut/et.locationSize,Dt,J,ut*Nt,ut/et.locationSize*ie*Nt,Lt)}}else if(H!==void 0){let J=H[Y];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(et.location,J);break;case 3:s.vertexAttrib3fv(et.location,J);break;case 4:s.vertexAttrib4fv(et.location,J);break;default:s.vertexAttrib1fv(et.location,J)}}}}E()}function _(){V();for(let L in o){let M=o[L];for(let I in M){let N=M[I];for(let z in N)f(N[z].object),delete N[z];delete M[I]}delete o[L]}}function w(L){if(o[L.id]===void 0)return;let M=o[L.id];for(let I in M){let N=M[I];for(let z in N)f(N[z].object),delete N[z];delete M[I]}delete o[L.id]}function F(L){for(let M in o){let I=o[M];if(I[L.id]===void 0)continue;let N=I[L.id];for(let z in N)f(N[z].object),delete N[z];delete I[L.id]}}function V(){Z(),h=!0,c!==l&&(c=l,p(c.object))}function Z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:Z,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:E}}function Yg(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,f;if(i)p=s,f="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d;f++)this.render(h[f],u[f]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];e.update(f,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function jg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||t.has("OES_texture_float"),T=v&&b,E=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:E}}function $g(s){let t=this,e=null,n=0,i=!1,r=!1,a=new xi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||f===null||f.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,v=y*4,b=m.clippingState||null;l.value=b,b=h(f,d,v,p);for(let T=0;T!==v;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,f!==!0||g===null){let m=p+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,b=p;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Kg(s){let t=new WeakMap;function e(a,o){return o===Ol?a.mapping=$s:o===Bl&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ol||o===Bl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jl(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var er=class extends Ka{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,pu=[.125,.215,.35,.446,.526,.582],cs=20,Pl=new er,mu=new it,Il=null,Ll=0,kl=0,os=(1+Math.sqrt(5))/2,Bs=1/os,gu=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,os,Bs),new k(0,os,-Bs),new k(Bs,0,os),new k(-Bs,0,os),new k(os,Bs,0),new k(-os,Bs,0)],Ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Ll,kl),t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:un,format:Fn,colorSpace:bi,depthBuffer:!1},i=xu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,i){let o=new hn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(mu),h.toneMapping=Hi,h.autoClear=!1;let p=new Le({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),f=new Qt(new Si,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(mu),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Ca(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===$s||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ca(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Pl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=gu[(i-1)%gu.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cs-1),x=r/f,g=isFinite(r)?1+Math.floor(h*x):cs;g>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let m=[],y=0;for(let R=0;R<cs;++R){let U=R/x,_=Math.exp(-U*U/2);m.push(_),R===0?y+=_:R<g&&(y+=2*_)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=f,d.mipInt.value=v-n;let b=this._sizeLods[i],T=3*b*(i>v-Ws?i-v+Ws:0),E=4*(this._cubeSize-b);Ca(e,T,E,3*b,2*b),l.setRenderTarget(e),l.render(u,Pl)}};function Zg(s){let t=[],e=[],n=[],i=s,r=s-Ws+1+pu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ws?l=pu[a-s+Ws-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,f=6,x=3,g=2,m=1,y=new Float32Array(x*f*p),v=new Float32Array(g*f*p),b=new Float32Array(m*f*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,U=E>2?0:-1,_=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];y.set(_,x*f*E),v.set(d,g*f*E);let w=[E,E,E,E,E,E];b.set(w,m*f*E)}let T=new ce;T.setAttribute("position",new Ae(y,x)),T.setAttribute("uv",new Ae(v,g)),T.setAttribute("faceIndex",new Ae(b,m)),t.push(T),i>Ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xu(s,t,e){let n=new je(s,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ca(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Jg(s,t,e){let n=new Float32Array(cs),i=new k(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function vu(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function yu(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function Qg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ol||l===Bl,h=l===$s||l===Ks;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ja(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ja(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function tx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ex(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let x=d.morphAttributes[f];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let f in p){let x=p[f];for(let g=0,m=x.length;g<m;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,f=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,b=y.length;v<b;v+=3){let T=y[v+0],E=y[v+1],R=y[v+2];d.push(T,E,E,R,R,T)}}else if(f!==void 0){let y=f.array;x=f.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let T=v+0,E=v+1,R=v+2;d.push(T,E,E,R,R,T)}}else return;let g=new(ld(d)?$a:ja)(d,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function nx(s,t,e,n){let i=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,f){s.drawElements(r,f,o,p*l),e.update(f,r,1)}function u(p,f,x){if(x===0)return;let g,m;if(i)g=s,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,f,o,p*l,x),e.update(f,r,x)}function d(p,f,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(p[m]/l,f[m]);else{g.multiDrawElementsWEBGL(r,f,0,o,p,0,x);let m=0;for(let y=0;y<x;y++)m+=f[y];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function ix(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sx(s,t){return s[0]-t[0]}function rx(s,t){return Math.abs(t[1])-Math.abs(s[1])}function ax(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new We,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==f){let L=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],U=0;y===!0&&(U=1),v===!0&&(U=2),b===!0&&(U=3);let _=h.attributes.position.count*U,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let F=new Float32Array(_*w*4*f),V=new Ya(F,_,w,f);V.type=Fi,V.needsUpdate=!0;let Z=U*4;for(let M=0;M<f;M++){let I=T[M],N=E[M],z=R[M],B=_*w*4*M;for(let H=0;H<I.count;H++){let Y=H*Z;y===!0&&(a.fromBufferAttribute(I,H),F[B+Y+0]=a.x,F[B+Y+1]=a.y,F[B+Y+2]=a.z,F[B+Y+3]=0),v===!0&&(a.fromBufferAttribute(N,H),F[B+Y+4]=a.x,F[B+Y+5]=a.y,F[B+Y+6]=a.z,F[B+Y+7]=0),b===!0&&(a.fromBufferAttribute(z,H),F[B+Y+8]=a.x,F[B+Y+9]=a.y,F[B+Y+10]=a.z,F[B+Y+11]=z.itemSize===4?a.w:1)}}x={count:f,texture:V,size:new xt(_,w)},r.set(h,x),h.addEventListener("dispose",L)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,f=n[h.id];if(f===void 0||f.length!==p){f=[];for(let v=0;v<p;v++)f[v]=[v,0];n[h.id]=f}for(let v=0;v<p;v++){let b=f[v];b[0]=v,b[1]=d[v]}f.sort(rx);for(let v=0;v<8;v++)v<p&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(sx);let x=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let b=o[v],T=b[0],E=b[1];T!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+v)!==x[T]&&h.setAttribute("morphTarget"+v,x[T]),g&&h.getAttribute("morphNormal"+v)!==g[T]&&h.setAttribute("morphNormal"+v,g[T]),i[v]=E,m+=E):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function ox(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Qa=class extends _n{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:us,h!==us&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=zi),n===void 0&&h===Zs&&(n=hs),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fd=new _n,pd=new Qa(1,1);pd.compareFunction=ad;var md=new Ya,gd=new ql,xd=new Za,bu=[],_u=[],Mu=new Float32Array(16),Su=new Float32Array(9),Eu=new Float32Array(4);function lr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=bu[i];if(r===void 0&&(r=new Float32Array(i),bu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function uo(s,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function dx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Eu.set(n),s.uniformMatrix2fv(this.addr,!1,Eu),Fe(e,n)}}function fx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Su.set(n),s.uniformMatrix3fv(this.addr,!1,Su),Fe(e,n)}}function px(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Mu.set(n),s.uniformMatrix4fv(this.addr,!1,Mu),Fe(e,n)}}function mx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function _x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function Mx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Sx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?pd:fd;e.setTexture2D(t||r,i)}function Ex(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gd,i)}function wx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xd,i)}function Tx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||md,i)}function Ax(s){switch(s){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return yx;case 36294:return bx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Rx(s,t){s.uniform1fv(this.addr,t)}function Cx(s,t){let e=lr(t,this.size,2);s.uniform2fv(this.addr,e)}function Px(s,t){let e=lr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ix(s,t){let e=lr(t,this.size,4);s.uniform4fv(this.addr,e)}function Lx(s,t){let e=lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function kx(s,t){let e=lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dx(s,t){let e=lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ux(s,t){s.uniform1iv(this.addr,t)}function Nx(s,t){s.uniform2iv(this.addr,t)}function zx(s,t){s.uniform3iv(this.addr,t)}function Fx(s,t){s.uniform4iv(this.addr,t)}function Ox(s,t){s.uniform1uiv(this.addr,t)}function Bx(s,t){s.uniform2uiv(this.addr,t)}function Hx(s,t){s.uniform3uiv(this.addr,t)}function Vx(s,t){s.uniform4uiv(this.addr,t)}function Gx(s,t,e){let n=this.cache,i=t.length,r=uo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||fd,r[a])}function Wx(s,t,e){let n=this.cache,i=t.length,r=uo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gd,r[a])}function Xx(s,t,e){let n=this.cache,i=t.length,r=uo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xd,r[a])}function qx(s,t,e){let n=this.cache,i=t.length,r=uo(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||md,r[a])}function Yx(s){switch(s){case 5126:return Rx;case 35664:return Cx;case 35665:return Px;case 35666:return Ix;case 35674:return Lx;case 35675:return kx;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return zx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return Hx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yx(e.type)}},Zl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function wu(s,t){s.seq.push(t),s.map[t.id]=t}function jx(s,t,e){let n=s.name,i=n.length;for(Dl.lastIndex=0;;){let r=Dl.exec(n),a=Dl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){wu(e,c===void 0?new $l(o,s,t):new Kl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Zl(o),wu(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);jx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Tu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var $x=37297,Kx=0;function Zx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Jx(s){let t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(s),n;switch(t===e?n="":t===Ba&&e===Oa?n="LinearDisplayP3ToLinearSRGB":t===Oa&&e===Ba&&(n="LinearSRGBToLinearDisplayP3"),s){case bi:case ho:return[n,"LinearTransferOETF"];case Ne:case Cc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Au(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Zx(s.getShaderSource(t),a)}else return i}function Qx(s,t){let e=Jx(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function tv(s,t){let e;switch(t){case Ec:e="Linear";break;case wc:e="Reinhard";break;case Tc:e="OptimizedCineon";break;case Wr:e="ACESFilmic";break;case Ac:e="AgX";break;case hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ev(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xs).join(`
`)}function nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Xs).join(`
`)}function iv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xs(s){return s!==""}function Ru(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(s){return s.replace(rv,ov)}var av=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ov(s,t){let e=Wt[t];if(e===void 0){let n=av.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(s){return s.replace(lv,cv)}function cv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Iu(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function uv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Ks:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function fv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Yu:t="ENVMAP_BLENDING_MULTIPLY";break;case lp:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function pv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hv(e),c=uv(e),h=dv(e),u=fv(e),d=pv(e),p=e.isWebGL2?"":ev(e),f=nv(e),x=iv(r),g=i.createProgram(),m,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Xs).join(`
`),m.length>0&&(m+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Xs).join(`
`),y.length>0&&(y+=`
`)):(m=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),y=[p,Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Jl(a),a=Ru(a,e),a=Cu(a,e),o=Jl(o),o=Ru(o,e),o=Cu(o,e),a=Pu(a),o=Pu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+m+a,T=v+y+o,E=Tu(i,i.VERTEX_SHADER,b),R=Tu(i,i.FRAGMENT_SHADER,T);i.attachShader(g,E),i.attachShader(g,R),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function U(V){if(s.debug.checkShaderErrors){let Z=i.getProgramInfoLog(g).trim(),L=i.getShaderInfoLog(E).trim(),M=i.getShaderInfoLog(R).trim(),I=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,E,R);else{let z=Au(i,E,"vertex"),B=Au(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+z+`
`+B)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(L===""||M==="")&&(N=!1);N&&(V.diagnostics={runnable:I,programLog:Z,vertexShader:{log:L,prefix:m},fragmentShader:{log:M,prefix:y}})}i.deleteShader(E),i.deleteShader(R),_=new Ys(i,g),w=sv(i,g)}let _;this.getUniforms=function(){return _===void 0&&U(this),_};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(g,$x)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var gv=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tc(t),e.set(t,n)),n}},tc=class{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}};function xv(s,t,e,n,i,r,a){let o=new Fr,l=new Ql,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function g(_,w,F,V,Z){let L=V.fog,M=Z.geometry,I=_.isMeshStandardMaterial?V.environment:null,N=(_.isMeshStandardMaterial?e:t).get(_.envMap||I),z=N&&N.mapping===co?N.image.height:null,B=f[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,Y=H!==void 0?H.length:0,et=0;M.morphAttributes.position!==void 0&&(et=1),M.morphAttributes.normal!==void 0&&(et=2),M.morphAttributes.color!==void 0&&(et=3);let j,J,ut,vt;if(B){let an=Zn[B];j=an.vertexShader,J=an.fragmentShader}else j=_.vertexShader,J=_.fragmentShader,l.update(_),ut=l.getVertexShaderID(_),vt=l.getFragmentShaderID(_);let yt=s.getRenderTarget(),Dt=Z.isInstancedMesh===!0,Nt=Z.isBatchedMesh===!0,Lt=!!_.map,ie=!!_.matcap,G=!!N,rn=!!_.aoMap,Rt=!!_.lightMap,Ft=!!_.bumpMap,Et=!!_.normalMap,_e=!!_.displacementMap,Xt=!!_.emissiveMap,P=!!_.metalnessMap,S=!!_.roughnessMap,X=_.anisotropy>0,rt=_.clearcoat>0,st=_.iridescence>0,at=_.sheen>0,wt=_.transmission>0,mt=X&&!!_.anisotropyMap,_t=rt&&!!_.clearcoatMap,It=rt&&!!_.clearcoatNormalMap,qt=rt&&!!_.clearcoatRoughnessMap,nt=st&&!!_.iridescenceMap,le=st&&!!_.iridescenceThicknessMap,Jt=at&&!!_.sheenColorMap,zt=at&&!!_.sheenRoughnessMap,At=!!_.specularMap,Mt=!!_.specularColorMap,Gt=!!_.specularIntensityMap,oe=wt&&!!_.transmissionMap,we=wt&&!!_.thicknessMap,$t=!!_.gradientMap,lt=!!_.alphaMap,D=_.alphaTest>0,ft=!!_.alphaHash,pt=!!_.extensions,kt=!!M.attributes.uv1,Ct=!!M.attributes.uv2,fe=!!M.attributes.uv3,pe=Hi;return _.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(pe=s.toneMapping),{isWebGL2:h,shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:J,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Nt,instancing:Dt,instancingColor:Dt&&Z.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:bi,map:Lt,matcap:ie,envMap:G,envMapMode:G&&N.mapping,envMapCubeUVHeight:z,aoMap:rn,lightMap:Rt,bumpMap:Ft,normalMap:Et,displacementMap:d&&_e,emissiveMap:Xt,normalMapObjectSpace:Et&&_.normalMapType===bp,normalMapTangentSpace:Et&&_.normalMapType===id,metalnessMap:P,roughnessMap:S,anisotropy:X,anisotropyMap:mt,clearcoat:rt,clearcoatMap:_t,clearcoatNormalMap:It,clearcoatRoughnessMap:qt,iridescence:st,iridescenceMap:nt,iridescenceThicknessMap:le,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:zt,specularMap:At,specularColorMap:Mt,specularIntensityMap:Gt,transmission:wt,transmissionMap:oe,thicknessMap:we,gradientMap:$t,opaque:_.transparent===!1&&_.blending===Bi,alphaMap:lt,alphaTest:D,alphaHash:ft,combine:_.combine,mapUv:Lt&&x(_.map.channel),aoMapUv:rn&&x(_.aoMap.channel),lightMapUv:Rt&&x(_.lightMap.channel),bumpMapUv:Ft&&x(_.bumpMap.channel),normalMapUv:Et&&x(_.normalMap.channel),displacementMapUv:_e&&x(_.displacementMap.channel),emissiveMapUv:Xt&&x(_.emissiveMap.channel),metalnessMapUv:P&&x(_.metalnessMap.channel),roughnessMapUv:S&&x(_.roughnessMap.channel),anisotropyMapUv:mt&&x(_.anisotropyMap.channel),clearcoatMapUv:_t&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:It&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(_.sheenRoughnessMap.channel),specularMapUv:At&&x(_.specularMap.channel),specularColorMapUv:Mt&&x(_.specularColorMap.channel),specularIntensityMapUv:Gt&&x(_.specularIntensityMap.channel),transmissionMapUv:oe&&x(_.transmissionMap.channel),thicknessMapUv:we&&x(_.thicknessMap.channel),alphaMapUv:lt&&x(_.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Et||X),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:Ct,vertexUv3s:fe,pointsUvs:Z.isPoints===!0&&!!M.attributes.uv&&(Lt||lt),fog:!!L,useFog:_.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Z.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&re.getTransfer(_.map.colorSpace)===ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:pt&&_.extensions.derivatives===!0,extensionFragDepth:pt&&_.extensions.fragDepth===!0,extensionDrawBuffers:pt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function m(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)w.push(F),w.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(y(w,_),v(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function v(_,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function b(_){let w=f[_.type],F;if(w){let V=Zn[w];F=Xi.clone(V.uniforms)}else F=_.uniforms;return F}function T(_,w){let F;for(let V=0,Z=c.length;V<Z;V++){let L=c[V];if(L.cacheKey===w){F=L,++F.usedTimes;break}}return F===void 0&&(F=new mv(s,w,_,r),c.push(F)),F}function E(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),_.destroy()}}function R(_){l.remove(_)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:U}}function vv(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function yv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Lu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ku(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,f,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:f,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=f,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function o(u,d,p,f,x,g){let m=a(u,d,p,f,x,g);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function l(u,d,p,f,x,g){let m=a(u,d,p,f,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||yv),n.length>1&&n.sort(d||Lu),i.length>1&&i.sort(d||Lu)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function bv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ku,s.set(n,[a])):i>=r.length?(a=new ku,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function _v(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new it};break;case"SpotLight":e={position:new k,direction:new k,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Sv=0;function Ev(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wv(s,t){let e=new _v,n=Mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);let r=new k,a=new te,o=new te;function l(h,u){let d=0,p=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let x=0,g=0,m=0,y=0,v=0,b=0,T=0,E=0,R=0,U=0,_=0;h.sort(Ev);let w=u===!0?Math.PI:1;for(let V=0,Z=h.length;V<Z;V++){let L=h[V],M=L.color,I=L.intensity,N=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=M.r*I*w,p+=M.g*I*w,f+=M.b*I*w;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],I);_++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*w),L.castShadow){let H=L.shadow,Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[x]=Y,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=L.shadow.matrix,b++}i.directional[x]=B,x++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(M).multiplyScalar(I*w),B.distance=N,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[m]=B;let H=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,H.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[m]=H.matrix,L.castShadow){let Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[m]=Y,i.spotShadowMap[m]=z,E++}m++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(M).multiplyScalar(I),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=B,y++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity*w),B.distance=L.distance,B.decay=L.decay,L.castShadow){let H=L.shadow,Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[g]=Y,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=B,g++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(I*w),B.groundColor.copy(L.groundColor).multiplyScalar(I*w),i.hemi[v]=B,v++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==x||F.pointLength!==g||F.spotLength!==m||F.rectAreaLength!==y||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==T||F.numSpotShadows!==E||F.numSpotMaps!==R||F.numLightProbes!==_)&&(i.directional.length=x,i.spot.length=m,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=E+R-U,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=_,F.directionalLength=x,F.pointLength=g,F.spotLength=m,F.rectAreaLength=y,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=T,F.numSpotShadows=E,F.numSpotMaps=R,F.numLightProbes=_,i.version=Sv++)}function c(h,u){let d=0,p=0,f=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(b.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Du(s,t){let e=new wv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Du(s,t),e.set(r,[l])):a>=o.length?(l=new Du(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var fs=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Cv(s,t,e){let n=new Or,i=new xt,r=new xt,a=new We,o=new fs({depthPacking:qr}),l=new ec,c={},h=e.maxTextureSize,u={[Vi]:tn,[tn]:Vi,[In]:In},d=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ce;f.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let m=this.type;this.render=function(E,R,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let _=s.getRenderTarget(),w=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),V=s.state;V.setBlending(Jn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=m!==gi&&this.type===gi,L=m===gi&&this.type!==gi;for(let M=0,I=E.length;M<I;M++){let N=E[M],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let B=z.getFrameExtents();if(i.multiply(B),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,z.mapSize.y=r.y)),z.map===null||Z===!0||L===!0){let Y=this.type!==gi?{minFilter:qe,magFilter:qe}:{};z.map!==null&&z.map.dispose(),z.map=new je(i.x,i.y,Y),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let H=z.getViewportCount();for(let Y=0;Y<H;Y++){let et=z.getViewport(Y);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a),z.updateMatrices(N,Y),n=z.getFrustum(),b(R,U,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===gi&&y(z,U),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(_,w,F)};function y(E,R){let U=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new je(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,U,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,U,p,x,null)}function v(E,R,U,_){let w=null,F=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)w=F;else if(w=U.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=w.uuid,Z=R.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let M=L[Z];M===void 0&&(M=w.clone(),L[Z]=M,R.addEventListener("dispose",T)),w=M}if(w.visible=R.visible,w.wireframe=R.wireframe,_===gi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,U.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let V=s.properties.get(w);V.light=U}return w}function b(E,R,U,_,w){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),L=E.material;if(Array.isArray(L)){let M=Z.groups;for(let I=0,N=M.length;I<N;I++){let z=M[I],B=L[z.materialIndex];if(B&&B.visible){let H=v(E,B,_,w);E.onBeforeShadow(s,E,R,U,Z,H,z),s.renderBufferDirect(U,null,Z,H,E,z),E.onAfterShadow(s,E,R,U,Z,H,z)}}}else if(L.visible){let M=v(E,L,_,w);E.onBeforeShadow(s,E,R,U,Z,M,null),s.renderBufferDirect(U,null,Z,M,E,null),E.onAfterShadow(s,E,R,U,Z,M,null)}}let V=E.children;for(let Z=0,L=V.length;Z<L;Z++)b(V[Z],R,U,_,w)}function T(E){E.target.removeEventListener("dispose",T);for(let U in c){let _=c[U],w=E.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}function Pv(s,t,e){let n=e.isWebGL2;function i(){let D=!1,ft=new We,pt=null,kt=new We(0,0,0,0);return{setMask:function(Ct){pt!==Ct&&!D&&(s.colorMask(Ct,Ct,Ct,Ct),pt=Ct)},setLocked:function(Ct){D=Ct},setClear:function(Ct,fe,pe,He,an){an===!0&&(Ct*=He,fe*=He,pe*=He),ft.set(Ct,fe,pe,He),kt.equals(ft)===!1&&(s.clearColor(Ct,fe,pe,He),kt.copy(ft))},reset:function(){D=!1,pt=null,kt.set(-1,0,0,0)}}}function r(){let D=!1,ft=null,pt=null,kt=null;return{setTest:function(Ct){Ct?Nt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(Ct){ft!==Ct&&!D&&(s.depthMask(Ct),ft=Ct)},setFunc:function(Ct){if(pt!==Ct){switch(Ct){case np:s.depthFunc(s.NEVER);break;case ip:s.depthFunc(s.ALWAYS);break;case sp:s.depthFunc(s.LESS);break;case Ua:s.depthFunc(s.LEQUAL);break;case rp:s.depthFunc(s.EQUAL);break;case ap:s.depthFunc(s.GEQUAL);break;case Sc:s.depthFunc(s.GREATER);break;case op:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Ct}},setLocked:function(Ct){D=Ct},setClear:function(Ct){kt!==Ct&&(s.clearDepth(Ct),kt=Ct)},reset:function(){D=!1,ft=null,pt=null,kt=null}}}function a(){let D=!1,ft=null,pt=null,kt=null,Ct=null,fe=null,pe=null,He=null,an=null;return{setTest:function(me){D||(me?Nt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(me){ft!==me&&!D&&(s.stencilMask(me),ft=me)},setFunc:function(me,on,$n){(pt!==me||kt!==on||Ct!==$n)&&(s.stencilFunc(me,on,$n),pt=me,kt=on,Ct=$n)},setOp:function(me,on,$n){(fe!==me||pe!==on||He!==$n)&&(s.stencilOp(me,on,$n),fe=me,pe=on,He=$n)},setLocked:function(me){D=me},setClear:function(me){an!==me&&(s.clearStencil(me),an=me)},reset:function(){D=!1,ft=null,pt=null,kt=null,Ct=null,fe=null,pe=null,He=null,an=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},f=new WeakMap,x=[],g=null,m=!1,y=null,v=null,b=null,T=null,E=null,R=null,U=null,_=new it(0,0,0),w=0,F=!1,V=null,Z=null,L=null,M=null,I=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=B>=2);let Y=null,et={},j=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),ut=new We().fromArray(j),vt=new We().fromArray(J);function yt(D,ft,pt,kt){let Ct=new Uint8Array(4),fe=s.createTexture();s.bindTexture(D,fe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let pe=0;pe<pt;pe++)n&&(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)?s.texImage3D(ft,0,s.RGBA,1,1,kt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(ft+pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return fe}let Dt={};Dt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Dt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Nt(s.DEPTH_TEST),l.setFunc(Ua),Xt(!1),P(mh),Nt(s.CULL_FACE),Et(Jn);function Nt(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function Lt(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function ie(D,ft){return p[D]!==ft?(s.bindFramebuffer(D,ft),p[D]=ft,n&&(D===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ft),D===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ft)),!0):!1}function G(D,ft){let pt=x,kt=!1;if(D)if(pt=f.get(ft),pt===void 0&&(pt=[],f.set(ft,pt)),D.isWebGLMultipleRenderTargets){let Ct=D.texture;if(pt.length!==Ct.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,pe=Ct.length;fe<pe;fe++)pt[fe]=s.COLOR_ATTACHMENT0+fe;pt.length=Ct.length,kt=!0}}else pt[0]!==s.COLOR_ATTACHMENT0&&(pt[0]=s.COLOR_ATTACHMENT0,kt=!0);else pt[0]!==s.BACK&&(pt[0]=s.BACK,kt=!0);kt&&(e.isWebGL2?s.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function rn(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Rt={[ls]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Vf]:s.FUNC_REVERSE_SUBTRACT};if(n)Rt[vh]=s.MIN,Rt[yh]=s.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(Rt[vh]=D.MIN_EXT,Rt[yh]=D.MAX_EXT)}let Ft={[Gf]:s.ZERO,[Wf]:s.ONE,[Xf]:s.SRC_COLOR,[zl]:s.SRC_ALPHA,[Zf]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[Yf]:s.DST_ALPHA,[qf]:s.ONE_MINUS_SRC_COLOR,[Fl]:s.ONE_MINUS_SRC_ALPHA,[Kf]:s.ONE_MINUS_DST_COLOR,[jf]:s.ONE_MINUS_DST_ALPHA,[Jf]:s.CONSTANT_COLOR,[Qf]:s.ONE_MINUS_CONSTANT_COLOR,[tp]:s.CONSTANT_ALPHA,[ep]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(D,ft,pt,kt,Ct,fe,pe,He,an,me){if(D===Jn){m===!0&&(Lt(s.BLEND),m=!1);return}if(m===!1&&(Nt(s.BLEND),m=!0),D!==Bf){if(D!==y||me!==F){if((v!==ls||E!==ls)&&(s.blendEquation(s.FUNC_ADD),v=ls,E=ls),me)switch(D){case Bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFunc(s.ONE,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,T=null,R=null,U=null,_.set(0,0,0),w=0,y=D,F=me}return}Ct=Ct||ft,fe=fe||pt,pe=pe||kt,(ft!==v||Ct!==E)&&(s.blendEquationSeparate(Rt[ft],Rt[Ct]),v=ft,E=Ct),(pt!==b||kt!==T||fe!==R||pe!==U)&&(s.blendFuncSeparate(Ft[pt],Ft[kt],Ft[fe],Ft[pe]),b=pt,T=kt,R=fe,U=pe),(He.equals(_)===!1||an!==w)&&(s.blendColor(He.r,He.g,He.b,an),_.copy(He),w=an),y=D,F=!1}function _e(D,ft){D.side===In?Lt(s.CULL_FACE):Nt(s.CULL_FACE);let pt=D.side===tn;ft&&(pt=!pt),Xt(pt),D.blending===Bi&&D.transparent===!1?Et(Jn):Et(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let kt=D.stencilWrite;c.setTest(kt),kt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),X(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Nt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(D){V!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),V=D)}function P(D){D!==Ff?(Nt(s.CULL_FACE),D!==Z&&(D===mh?s.cullFace(s.BACK):D===Of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),Z=D}function S(D){D!==L&&(z&&s.lineWidth(D),L=D)}function X(D,ft,pt){D?(Nt(s.POLYGON_OFFSET_FILL),(M!==ft||I!==pt)&&(s.polygonOffset(ft,pt),M=ft,I=pt)):Lt(s.POLYGON_OFFSET_FILL)}function rt(D){D?Nt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function st(D){D===void 0&&(D=s.TEXTURE0+N-1),Y!==D&&(s.activeTexture(D),Y=D)}function at(D,ft,pt){pt===void 0&&(Y===null?pt=s.TEXTURE0+N-1:pt=Y);let kt=et[pt];kt===void 0&&(kt={type:void 0,texture:void 0},et[pt]=kt),(kt.type!==D||kt.texture!==ft)&&(Y!==pt&&(s.activeTexture(pt),Y=pt),s.bindTexture(D,ft||Dt[D]),kt.type=D,kt.texture=ft)}function wt(){let D=et[Y];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function mt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Gt(D){ut.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ut.copy(D))}function oe(D){vt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),vt.copy(D))}function we(D,ft){let pt=u.get(ft);pt===void 0&&(pt=new WeakMap,u.set(ft,pt));let kt=pt.get(D);kt===void 0&&(kt=s.getUniformBlockIndex(ft,D.name),pt.set(D,kt))}function $t(D,ft){let kt=u.get(ft).get(D);h.get(ft)!==kt&&(s.uniformBlockBinding(ft,kt,D.__bindingPointIndex),h.set(ft,kt))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},Y=null,et={},p={},f=new WeakMap,x=[],g=null,m=!1,y=null,v=null,b=null,T=null,E=null,R=null,U=null,_=new it(0,0,0),w=0,F=!1,V=null,Z=null,L=null,M=null,I=null,ut.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Nt,disable:Lt,bindFramebuffer:ie,drawBuffers:G,useProgram:rn,setBlending:Et,setMaterial:_e,setFlipSided:Xt,setCullFace:P,setLineWidth:S,setPolygonOffset:X,setScissorTest:rt,activeTexture:st,bindTexture:at,unbindTexture:wt,compressedTexImage2D:mt,compressedTexImage3D:_t,texImage2D:At,texImage3D:Mt,updateUBOMapping:we,uniformBlockBinding:$t,texStorage2D:Jt,texStorage3D:zt,texSubImage2D:It,texSubImage3D:qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:le,scissor:Gt,viewport:oe,reset:lt}}function Iv(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,S){return p?new OffscreenCanvas(P,S):Wa("canvas")}function x(P,S,X,rt){let st=1;if((P.width>rt||P.height>rt)&&(st=rt/Math.max(P.width,P.height)),st<1||S===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let at=S?Ga:Math.floor,wt=at(st*P.width),mt=at(st*P.height);u===void 0&&(u=f(wt,mt));let _t=X?f(wt,mt):u;return _t.width=wt,_t.height=mt,_t.getContext("2d").drawImage(P,0,0,wt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+wt+"x"+mt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function g(P){return Wl(P.width)&&Wl(P.height)}function m(P){return o?!1:P.wrapS!==bn||P.wrapT!==bn||P.minFilter!==qe&&P.minFilter!==Ye}function y(P,S){return P.generateMipmaps&&S&&P.minFilter!==qe&&P.minFilter!==Ye}function v(P){s.generateMipmap(P)}function b(P,S,X,rt,st=!1){if(o===!1)return S;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=S;if(S===s.RED&&(X===s.FLOAT&&(at=s.R32F),X===s.HALF_FLOAT&&(at=s.R16F),X===s.UNSIGNED_BYTE&&(at=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.R8UI),X===s.UNSIGNED_SHORT&&(at=s.R16UI),X===s.UNSIGNED_INT&&(at=s.R32UI),X===s.BYTE&&(at=s.R8I),X===s.SHORT&&(at=s.R16I),X===s.INT&&(at=s.R32I)),S===s.RG&&(X===s.FLOAT&&(at=s.RG32F),X===s.HALF_FLOAT&&(at=s.RG16F),X===s.UNSIGNED_BYTE&&(at=s.RG8)),S===s.RGBA){let wt=st?Fa:re.getTransfer(rt);X===s.FLOAT&&(at=s.RGBA32F),X===s.HALF_FLOAT&&(at=s.RGBA16F),X===s.UNSIGNED_BYTE&&(at=wt===ue?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function T(P,S,X){return y(P,X)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==Ye?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){return P===qe||P===bh||P===al?s.NEAREST:s.LINEAR}function R(P){let S=P.target;S.removeEventListener("dispose",R),_(S),S.isVideoTexture&&h.delete(S)}function U(P){let S=P.target;S.removeEventListener("dispose",U),F(S)}function _(P){let S=n.get(P);if(S.__webglInit===void 0)return;let X=P.source,rt=d.get(X);if(rt){let st=rt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(P),Object.keys(rt).length===0&&d.delete(X)}n.remove(P)}function w(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let X=P.source,rt=d.get(X);delete rt[S.__cacheKey],a.memory.textures--}function F(P){let S=P.texture,X=n.get(P),rt=n.get(S);if(rt.__webglTexture!==void 0&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(X.__webglFramebuffer[st]))for(let at=0;at<X.__webglFramebuffer[st].length;at++)s.deleteFramebuffer(X.__webglFramebuffer[st][at]);else s.deleteFramebuffer(X.__webglFramebuffer[st]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[st])}else{if(Array.isArray(X.__webglFramebuffer))for(let st=0;st<X.__webglFramebuffer.length;st++)s.deleteFramebuffer(X.__webglFramebuffer[st]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let st=0;st<X.__webglColorRenderbuffer.length;st++)X.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[st]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let st=0,at=S.length;st<at;st++){let wt=n.get(S[st]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(S[st])}n.remove(S),n.remove(P)}let V=0;function Z(){V=0}function L(){let P=V;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),V+=1,P}function M(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function I(P,S){let X=n.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(X,P,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function N(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){ut(X,P,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function z(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){ut(X,P,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function B(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){vt(X,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let H={[Hl]:s.REPEAT,[bn]:s.CLAMP_TO_EDGE,[Vl]:s.MIRRORED_REPEAT},Y={[qe]:s.NEAREST,[bh]:s.NEAREST_MIPMAP_NEAREST,[al]:s.NEAREST_MIPMAP_LINEAR,[Ye]:s.LINEAR,[up]:s.LINEAR_MIPMAP_NEAREST,[Nr]:s.LINEAR_MIPMAP_LINEAR},et={[_p]:s.NEVER,[Ap]:s.ALWAYS,[Mp]:s.LESS,[ad]:s.LEQUAL,[Sp]:s.EQUAL,[Tp]:s.GEQUAL,[Ep]:s.GREATER,[wp]:s.NOTEQUAL};function j(P,S,X){if(X?(s.texParameteri(P,s.TEXTURE_WRAP_S,H[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,H[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,H[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Y[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Y[S.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==bn||S.wrapT!==bn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,E(S.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,E(S.minFilter)),S.minFilter!==qe&&S.minFilter!==Ye&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===qe||S.minFilter!==al&&S.minFilter!==Nr||S.type===Fi&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===un&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function J(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));let rt=S.source,st=d.get(rt);st===void 0&&(st={},d.set(rt,st));let at=M(S);if(at!==P.__cacheKey){st[at]===void 0&&(st[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[at].usedTimes++;let wt=st[P.__cacheKey];wt!==void 0&&(st[P.__cacheKey].usedTimes--,wt.usedTimes===0&&w(S)),P.__cacheKey=at,P.__webglTexture=st[at].texture}return X}function ut(P,S,X){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);let st=J(P,S),at=S.source;e.bindTexture(rt,P.__webglTexture,s.TEXTURE0+X);let wt=n.get(at);if(at.version!==wt.__version||st===!0){e.activeTexture(s.TEXTURE0+X);let mt=re.getPrimaries(re.workingColorSpace),_t=S.colorSpace===Ln?null:re.getPrimaries(S.colorSpace),It=S.colorSpace===Ln||mt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let qt=m(S)&&g(S.image)===!1,nt=x(S.image,qt,!1,i.maxTextureSize);nt=Xt(S,nt);let le=g(nt)||o,Jt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),At=b(S.internalFormat,Jt,zt,S.colorSpace,S.isVideoTexture);j(rt,S,le);let Mt,Gt=S.mipmaps,oe=o&&S.isVideoTexture!==!0&&At!==ed,we=wt.__version===void 0||st===!0,$t=T(S,nt,le);if(S.isDepthTexture)At=s.DEPTH_COMPONENT,o?S.type===Fi?At=s.DEPTH_COMPONENT32F:S.type===zi?At=s.DEPTH_COMPONENT24:S.type===hs?At=s.DEPTH24_STENCIL8:At=s.DEPTH_COMPONENT16:S.type===Fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===us&&At===s.DEPTH_COMPONENT&&S.type!==Rc&&S.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=zi,zt=r.convert(S.type)),S.format===Zs&&At===s.DEPTH_COMPONENT&&(At=s.DEPTH_STENCIL,S.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=hs,zt=r.convert(S.type))),we&&(oe?e.texStorage2D(s.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,At,nt.width,nt.height,0,Jt,zt,null));else if(S.isDataTexture)if(Gt.length>0&&le){oe&&we&&e.texStorage2D(s.TEXTURE_2D,$t,At,Gt[0].width,Gt[0].height);for(let lt=0,D=Gt.length;lt<D;lt++)Mt=Gt[lt],oe?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,Jt,zt,Mt.data):e.texImage2D(s.TEXTURE_2D,lt,At,Mt.width,Mt.height,0,Jt,zt,Mt.data);S.generateMipmaps=!1}else oe?(we&&e.texStorage2D(s.TEXTURE_2D,$t,At,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,Jt,zt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,At,nt.width,nt.height,0,Jt,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,At,Gt[0].width,Gt[0].height,nt.depth);for(let lt=0,D=Gt.length;lt<D;lt++)Mt=Gt[lt],S.format!==Fn?Jt!==null?oe?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,nt.depth,Jt,Mt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,At,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Mt.width,Mt.height,nt.depth,Jt,zt,Mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,At,Mt.width,Mt.height,nt.depth,0,Jt,zt,Mt.data)}else{oe&&we&&e.texStorage2D(s.TEXTURE_2D,$t,At,Gt[0].width,Gt[0].height);for(let lt=0,D=Gt.length;lt<D;lt++)Mt=Gt[lt],S.format!==Fn?Jt!==null?oe?e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,Jt,Mt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,At,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Mt.width,Mt.height,Jt,zt,Mt.data):e.texImage2D(s.TEXTURE_2D,lt,At,Mt.width,Mt.height,0,Jt,zt,Mt.data)}else if(S.isDataArrayTexture)oe?(we&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,At,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isData3DTexture)oe?(we&&e.texStorage3D(s.TEXTURE_3D,$t,At,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isFramebufferTexture){if(we)if(oe)e.texStorage2D(s.TEXTURE_2D,$t,At,nt.width,nt.height);else{let lt=nt.width,D=nt.height;for(let ft=0;ft<$t;ft++)e.texImage2D(s.TEXTURE_2D,ft,At,lt,D,0,Jt,zt,null),lt>>=1,D>>=1}}else if(Gt.length>0&&le){oe&&we&&e.texStorage2D(s.TEXTURE_2D,$t,At,Gt[0].width,Gt[0].height);for(let lt=0,D=Gt.length;lt<D;lt++)Mt=Gt[lt],oe?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Jt,zt,Mt):e.texImage2D(s.TEXTURE_2D,lt,At,Jt,zt,Mt);S.generateMipmaps=!1}else oe?(we&&e.texStorage2D(s.TEXTURE_2D,$t,At,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Jt,zt,nt)):e.texImage2D(s.TEXTURE_2D,0,At,Jt,zt,nt);y(S,le)&&v(rt),wt.__version=at.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function vt(P,S,X){if(S.image.length!==6)return;let rt=J(P,S),st=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);let at=n.get(st);if(st.version!==at.__version||rt===!0){e.activeTexture(s.TEXTURE0+X);let wt=re.getPrimaries(re.workingColorSpace),mt=S.colorSpace===Ln?null:re.getPrimaries(S.colorSpace),_t=S.colorSpace===Ln||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,qt=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let lt=0;lt<6;lt++)!It&&!qt?nt[lt]=x(S.image[lt],!1,!0,i.maxCubemapSize):nt[lt]=qt?S.image[lt].image:S.image[lt],nt[lt]=Xt(S,nt[lt]);let le=nt[0],Jt=g(le)||o,zt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Mt=b(S.internalFormat,zt,At,S.colorSpace),Gt=o&&S.isVideoTexture!==!0,oe=at.__version===void 0||rt===!0,we=T(S,le,Jt);j(s.TEXTURE_CUBE_MAP,S,Jt);let $t;if(It){Gt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,we,Mt,le.width,le.height);for(let lt=0;lt<6;lt++){$t=nt[lt].mipmaps;for(let D=0;D<$t.length;D++){let ft=$t[D];S.format!==Fn?zt!==null?Gt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D,Mt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D,0,0,ft.width,ft.height,zt,At,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D,Mt,ft.width,ft.height,0,zt,At,ft.data)}}}else{$t=S.mipmaps,Gt&&oe&&($t.length>0&&we++,e.texStorage2D(s.TEXTURE_CUBE_MAP,we,Mt,nt[0].width,nt[0].height));for(let lt=0;lt<6;lt++)if(qt){Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,nt[lt].width,nt[lt].height,zt,At,nt[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Mt,nt[lt].width,nt[lt].height,0,zt,At,nt[lt].data);for(let D=0;D<$t.length;D++){let pt=$t[D].image[lt].image;Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D+1,0,0,pt.width,pt.height,zt,At,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D+1,Mt,pt.width,pt.height,0,zt,At,pt.data)}}else{Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,zt,At,nt[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Mt,zt,At,nt[lt]);for(let D=0;D<$t.length;D++){let ft=$t[D];Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D+1,0,0,zt,At,ft.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,D+1,Mt,zt,At,ft.image[lt])}}}y(S,Jt)&&v(s.TEXTURE_CUBE_MAP),at.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yt(P,S,X,rt,st,at){let wt=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),_t=b(X.internalFormat,wt,mt,X.colorSpace);if(!n.get(S).__hasExternalTextures){let qt=Math.max(1,S.width>>at),nt=Math.max(1,S.height>>at);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,at,_t,qt,nt,S.depth,0,wt,mt,null):e.texImage2D(st,at,_t,qt,nt,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Et(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,st,n.get(X).__webglTexture,0,Ft(S)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,st,n.get(X).__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(P,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer&&!S.stencilBuffer){let rt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Et(S)){let st=S.depthTexture;st&&st.isDepthTexture&&(st.type===Fi?rt=s.DEPTH_COMPONENT32F:st.type===zi&&(rt=s.DEPTH_COMPONENT24));let at=Ft(S);Et(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,rt,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,at,rt,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(S.depthBuffer&&S.stencilBuffer){let rt=Ft(S);X&&Et(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):Et(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{let rt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let st=0;st<rt.length;st++){let at=rt[st],wt=r.convert(at.format,at.colorSpace),mt=r.convert(at.type),_t=b(at.internalFormat,wt,mt,at.colorSpace),It=Ft(S);X&&Et(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,_t,S.width,S.height):Et(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,_t,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,_t,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);let rt=n.get(S.depthTexture).__webglTexture,st=Ft(S);if(S.depthTexture.format===us)Et(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Zs)Et(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(P){let S=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,P)}else if(X){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]=s.createRenderbuffer(),Dt(S.__webglDepthbuffer[rt],P,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Dt(S.__webglDepthbuffer,P,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(P,S,X){let rt=n.get(P);S!==void 0&&yt(rt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Lt(P)}function G(P){let S=P.texture,X=n.get(P),rt=n.get(S);P.addEventListener("dispose",U),P.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,a.memory.textures++);let st=P.isWebGLCubeRenderTarget===!0,at=P.isWebGLMultipleRenderTargets===!0,wt=g(P)||o;if(st){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let _t=0;_t<S.mipmaps.length;_t++)X.__webglFramebuffer[mt][_t]=s.createFramebuffer()}else X.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)X.__webglFramebuffer[mt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(at)if(i.drawBuffers){let mt=P.texture;for(let _t=0,It=mt.length;_t<It;_t++){let qt=n.get(mt[_t]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Et(P)===!1){let mt=at?S:[S];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<mt.length;_t++){let It=mt[_t];X.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);let qt=r.convert(It.format,It.colorSpace),nt=r.convert(It.type),le=b(It.internalFormat,qt,nt,It.colorSpace,P.isXRRenderTarget===!0),Jt=Ft(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,le,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),j(s.TEXTURE_CUBE_MAP,S,wt);for(let mt=0;mt<6;mt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)yt(X.__webglFramebuffer[mt][_t],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,_t);else yt(X.__webglFramebuffer[mt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);y(S,wt)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let mt=P.texture;for(let _t=0,It=mt.length;_t<It;_t++){let qt=mt[_t],nt=n.get(qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),j(s.TEXTURE_2D,qt,wt),yt(X.__webglFramebuffer,P,qt,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),y(qt,wt)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?mt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(mt,rt.__webglTexture),j(mt,S,wt),o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)yt(X.__webglFramebuffer[_t],P,S,s.COLOR_ATTACHMENT0,mt,_t);else yt(X.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,mt,0);y(S,wt)&&v(mt),e.unbindTexture()}P.depthBuffer&&Lt(P)}function rn(P){let S=g(P)||o,X=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let rt=0,st=X.length;rt<st;rt++){let at=X[rt];if(y(at,S)){let wt=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,mt=n.get(at).__webglTexture;e.bindTexture(wt,mt),v(wt),e.unbindTexture()}}}function Rt(P){if(o&&P.samples>0&&Et(P)===!1){let S=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],X=P.width,rt=P.height,st=s.COLOR_BUFFER_BIT,at=[],wt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=n.get(P),_t=P.isWebGLMultipleRenderTargets===!0;if(_t)for(let It=0;It<S.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let It=0;It<S.length;It++){at.push(s.COLOR_ATTACHMENT0+It),P.depthBuffer&&at.push(wt);let qt=mt.__ignoreDepthValues!==void 0?mt.__ignoreDepthValues:!1;if(qt===!1&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),_t&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,mt.__webglColorRenderbuffer[It]),qt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[wt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[wt])),_t){let nt=n.get(S[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,X,rt,0,0,X,rt,st,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let It=0;It<S.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,mt.__webglColorRenderbuffer[It]);let qt=n.get(S[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}}function Ft(P){return Math.min(i.maxSamples,P.samples)}function Et(P){let S=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Xt(P,S){let X=P.colorSpace,rt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Gl||X!==bi&&X!==Ln&&(re.getTransfer(X)===ue?o===!1?t.has("EXT_sRGB")===!0&&rt===Fn?(P.format=Gl,P.minFilter=Ye,P.generateMipmaps=!1):S=Xa.sRGBToLinear(S):(rt!==Fn||st!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}this.allocateTextureUnit=L,this.resetTextureUnits=Z,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=ie,this.setupRenderTarget=G,this.updateRenderTargetMipmap=rn,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Et}function Lv(s,t,e){let n=e.isWebGL2;function i(r,a=Ln){let o,l=re.getTransfer(a);if(r===Qn)return s.UNSIGNED_BYTE;if(r===Ku)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Zu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dp)return s.BYTE;if(r===fp)return s.SHORT;if(r===Rc)return s.UNSIGNED_SHORT;if(r===$u)return s.INT;if(r===zi)return s.UNSIGNED_INT;if(r===Fi)return s.FLOAT;if(r===un)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===pp)return s.ALPHA;if(r===Fn)return s.RGBA;if(r===mp)return s.LUMINANCE;if(r===gp)return s.LUMINANCE_ALPHA;if(r===us)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===Gl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Xr)return s.RED;if(r===Ju)return s.RED_INTEGER;if(r===xp)return s.RG;if(r===Qu)return s.RG_INTEGER;if(r===td)return s.RGBA_INTEGER;if(r===ol||r===ll||r===cl||r===hl)if(l===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ol)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ol)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ll)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_h||r===Mh||r===Sh||r===Eh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===_h)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Eh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ed)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===wh||r===Th)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===wh)return l===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Th)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ah||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh||r===kh||r===Dh||r===Uh||r===Nh||r===zh||r===Fh||r===Oh||r===Bh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ah)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ch)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ph)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ih)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===zh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Fh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Oh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return l===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ul||r===Hh||r===Vh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ul)return l===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vp||r===Gh||r===Wh||r===Xh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ul)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hs?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var nc=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oi=class extends se{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ic=class extends Gi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=e.getContextAttributes(),g=null,m=null,y=[],v=[],b=new xt,T=null,E=new hn;E.layers.enable(1),E.viewport=new We;let R=new hn;R.layers.enable(2),R.viewport=new We;let U=[E,R],_=new nc;_.layers.enable(1),_.layers.enable(2);let w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=y[j];return J===void 0&&(J=new Ur,y[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=y[j];return J===void 0&&(J=new Ur,y[j]=J),J.getGripSpace()},this.getHand=function(j){let J=y[j];return J===void 0&&(J=new Ur,y[j]=J),J.getHandSpace()};function V(j){let J=v.indexOf(j.inputSource);if(J===-1)return;let ut=y[J];ut!==void 0&&(ut.update(j.inputSource,j.frame,c||a),ut.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",L);for(let j=0;j<y.length;j++){let J=v[j];J!==null&&(v[j]=null,y[j].disconnect(J))}w=null,F=null,t.setRenderTarget(g),p=null,d=null,u=null,i=null,m=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new je(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let J=null,ut=null,vt=null;x.depth&&(vt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?Zs:us,ut=x.stencil?hs:zi);let yt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new je(d.textureWidth,d.textureHeight,{format:Fn,type:Qn,depthTexture:new Qa(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Dt=t.properties.get(m);Dt.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(j){for(let J=0;J<j.removed.length;J++){let ut=j.removed[J],vt=v.indexOf(ut);vt>=0&&(v[vt]=null,y[vt].disconnect(ut))}for(let J=0;J<j.added.length;J++){let ut=j.added[J],vt=v.indexOf(ut);if(vt===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=v.length){v.push(ut),vt=Dt;break}else if(v[Dt]===null){v[Dt]=ut,vt=Dt;break}if(vt===-1)break}let yt=y[vt];yt&&yt.connect(ut)}}let M=new k,I=new k;function N(j,J,ut){M.setFromMatrixPosition(J.matrixWorld),I.setFromMatrixPosition(ut.matrixWorld);let vt=M.distanceTo(I),yt=J.projectionMatrix.elements,Dt=ut.projectionMatrix.elements,Nt=yt[14]/(yt[10]-1),Lt=yt[14]/(yt[10]+1),ie=(yt[9]+1)/yt[5],G=(yt[9]-1)/yt[5],rn=(yt[8]-1)/yt[0],Rt=(Dt[8]+1)/Dt[0],Ft=Nt*rn,Et=Nt*Rt,_e=vt/(-rn+Rt),Xt=_e*-rn;J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Xt),j.translateZ(_e),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let P=Nt+_e,S=Lt+_e,X=Ft-Xt,rt=Et+(vt-Xt),st=ie*Lt/S*P,at=G*Lt/S*P;j.projectionMatrix.makePerspective(X,rt,st,at,P,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function z(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;_.near=R.near=E.near=j.near,_.far=R.far=E.far=j.far,(w!==_.near||F!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,F=_.far);let J=j.parent,ut=_.cameras;z(_,J);for(let vt=0;vt<ut.length;vt++)z(ut[vt],J);ut.length===2?N(_,E,R):_.projectionMatrix.copy(E.projectionMatrix),B(j,_,J)};function B(j,J,ut){ut===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(ut.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)};let H=null;function Y(j,J){if(h=J.getViewerPose(c||a),f=J,h!==null){let ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(m,p.framebuffer),t.setRenderTarget(m));let vt=!1;ut.length!==_.cameras.length&&(_.cameras.length=0,vt=!0);for(let yt=0;yt<ut.length;yt++){let Dt=ut[yt],Nt=null;if(p!==null)Nt=p.getViewport(Dt);else{let ie=u.getViewSubImage(d,Dt);Nt=ie.viewport,yt===0&&(t.setRenderTargetTextures(m,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(m))}let Lt=U[yt];Lt===void 0&&(Lt=new hn,Lt.layers.enable(yt),Lt.viewport=new We,U[yt]=Lt),Lt.matrix.fromArray(Dt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Dt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),yt===0&&(_.matrix.copy(Lt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),vt===!0&&_.cameras.push(Lt)}}for(let ut=0;ut<y.length;ut++){let vt=v[ut],yt=y[ut];vt!==null&&yt!==void 0&&yt.update(vt,J,c||a)}H&&H(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),f=null}let et=new dd;et.setAnimationLoop(Y),this.setAnimationLoop=function(j){H=j},this.dispose=function(){}}};function Dv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ud(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*v,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uv(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function c(y,v){let b=i[y.id];b===void 0&&(f(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(y,T);let E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),T=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],b=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,R=b.length;E<R;E++){let U=Array.isArray(b[E])?b[E]:[b[E]];for(let _=0,w=U.length;_<w;_++){let F=U[_];if(p(F,E,_,T)===!0){let V=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value],L=0;for(let M=0;M<Z.length;M++){let I=Z[M],N=x(I);typeof I=="number"||typeof I=="boolean"?(F.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,V+L,F.__data)):I.isMatrix3?(F.__data[0]=I.elements[0],F.__data[1]=I.elements[1],F.__data[2]=I.elements[2],F.__data[3]=0,F.__data[4]=I.elements[3],F.__data[5]=I.elements[4],F.__data[6]=I.elements[5],F.__data[7]=0,F.__data[8]=I.elements[6],F.__data[9]=I.elements[7],F.__data[10]=I.elements[8],F.__data[11]=0):(I.toArray(F.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,v,b,T){let E=y.value,R=v+"_"+b;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let U=T[R];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return T[R]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function f(y){let v=y.uniforms,b=0,T=16;for(let R=0,U=v.length;R<U;R++){let _=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,F=_.length;w<F;w++){let V=_[w],Z=Array.isArray(V.value)?V.value:[V.value];for(let L=0,M=Z.length;L<M;L++){let I=Z[L],N=x(I),z=b%T;z!==0&&T-z<N.boundary&&(b+=T-z),V.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=N.storage}}}let E=b%T;return E>0&&(b+=T-E),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Br=class{constructor(t={}){let{canvas:e=Vp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),f=new Int32Array(4),x=null,g=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this._useLegacyLights=!1,this.toneMapping=Hi,this.toneMappingExposure=1;let v=this,b=!1,T=0,E=0,R=null,U=-1,_=null,w=new We,F=new We,V=null,Z=new it(0),L=0,M=e.width,I=e.height,N=1,z=null,B=null,H=new We(0,0,M,I),Y=new We(0,0,M,I),et=!1,j=new Or,J=!1,ut=!1,vt=null,yt=new te,Dt=new xt,Nt=new k,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return R===null?N:1}let G=n;function rn(A,O){for(let q=0;q<A.length;q++){let $=A[q],W=e.getContext($,O);if(W!==null)return W}return null}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",ft,!1),G===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),G=rn(O,A),G===null)throw rn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Rt,Ft,Et,_e,Xt,P,S,X,rt,st,at,wt,mt,_t,It,qt,nt,le,Jt,zt,At,Mt,Gt,oe;function we(){Rt=new tx(G),Ft=new jg(G,Rt,t),Rt.init(Ft),Mt=new Lv(G,Rt,Ft),Et=new Pv(G,Rt,Ft),_e=new ix(G),Xt=new vv,P=new Iv(G,Rt,Et,Xt,Ft,Mt,_e),S=new Kg(v),X=new Qg(v),rt=new um(G,Ft),Gt=new qg(G,Rt,rt,Ft),st=new ex(G,rt,_e,Gt),at=new ox(G,st,rt,_e),Jt=new ax(G,Ft,P),qt=new $g(Xt),wt=new xv(v,S,X,Rt,Ft,Gt,qt),mt=new Dv(v,Xt),_t=new bv,It=new Tv(Rt,Ft),le=new Xg(v,S,X,Et,at,d,l),nt=new Cv(v,at,Ft),oe=new Uv(G,_e,Ft,Et),zt=new Yg(G,Rt,_e,Ft),At=new nx(G,Rt,_e,Ft),_e.programs=wt.programs,v.capabilities=Ft,v.extensions=Rt,v.properties=Xt,v.renderLists=_t,v.shadowMap=nt,v.state=Et,v.info=_e}we();let $t=new ic(v,G);this.xr=$t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(M,I,!1))},this.getSize=function(A){return A.set(M,I)},this.setSize=function(A,O,q=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=A,I=O,e.width=Math.floor(A*N),e.height=Math.floor(O*N),q===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(M*N,I*N).floor()},this.setDrawingBufferSize=function(A,O,q){M=A,I=O,N=q,e.width=Math.floor(A*q),e.height=Math.floor(O*q),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(H)},this.setViewport=function(A,O,q,$){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,O,q,$),Et.viewport(w.copy(H).multiplyScalar(N).floor())},this.getScissor=function(A){return A.copy(Y)},this.setScissor=function(A,O,q,$){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,O,q,$),Et.scissor(F.copy(Y).multiplyScalar(N).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(A){Et.setScissorTest(et=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){B=A},this.getClearColor=function(A){return A.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(A=!0,O=!0,q=!0){let $=0;if(A){let W=!1;if(R!==null){let gt=R.texture.format;W=gt===td||gt===Qu||gt===Ju}if(W){let gt=R.texture.type,Tt=gt===Qn||gt===zi||gt===Rc||gt===hs||gt===Ku||gt===Zu,Pt=le.getClearColor(),Ut=le.getClearAlpha(),Yt=Pt.r,Ot=Pt.g,Ht=Pt.b;Tt?(p[0]=Yt,p[1]=Ot,p[2]=Ht,p[3]=Ut,G.clearBufferuiv(G.COLOR,0,p)):(f[0]=Yt,f[1]=Ot,f[2]=Ht,f[3]=Ut,G.clearBufferiv(G.COLOR,0,f))}else $|=G.COLOR_BUFFER_BIT}O&&($|=G.DEPTH_BUFFER_BIT),q&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),It.dispose(),Xt.dispose(),S.dispose(),X.dispose(),at.dispose(),Gt.dispose(),oe.dispose(),wt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",an),$t.removeEventListener("sessionend",me),vt&&(vt.dispose(),vt=null),on.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=_e.autoReset,O=nt.enabled,q=nt.autoUpdate,$=nt.needsUpdate,W=nt.type;we(),_e.autoReset=A,nt.enabled=O,nt.autoUpdate=q,nt.needsUpdate=$,nt.type=W}function ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let O=A.target;O.removeEventListener("dispose",pt),kt(O)}function kt(A){Ct(A),Xt.remove(A)}function Ct(A){let O=Xt.get(A).programs;O!==void 0&&(O.forEach(function(q){wt.releaseProgram(q)}),A.isShaderMaterial&&wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,$,W,gt){O===null&&(O=Lt);let Tt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=Df(A,O,q,$,W);Et.setMaterial($,Tt);let Ut=q.index,Yt=1;if($.wireframe===!0){if(Ut=st.getWireframeAttribute(q),Ut===void 0)return;Yt=2}let Ot=q.drawRange,Ht=q.attributes.position,Re=Ot.start*Yt,xn=(Ot.start+Ot.count)*Yt;gt!==null&&(Re=Math.max(Re,gt.start*Yt),xn=Math.min(xn,(gt.start+gt.count)*Yt)),Ut!==null?(Re=Math.max(Re,0),xn=Math.min(xn,Ut.count)):Ht!=null&&(Re=Math.max(Re,0),xn=Math.min(xn,Ht.count));let Ve=xn-Re;if(Ve<0||Ve===1/0)return;Gt.setup(W,$,Pt,q,Ut);let hi,Me=zt;if(Ut!==null&&(hi=rt.get(Ut),Me=At,Me.setIndex(hi)),W.isMesh)$.wireframe===!0?(Et.setLineWidth($.wireframeLinewidth*ie()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(W.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),Et.setLineWidth(Kt*ie()),W.isLineSegments?Me.setMode(G.LINES):W.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else W.isPoints?Me.setMode(G.POINTS):W.isSprite&&Me.setMode(G.TRIANGLES);if(W.isBatchedMesh)Me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Me.renderInstances(Re,Ve,W.count);else if(q.isInstancedBufferGeometry){let Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,nl=Math.min(q.instanceCount,Kt);Me.renderInstances(Re,Ve,nl)}else Me.render(Re,Ve)};function fe(A,O,q){A.transparent===!0&&A.side===In&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,oa(A,O,q),A.side=Vi,A.needsUpdate=!0,oa(A,O,q),A.side=In):oa(A,O,q)}this.compile=function(A,O,q=null){q===null&&(q=A),g=It.get(q),g.init(),y.push(g),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),A!==q&&A.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights(v._useLegacyLights);let $=new Set;return A.traverse(function(W){let gt=W.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){let Pt=gt[Tt];fe(Pt,q,W),$.add(Pt)}else fe(gt,q,W),$.add(gt)}),y.pop(),g=null,$},this.compileAsync=function(A,O,q=null){let $=this.compile(A,O,q);return new Promise(W=>{function gt(){if($.forEach(function(Tt){Xt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){W(A);return}setTimeout(gt,10)}Rt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let pe=null;function He(A){pe&&pe(A)}function an(){on.stop()}function me(){on.start()}let on=new dd;on.setAnimationLoop(He),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(A){pe=A,$t.setAnimationLoop(A),A===null?on.stop():on.start()},$t.addEventListener("sessionstart",an),$t.addEventListener("sessionend",me),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(O),O=$t.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,R),g=It.get(A,y.length),g.init(),y.push(g),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(yt),ut=this.localClippingEnabled,J=qt.init(this.clippingPlanes,ut),x=_t.get(A,m.length),x.init(),m.push(x),$n(A,O,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,B),this.info.render.frame++,J===!0&&qt.beginShadows();let q=g.state.shadowsArray;if(nt.render(q,A,O),J===!0&&qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),le.render(x,A),g.setupLights(v._useLegacyLights),O.isArrayCamera){let $=O.cameras;for(let W=0,gt=$.length;W<gt;W++){let Tt=$[W];ch(x,A,Tt,Tt.viewport)}}else ch(x,A,O);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,O),Gt.resetDefaultState(),U=-1,_=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function $n(A,O,q,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){$&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(yt);let Tt=at.update(A),Pt=A.material;Pt.visible&&x.push(A,Tt,Pt,q,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){let Tt=at.update(A),Pt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){let Ut=Tt.groups;for(let Yt=0,Ot=Ut.length;Yt<Ot;Yt++){let Ht=Ut[Yt],Re=Pt[Ht.materialIndex];Re&&Re.visible&&x.push(A,Tt,Re,q,Nt.z,Ht)}}else Pt.visible&&x.push(A,Tt,Pt,q,Nt.z,null)}}let gt=A.children;for(let Tt=0,Pt=gt.length;Tt<Pt;Tt++)$n(gt[Tt],O,q,$)}function ch(A,O,q,$){let W=A.opaque,gt=A.transmissive,Tt=A.transparent;g.setupLightsView(q),J===!0&&qt.setGlobalState(v.clippingPlanes,q),gt.length>0&&kf(W,gt,O,q),$&&Et.viewport(w.copy($)),W.length>0&&aa(W,O,q),gt.length>0&&aa(gt,O,q),Tt.length>0&&aa(Tt,O,q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function kf(A,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let gt=Ft.isWebGL2;vt===null&&(vt=new je(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")?un:Qn,minFilter:Nr,samples:gt?4:0})),v.getDrawingBufferSize(Dt),gt?vt.setSize(Dt.x,Dt.y):vt.setSize(Ga(Dt.x),Ga(Dt.y));let Tt=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(Z),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Pt=v.toneMapping;v.toneMapping=Hi,aa(A,q,$),P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt);let Ut=!1;for(let Yt=0,Ot=O.length;Yt<Ot;Yt++){let Ht=O[Yt],Re=Ht.object,xn=Ht.geometry,Ve=Ht.material,hi=Ht.group;if(Ve.side===In&&Re.layers.test($.layers)){let Me=Ve.side;Ve.side=tn,Ve.needsUpdate=!0,hh(Re,q,$,xn,Ve,hi),Ve.side=Me,Ve.needsUpdate=!0,Ut=!0}}Ut===!0&&(P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt)),v.setRenderTarget(Tt),v.setClearColor(Z,L),v.toneMapping=Pt}function aa(A,O,q){let $=O.isScene===!0?O.overrideMaterial:null;for(let W=0,gt=A.length;W<gt;W++){let Tt=A[W],Pt=Tt.object,Ut=Tt.geometry,Yt=$===null?Tt.material:$,Ot=Tt.group;Pt.layers.test(q.layers)&&hh(Pt,O,q,Ut,Yt,Ot)}}function hh(A,O,q,$,W,gt){A.onBeforeRender(v,O,q,$,W,gt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(v,O,q,$,A,gt),W.transparent===!0&&W.side===In&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,v.renderBufferDirect(q,O,$,W,A,gt),W.side=Vi,W.needsUpdate=!0,v.renderBufferDirect(q,O,$,W,A,gt),W.side=In):v.renderBufferDirect(q,O,$,W,A,gt),A.onAfterRender(v,O,q,$,W,gt)}function oa(A,O,q){O.isScene!==!0&&(O=Lt);let $=Xt.get(A),W=g.state.lights,gt=g.state.shadowsArray,Tt=W.state.version,Pt=wt.getParameters(A,W.state,gt,O,q),Ut=wt.getProgramCacheKey(Pt),Yt=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?X:S).get(A.envMap||$.environment),Yt===void 0&&(A.addEventListener("dispose",pt),Yt=new Map,$.programs=Yt);let Ot=Yt.get(Ut);if(Ot!==void 0){if($.currentProgram===Ot&&$.lightsStateVersion===Tt)return dh(A,Pt),Ot}else Pt.uniforms=wt.getUniforms(A),A.onBuild(q,Pt,v),A.onBeforeCompile(Pt,v),Ot=wt.acquireProgram(Pt,Ut),Yt.set(Ut,Ot),$.uniforms=Pt.uniforms;let Ht=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=qt.uniform),dh(A,Pt),$.needsLights=Nf(A),$.lightsStateVersion=Tt,$.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Ot,$.uniformsList=null,Ot}function uh(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ys.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function dh(A,O){let q=Xt.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Df(A,O,q,$,W){O.isScene!==!0&&(O=Lt),P.resetTextureUnits();let gt=O.fog,Tt=$.isMeshStandardMaterial?O.environment:null,Pt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bi,Ut=($.isMeshStandardMaterial?X:S).get($.envMap||Tt),Yt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ot=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!q.morphAttributes.position,Re=!!q.morphAttributes.normal,xn=!!q.morphAttributes.color,Ve=Hi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ve=v.toneMapping);let hi=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=hi!==void 0?hi.length:0,Kt=Xt.get($),nl=g.state.lights;if(J===!0&&(ut===!0||A!==_)){let Cn=A===_&&$.id===U;qt.setState($,A,Cn)}let Te=!1;$.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==nl.state.version||Kt.outputColorSpace!==Pt||W.isBatchedMesh&&Kt.batching===!1||!W.isBatchedMesh&&Kt.batching===!0||W.isInstancedMesh&&Kt.instancing===!1||!W.isInstancedMesh&&Kt.instancing===!0||W.isSkinnedMesh&&Kt.skinning===!1||!W.isSkinnedMesh&&Kt.skinning===!0||W.isInstancedMesh&&Kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Kt.instancingColor===!1&&W.instanceColor!==null||Kt.envMap!==Ut||$.fog===!0&&Kt.fog!==gt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==qt.numPlanes||Kt.numIntersection!==qt.numIntersection)||Kt.vertexAlphas!==Yt||Kt.vertexTangents!==Ot||Kt.morphTargets!==Ht||Kt.morphNormals!==Re||Kt.morphColors!==xn||Kt.toneMapping!==Ve||Ft.isWebGL2===!0&&Kt.morphTargetsCount!==Me)&&(Te=!0):(Te=!0,Kt.__version=$.version);let es=Kt.currentProgram;Te===!0&&(es=oa($,O,W));let fh=!1,wr=!1,il=!1,Ke=es.getUniforms(),ns=Kt.uniforms;if(Et.useProgram(es.program)&&(fh=!0,wr=!0,il=!0),$.id!==U&&(U=$.id,wr=!0),fh||_!==A){Ke.setValue(G,"projectionMatrix",A.projectionMatrix),Ke.setValue(G,"viewMatrix",A.matrixWorldInverse);let Cn=Ke.map.cameraPosition;Cn!==void 0&&Cn.setValue(G,Nt.setFromMatrixPosition(A.matrixWorld)),Ft.logarithmicDepthBuffer&&Ke.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ke.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,wr=!0,il=!0)}if(W.isSkinnedMesh){Ke.setOptional(G,W,"bindMatrix"),Ke.setOptional(G,W,"bindMatrixInverse");let Cn=W.skeleton;Cn&&(Ft.floatVertexTextures?(Cn.boneTexture===null&&Cn.computeBoneTexture(),Ke.setValue(G,"boneTexture",Cn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ke.setOptional(G,W,"batchingTexture"),Ke.setValue(G,"batchingTexture",W._matricesTexture,P));let sl=q.morphAttributes;if((sl.position!==void 0||sl.normal!==void 0||sl.color!==void 0&&Ft.isWebGL2===!0)&&Jt.update(W,q,es),(wr||Kt.receiveShadow!==W.receiveShadow)&&(Kt.receiveShadow=W.receiveShadow,Ke.setValue(G,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ns.envMap.value=Ut,ns.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),wr&&(Ke.setValue(G,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Uf(ns,il),gt&&$.fog===!0&&mt.refreshFogUniforms(ns,gt),mt.refreshMaterialUniforms(ns,$,N,I,vt),Ys.upload(G,uh(Kt),ns,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ys.upload(G,uh(Kt),ns,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ke.setValue(G,"center",W.center),Ke.setValue(G,"modelViewMatrix",W.modelViewMatrix),Ke.setValue(G,"normalMatrix",W.normalMatrix),Ke.setValue(G,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Cn=$.uniformsGroups;for(let rl=0,zf=Cn.length;rl<zf;rl++)if(Ft.isWebGL2){let ph=Cn[rl];oe.update(ph,es),oe.bind(ph,es)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return es}function Uf(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Nf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,O,q){Xt.get(A.texture).__webglTexture=O,Xt.get(A.depthTexture).__webglTexture=q;let $=Xt.get(A);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,O){let q=Xt.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,q=0){R=A,T=O,E=q;let $=!0,W=null,gt=!1,Tt=!1;if(A){let Ut=Xt.get(A);Ut.__useDefaultFramebuffer!==void 0?(Et.bindFramebuffer(G.FRAMEBUFFER,null),$=!1):Ut.__webglFramebuffer===void 0?P.setupRenderTarget(A):Ut.__hasExternalTextures&&P.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);let Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);let Ot=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?W=Ot[O][q]:W=Ot[O],gt=!0):Ft.isWebGL2&&A.samples>0&&P.useMultisampledRTT(A)===!1?W=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[q]:W=Ot,w.copy(A.viewport),F.copy(A.scissor),V=A.scissorTest}else w.copy(H).multiplyScalar(N).floor(),F.copy(Y).multiplyScalar(N).floor(),V=et;if(Et.bindFramebuffer(G.FRAMEBUFFER,W)&&Ft.drawBuffers&&$&&Et.drawBuffers(A,W),Et.viewport(w),Et.scissor(F),Et.setScissorTest(V),gt){let Ut=Xt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,q)}else if(Tt){let Ut=Xt.get(A.texture),Yt=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.__webglTexture,q||0,Yt)}U=-1},this.readRenderTargetPixels=function(A,O,q,$,W,gt,Tt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Pt=Pt[Tt]),Pt){Et.bindFramebuffer(G.FRAMEBUFFER,Pt);try{let Ut=A.texture,Yt=Ut.format,Ot=Ut.type;if(Yt!==Fn&&Mt.convert(Yt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Ot===un&&(Rt.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&Rt.has("EXT_color_buffer_float"));if(Ot!==Qn&&Mt.convert(Ot)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===Fi&&(Ft.isWebGL2||Rt.has("OES_texture_float")||Rt.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&q>=0&&q<=A.height-W&&G.readPixels(O,q,$,W,Mt.convert(Yt),Mt.convert(Ot),gt)}finally{let Ut=R!==null?Xt.get(R).__webglFramebuffer:null;Et.bindFramebuffer(G.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(A,O,q=0){let $=Math.pow(2,-q),W=Math.floor(O.image.width*$),gt=Math.floor(O.image.height*$);P.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,A.x,A.y,W,gt),Et.unbindTexture()},this.copyTextureToTexture=function(A,O,q,$=0){let W=O.image.width,gt=O.image.height,Tt=Mt.convert(q.format),Pt=Mt.convert(q.type);P.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment),O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,$,A.x,A.y,W,gt,Tt,Pt,O.image.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,$,A.x,A.y,O.mipmaps[0].width,O.mipmaps[0].height,Tt,O.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,$,A.x,A.y,Tt,Pt,O.image),$===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Et.unbindTexture()},this.copyTextureToTexture3D=function(A,O,q,$,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let gt=A.max.x-A.min.x+1,Tt=A.max.y-A.min.y+1,Pt=A.max.z-A.min.z+1,Ut=Mt.convert($.format),Yt=Mt.convert($.type),Ot;if($.isData3DTexture)P.setTexture3D($,0),Ot=G.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)P.setTexture2DArray($,0),Ot=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Ht=G.getParameter(G.UNPACK_ROW_LENGTH),Re=G.getParameter(G.UNPACK_IMAGE_HEIGHT),xn=G.getParameter(G.UNPACK_SKIP_PIXELS),Ve=G.getParameter(G.UNPACK_SKIP_ROWS),hi=G.getParameter(G.UNPACK_SKIP_IMAGES),Me=q.isCompressedTexture?q.mipmaps[W]:q.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Me.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Me.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,A.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,A.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,A.min.z),q.isDataTexture||q.isData3DTexture?G.texSubImage3D(Ot,W,O.x,O.y,O.z,gt,Tt,Pt,Ut,Yt,Me.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Ot,W,O.x,O.y,O.z,gt,Tt,Pt,Ut,Me.data)):G.texSubImage3D(Ot,W,O.x,O.y,O.z,gt,Tt,Pt,Ut,Yt,Me),G.pixelStorei(G.UNPACK_ROW_LENGTH,Ht),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Re),G.pixelStorei(G.UNPACK_SKIP_PIXELS,xn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ve),G.pixelStorei(G.UNPACK_SKIP_IMAGES,hi),W===0&&$.generateMipmaps&&G.generateMipmap(Ot),Et.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){T=0,E=0,R=null,Et.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cc?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ne?ds:nd}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ds?Ne:bi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},sc=class extends Br{};sc.prototype.isWebGL1Renderer=!0;var to=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var eo=class extends se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var nr=class extends _n{constructor(t=null,e=1,n=1,i,r,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new te,Uu=new te,Pa=[],Nu=new _i,Nv=new te,Pr=new Qt,Ir=new On,Ce=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Nu.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Ir.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),t.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),Uu.multiplyMatrices(n,Hs),Pr.matrixWorld=Uu,Pr.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){let l=Pa[a];l.instanceId=r,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Hr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zu=new k,Fu=new k,Ou=new te,Ul=new Js,Ia=new On,rc=class extends se{constructor(t=new ce,e=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)zu.fromBufferAttribute(e,i-1),Fu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zu.distanceTo(Fu);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(i),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;Ou.copy(i).invert(),Ul.copy(t.ray).applyMatrix4(Ou);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new k,h=new k,u=new k,d=new k,p=this.isLineSegments?2:1,f=n.index,g=n.attributes.position;if(f!==null){let m=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let v=m,b=y-1;v<b;v+=p){let T=f.getX(v),E=f.getX(v+1);if(c.fromBufferAttribute(g,T),h.fromBufferAttribute(g,E),Ul.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(d);U<t.near||U>t.far||e.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=m,b=y-1;v<b;v+=p){if(c.fromBufferAttribute(g,v),h.fromBufferAttribute(g,v+1),Ul.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let E=t.ray.origin.distanceTo(d);E<t.near||E>t.far||e.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var no=class extends rc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ac=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bu=new te,oc=new Js,La=new On,ka=new k,io=class extends se{constructor(t=new ce,e=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(i),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Bu.copy(i).invert(),oc.copy(t.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,x=p;f<x;f++){let g=c.getX(f);ka.fromBufferAttribute(u,g),Hu(ka,g,l,i,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,x=p;f<x;f++)ka.fromBufferAttribute(u,f),Hu(ka,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(s,t,e,n,i,r,a){let o=oc.distanceSqToPoint(s);if(o<e){let l=new k;oc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var so=class extends _n{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ir=class s extends ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],g=n/2,m=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(p,2));function y(){let b=new k,T=new k,E=0,R=(e-t)/n;for(let U=0;U<=r;U++){let _=[],w=U/r,F=w*(e-t)+t;for(let V=0;V<=i;V++){let Z=V/i,L=Z*l+o,M=Math.sin(L),I=Math.cos(L);T.x=F*M,T.y=-w*n+g,T.z=F*I,u.push(T.x,T.y,T.z),b.set(M,R,I).normalize(),d.push(b.x,b.y,b.z),p.push(Z,1-w),_.push(f++)}x.push(_)}for(let U=0;U<i;U++)for(let _=0;_<r;_++){let w=x[_][U],F=x[_+1][U],V=x[_+1][U+1],Z=x[_][U+1];h.push(w,F,Z),h.push(F,V,Z),E+=6}c.addGroup(m,E,0),m+=E}function v(b){let T=f,E=new xt,R=new k,U=0,_=b===!0?t:e,w=b===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,g*w,0),d.push(0,w,0),p.push(.5,.5),f++;let F=f;for(let V=0;V<=i;V++){let L=V/i*l+o,M=Math.cos(L),I=Math.sin(L);R.x=_*I,R.y=g*w,R.z=_*M,u.push(R.x,R.y,R.z),d.push(0,w,0),E.x=M*.5+.5,E.y=I*.5*w+.5,p.push(E.x,E.y),f++}for(let V=0;V<i;V++){let Z=T+V,L=F+V;b===!0?h.push(L,L+1,Z):h.push(L+1,L,Z),U+=3}c.addGroup(m,U,b===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lc=class s extends ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new k,b=new k,T=new k;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],b),p(e[E+2],T),l(v,b,T,y)}function l(y,v,b,T){let E=T+1,R=[];for(let U=0;U<=E;U++){R[U]=[];let _=y.clone().lerp(b,U/E),w=v.clone().lerp(b,U/E),F=E-U;for(let V=0;V<=F;V++)V===0&&U===E?R[U][V]=_:R[U][V]=_.clone().lerp(w,V/F)}for(let U=0;U<E;U++)for(let _=0;_<2*(E-U)-1;_++){let w=Math.floor(_/2);_%2===0?(d(R[U][w+1]),d(R[U+1][w]),d(R[U][w])):(d(R[U][w+1]),d(R[U+1][w+1]),d(R[U+1][w]))}}function c(y){let v=new k;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new k;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;a.push(b,1-T)}f(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],T=a[y+4],E=Math.max(v,b,T),R=Math.min(v,b,T);E>.9&&R<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,v){let b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function f(){let y=new k,v=new k,b=new k,T=new k,E=new xt,R=new xt,U=new xt;for(let _=0,w=0;_<r.length;_+=9,w+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),E.set(a[w+0],a[w+1]),R.set(a[w+2],a[w+3]),U.set(a[w+4],a[w+5]),T.copy(y).add(v).add(b).divideScalar(3);let F=g(T);x(E,w+0,y,F),x(R,w+2,v,F),x(U,w+4,b,F)}}function x(y,v,b,T){T<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Wi=class s extends lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var wi=class s extends ce{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new k,f=new xt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,v=y,b=y+n+1,T=y+n+2,E=y+1;o.push(v,b,E),o.push(b,T,E)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vr=class s extends ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,d=new k,p=[],f=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+b,1-v),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=h[m][y+1],b=h[m][y],T=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&p.push(v,b,E),(m!==n-1||l<Math.PI)&&p.push(b,T,E)}this.setIndex(p),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ro=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pe=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Da(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function zv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var sr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends sr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case jh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case jh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,g=x*f,m=-d*g+2*d*x-d*f,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*f+1,v=(-1-p)*g+(1.5+p)*x+.5*f,b=p*g-p*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+y*a[c+T]+v*a[l+T]+b*a[u+T];return r}},hc=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},uc=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Da(e,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Da(t.times,Array),values:Da(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&zv(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=za;var ps=class extends Bn{};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Na;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends Bn{};dc.prototype.ValueTypeName="color";var fc=class extends Bn{};fc.prototype.ValueTypeName="number";var pc=class extends sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends Bn{InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.DefaultInterpolation=za;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Bn{};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Na;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Bn{};mc.prototype.ValueTypeName="vector";var gc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Fv=new gc,xc=class{constructor(t){this.manager=t!==void 0?t:Fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=class extends se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},oo=class extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new te,Vu=new k,Gu=new k,vc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yc=class extends vc{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Wu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Wu(){return(typeof performance>"u"?Date:performance).now()}var Lc="\\[\\]\\.:\\/",Ov=new RegExp("["+Lc+"]","g"),kc="[^"+Lc+"]",Bv="[^"+Lc.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",kc),Vv=/(WCOD+)?/.source.replace("WCOD",Bv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Xv=new RegExp("^"+Hv+Vv+Gv+Wv+"$"),qv=["material","materials","bones","map"],bc=class{constructor(t,e,n){let i=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=Xv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=bc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var db=new Float32Array(1);var ar=class{constructor(t,e,n=0,i=1/0){this.ray=new Js(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_c(t[i],this,n,e);return n.sort(Xu),n}};function Xu(s,t){return s.distance-t.distance}function _c(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)_c(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var fo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yv=new er(-1,1,1,-1,0,1),Dc=class extends ce{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},jv=new Dc,qi=class{constructor(t){this._mesh=new Qt(jv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var cr=class extends Mn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xi.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Yr=class extends Mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},po=class extends Mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var mo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cr(fo),this.copyPass.material.blending=Jn,this.clock=new rr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yr!==void 0&&(a instanceof Yr?n=!0:a instanceof po&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var go=class extends Mn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var vd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var hr=class s extends Mn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new it(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,a,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new je(r,a,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new je(r,a,{type:un});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=vd;this.highPassUniforms=Xi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=fo;this.copyUniforms=Xi.clone(h.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:js,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new it,this.oldClearAlpha=1,this.basic=new Le,this.fsQuad=new qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};hr.BlurDirectionX=new xt(1,0);hr.BlurDirectionY=new xt(0,1);var yd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var xo=class extends Mn{constructor(){super();let t=yd;this.uniforms=Xi.clone(t.uniforms),this.material=new ro({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ac&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function xs(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var $v=.5*(Math.sqrt(3)-1),jr=(3-Math.sqrt(3))/6,Uc=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],gs=class{constructor(t=1){this.perm=new Uint8Array(512);let e=xs(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*$v,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*jr,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+jr,d=l-h+jr,p=o-1+2*jr,f=l-1+2*jr,x=i&255,g=r&255,m=this.perm,y=0,v=.5-o*o-l*l;if(v>0){let b=Uc[m[x+m[g]]&7];v*=v,y+=v*v*(b[0]*o+b[1]*l)}if(v=.5-u*u-d*d,v>0){let b=Uc[m[x+c+m[g+h]]&7];v*=v,y+=v*v*(b[0]*u+b[1]*d)}if(v=.5-p*p-f*f,v>0){let b=Uc[m[x+1+m[g+1]]&7];v*=v,y+=v*v*(b[0]*p+b[1]*f)}return 70*y}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},mn=(s,t,e)=>s<t?t:s>e?e:s,Sn=(s,t,e)=>s+(t-s)*e,ge=(s,t,e)=>{let n=mn((e-s)/(t-s),0,1);return n*n*(3-2*n)};var be=(globalThis.__MAP|0)===1?1:0,ei=be?104:80,vo=ei*2,bd=be?98:70,Ti=be?112:95,_d=be?21e3:14e3;var ii=240,en=bd,dn=new gs(7),ur=new gs(19),Md=7,Sd={x:2,z:2};function Kv(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*dn.n2(s*.03,3.1)}var vs={x:34,z:24,r:9};function bt(s,t){let e=Kv(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=ge(112,86,i),a=ge(6,46,n),o=dn.fbm(s*.028+4,t*.028-2,4)*5.2+ur.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(dn.n2(s*.02+9,t*.02+1))),3)*6*ge(-6,-44,t),c=ge(-30,-62,t)*11*(.55+.45*ur.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-Sd.x,(t-Sd.z)*1.15),d=1-ge(24,46,u);h=Sn(h,2.5+.35*ur.n2(s*.08,t*.08),d);let p=Math.hypot(s-vs.x,t-vs.z);h-=4.2*Math.exp(-(p*p)/(vs.r*vs.r*.75))*(1-ge(0,1,0));let f;if(n<0)f=-(.9+mn(-n*.11,0,5.5))+ur.n2(s*.05,t*.05)*.2;else{let x=ge(0,9,n);f=Sn(-.9+n*.16,h,x),n<5.5&&(f=Math.max(f,-.9+n*.22))}return Sn(-4.5,f,r)}function kn(s,t){let n=bt(s+.6,t)-bt(s-.6,t),i=bt(s,t+.6)-bt(s,t-.6);return Math.hypot(n,i)/(2*.6)}var Zv=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];function Yi(s,t){let e=1e9;for(let i of Zv)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,p=t-o,f=mn((h*d+u*p)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*f),t-(o+u*f)))}let n=ur.n2(s*.5,t*.5)*.35;return 1-ge(.9+n,1.9+n,e)}var Hn=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];function si(s){let t=Hn.find(e=>e.id===s);if(!t)throw new Error(s);return t}function dr(s,t,e=0){for(let n of Hn)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}var fr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];function yo(s,t,e=0,n){for(let i of fr){if(n&&i.id!==n)continue;let r=si(i.id),a=s-r.x,o=t-r.z;if(i.r){if(Math.hypot(a,o)<i.r+e)return!0;continue}let l=Math.cos(r.rot),c=Math.sin(r.rot),h=a*l-o*c,u=a*c+o*l;if(Math.abs(h)<i.hw+e&&Math.abs(u-i.cz)<i.hd+e)return!0}return!1}function En(s,t,e=0){return Math.hypot(s-vs.x,t-vs.z)<vs.r+3+e}function Ed(){let s=vo,t=-ei,e=new Uint8Array(s*s);for(let p=0;p<s;p++)for(let f=0;f<s;f++){let x=t+f+.5,g=t+p+.5;e[p*s+f]=bt(x,g)>=.25&&kn(x,g)<=.9&&!En(x,g,-1.5)?1:0}let n=new Uint8Array(s*s),i=Math.floor(4-t),a=[Math.floor(12-t)*s+i];n[a[0]]=1;for(let p=0;p<a.length;p++){let f=a[p],x=f%s,g=f/s|0;for(let m=0;m<4;m++){let y=x+[1,-1,0,0][m],v=g+[0,0,1,-1][m];if(y<0||v<0||y>=s||v>=s)continue;let b=v*s+y;n[b]||!e[b]||(n[b]=1,a.push(b))}}let o=null,l=-1e9,c=ei-18,h=be?80:44,u=be?135:90,d=be?108:62;for(let p=-c;p<=c;p+=3)for(let f=-c;f<=c;f+=3){let x=Math.hypot(f-4,p);if(x<h||x>u)continue;let g=!0,m=0;for(let v=0;v<16&&g;v++)for(let b of[6,12,17]){let T=f+Math.cos(v*.3927)*b,E=p+Math.sin(v*.3927)*b,R=Math.floor(E-t)*s+Math.floor(T-t);if(!e[R]||!n[R]){g=!1;break}m+=kn(T,E)}if(!g||bt(f,p)<1.2)continue;let y=Math.min(x,be?120:70)-m*2-Math.abs(x-d)*.2;y>l&&(l=y,o={x:f,z:p})}return o}var ni=Ed();ni&&Hn.push({id:"enemy",x:ni.x,z:ni.z,rot:0,r:20});function Nc(s){for(let t=0;t<40;t++){let e=s+t*131;dn=new gs(e),ur=new gs(19+(e-7)*13),Md=e;let n=Hn.findIndex(i=>i.id==="enemy");if(n>=0&&Hn.splice(n,1),ni=Ed(),ni)return Hn.push({id:"enemy",x:ni.x,z:ni.z,rot:0,r:20}),e}return Md}var Jv={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},ne=Jv;var pr=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`;var he={time:{value:0},tide:{value:new xt},sunDir:{value:new k(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new xt(.6,.25)}};function wd(s=360){let t=new ke(ii,ii,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new it(ne.grassLush),dry:new it(ne.grassDry),olive:new it(ne.grassOlive),earth:new it(ne.earth),sand:new it(ne.sand),wet:new it(ne.wetSand),rock:new it(ne.rock),rockD:new it(ne.rockDark),path:new it(ne.path)},a=new it,o=new it;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),p=bt(u,d);e.setY(h,p);let f=kn(u,d),x=dn.fbm(u*.045+30,d*.045-10,3)*.5+.5,g=dn.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,ge(.3,.8,g)),a.lerp(r.dry,ge(.45,.78,x)*.62),a.lerp(r.earth,ge(5.5,10,p)*.5);let m=Math.max(ge(.55,1.05,f),ge(10,15,p)*.8);o.copy(r.rock).lerp(r.rockD,mn(dn.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,m);let y=Yi(u,d);a.lerp(r.path,y*.85*(1-m));let v=(1-ge(.55,1.35,p))*ge(-.6,0,p);a.lerp(r.sand,v);let b=1-ge(-.9,.12,p);a.lerp(r.wet,b*.9),En(u,d)&&a.lerp(r.earth,(1-ge(-.3,.8,p))*.6);let T=.88+.12*mn(f*-1.2+1,0,1);a.multiplyScalar(T*(.94+.12*dn.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new Ae(i,3)),t.computeVertexNormals();let l=new Pe({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTide=he.tide,h.uniforms.uTime=he.time,h.uniforms.uCloud=he.cloudAmount,h.uniforms.uWind=he.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec2 uTide; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${pr}`).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 q = vWP.xz;
          float n1 = vnoise(q*2.6), n2 = vnoise(q*0.55+4.0), n3 = vnoise(q*9.0);
          // gr\xE4sets finstruktur: sm\xE5 ljusa och m\xF6rka fl\xE4ckar
          float blades = vnoise(vec2(q.x*14.0, q.y*3.2)) * vnoise(vec2(q.x*3.2+9.0, q.y*14.0));
          vec3 base = diffuseColor.rgb;
          float lum = dot(base, vec3(0.33));
          float grassy = smoothstep(0.18, 0.5, base.g - base.b*0.6);
          base *= 0.86 + 0.28*n1 + 0.08*n3;
          base *= mix(1.0, 0.9 + 0.32*blades, grassy);
          base = mix(base, base*vec3(1.08,1.04,0.9), n2*0.5);
          // Fukt f\xF6ljer strandlinjen. Den synliga f\xF6rvarningen kryper uppf\xF6r stranden.
          float wash = 0.06 * sin(uTime * 1.8 + q.x * 0.6 + n2 * 4.0);
          float heightOverSurf = vWP.y - uTide.x - wash - 0.12 * n1;
          float wetEdge = 1.0 - smoothstep(0.04, 0.48 + uTide.y * 1.1, heightOverSurf);
          float exposed = smoothstep(0.04, 0.28, heightOverSurf);
          base *= mix(vec3(1.0), vec3(0.62, 0.75, 0.82), wetEdge * exposed);
          base += vec3(0.08, 0.13, 0.15) * wetEdge * exposed * n3 * n3;
          diffuseColor.rgb = base;
          // molnskuggor
          float cs = fbm2(q*0.012 + uWind*uTime*0.012);
          float shade = smoothstep(0.52 - uCloud*0.16, 0.7 - uCloud*0.1, cs);
          diffuseColor.rgb *= 1.0 - 0.34*shade;
        }`)};let c=new Qt(t,l);return c.receiveShadow=!0,c}function Td(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*ii,a=(n/(s-1)-.5)*ii;t[n*s+i]=hd.toHalfFloat(bt(r,a))}let e=new nr(t,s,s,Xr,un);return e.minFilter=e.magFilter=Ye,e.wrapS=e.wrapT=bn,e.needsUpdate=!0,e}var $r=[{title:"Ekonomi",effects:["+2 i b\xE4rf\xF6rm\xE5ga","+4 i b\xE4rf\xF6rm\xE5ga totalt"]},{title:"Samh\xE4lle",effects:["+2 folk per hus och snabbare trohet","+4 folk per hus och \xE4nnu snabbare trohet"]},{title:"Anpassning",effects:["10 % billigare Skiften","20 % billigare Skiften totalt"]}],bo=class{constructor(t){this.sim=t;this.levels=[[0,0,0],[0,0,0]]}available(t){return this.sim.skifte.level[t]-this.levels[t].reduce((e,n)=>e+n,0)}choose(t,e){!Number.isInteger(e)||!$r[e]||!this.levels[t]||this.available(t)<1||this.levels[t][e]>=2||(this.levels[t][e]++,this.sim.eco.msg($r[e].title+" \xB7 "+$r[e].effects[this.levels[t][e]-1],t))}};var Kr=null;function zc(){Kr=null}function mr(){if(Kr)return Kr;let s=xs(2025),t=(p,f)=>p+(f-p)*s(),e=p=>p[Math.floor(s()*p.length)],n=[],i=(p,f,x)=>{for(let g of n)if(Math.hypot(g.x-p,g.z-f)<g.r+x)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=_d;for(let p=0;p<h;p++){let f=t(-Ti,Ti),x=t(-Ti,Ti),g=bt(f,x);if(g<.95||g>13||dr(f,x,1.4)||En(f,x,-1)||Yi(f,x)>.12||kn(f,x)>.75)continue;let y=dn.fbm(f*.05+3,x*.05+9,3)*.5+.5,v=Math.hypot(f-2,x-2),b=ge(.5,.72,y)*ge(20,42,v),T=1-ge(1,4.5,g),E=s();if(E<b*.7){let R=s(),U=t(.8,1.35);if(g>5.5||R<.5){let _=1.6*U;i(f,x,_)&&(l.push({x:f,z:x,s:U,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.4*U,a:.4}))}else if(R<.8){let _=1.3*U;i(f,x,_)&&(a.push({x:f,z:x,s:U,rot:t(0,6.28),tint:s(),type:0}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:1.5*U,a:.35}))}else{let _=1.5*U;i(f,x,_)&&(o.push({x:f,z:x,s:U,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.2*U,a:.35}))}}else if(T>.2&&E<.03+T*.04){let R=t(.9,1.3),U=1.6*R;i(f,x,U)&&(l.push({x:f,z:x,s:R,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:U}),r.push({x:f,z:x,r:2.4*R,a:.4}))}else if(v<40&&E>.985&&g<7){let R=t(.8,1.15),U=1.4*R;i(f,x,U)&&(s()<.5?a.push({x:f,z:x,s:R,rot:t(0,6.28),tint:s(),type:0}):o.push({x:f,z:x,s:R,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:U}),r.push({x:f,z:x,r:1.8*R,a:.33}))}else if(E>.9&&y>.4){let R=t(.7,1.4),U=.7*R;i(f,x,U)&&(c.push({x:f,z:x,s:R,rot:t(0,6.28),tint:s(),type:3}),n.push({x:f,z:x,r:U*.7}))}}let u=[];for(let p=0;p<(be?13500:9e3)&&u.length<(be?640:420);p++){let f=t(-Ti-5,Ti+5),x=t(-Ti-5,Ti+5),g=bt(f,x);if(g<-.3||dr(f,x,3.2)||En(f,x,-3))continue;let m=kn(f,x);if(!(m>.5||g>8||g>-.2&&g<1.2&&s()<.05||s()<.01)||Yi(f,x)>.2)continue;let v=(m>.5||g>8)&&s()<.55;u.push({x:f,z:x,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let p of u)p.s>.8&&r.push({x:p.x,z:p.z,r:p.s*1.5,a:.3});let d=[...a,...o,...l].map(p=>({x:p.x,z:p.z,r:1.2*p.s}));return Kr={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Kr}var So=[25,120,45,80,300,150,65,70,65,190,60,110,150],Ad=[3,8,7,9,14,6,8,9,11,8,6,10,9],Qv={5:32},_o=[1.2,1.2,7,1.2,1.4,1.4,1.2,1.2,8.5,1.4,6,1.2,1.2],Rd=[20,20,28,16,20,30,16,18,36,22,22,18,18],Zr=[8,9,11,11,10,8,12,8,11,8,12,9,10],Ai=[[0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0],[0,5,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0],[0,4,0,0,0,0,0,0,0]];for(let s of Ai)for(;s.length<13;)s.push(0);for(;Ai.length<13;)Ai.push(new Array(13).fill(0));Ai[9][6]=6;Ai[10][1]=4;Ai[11][2]=4;Ai[12][5]=5;Ai[12][3]=3;var ji=[1500,250,350,150,800,600,320,380,420],ty=2,Vn=[{name:"Palatsfolket",short:"A",info:"Bofasta: arbetare n\xE4ra Hj\xE4rtat f\xE5r +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. F\xF6rlorar sk\xF6rdebonusen n\xE4r havet st\xE5r h\xF6gt (V\xE5tt).",color:4161488},{name:"St\xE4ppvandrarna",short:"B",info:"Vandrare: L\xE4ger som kan packas, starka Ryttare, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.",color:5941322},{name:"Hamnst\xE4derna",short:"C",info:"Handlare: +14 % sk\xF6rd. Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.",color:10115272},{name:"Havsvandrarna",short:"D",info:"Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).",color:14716973}],Mo=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}grow(t){this.hp=ee(this.hp,t),this.alive=ee(this.alive,t),this.tgt=ee(this.tgt,t,-1),this.tgtB=ee(this.tgtB,t,-1),this.cd=ee(this.cd,t),this.face=ee(this.face,t),this.auto=ee(this.auto,t),this.amove=ee(this.amove,t),this.mvx=ee(this.mvx,t),this.mvz=ee(this.mvz,t)}init(t,e){this.hp[t]=So[e],this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*ot),this.mvz[i]=Math.round(n*ot))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===K.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;if(t.tick%30===0)for(let i of e.buildings){if(i.dead||!i.done||i.kind!==K.tower)continue;let r=-1,a=144;for(let o=0;o<n;o++){if(!this.alive[o]||t.team[o]===i.team)continue;let l=t.x[o]/ot-i.x,c=t.z[o]/ot-i.z,h=l*l+c*c;h<a&&(a=h,r=o)}r>=0&&(this.hp[r]-=9,e.events.push({kind:"shot",unit:-1,node:r,bld:i.id,text:"r"}),this.hp[r]<=0&&(this.kill(r,-1),this.kills[i.team]++))}if(t.tick%20===0)for(let i=0;i<n;i++)this.alive[i]&&t.type[i]===7&&t.tick-t.born[i]>6e3&&this.kill(i,-1);for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/ot,c=t.z[i]/ot;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Zr[r]*Zr[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let p=t.x[d]/ot-l,f=t.z[d]/ot-c,x=p*p+f*f;x<u&&(u=x,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===K.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===0){let d=this.mvx[i]/ot,p=this.mvz[i]/ot;Math.hypot(d-l,p-c)>3.5?t.orderMove([i],d,p):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/ot-l,p=u/ot-c,f=Math.sqrt(d*d+p*p);if(this.face[i]=Math.round(Math.atan2(d,p)*1e3),f<=_o[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=Rd[r];let x=Ad[r]+Ai[r][t.type[a]];this.hp[a]-=x,e.events.push({kind:"shot",unit:i,node:a,text:_o[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&f>Zr[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=_o[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=Rd[r],this.hurtBuilding(o,Qv[r]??Math.max(1,Ad[r]/ty|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:_o[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*ot),t.tz[i]=Math.round(d.z*ot))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}};var Gn=["Mat","Virke","Malm"],fn=0,xr=1,$i=2,nn=3,ey=[14,16,18,20],ny=10,Eo=5,K={hearth:0,house:1,store:2,field:3,barracks:4,tower:5,camp:6,market:7,beacon:8},Ao=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn","L\xE4ger","Marknad","Fyr"],Qr={5:0,6:1,7:2,8:3},wn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,100,60],[0,110,0],[0,120,0],[0,100,40]],wo=[0,500,600,400,1e3,700,600,700,600],gr=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9],[3.6,3.2],[3.8,3],[2.4,2.4]],iy=8,sy=20,ry=150,$e=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150],[0,85,50],[100,40,60],[0,0,40],[45,25,35],[60,20,25],[90,30,60],[0,0,85],[40,40,25]],Jr=[300,400,400,440,800,620,510,220,470,510,540,450,440],Ro=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding","Murbrytare","Ryttare","Hyrling","Stormb\xE4rare","Pansarvakt","Pilryttare","Livvakt","V\xE5gbrytare"],ay=[[0],[],[],[],[1,2,3],[],[0,1,2],[]],oy=[[[4,5],[4,9]],[[4,6],[6,6],[6,10]],[[7,7],[7,11]],[[4,8],[4,12]]],f1=1200*5,ly=[0,10,17,23,28,32,36,40],To=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.cells=new Map;this.occupancy=new Uint16Array(this.sim.grid.n**2);this.startSites=[];this.enemy=null;this.jbld=new Int32Array(this.sim.cap);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}grow(t){this.job=ee(this.job,t),this.jnode=ee(this.jnode,t,-1),this.carry=ee(this.carry,t),this.ctype=ee(this.ctype,t),this.jtimer=ee(this.jtimer,t),this.jtry=ee(this.jtry,t),this.jbld=ee(this.jbld,t)}occupied(t){return this.occupancy[t]>0}occupy(t,e){this.cells.set(t,e);for(let n of e)this.occupancy[n]++,this.sim.grid.blocked[n]=1}setupWorld(t,e){let n=mr(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(f,x)=>(f.x-x.x)**2+(f.z-x.z)**2,o=f=>r?Math.min(a(f,i),a(f,r)):a(f,i),l=(f,x)=>f.forEach((g,m)=>{o(g)<(be?68:55)**2&&this.nodes.push({x:g.x,z:g.z,type:xr,kind:x,idx:m,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((f,x)=>{o(f)<(be?46:38)**2&&this.nodes.push({x:f.x,z:f.z,type:fn,kind:"bus",idx:x,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((f,x)=>({r:f,idx:x})).filter(f=>f.r.s>1.2),h=f=>c.filter(x=>a(x.r,f)<4900).sort((x,g)=>a(x.r,f)-a(g.r,f)||x.idx-g.idx).slice(0,be?10:8),u=new Map;for(let f of h(i))u.set(f.idx,f);if(r)for(let f of h(r))u.set(f.idx,f);let d=[...u.values()].sort((f,x)=>f.idx-x.idx);for(let f of d)this.nodes.push({x:f.r.x,z:f.r.z,type:$i,kind:"ore",idx:f.idx,amt:400,alive:!0,reach:f.r.s*.85+2.2,bld:-1});let p=f=>Hn.find(x=>x.id===f);for(let f of fr){let x=p(f.id),g=f.id==="hearth"?0:f.id.startsWith("house")?1:f.id==="store"?2:f.id==="barracks"?4:5,m=f.r??f.hw,y=f.r??f.hd,v=this.sim.grid,b=[],T=Math.ceil(m+y+Math.abs(f.cz)+1);for(let E=Math.floor(x.z-v.oz)-T;E<=x.z-v.oz+T;E++)for(let R=Math.floor(x.x-v.ox)-T;R<=x.x-v.ox+T;R++)R>=0&&E>=0&&R<v.n&&E<v.n&&yo(v.ox+R+.5,v.oz+E+.5,.1,f.id)&&b.push(E*v.n+R);this.occupy(this.buildings.length,b),this.buildings.push({id:this.buildings.length,kind:g,team:0,x:x.x,z:x.z,c:t(x.rot),s:e(x.rot),hw:m,hd:y,cz:f.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:x.x,rz:x.z+8,rnode:-1,hp:ji[g]})}for(let f of["field1","field2"]){let x=p(f);this.addField(x.x,x.z,!0)}r&&this.buildEnemyBase(r),this.startSites=[0,1].map(f=>{let x=this.buildings.find(g=>g.team===f&&g.kind===K.hearth);return x&&{x:x.x,z:x.z}});for(let f=0;f<2;f++)this.res[f*3]=250,this.res[f*3+1]=250,this.res[f*3+2]=60}findEnemySite(){return ni}buildEnemyBase(t){for(let n=0;n<14&&!this.buildings.some(i=>i.team===1&&i.kind===0);n+=2)for(let i=0;i<(n?6.3:.1)&&!this.buildings.some(r=>r.team===1&&r.kind===0);i+=.6)this.placeBuilding(0,1,Math.round((t.x+Math.cos(i)*n)*2)/2,Math.round((t.z+Math.sin(i)*n)*2)/2);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=gr[K.field],o={id:this.buildings.length,kind:K.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:wo[K.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:ji[K.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:nn,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=sy;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===K.house?e+=iy+2*this.sim.research.levels[t][1]:n.team===t&&n.done&&!n.dead&&n.kind===K.camp&&(e+=4);return Math.min(ry,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=gr[t],o=this.sim,l=o.grid;for(let p of this.buildings){if(p.dead||p.kind===K.field&&t!==K.field)continue;let f=Math.abs(e-p.x)-(r+p.hw),x=Math.abs(n-p.z)-(a+p.hd);if(p.c===1&&f<.2&&x<.2||p.c!==1&&Math.hypot(e-p.x,n-p.z)<p.hw+p.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let p=u;p<=d;p++)for(let f=c;f<=h;f++)if(f<0||p<0||f>=l.n||p>=l.n||l.blocked[p*l.n+f])return"Marken g\xE5r inte att bygga p\xE5";for(let p=0;p<o.count;p++){if(!o.combat.alive[p])continue;let f=o.x[p]/ot,x=o.z[p]/ot;if(Math.abs(f-e)<r+.5&&Math.abs(x-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz),o=[];for(let l=r;l<=a;l++)for(let c=n;c<=i;c++)o.push(l*e.n+c);this.occupy(t.id,o),this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e,n=!1){let i=this.nodes[e];if(!i||!i.alive)return;let r=this.sim;for(let a of this.workers(t)){if(i.type===nn&&this.fieldCount(e,a)>=Eo){this.msg("\xC5kern \xE4r full",r.team[a]);continue}n&&r.team[a]===0&&(r.progress.gathered=!0),this.ctype[a]!==i.type&&(this.carry[a]=0),this.ctype[a]=i.type,this.job[a]=1,this.jnode[a]=e,this.jtry[a]=0,this.orderTo(a,i.x,i.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>8)return;if(Qr[e]!==void 0&&Qr[e]!==this.sim.folk[a]){this.msg("Inte ditt folks byggnad",a);return}let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,wn[e]);if(l>=0){this.msg("F\xF6r lite "+Gn[l],a);return}this.pay(a,wn[e],1);let c;if(e===K.field)c=this.addField(n,i,!1,a);else{let[h,u]=gr[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:wo[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:ji[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/ot,this.sim.z[i]/ot);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!this.trainable(n).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,$e[e]);if(i>=0){this.msg("F\xF6r lite "+Gn[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,$e[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Jr[e])}trainable(t){let e=(ay[t.kind]??[]).slice();for(let[n,i]of oy[this.sim.folk[t.team]]??[])n===t.kind&&!e.includes(i)&&e.push(i);return e}trade(t,e){if(this.sim.folk[t]!==2)return;let n=Math.floor(e/3),i=e%3;if(!(n===i||n>2||i>2)){if(!this.buildings.some(r=>r.team===t&&r.kind===K.market&&r.done&&!r.dead)){this.msg("Du beh\xF6ver en Marknad",t);return}if(this.res[t*3+n]<100){this.msg("F\xF6r lite "+Gn[n],t);return}this.res[t*3+n]-=100,this.res[t*3+i]+=75}}pack(t,e){let n=this.buildings[t];!n||n.dead||n.team!==e||n.kind!==K.camp||!n.done||(this.destroy(t),this.res[e*3+1]+=50,this.msg("L\xE4gret packat, 50 Virke tillbaka",e))}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,$e[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Jr[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===nn&&this.fieldCount(l,r)>=Eo)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==K.hearth&&a.kind!==K.store&&a.kind!==K.camp)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/ot,a=t.z[n]/ot;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*this.gatherPct(n)>=ey[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===nn?fn:o.type,o.type!==nn&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=ny+2*t.research.levels[t.team[n]][0]&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===nn?0:this.ctype[n];if(this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0,t.hasNext(n)){this.clear(n);continue}let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=ly[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.team===0&&t.progress.built[n.kind]++,n.kind===K.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue[0],r=this.spawnAt(n,i);if(r<0){n.timer=1;continue}n.queue.shift(),n.team===0&&t.progress.trained[i===0?0:1]++,n.queue.length&&(n.timer=Jr[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}gatherPct(t){let e=this.sim,n=e.team[t];if(e.folk[n]===2)return 114;if(e.folk[n]===3)return 116;if(e.folk[n]!==0||e.skifte.sea>.4)return 100;let i=this.buildings.find(o=>o.team===n&&o.kind===K.hearth&&!o.dead);if(!i)return 100;let r=e.x[t]/ot-i.x,a=e.z[t]/ot-i.z;return r*r+a*a<400?120:100}toDrop(t){let e=this.sim,n=e.x[t]/ot,i=e.z[t]/ot,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===K.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==K.field){for(let i of this.cells.get(e.id)??[])this.occupancy[i]--,n.blocked[i]=this.occupied(i)||n.terrain?.[i]||n.water?.[i]?1:0;this.cells.delete(e.id),this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=gr[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:ji[t]};return t===K.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:nn,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return o.blocked[a]?-1:n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===K.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(xr,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}};var Co=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let p=0;p<d.length;p+=2){let f=h+d[p],x=u+d[p+1];f<0||x<0||f>=e||x>=e||(c[x*e+f]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/ot,t.z[r]/ot,Zr[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==K.field&&i(r.team,r.x,r.z,r.kind===K.hearth?14:r.kind===K.tower?13:r.kind===K.beacon?24:8);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}};var Cd=60,cy=3,hy=1200*5,uy=50,dy=["Sandviken","R\xF6dhamn","Korpholmen","Gr\xE4svall","Bryggebo"],Po=class{constructor(t){this.sim=t;this.list=[];this.on=!1;this.timer=[0,0]}setup(){let t=this.sim,e=t.eco,n=t.grid;if(this.list.length)return;let i=e.buildings.find(T=>T.team===0&&T.kind===K.hearth),r=e.buildings.find(T=>T.team===1&&T.kind===K.hearth)??i,a=n.n,o=new Uint8Array(a*a),l=[],c=t.cellOf(i.x,i.z-7),h=t.freeCell(c.i,c.j);o[h]=1,l.push(h);for(let T=0;T<l.length;T++){let E=l[T],R=E%a,U=E/a|0;for(let[_,w]of[[1,0],[-1,0],[0,1],[0,-1]]){let F=R+_,V=U+w;if(F<0||V<0||F>=a||V>=a)continue;let Z=V*a+F;!o[Z]&&!n.blocked[Z]&&(o[Z]=1,l.push(Z))}}let u=(i.x+r.x)/2,d=(i.z+r.z)/2,p=r.x-i.x,f=r.z-i.z,x=Math.hypot(p,f)||1,g=-f/x,m=p/x,y=[[0,0],[1,-.28],[1,.3],[-1,-.2],[-1,.25]],v=be?1.45:1,b=[[0,0],[24*v,-.24],[-24*v,.24],[24*v,.24],[-24*v,-.24]];for(let T=0;T<5;T++){let E=!1;for(let R=0;R<64&&!E;R+=2)for(let U=0;U<6.3&&!E;U+=.8){let _=Math.round(u+g*b[T][0]+p*b[T][1]+Math.cos(U)*R)+.5,w=Math.round(d+m*b[T][0]+f*b[T][1]+Math.sin(U)*R)+.5,F=t.cellOf(_,w);if(F.i<3||F.j<3||F.i>=a-3||F.j>=a-3)continue;let V=!0;for(let Z=F.j-2;Z<=F.j+2&&V;Z++)for(let L=F.i-2;L<=F.i+2;L++)if(n.blocked[Z*a+L]||!o[Z*a+L]){V=!1;break}V&&(this.list.some(Z=>Math.hypot(Z.x-_,Z.z-w)<14)||e.buildings.some(Z=>!Z.dead&&Math.hypot(Z.x-_,Z.z-w)<13)||(this.list.push({x:_,z:w,owner:-1,trust:0,name:dy[T]}),E=!0))}}}feed(t,e){let n=this.list[e];if(!n||!this.on)return;let i=this.sim.eco;if(n.owner===t){n.owner=-1,n.trust=Math.min(n.trust,30),i.msg("Du sl\xE4ppte "+n.name,t);return}if(n.owner>=0&&n.trust>40){i.msg(n.name+" \xE4r redan bunden",t);return}if(i.res[t*3]<Cd){i.msg("F\xF6r lite Mat (60 beh\xF6vs)",t);return}i.res[t*3]-=Cd,n.owner=t,n.trust=25,i.msg(n.name+" f\xF6rs\xF6rjs nu av dig",t)}held(t){let e=0;for(let n of this.list)n.owner===t&&n.trust>=uy&&e++;return e}step(){if(!this.on||!this.list.length)return;let t=this.sim,e=t.eco;if(t.tick%60===0)for(let n of this.list){n.owner>=0&&(e.res[n.owner*3]>=1?(e.res[n.owner*3]-=1,n.trust=Math.min(100,n.trust+2+t.research.levels[n.owner][1])):n.trust-=3);let i=0;for(let r=0;r<t.count;r++)!t.combat.alive[r]||t.type[r]===0||n.owner>=0&&t.team[r]===n.owner||Math.abs(t.x[r]/ot-n.x)<7&&Math.abs(t.z[r]/ot-n.z)<7&&i++;i&&(n.trust-=Math.min(10,3+i)),n.trust<=0&&(n.trust=0,n.owner>=0&&(e.msg(n.name+" f\xF6ll ifr\xE5n",n.owner),n.owner=-1))}for(let n=0;n<2;n++)this.timer[n]=this.held(n)>=cy?this.timer[n]+1:0}winner(){for(let t=0;t<2;t++)if(this.timer[t]>=hy)return t;return-1}hash(t){for(let e of this.list)t(e.owner+1),t(e.trust);t(this.timer[0]),t(this.timer[1])}};function Ki(s,t,e){return bt(s,t)<e+.25||En(s,t,-1.5+5*e)}function Fc(s=!0){let t=vo,e=-ei,n=-ei,i=new Uint8Array(t*t),r=i.slice();for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=e+h+.5,d=n+c+.5,p=c*t+h;s&&Ki(u,d,0)&&(r[p]=1),kn(u,d)>.9&&(i[p]=1)}let a=mr(),o=(c,h,u)=>{let d=Math.floor(c-u-e),p=Math.floor(c+u-e),f=Math.floor(h-u-n),x=Math.floor(h+u-n);for(let g=f;g<=x;g++)for(let m=d;m<=p;m++){if(m<0||g<0||m>=t||g>=t)continue;let y=e+m+.5,v=n+g+.5;Math.hypot(y-c,v-h)<=u+.5&&(i[g*t+m]=1)}};for(let c of a.trees)o(c.x,c.z,.45);for(let c of a.rocks)c.s>.7&&o(c.x,c.z,c.s*.85);let l=i.slice();for(let c=0;c<i.length;c++)(r[c]||yo(e+c%t+.5,n+Math.floor(c/t)+.5,.1))&&(i[c]=1);return{n:t,ox:e,oz:n,blocked:i,terrain:l,water:r}}var Pd=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],ri=4,Oc=["I","II","III","IV"],Id=1200,fy=1e3,py=1800,Bc=["V\xE5tt","Torrt","Storm"],my=[1.5,-1.2,0],Io=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}restoreWater(){this.initWater&&(this.base=this.sim.grid.terrain??this.sim.grid.blocked.slice(),this.water=this.sim.grid.water??this.initWater.slice())}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=t.terrain??t.blocked.slice(),this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=Ki(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice()}cost(t){let e=this.cost0(t),n=(this.sim.folk[t]===3?60:100)*(10-this.sim.research.levels[t][2]);return e&&e.map(i=>Math.floor(i*n/1e3))}revealed(t){let e=this.pending;return!!e&&(e.team===t||this.sim.folk[t]===1||e.at-this.sim.tick<=600)}nextSea(t){return Math.max(-2.6,Math.min(3.2,this.sea+my[t]))}threatened(t,e,n){if(t!==0)return!1;let i=Math.floor(e)+.5,r=Math.floor(n)+.5;return!Ki(i,r,this.sea)&&Ki(i,r,this.nextSea(t))}forecast(t){let e=this.sim.grid,n=this.nextSea(t),i=new Int8Array(e.n*e.n);for(let r=0;r<i.length;r++){let a=e.ox+r%e.n+.5,o=e.oz+Math.floor(r/e.n)+.5;i[r]=Number(Ki(a,o,n))-Number(Ki(a,o,this.sea))}return i}cost0(t){let e=this.level[t];if(e>=ri)return null;if(e===this.stage)return this.pending||this.stage>=ri?null:Pd[this.stage];let n=Pd[e];return this.sim.tick-this.lastDone<=py?n.map(r=>r>>1):n}script(t){this.pending||this.stage>=ri||(this.pending={team:0,variant:t,at:this.sim.tick+Id,all:!0},this.sim.eco.events.push({kind:"shift",text:"warn",node:t,bld:this.stage}))}isLeader(t){return this.level[t]===this.stage&&this.stage<ri&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===2&&this.sim.folk[t]===3?2:e===1?1:0,at:this.sim.tick+Id},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+fy}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,e.all?this.level[0]=this.level[1]=this.stage:this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base;if(t===2){this.storm();return}let l=this.nextSea(t),c=new Uint8Array(i*i);for(let f=0;f<i;f++)for(let x=0;x<i;x++)c[f*i+x]=Ki(n.ox+x+.5,n.oz+f+.5,l)?1:0;let h=[],u=[];for(let f=0;f<i*i;f++)a[f]!==c[f]&&(c[f]?(n.blocked[f]=1,h.push(f)):!o[f]&&!r.occupied(f)&&(n.blocked[f]=0,u.push(f)));this.diff||(this.diff=new Int8Array(i*i));for(let f=0;f<i*i;f++)this.diff[f]=c[f]===this.initWater[f]?0:c[f]?1:-1;this.changed=[...h,...u].map(f=>({x:n.ox+f%i+.5,z:n.oz+(f/i|0)+.5})),n.water=c,this.water=c,this.sea=l,e.invalidateFlows();for(let f of r.buildings){if(f.dead)continue;let x=e.cellOf(f.x,f.z);x.i>=0&&x.j>=0&&x.i<i&&x.j<i&&c[x.j*i+x.i]&&a[x.j*i+x.i]===0&&r.destroy(f.id)}for(let f=0;f<e.count;f++)if(e.combat.alive[f]&&e.blockedFx(e.x[f],e.z[f])){let x=e.cellOf(e.x[f]/ot,e.z[f]/ot),g=e.freeCell(x.i,x.j);e.x[f]=e.px[f]=(n.ox+g%i+.5)*ot|0,e.z[f]=e.pz[f]=(n.oz+(g/i|0)+.5)*ot|0,e.ord[f]=0,r.clear(f)}r.nodes.forEach((f,x)=>{if(!f.alive||f.kind==="field")return;let g=e.cellOf(f.x,f.z);(g.i>=0&&g.j>=0&&c[g.j*i+g.i]&&!a[g.j*i+g.i]||t===1&&f.kind==="bus"&&f.idx%5<3||t===0&&f.kind==="ore"&&bt(f.x,f.z)<l+.9)&&(f.alive=!1,r.events.push({kind:"depleted",node:x}))});let d=(f,x,g,m,y)=>{let v=[];for(let b of f){if(v.length>=g)break;if(!y(b))continue;let T=n.ox+b%i+.5,E=n.oz+(b/i|0)+.5;if(v.some(U=>Math.hypot(U.x-T,U.z-E)<m))continue;v.push({x:T,z:E});let R=x(T,E);r.nodes.push(R),r.events.push({kind:"node",node:r.nodes.length-1})}},p=f=>{let x=0;for(let g of[1,-1,i,-i]){let m=f+g;m>=0&&m<i*i&&!n.blocked[m]&&x++}return x};t===1?d(u,(f,x)=>({x:f,z:x,type:$i,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,f=>p(f)>=3):d(h,(f,x)=>({x:f,z:x,type:fn,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,f=>p(f)>=1)}storm(){this.init();let t=this.sim,e=t.grid,n=e.n,i=t.eco;this.changed=[],i.nodes.forEach((l,c)=>{l.alive&&(l.kind==="cyp"||l.kind==="oli"||l.kind==="pin")&&(l.idx*7+c)%5<2&&(l.alive=!1,this.changed.push({x:l.x,z:l.z}),i.events.push({kind:"depleted",node:c}))});let r=i.buildings[0],a=i.buildings.find(l=>l.team===1&&!l.dead)??r,o=0;for(let l=10;l<60&&o<10;l+=5)for(let c=0;c<6.3&&o<10;c+=.7){let h=o%2?a:r,u=Math.round(h.x+Math.cos(c+l)*l)+.5,d=Math.round(h.z+Math.sin(c+l)*l)+.5,p=t.cellOf(u,d);p.i<1||p.j<1||p.i>=n-1||p.j>=n-1||e.blocked[p.j*n+p.i]||i.canPlace(2,u,d,0)||i.nodes.some(f=>f.alive&&Math.hypot(f.x-u,f.z-d)<6)||(i.nodes.push({x:u,z:d,type:1,kind:"sapl",idx:-1,amt:60,alive:!0,reach:2.2,bld:-1}),i.events.push({kind:"node",node:i.nodes.length-1}),this.changed.push({x:u,z:d}),o++)}t.invalidateFlows()}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}};var gy=[{name:"L\xE4rling",workers:9,wave0:6,waveGrow:2,grace:1200*8,period:40,barracks:1,armyCap:7},{name:"Ges\xE4ll",workers:20,wave0:16,waveGrow:3,grace:1200*5.5,period:14,barracks:2,armyCap:24},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3},{name:"Veteran",workers:44,wave0:26,waveGrow:6,grace:1200*4.5,period:4,barracks:5}];function ys(s,t){let e={...gy[s],persona:t};return t===1?{...e,name:e.name+" (Bonden)",workers:e.workers+4,wave0:Math.min(e.armyCap??100,e.wave0+4),grace:e.grace+1200}:t===2?{...e,name:e.name+" (Skuggan)",wave0:Math.max(7,e.wave0-5),grace:e.grace-600}:t===3?{...e,name:e.name+" (F\xF6rbundaren)",wave0:e.wave0+3}:{...e,name:e.name+" (Vargen)"}}var Ri=class{constructor(t,e,n,i=0){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.phase=0;this.stageT=0;this.stuck=new Map;this.deadlines=new Map;this.sightings=new Map;this.saveCost=[0,0,0];this.saving=!1;this.saveStart=-1;this.saveCool=0;this.oreLack=!1;this.thr=n.wave0+i%4-1,i&&(this.cfg={...n,workers:n.workers+i%3*2-2,grace:n.grace+(i*7%5-2)*400})}persona(){return this.cfg.persona??0}due(t,e){return this.sim.tick<(this.deadlines.get(t)??0)?!1:(this.deadlines.set(t,this.sim.tick+e),!0)}scan(){let t=this.sim;for(let e of t.eco.buildings)e.team===this.team||e.kind===K.field||t.fog.at(this.team,e.x,e.z)!==2||(e.dead?this.sightings.delete(e.id):this.sightings.set(e.id,{kind:e.kind,x:e.x,z:e.z}));return[...this.sightings.values()]}save(t){let e=this.sim,n=this.team;if(this.saveStart<0&&(this.saveStart=e.tick),e.tick-this.saveStart>1200*6){this.saveStart=-1,this.saveCool=e.tick+1200*3;return}this.saving=!0,this.saveCost=t,this.oreLack=e.eco.res[n*3+2]<t[2]+40}skifte(){if(this.saving=!1,this.oreLack=!1,this.sim.tick<this.saveCool)return;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0||t.scn?.shifts.some(d=>!d.done))return;let r=t.eco,a=[0,1,2].every(d=>r.res[n*3+d]>=i[d]+40);if(e.level[n]<e.stage){a?(this.saveStart=-1,this.cmd({type:"shift",ids:[],kind:0})):this.save(i);return}let o=1200*[3.5,7,11,15][e.stage];if(t.tick<o)return;if(!a){this.save(i);return}this.saveStart=-1;let l=r.buildings.filter(d=>d.team===n&&!d.dead&&e.threatened(0,d.x,d.z)),c=[...this.sightings.values()].some(d=>e.threatened(0,d.x,d.z)),h=t.folk[n]===3&&(e.stage===2||r.res[n*3+1]<100),u=!l.length&&(c||e.sea<0&&t.folk[n]!==0);this.cmd({type:"shift",ids:[],kind:h?2:u?0:1})}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;if(t.research.available(n)>0){let I=(this.persona()===3&&t.villages.on?[1,0,2]:this.persona()===1?[0,2,1]:[2,0,1]).find(N=>t.research.levels[n][N]<2);I!==void 0&&this.cmd({type:"research",ids:[],kind:I})}this.skifte();let r=e.buildings.find(M=>M.team===n&&M.kind===K.hearth&&M.done&&!M.dead),a=M=>e.res[n*3+M],o=M=>a(0)>=M[0]&&a(1)>=M[1]&&a(2)>=M[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0,0,0,0,0,0,0,0,0],d=t.folk[n];for(let M=0;M<t.count;M++)if(!(t.team[M]!==n||!t.combat.alive[M]))if(u[t.type[M]]++,t.type[M]===0){l.push(M);let I=e.job[M];I>=1&&I<=3&&e.jnode[M]>=0&&h[e.nodes[e.jnode[M]].type]++}else c.push(M);let p=l.filter(M=>e.job[M]===0&&t.ord[M]===0),f=e.buildings.filter(M=>M.team===n&&M.kind===K.barracks&&!M.dead),x=r??f[0],g=x?x.x:0,m=x?x.z:0;for(let M of e.buildings){if(M.team!==n||M.done||M.dead||M.kind===K.field)continue;let I=this.stuck.get(M.id);if(!I||I.p!==M.prog){this.stuck.set(M.id,{p:M.prog,t:t.tick});continue}if(t.tick-I.t>600&&l.length&&this.due("assist"+M.id,100)){let N=l.slice().sort((z,B)=>Math.hypot(t.x[z]/ot-M.x,t.z[z]/ot-M.z)-Math.hypot(t.x[B]/ot-M.x,t.z[B]/ot-M.z)).slice(0,3);this.cmd({type:"assist",ids:N,bld:M.id})}}let y=e.buildings.some(M=>M.team===n&&!M.done&&!M.dead&&M.kind!==K.field&&!(this.stuck.has(M.id)&&t.tick-this.stuck.get(M.id).t>1800));r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&!(this.saving&&l.length>=14)&&o($e[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let v=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,b=()=>p[0]??l.find(M=>e.job[M]===1||e.job[M]===2);if(!y&&x&&l.length&&!(this.saving&&!v)){if(v&&a(1)>=wn[K.house][1]){let M=this.spot(K.house,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:l.filter(N=>N===I||e.job[N]===2&&Math.hypot(t.x[N]/ot-M.x,t.z[N]/ot-M.z)<20).slice(0,3),kind:K.house,x:M.x,z:M.z})}else if(f.length<i.barracks&&a(1)>=wn[K.barracks][1]+20&&l.length>=8){let M=this.spot(K.barracks,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I,l[l.length-1]],kind:K.barracks,x:M.x,z:M.z})}}let T=e.buildings.filter(M=>M.team===n&&M.kind===K.field&&!M.dead).length;if(!y&&!this.saving&&x&&a(1)>=60&&h[fn]+h[nn]>T*Eo-1&&l.length>=8){let M=this.spot(K.field,g,m),I=b();M&&I!==void 0&&T<6&&this.cmd({type:"build",ids:[I],kind:K.field,x:M.x,z:M.z})}let E=e.buildings.filter(M=>M.team===n&&(M.kind===K.store||M.kind===K.camp)&&!M.dead).length;if(!y&&!this.saving&&a(1)>=60&&E<4&&l.length>=8){let M=-1,I=15;for(let N of l){let z=e.job[N];if(z<1||z>3)continue;let B=e.nodes[e.jnode[N]];if(!B||B.type===$i)continue;let H=1e9;for(let Y of e.buildings)Y.team===n&&!Y.dead&&Y.done&&(Y.kind===K.hearth||Y.kind===K.store||Y.kind===K.camp)&&(H=Math.min(H,e.distToBld(Y,B.x,B.z)));H>I&&(I=H,M=e.jnode[N])}if(M>=0){let N=e.nodes[M],z=!1;for(let B=4;B<11&&!z;B+=1.5)for(let H=0;H<6.3&&!z;H+=.5){let Y=Math.round((N.x+Math.cos(H)*B)*2)/2,et=Math.round((N.z+Math.sin(H)*B)*2)/2;if(!e.canPlace(d===1?K.camp:K.store,Y,et,n)){let j=l.filter(J=>(e.job[J]===1||e.job[J]===2)&&Math.hypot(t.x[J]/ot-N.x,t.z[J]/ot-N.z)<14).slice(0,2);j.length&&(this.cmd({type:"build",ids:j,kind:d===1?K.camp:K.store,x:Y,z:et}),z=!0)}}}}let R=Math.max(1,l.length);if(l.length>=10){for(let M=0;M<3;M++)if(a(M)>250){let I=-1,N=120;for(let z=0;z<3;z++)z!==M&&a(z)<N&&!(z===2&&f.length===0)&&(N=a(z),I=z);if(I>=0){let z=l.filter(H=>{let Y=e.job[H];return(Y===1||Y===2)&&e.jnode[H]>=0&&(e.nodes[e.jnode[H]].type===M||M===0&&e.nodes[e.jnode[H]].type===nn)}).slice(0,2),B=I===0?nn:I===1?xr:$i;for(let H of z){let Y=e.nearestNode(B,g,m,70,H);Y>=0&&this.cmd({type:"gather",ids:[H],node:Y})}}}}let U=this.saving?this.oreLack?[.4,.3,.3]:[.4,.5,.1]:[.6,.28,.12];for(let M of p){let I=fn,N=-9;for(let H of[fn,xr,$i]){if(H===$i&&f.length===0)continue;let Y=U[H]*R-(h[H]+(H===fn?h[nn]:0));Y>N&&(N=Y,I=H)}let z=I===fn?e.nearestNode(nn,g,m,40,M):-1,B=I===fn?e.nearestNode(fn,g,m,45,M):-1;I===fn&&B>=0&&(z<0||h[nn]>h[fn])&&(z=B),I!==fn&&(z=e.nearestNode(I,g,m,70,M)),z<0&&(z=e.nearestNode(xr,g,m,80,M)),z>=0&&(this.cmd({type:"gather",ids:[M],node:z}),h[e.nodes[z].type]++)}let _=t.villages;if(_.on&&x&&this.due("villages",i.period*(this.persona()===3?3:5))&&_.list.filter(I=>I.owner===n).length<(this.persona()===3?5:4)&&a(0)>=200){let I=-1,N=1e9;_.list.forEach((z,B)=>{if(z.owner===n||z.owner>=0&&z.trust>=25)return;let H=Math.hypot(z.x-g,z.z-m);H<N&&(N=H,I=B)}),I>=0&&this.cmd({type:"feed",ids:[],kind:I})}if(x&&!y&&!this.saving){if(d===1&&a(1)>=wn[K.camp][1]&&l.length>=8&&!e.buildings.some(M=>M.team===n&&M.kind===K.camp&&!M.dead)){let M=this.spot(K.camp,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.camp,x:M.x,z:M.z})}if(d===0&&e.buildings.filter(M=>M.team===n&&M.kind===K.tower&&!M.dead).length<Math.min(1,Math.floor(t.tick/(1200*3)))&&a(1)>=100&&a(2)>=60){let M=this.spot(K.tower,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.tower,x:M.x,z:M.z})}if(d===2&&!e.buildings.some(M=>M.team===n&&M.kind===K.market&&!M.dead)&&a(1)>=140&&l.length>=10){let M=this.spot(K.market,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.market,x:M.x,z:M.z})}}if(d===2&&this.due("market",400)&&e.buildings.some(M=>M.team===n&&M.kind===K.market&&M.done&&!M.dead)){let M=0,I=0;for(let z=1;z<3;z++)a(z)>a(M)&&(M=z),a(z)<a(I)&&(I=z);a(M)>=450&&a(I)<130&&M!==I&&this.cmd({type:"trade",ids:[],kind:M*3+I});let N=e.buildings.find(z=>z.team===n&&z.kind===K.market&&z.done&&!z.dead);N&&N.queue.length<2&&u[11]<4&&c.length>=8&&o($e[11])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.cmd({type:"train",ids:[],bld:N.id,utype:11}),N&&N.queue.length<2&&u[7]<6&&c.length>=this.thr-8&&o($e[7])&&e.pop(n)<e.popCap(n)&&t.tick>=i.grace-1200&&this.cmd({type:"train",ids:[],bld:N.id,utype:7})}if(d===1){let M=e.buildings.find(I=>I.team===n&&I.kind===K.camp&&I.done&&!I.dead);M&&M.queue.length<2&&u[10]<4&&c.length>=8&&o($e[10])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.due("camp",100)&&this.cmd({type:"train",ids:[],bld:M.id,utype:10})}if(d===3&&x&&!y&&!this.saving&&t.tick>1200*4&&!e.buildings.some(M=>M.team===n&&M.kind===K.beacon&&!M.dead)&&a(1)>=130&&a(2)>=50){let M=this.spot(K.beacon,g,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.beacon,x:M.x,z:M.z})}let w=M=>o(M)&&(M!==$e[3]||t.skifte.level[n]>0)&&(!this.saving||[0,1,2].every(I=>M[I]===0||a(I)>=this.saveCost[I]+40));for(let M of f){if(!M.done||M.queue.length>=2||c.length>=(i.armyCap??999))continue;let I=d===0?9:d===3?12:-1;if(I>=0&&u[I]<4&&c.length>=8&&w($e[I])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4){this.cmd({type:"train",ids:[],bld:M.id,utype:I}),u[I]++;continue}let N=d===0?5:d===1?6:d===3?8:-1,z=N===5?1:N===6?7:5;if(N>=0&&u[N]<z&&c.length>=5&&w($e[N])&&e.pop(n)<e.popCap(n)&&t.tick>1200*3){this.cmd({type:"train",ids:[],bld:M.id,utype:N}),u[N]++;continue}let B=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];(this.persona()===0||this.persona()===2)&&u[3]<(u[1]+u[2])*.7?B.splice(0,0,...B.splice(B.indexOf(3),1)):u[3]*5>(u[1]+u[2]+3)*1.5&&B.splice(B.indexOf(3),1);for(let H of B)if(w($e[H])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:M.id,utype:H}),u[H]++;break}}let F=this.scan(),V=-1,Z=e.buildings.filter(M=>M.team===n&&!M.dead&&M.kind!==K.field);if(Z.length){for(let M=0;M<t.count&&V<0;M++)if(!(t.team[M]===n||!t.combat.alive[M]||t.fog.at(n,t.wx(M),t.wz(M))!==2)){for(let I of Z)if(Math.hypot(t.x[M]/ot-I.x,t.z[M]/ot-I.z)<18){V=M;break}}}let L=c.filter(M=>t.combat.tgt[M]<0&&t.combat.tgtB[M]<0&&t.ord[M]!==2);if(V>=0){let M=L.filter(I=>!t.combat.amove[I]||t.ord[I]===0);M.length&&this.cmd({type:"move",ids:M,x:t.x[V]/ot,z:t.z[V]/ot,amove:!0});return}if(!F.length&&t.tick>=i.grace&&L.length&&this.due("scout",400)){let M=t.eco.startSites[1-n];if(M){let I=L.filter(B=>!t.ord[B]).sort((B,H)=>+(t.type[H]===3)-+(t.type[B]===3)),N=Math.floor(t.tick/400)*2.4,z=t.fog.at(n,M.x,M.z)?16:0;I.length&&this.cmd({type:"move",ids:I.slice(0,2),x:M.x+Math.cos(N)*z,z:M.z+Math.sin(N)*z,amove:!0})}}if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&F.length&&(this.waving=!0,this.phase=0,this.stageT=t.tick,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!F.length){this.waving=!1,x&&this.cmd({type:"move",ids:c,x:g+4,z:m+4});return}let M=0,I=0;for(let H of c)M+=t.x[H]/ot,I+=t.z[H]/ot;M/=c.length,I/=c.length;let N=F[0],z=1e18;if(t.villages.on){let H=t.villages.list.filter(Y=>Y.owner>=0&&Y.owner!==n&&Y.trust>=30).sort((Y,et)=>Math.hypot(Y.x-M,Y.z-I)-Math.hypot(et.x-M,et.z-I))[0];if(H&&(this.persona()===2||t.tick%2400<1500)){let Y=L.filter(et=>t.ord[et]===0||!t.combat.amove[et]);Y.length&&this.cmd({type:"move",ids:Y,x:H.x,z:H.z,amove:!0});return}}for(let H of F){let Y=this.persona()===2&&(H.kind===K.store||H.kind===K.house||H.kind===K.market)?900:0,et=(H.x-M)**2+(H.z-I)**2-(H.kind===K.hearth&&!Y?400:0)-Y;et<z&&(z=et,N=H)}if(this.phase===0&&x){let H=g-N.x,Y=m-N.z,et=Math.hypot(H,Y)||1,j=N.x+H/et*24,J=N.z+Y/et*24,ut=0;for(let vt of c)Math.hypot(t.x[vt]/ot-j,t.z[vt]/ot-J)<11&&ut++;if(ut>=c.length*.8||t.tick-this.stageT>1e3)this.phase=1;else{let vt=c.filter(yt=>t.combat.tgt[yt]<0&&t.combat.tgtB[yt]<0&&Math.hypot(t.x[yt]/ot-j,t.z[yt]/ot-J)>9);vt.length&&(t.tick-this.stageT)%(i.period*6)<i.period&&this.cmd({type:"move",ids:vt,x:j,z:J,amove:!0});return}}let B=L.filter(H=>t.ord[H]===0||!t.combat.amove[H]);B.length&&this.cmd({type:"move",ids:B,x:N.x,z:N.z,amove:!0})}}};var Dn=[{name:"F\xF6rsta h\xF6sten",seed:7,level:0,persona:1,folk:0,opp:1,goal:"tutorial",passive:!0,intro:["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.","Palatsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.","Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],goalText:"Bygg ett Hus och ett Lager och v\xE4x till 24 inv\xE5nare.",tip:"Handledningen i h\xF6rnet visar n\xE4sta steg."},{name:"Sv\xE4lten",seed:21,level:0,persona:1,folk:0,opp:2,goal:"conquer",nodeScale:.6,startRes:[120,120,0],intro:["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.","Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.","Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",tip:"Bygg \xE5krar tidigt, de tar aldrig slut."},{name:"Vadst\xE4llet",seed:33,level:1,persona:0,folk:0,opp:1,goal:"survive",minutes:12,shifts:[{at:5,variant:0}],intro:["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.","\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.","H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],goalText:"\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",tip:"Bygg inte f\xF6r n\xE4ra stranden. V\xE5gen tar husen."},{name:"Torkans pris",seed:58,level:1,persona:1,folk:3,opp:2,goal:"conquer",shifts:[{at:3,variant:1}],intro:["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.","Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Hamnst\xE4derna i norr kommer snart.","Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",tip:"Efter torkan finns ny malm i den torra botten."},{name:"Byarna",seed:91,level:1,persona:1,folk:2,opp:1,goal:"league",league:!0,intro:["Mellan er och St\xE4ppvandrarna ligger fyra byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.","Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.","Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],goalText:"F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",tip:"Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."},{name:"H\xF6vdingens fall",seed:117,level:1,persona:0,folk:1,opp:0,goal:"chief",towers:3,intro:["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.","St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.","N\xE4r h\xF6vdingen faller, faller riket."],goalText:"F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",tip:"Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."},{name:"Sista Skiftet",seed:140,level:2,persona:1,folk:0,opp:3,goal:"conquer",shifts:[{at:3,variant:0},{at:7,variant:1},{at:11,variant:2}],intro:["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.","Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.","Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",tip:"Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."}];function Ld(s,t){let e=Dn[t];s.folk=[e.folk,e.opp],s.scn={idx:t,shifts:(e.shifts??[]).map(r=>({tick:Math.round(r.at*1200),variant:r.variant,done:!1})),baseHouses:0,baseStores:0};let n=s.eco;if(e.nodeScale)for(let r of n.nodes)r.type!==3&&(r.amt=Math.max(8,Math.round(r.amt*e.nodeScale)));if(e.startRes)for(let r=0;r<3;r++)n.res[r]=e.startRes[r];if(e.towers){let r=n.buildings.find(o=>o.team===1&&o.kind===K.hearth),a=0;for(let o=11;o<24&&a<e.towers;o+=1.5)for(let l=.3;l<6.3&&a<e.towers;l+=1.1){let c=Math.round(r.x+Math.cos(l)*o)+.5,h=Math.round(r.z+Math.sin(l)*o)+.5;n.placeBuilding(K.tower,1,c,h)&&a++}}e.league&&(s.villages.on=!0,s.villages.setup()),s.scn.baseHouses=n.buildings.filter(r=>r.team===0&&r.kind===K.house&&!r.dead).length,s.scn.baseStores=n.buildings.filter(r=>r.team===0&&r.kind===K.store&&!r.dead).length;let i=ys(e.level,e.persona);return e.passive?{...i,grace:1200*90,waveGrow:0}:i}function kd(s){let t=s.scn;if(!t)return null;let e=Dn[t.idx],n=s.eco;for(let i of t.shifts)!i.done&&s.tick>=i.tick-1200&&!s.skifte.pending&&(i.done=!0,s.skifte.script(i.variant));if(e.goal==="survive"&&s.tick>=(e.minutes??10)*1200)return[0,"\xF6verlevde"];if(e.goal==="chief"){let i=!1;for(let r=0;r<s.count;r++)if(s.team[r]===1&&s.type[r]===4&&s.combat.alive[r]){i=!0;break}if(!i)return[0,"h\xF6vding"]}if(e.goal==="tutorial"){let i=n.buildings.filter(a=>a.team===0&&a.kind===K.house&&a.done&&!a.dead).length,r=n.buildings.filter(a=>a.team===0&&a.kind===K.store&&a.done&&!a.dead).length;if(i>t.baseHouses&&r>t.baseStores&&n.pop(0,!1)>=24)return[0,"handledning"]}return null}function Dd(s){let t=s.scn,e=s.villages;if(!t)return e.on?`F\xF6rbund: du ${e.held(0)}/3 byar, datorn ${e.held(1)}/3`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:""):"";let n=Dn[t.idx],i=s.eco;if(n.goal==="survive"){let a=Math.max(0,(n.minutes??10)*60-Math.floor(s.tick/20));return`\xD6verlev: ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} kvar`}if(n.goal==="league")return`F\xF6rbund: du ${e.held(0)}/3 byar`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:", datorn "+e.held(1)+"/3");if(n.goal==="chief")return"F\xE4ll fiendens h\xF6vding";if(n.goal==="tutorial"){let a=i.buildings.filter(l=>l.team===0&&l.kind===K.house&&l.done&&!l.dead).length-t.baseHouses,o=i.buildings.filter(l=>l.team===0&&l.kind===K.store&&l.done&&!l.dead).length-t.baseStores;return`Hus ${Math.min(1,a)}/1 \xB7 Lager ${Math.min(1,o)}/1 \xB7 Folk ${Math.min(24,i.pop(0,!1))}/24`}let r=t.shifts.find(a=>!a.done);return"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern"+(r?` \xB7 Skifte om ${Math.max(0,Math.ceil((r.tick-s.tick)/1200))} min`:"")}var ta=20,Lo=1/ta,ot=256,Gc=[1.4,1.7,1.9,2.8,1.9,1.3,3.3,2.5,1.8,1.5,3.2,2.2,1.9];var Hc=[1,1,0,-1,-1,-1,0,1],Vc=[0,1,1,1,0,-1,-1,-1],xy=[10,14,10,14,10,14,10,14],vy=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],yy=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678];function ee(s,t,e=0){let n=s.constructor,i=new n(t);return e&&i.fill(e),i.set(s),i}var vr=class{constructor(t,e=1200){this.research=new bo(this);this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.scn=null;this.routes=new Map;this.progress={gathered:!1,marched:!1,trained:[0,0],built:new Array(9).fill(0)};this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice(),terrain:t.terrain?.slice(),water:t.water?.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new To(this),this.combat=new Mo(this),this.fog=new Co(this),this.skifte=new Io(this),this.villages=new Po(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.born=new Int32Array(e),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i),this.refreshEdges()}refreshEdges(){let t=this.grid,e=t.n;this.near.fill(0);for(let n=0;n<e;n++)for(let i=0;i<e;i++)if(!t.blocked[n*e+i])for(let r=0;r<8;r++){let a=i+Hc[r],o=n+Vc[r];if(a<0||o<0||a>=e||o>=e||t.blocked[o*e+a]){this.near[n*e+i]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1)}setupVillage(){this.eco.setupWorld(Ud,Nd)}grow(){let t=Math.max(32,this.cap*2);this.x=ee(this.x,t),this.z=ee(this.z,t),this.px=ee(this.px,t),this.pz=ee(this.pz,t),this.vx=ee(this.vx,t),this.vz=ee(this.vz,t),this.tx=ee(this.tx,t),this.tz=ee(this.tz,t),this.lx=ee(this.lx,t),this.lz=ee(this.lz,t),this.born=ee(this.born,t),this.flowId=ee(this.flowId,t),this.type=ee(this.type,t),this.team=ee(this.team,t),this.stall=ee(this.stall,t),this.ord=ee(this.ord,t),this.los=ee(this.los,t),this.next=ee(this.next,t),this.combat.grow(t),this.eco.grow(t),this.cap=t}spawn(t,e,n,i){this.count>=this.cap&&this.grow();let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*ot),this.z[r]=this.pz[r]=Math.round(i*ot),this.type[r]=t,this.team[r]=e,this.born[r]=this.tick,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/ot}wz(t){return this.z[t]/ot}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=f=>{let x=c++;for(l[x]=f;x>0;){let g=x-1>>1;if(l[g]<=l[x])break;let m=l[g];l[g]=l[x],l[x]=m,x=g}},u=()=>{let f=l[0];l[0]=l[--c];let x=0;for(;;){let g=2*x+1,m=g+1,y=x;if(g<c&&l[g]<l[y]&&(y=g),m<c&&l[m]<l[y]&&(y=m),y===x)break;let v=l[y];l[y]=l[x],l[x]=v,x=y}return f};for(o[t]=0,h(t);c>0;){let f=u(),x=f&65535,g=f>>>16;if(g>o[x])continue;let m=x%i,y=x/i|0;for(let v=0;v<8;v++){let b=m+Hc[v],T=y+Vc[v];if(b<0||T<0||b>=i||T>=i)continue;let E=T*i+b;if(n.blocked[E]||v&1&&(n.blocked[y*i+b]||n.blocked[T*i+m]))continue;let R=g+xy[v]+(this.near[E]?5:0);R<o[E]&&(o[E]=R,h(R<<16|E))}}let d=new Uint8Array(r).fill(255);for(let f=0;f<r;f++){if(o[f]>=a||f===t)continue;let x=f%i,g=f/i|0,m=a,y=255;for(let v=0;v<8;v++){let b=x+Hc[v],T=g+Vc[v];if(b<0||T<0||b>=i||T>=i)continue;let E=T*i+b;o[E]>=a||n.blocked[E]||v&1&&(n.blocked[g*i+b]||n.blocked[T*i+x])||o[E]<m&&(m=o[E],y=v)}d[f]=y}let p={dir:d,cost:o,key:t};if(this.flows.set(t,p),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let f=this.flowOrder.shift();this.activeFlow(f)?this.flowOrder.push(f):this.flows.delete(f)}return p}chaseFlow(t){let e=this.cellOf(this.tx[t]/ot,this.tz[t]/ot),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.refreshEdges(),this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}hasNext(t){return this.routes.has(t)}busy(t){return this.ord[t]||this.eco.job[t]||this.combat.tgt[t]>=0||this.combat.tgtB[t]>=0}dispatch(t){if(!t.ids.length){this.applyCmd(t);return}let e=t.ids.filter(n=>this.combat.alive[n]);if(t.append)for(let n of e){let i=this.routes.get(n)??[];i.push({...t,ids:[n],append:!1}),this.routes.set(n,i)}else{for(let n of e)this.routes.delete(n);e.length&&this.applyCmd({...t,ids:e})}}advanceRoutes(){for(let[t,e]of this.routes){if(!this.combat.alive[t]){this.routes.delete(t);continue}this.busy(t)||(this.applyCmd(e.shift()),e.length||this.routes.delete(t))}}applyCmd(t){let e=this.eco;if(t.type==="research"){this.research.choose(t.team??0,t.kind);return}if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="feed"){this.villages.feed(t.team??0,t.kind??0);return}if(t.type==="trade"){e.trade(t.team??0,t.kind??0);return}if(t.type==="pack"){e.pack(t.tbld??-1,t.team??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node,!t.ai);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z,t.formation),t.amove&&!t.ai&&t.ids.some(n=>this.team[n]===0&&this.type[n]!==0&&this.ord[n])&&(this.progress.marched=!0),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n,i=0){let r={ids:t,x:e,z:n};{let a=r.ids.filter(b=>b>=0&&b<this.count).sort((b,T)=>b-T);if(!a.length)return;let o=this.grid,l=this.cellOf(r.x,r.z),c=this.nearestFree(l.i,l.j),h=c%o.n,u=c/o.n|0,d=o.ox+h+.5,p=o.oz+u+.5,f=this.flowFor(c),x=a.length,g=[],m=2.399963229728653,y=Math.atan2(n-this.wz(a[0]),e-this.wx(a[0]))+Math.PI/2;for(let b=0,T=0;g.length<x&&T<x*14;T++,b++){let E=i===1&&b<x,R=E?Math.abs(b-(x-1)/2)*1.15:(i===2?1.65:.855)*Math.sqrt(b+.5),U=E?y+(b<(x-1)/2?Math.PI:0):b*m,_=e+R*Ud(U),w=n+R*Nd(U);if(this.isBlocked(_,w))continue;let F=this.cellOf(_,w),V=F.j*o.n+F.i;F.i<0||F.j<0||F.i>=o.n||F.j>=o.n||f.cost[V]>Math.round(R*15+40)||g.push([_,w])}for(;g.length<x;)g.push([d,p]);a.map(b=>({id:b,d:(this.x[b]/ot-d)**2+(this.z[b]/ot-p)**2})).sort((b,T)=>b.d-T.d||b.id-T.id).forEach((b,T)=>{let E=b.id;this.tx[E]=Math.round(g[T][0]*ot),this.tz[E]=Math.round(g[T][1]*ot),this.ord[E]=1,this.flowId[E]=f.key,this.stall[E]=0,this.lx[E]=this.x[E],this.lz[E]=this.z[E]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.dispatch(a);this.queue.length=0}if(this.routes.size&&this.advanceRoutes(),this.eco.step(),this.combat.step(),this.skifte.step(),this.villages.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/ot,l=this.z[a]/ot,c=Gc[this.type[a]],h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,p=(this.z[a]>>8)-e.oz>>1;for(let T=-1;T<=1;T++)for(let E=-1;E<=1;E++){let R=d+E,U=p+T;if(!(R<0||U<0||R>=this.hn||U>=this.hn))for(let _=this.head[U*this.hn+R];_!==-1;_=this.next[_]){if(_===a)continue;let w=o-this.x[_]/ot,F=l-this.z[_]/ot,V=w*w+F*F;if(V>=r)continue;let Z=Math.sqrt(V),L,M;if(Z<.001){let N=a*2654435761>>>0&3;L=N&1?1:-1,M=N&2?1:-1,Z=.001}else L=w/Z,M=F/Z;let I=(i-Z)/i*(this.ord[_]?.7:1)*(this.team[_]===this.team[a]?1:1.2);h+=L*I,u+=M*I}}let f=0,x=0;if(this.ord[a]){let T=this.tx[a]/ot,E=this.tz[a]/ot,R=T-o,U=E-l,_=Math.sqrt(R*R+U*U);if((this.tick+a)%10===0){let F=Math.abs(this.x[a]-this.lx[a])/ot+Math.abs(this.z[a]-this.lz[a])/ot;this.lx[a]=this.x[a],this.lz[a]=this.z[a],F<c*.5*10*Lo?this.stall[a]+=10:this.stall[a]=0}let w=this.ord[a]===2;if(!w&&(_<.22||_<3.2&&this.stall[a]>=30||this.stall[a]>=120)||w&&this.stall[a]>=120)this.stall[a]>=120&&this.team[a]===0&&!w&&!this.eco.job[a]&&!this.combat.amove[a]&&this.eco.msg("V\xE4gen \xE4r blockerad. V\xE4lj en ny v\xE4gpunkt med h\xF6gerklick.",0),this.ord[a]=0,this.stall[a]=0,w&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,T,E)?1:0);let F=R/_,V=U/_;if(!this.los[a]){let L=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(L){let M=o-e.ox-.5,I=l-e.oz-.5,N=Math.floor(M),z=Math.floor(I),B=M-N,H=I-z,Y=0,et=0,j=0;for(let J=0;J<2;J++)for(let ut=0;ut<2;ut++){let vt=N+ut,yt=z+J;if(vt<0||yt<0||vt>=t||yt>=t)continue;let Dt=L.dir[yt*t+vt];if(Dt===255)continue;let Nt=(ut?B:1-B)*(J?H:1-H)+.001;Y+=vy[Dt]*Nt,et+=yy[Dt]*Nt,j+=Nt}if(j>0){let J=Math.sqrt(Y*Y+et*et);J>.001&&(F=Y/J,V=et/J)}}}let Z=Math.min(c,_/Lo);f=F*Z,x=V*Z}}let g=this.ord[a]?2.2:1.6;f+=h*g,x+=u*g;let m=Math.sqrt(f*f+x*x),y=c*1.25;m>y&&(f=f/m*y,x=x/m*y),!this.ord[a]&&m<.12&&(f=0,x=0);let v=Math.round((o+f*Lo)*ot),b=Math.round((l+x*Lo)*ot);this.blockedFx(v,b)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],b)?(v=this.x[a],b=this.z[a]):v=this.x[a]:b=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=v,this.z[a]=b}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(a,o)=>{this.winner=a,this.endTick=this.tick,this.reason=o},i=kd(this);if(i){n(i[0],i[1]);return}let r=this.villages.on?this.villages.winner():-1;r>=0?n(r,"f\xF6rbund"):e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};for(let n of this.research.levels)n.forEach(e);e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e),this.villages.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/ot,this.z[e]/ot)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},yr=1024,zd=new Float64Array(yr),Fd=new Float64Array(yr);(()=>{let s=6.283185307179586;for(let t=0;t<yr;t++){let e=t/yr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));Fd[t]=n,zd[t]=i}})();function Od(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*yr)&yr-1}function Ud(s){return zd[Od(s)]}function Nd(s){return Fd[Od(s)]}var ea=5,Bd={Uint8Array,Int8Array,Uint16Array,Int32Array};function by(s,t){if(t instanceof Map)return{entriesMap:[...t]};if(ArrayBuffer.isView(t)){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n="";for(let i=0;i<e.length;i+=8192)n+=String.fromCharCode(...e.subarray(i,i+8192));return{vector:t.constructor.name,data:btoa(n)}}return t}function _y(s,t){if(t?.entriesMap)return new Map(t.entriesMap);if(t?.vector&&Object.prototype.hasOwnProperty.call(Bd,t.vector)){let e=Bd[t.vector];return new e(Uint8Array.from(atob(t.data),n=>n.charCodeAt(0)).buffer)}return t}function Ci(s,t=[]){return Object.fromEntries(Object.entries(s).filter(([e])=>e!=="sim"&&!t.includes(e)))}var Hd=["eco","combat","grid","fog","research","ais","skifte","villages","log","head","next","near","flows","flowOrder","stats"];function Vd(s){return JSON.stringify({v:ea,n:s.grid.n,hash:s.hash(),core:Ci(s,Hd),blocked:s.grid.blocked,water:s.grid.water,eco:Ci(s.eco,["events"]),combat:Ci(s.combat),fog:Ci(s.fog,["offs"]),research:Ci(s.research),villages:Ci(s.villages),skifte:Ci(s.skifte,["base","water","changed"]),ais:s.ais.map(t=>Ci(t))},by)}function Zi(s,t,e=[]){for(let n of Object.keys(Ci(s,e))){if(!Object.prototype.hasOwnProperty.call(t,n))throw new Error("Sparfilen saknar "+n);Reflect.set(s,n,t[n])}}function Gd(s,t){let e=JSON.parse(t,_y);if(e.v!==ea||s.n!==e.n||e.blocked?.length!==s.n**2||!Number.isSafeInteger(e.core.cap)||e.core.cap<1||e.core.cap>1e6||e.core.count>e.core.cap||!Array.isArray(e.ais))throw new Error("Ogiltig sparfil");let n=new vr(s,e.core.cap);Zi(n,e.core,Hd),n.grid.blocked=e.blocked,n.grid.water=e.water,Zi(n.eco,e.eco,["events"]),Zi(n.combat,e.combat),Zi(n.fog,e.fog,["offs"]),Zi(n.research,e.research),Zi(n.villages,e.villages),Zi(n.skifte,e.skifte,["base","water","changed"]),n.skifte.restoreWater();for(let i of e.ais){let r=new Ri(n,i.team,i.cfg);Zi(r,i),n.ais.push(r)}if(n.invalidateFlows(),n.hash()!==e.hash)throw new Error("Sparfilens tillst\xE5nd st\xE4mmer inte");return n}var Wc=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null;this.musicOn=!0;this.mood=0;this.mTimer=null;this.mStep=0;this.mGain=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}setMusic(t){this.musicOn=t,this.mGain&&(this.mGain.gain.value=t?.55:0)}setMood(t){this.mood=t}startMusic(){if(!this.ctx||this.mTimer!==null)return;let t=this.ctx;this.mGain=t.createGain(),this.mGain.gain.value=this.musicOn?.55:0,this.mGain.connect(this.master);let e=[0,3,5,7,10,12,7,5],n=[0,1,5,6,7,3,1,0],i=[0,-2,3,1,-5,0,-2,-5],r=(o,l,c,h,u=0)=>{let d=t.currentTime+u,p=t.createOscillator(),f=t.createGain();p.type=c,p.frequency.value=o,this.env(f,d,.35,l,h),p.connect(f),f.connect(this.mGain),p.start(d),p.stop(d+l+.5)},a=()=>{if(!this.ctx||!this.musicOn||this.muted)return;let o=this.mood,l=o===2?i:o===1?n:e,c=o===2?98:o===1?110:123.47,h=this.mStep++,u=l[(h*3+(h>>2))%l.length],d=c*Math.pow(2,(u+(o===0&&h%8===7,12))/12);r(d,o===1?1.4:2.6,o===2?"sawtooth":"triangle",o===2?.05:.08),h%4===0&&(r(c/2,7,"sine",.16),r(c*.75,7,"sine",.07,.1)),o===1&&h%2===0&&this.tone(c,c*.9,.18,"square",.03)};a(),this.mTimer=window.setInterval(a,1900)}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},Oe=new Wc;var Wn={uTime:he.time,uSun:he.sunDir,uShallow:{value:new it(ne.waterShallow)},uDeep:{value:new it(ne.waterDeep)},uFoam:{value:new it(ne.foam)},uSkyH:{value:new it(12572904)},uSkyZ:{value:new it(4884168)},uSunCol:{value:new it(16773328)},uFogCol:{value:new it(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:ii},uLight:{value:1},uSea:{value:0}};function Wd(s){Wn.uHeight.value=s;let t=new ke(ii*1.6,ii*1.6,1,1);t.rotateX(-Math.PI/2);let e=new de({uniforms:Wn,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${pr}
      vec2 wave(vec2 p, vec2 dir, float freq, float spd, float t){ float ph = dot(p,dir)*freq + t*spd; return dir*cos(ph)*freq; }
      void main(){
        vec2 uv = vWP.xz/uWorld + 0.5;
        float h = texture2D(uHeight, uv).r;
        float depth = uSea - h;
        if (uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0) depth = 6.0;
        float t = uTime;
        vec2 p = vWP.xz;
        vec2 g = vec2(0.0);
        g += wave(p, normalize(vec2(1.0,0.35)), 0.55, 1.1, t)*0.10;
        g += wave(p, normalize(vec2(-0.4,1.0)), 0.9, 1.5, t)*0.07;
        g += wave(p, normalize(vec2(0.7,-0.8)), 1.7, 2.1, t)*0.04;
        g += (vec2(vnoise(p*2.2+t*0.35), vnoise(p*2.2+17.0-t*0.3))-0.5)*0.10;
        // v\xE5gor rullar mot stranden: tonas ner p\xE5 djupt vatten
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(cameraPosition - vWP);
        float fres = pow(1.0 - max(dot(n,V),0.0), 3.5);
        fres = clamp(0.04 + 0.96*fres, 0.0, 1.0);
        vec3 refl = mix(uSkyH, uSkyZ, clamp(reflect(-V,n).y*1.4, 0.0, 1.0));
        float d01 = smoothstep(0.0, 4.2, depth);
        vec3 body = mix(uShallow, uDeep, pow(d01, 0.7));
        // ljusbrytning ger lite ljusare vatten n\xE4ra ytan
        body *= 0.93 + 0.14*vnoise(p*0.8 + t*0.12);
        vec3 col = mix(body, refl, fres*0.85);
        // sol
        vec3 H = normalize(uSun + V);
        float spec = pow(max(dot(n,H),0.0), 220.0)*2.2 + pow(max(dot(n,H),0.0), 30.0)*0.12;
        col += uSunCol*spec*step(0.0, uSun.y);
        // kaustik i grunt vatten
        float caus = pow(vnoise(p*3.0+vec2(t*0.5, -t*0.4))*vnoise(p*3.4-vec2(t*0.35, t*0.5)), 1.0)*3.0;
        col += uSunCol*caus*(1.0-d01)*0.10*uLight;
        // skum l\xE4ngs stranden
        float band = 0.30 + 0.12*sin(t*0.9 + p.x*0.35 + p.y*0.2) + 0.1*vnoise(p*1.7 + t*0.2);
        float foam = (1.0 - smoothstep(band*0.35, band, depth)) * smoothstep(-0.02, 0.04, depth);
        float lace = smoothstep(0.35, 0.7, vnoise(p*4.5 + vec2(t*0.2,0.0)));
        foam *= 0.55 + 0.6*lace;
        float surf = smoothstep(0.0, 0.5, depth) * (1.0 - smoothstep(0.5, 1.1, depth));
        float lines = smoothstep(0.62, 0.9, sin(depth*7.0 - t*1.4 + vnoise(p*0.6)*3.0)*0.5+0.5)*surf*0.28;
        col = mix(col, uFoam*uLight, clamp(foam + lines, 0.0, 1.0));
        float alpha = mix(0.38, 0.97, smoothstep(0.0, 1.6, depth));
        alpha = max(alpha, fres*0.6); alpha = max(alpha, foam);
        // dimma
        float dist = length(cameraPosition - vWP);
        float fog = 1.0 - exp(-uFogDen*uFogDen*dist*dist);
        col = mix(col, uFogCol, fog);
        gl_FragColor = vec4(col*uLight, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});e.toneMapped=!0;let n=new Qt(t,e);return n.position.y=0,n.renderOrder=2,n}var ai=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),ko=[ai(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),ai(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),ai(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),ai(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),ai(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),ai(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),ai(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),ai(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),ai(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),ai(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],y_=new it,My=new it,br=(s,t,e,n)=>s.setHex(t).lerp(My.setHex(e),n),Do=class{constructor(t){this.sun=new lo(16777215,3);this.hemi=new oo(16777215,5592388,1);this.fog=new to(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new k;this.exposure=1.05;this.uni={uZen:{value:new it},uHor:{value:new it},uSunDir:he.sunDir,uSunCol:{value:new it},uTime:he.time,uCloud:he.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new Vr(900,48,24),n=new de({uniforms:this.uni,side:tn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${pr}
        void main(){
          vec3 d = normalize(vD);
          float up = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHor, uZen, pow(up, 0.55));
          // havsdis n\xE4ra horisonten
          col = mix(col, uHor, exp(-up*7.0)*0.5);
          float sd = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunCol*(pow(sd, 6.0)*0.20 + pow(sd, 40.0)*0.35);
          col += uSunCol*smoothstep(0.9993, 0.9997, sd)*3.0*(1.0-uNight);
          // moln
          if (d.y > 0.0) {
            vec2 uv = d.xz/(d.y+0.22)*1.15 + vec2(uTime*0.006, uTime*0.0024);
            float c = fbm2(uv*1.25);
            float cov = smoothstep(0.54 - uCloud*0.14, 0.82 - uCloud*0.1, c);
            float lit = 0.62 + 0.38*clamp(dot(vec3(0.0,1.0,0.0), normalize(uSunDir))*0.8+0.4, 0.0, 1.0);
            float rim = pow(sd, 3.0);
            vec3 cc = mix(uHor*0.75+vec3(0.15), vec3(1.0), lit) * mix(0.62, 1.0, 1.0-uNight) + uSunCol*rim*0.45;
            cc = mix(cc*0.82, cc, smoothstep(0.35, 0.8, c));
            col = mix(col, cc, cov*smoothstep(0.0, 0.14, d.y)*0.92);
          }
          // stj\xE4rnor
          if (uNight > 0.01 && d.y > 0.0) {
            vec2 sp = d.xz/(d.y+0.3)*60.0; float s = step(0.9965, hash21(floor(sp)));
            col += vec3(s)*uNight*smoothstep(0.05,0.4,d.y);
          }
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.sky=new Qt(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<ko.length-2&&e>ko[n+1].h;)n++;let i=ko[n],r=ko[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let f=(e-5.5)/14;o=4+Math.sin(f*Math.PI)*56,l=Sn(-100,100,f)}else{let x=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(x*Math.PI)*40,l=Sn(80,-80,x)}let c=Xe.degToRad(o),h=Xe.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),he.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;br(this.sun.color,i.sun,r.sun,a),this.sun.intensity=Sn(i.sunI,r.sunI,a),br(this.hemi.color,i.sky,r.sky,a),br(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=Sn(i.hemiI,r.hemiI,a)*.95,br(this.uni.uZen.value,i.zen,r.zen,a),br(this.uni.uHor.value,i.hor,r.hor,a),br(this.fog.color,i.fog,r.fog,a),this.fog.density=Sn(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=Sn(i.expo,r.expo,a),he.cloudAmount.value=Sn(i.cloud,r.cloud,a);let d=u?0:1,p=e<12?1-Xe.smoothstep(e,5.6,7.4):Xe.smoothstep(e,18.2,20.2);this.glow=Math.max(d,p),this.uni.uNight.value=this.glow,Wn.uSkyH.value.copy(this.uni.uHor.value),Wn.uSkyZ.value.copy(this.uni.uZen.value),Wn.uSunCol.value.copy(this.sun.color),Wn.uFogCol.value.copy(this.fog.color),Wn.uFogDen.value=this.fog.density,Wn.uLight.value=Xe.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}};var Vt=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new te;this.v=new k;this.c=new it}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=x=>{var m;let g=(m=this.ex)[x]??(m[x]=[]);for(;g.length<o;)g.push(0);return g},[c,h,u,d]=i.grad??[0,1,1,1],p=i.jitter??0;for(let x=0;x<a.count;x++){if(this.v.fromBufferAttribute(a,x),p){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,T=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*p,this.v.y+=(b-Math.floor(b)-.5)*p,this.v.z+=(T-Math.floor(T)-.5)*p}let g=Xe.clamp((this.v.y-c)/(h-c||1),0,1),m=(u+(d-u)*g)*(i.shade??1),y=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),y)for(let v in y)l(v).push(y[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*m,this.c.g*m,this.c.b*m),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let f=this.pos.length/3;for(let x in this.ex)for(;this.ex[x].length<f;)this.ex[x].push(0);r.dispose()}build(){let t=new ce;t.setAttribute("position",new jt(this.pos,3)),t.setAttribute("color",new jt(this.col,3));for(let e in this.ex)t.setAttribute(e,new jt(this.ex[e],1));return t.computeVertexNormals(),t}},M_=new te,Xd=new ti,qd=new Qs,Yd=new k,jd=new k;function C(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return qd.set(a,o,l),Xd.setFromEuler(qd),Yd.set(s,t,e),jd.set(n,i,r),new te().compose(Yd,Xd,jd)}var Q=(s,t,e)=>{let n=new Si(s,t,e);return n.translate(0,t/2,0),n},tt=(s,t,e,n=8)=>{let i=new ir(s,t,e,n);return i.translate(0,e/2,0),i},xe=(s,t,e=8)=>tt(.001,s,t,e),Bt=(s=1,t=1)=>new Wi(s,t);function Ji(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=he.time,i.uniforms.uWind=he.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function $d(s,t){let e=new fs({depthPacking:qr});return Ji(e,s,t),e}var Uo=xs(77),gn=(s,t)=>s+(t-s)*Uo(),Kd=s=>s[Math.floor(Uo()*s.length)];function Sy(){let s=new Vt;s.add(tt(.12,.2,.9,6),C(),5913894,{grad:[0,.9,.6,1]});let n=ne.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(Bt(1,1),C(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(xe(.2,.9,6),C(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function Ey(){let s=new Vt,t=7231032;return s.add(tt(.2,.3,1.2,6),C(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(tt(.12,.2,1.4,6),C(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(tt(.1,.17,1.1,5),C(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(Bt(1,1),C(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function wy(){let s=new Vt,t=6965806;return s.add(tt(.18,.3,3.6,7),C(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(tt(.1,.15,1.3,5),C(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(Bt(1,1),C(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function Ty(){let s=new Vt;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(Bt(1,1),C(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function Ay(s){let t=new Vt,e=xs(s),n=Bt(1,1);return t.add(n,C(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function Ry(){let s=new Vt;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new ce,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new Ae(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,C(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function Zd(s,t,e,n,i={}){let r=new Pe({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Ji(r,e,n);let a=new Ce(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=$d(e,n)),a.frustumCulled=!1,a}var Cy=[];function Jd(s,t){let e=new Oi;e.name="props";let n=new se,i=new it,r=mr(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(M,I,N,z,B,H=0)=>{let Y=Zd(M,I.length,z,B);return I.forEach((et,j)=>{let J=bt(et.x,et.z)+H-.05;n.position.set(et.x,J,et.z),n.rotation.set(0,et.rot,0),n.scale.set(et.s*(.9+et.tint*.2),et.s*(.9+(1-et.tint)*.25),et.s*(.9+et.tint*.2)),n.updateMatrix(),Y.setMatrixAt(j,n.matrix),i.setHex(Kd(N)).multiplyScalar(.86+et.tint*.3),Y.setColorAt(j,i),Cy.push({x:et.x,z:et.z,r:1.2*et.s})}),Y.instanceMatrix.needsUpdate=!0,Y.instanceColor&&(Y.instanceColor.needsUpdate=!0),e.add(Y),Y},p=d(Sy(),a,[16777215],5.3,.22),f=d(Ey(),o,ne.treeOlive,3.6,.16),x=d(wy(),l,ne.treePine,6.2,.2),g=d(Ty(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),m={cyp:p,oli:f,pin:x,bus:g},y=new te().makeScale(0,0,0),v=(M,I)=>{let N=m[M];N&&(N.setMatrixAt(I,y),N.instanceMatrix.needsUpdate=!0)},b=[ne.rock,ne.rockDark,11708820,9077880];for(let M=0;M<3;M++){let I=h.filter((z,B)=>B%3===M),N=Zd(Ay(11+M*7),I.length,1,0,{roughness:.96});I.forEach((z,B)=>{n.position.set(z.x,bt(z.x,z.z)-z.s*.12,z.z),n.rotation.set(gn(-.1,.1),z.rot,gn(-.1,.1)),n.scale.set(z.s,z.s*gn(.7,1.1),z.s*gn(.85,1.2)),n.updateMatrix(),N.setMatrixAt(B,n.matrix),i.setHex(Kd(b)).multiplyScalar(gn(.85,1.12)),N.setColorAt(B,i)}),N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),e.add(N)}let T=Ry(),E=new Pe({vertexColors:!0,roughness:1});Ji(E,1,.5);let R=new Ce(T,E,t);R.receiveShadow=!1,R.castShadow=!1,R.frustumCulled=!1;let U=0;for(let M=0;M<t*5&&U<t;M++){let I=gn(-72,72),N=gn(-72,72),z=bt(I,N);if(z<1.05||dr(I,N,0)||En(I,N,0)||kn(I,N)>.7||Yi(I,N)>.3&&Uo()<.9)continue;let B=dn.fbm(I*.09+2,N*.09-5,2)*.5+.5;if(Uo()>B*1.3)continue;let H=gn(.32,.7)*(.7+B*.6);n.position.set(I,z-.02,N),n.rotation.set(0,gn(0,6.28),0),n.scale.set(H*1.3,H,H*1.3),n.updateMatrix(),R.setMatrixAt(U,n.matrix);let Y=ge(.42,.72,dn.fbm(I*.045+30,N*.045-10,3)*.5+.5);i.setHex(ne.grassLush).lerp(new it(ne.grassDry),Y).multiplyScalar(gn(.85,1.25)),R.setColorAt(U,i),U++}R.count=U,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0),e.add(R);let _=new Vt;_.add(new Wi(.07,0),C(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),_.add(tt(.012,.012,.28,3),C(),5799994);let w=new Pe({vertexColors:!0,roughness:.7});Ji(w,.36,.5);let F=1800,V=new Ce(_.build(),w,F);V.frustumCulled=!1;let Z=[15979322,16249832,11561680,15231578,15769648],L=0;for(let M=0;M<F*6&&L<F;M++){let I=gn(-en,en),N=gn(-en,en),z=bt(I,N);if(z<1.2||z>7||dr(I,N,0)||En(I,N)||Yi(I,N)>.2||kn(I,N)>.6)continue;let B=dn.fbm(I*.15+5,N*.15-8,2);if(B<.12)continue;n.position.set(I,z-.02,N),n.rotation.set(0,gn(0,6),0);let H=gn(.8,1.5);n.scale.set(H,H,H),n.updateMatrix(),V.setMatrixAt(L,n.matrix),i.setHex(Z[Math.floor(B*40)%Z.length]),V.setColorAt(L,i),L++}return V.count=L,V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),e.add(V),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function Qd(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new so(t),r=new ke(2,2);r.rotateX(-Math.PI/2);let a=new Le({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Ce(r,a,s.length),l=new se;return s.forEach((c,h)=>{l.position.set(c.x,bt(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var Yc={uNight:{value:0}},Xc={A:new it(ne.teamA),B:new it(ne.teamB)};function ef(s,t){Xc.A.setHex(s),Xc.B.setHex(t)}function Xn(s){let t=new Pe({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=he.time,e.uniforms.uTeam={value:Xc[s]},e.uniforms.uNight=Yc.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}var dt=ne,Py=new it(dt.wall),Iy=s=>Py.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),Pi={extra:{aTeam:1}},zo={extra:{aGlow:1}};function Qi(s,t,e,n,i,r,a=0){s.add(Q(i+.3,r+.18,.16),C(t,e,n,1,1,1,0,a,0),dt.timberDark),s.add(Q(i,r,.2),C(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function oi(s,t,e,n,i,r,a=0){s.add(Q(i+.14,r+.14,.1),C(t,e-.07,n,1,1,1,0,a,0),dt.timberDark),s.add(Q(i,r,.14),C(t,e,n+.01,1,1,1,0,a,0),14263882,zo)}function bs(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(tt(.09,.09,a,6),C(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),dt.timber,{grad:[0,a,.6,1]})}}function qc(s,t,e,n,i,r=.35){s.add(Q(t+.3,r,.28),C(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(Q(t+.3,r,.28),C(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(Q(.28,r,e),C(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(Q(.28,r,e),C(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function tf(s,t,e,n,i){s.add(Q(.9*i,.25*i,.4*i),C(t,e,n),dt.stone,{grad:[0,.25*i,.8,1.1]}),s.add(xe(.16*i,1*i,6),C(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),dt.stone,{grad:[0,1*i,.85,1.2]}),s.add(xe(.16*i,1*i,6),C(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),dt.stone,{grad:[0,1*i,.85,1.2]})}function Ly(s,t,e,n,i){s.add(tt(.34,.34,.2,8),C(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(tt(.42,.28,i,10),C(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(tt(.5,.42,.28,10),C(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(Q(1.1,.22,1.1),C(t,e+.48+i,n),dt.stone,{grad:[0,.22,.85,1.1]})}function na(s,t,e,n,i,r,a=0){s.add(tt(.07,.09,i,6),C(t,e,n,1,1,1,0,a,0),dt.timberDark,{grad:[0,i,.6,1]}),s.add(Bt(.16,0),C(t,e+i+.1,n),dt.bronze);let o=new ke(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,C(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,C(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function Fo(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let p=u*(r/2)*(1-d/l),f=u*(r/2)*(1-(d+1)/l),x=h(p),g=h(f),m=new ce,y=u>0?[-i/2,x,p,i/2,x,p,i/2,g,f,-i/2,x,p,i/2,g,f,-i/2,g,f]:[-i/2,x,p,i/2,g,f,i/2,x,p,-i/2,x,p,-i/2,g,f,i/2,g,f];m.setAttribute("position",new jt(y,3)),s.add(m,C(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new ce,p=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new jt(p,3)),s.add(d,C(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function ky(s){let t=new Vt,e=dt.wall;t.add(Q(13,.7,10),C(0,-.5,0),dt.stone,{grad:[-.5,.2,.7,1.05]}),t.add(Q(12,.4,9),C(0,.2,0),dt.stone,{grad:[.2,.6,.85,1.1]}),t.add(Q(5.2,.2,1.1),C(0,0,5.4),dt.stone,{grad:[0,.2,.8,1]}),t.add(Q(5,.2,.8),C(0,.2,4.95),dt.stone,{grad:[0,.2,.9,1.1]}),t.add(Q(8.4,.5,6.2),C(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(Q(8,3,5.8),C(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(Q(8.1,.45,5.9),C(0,3.15,-.4),8947848,{...Pi}),bs(t,8,3.55,2.55,14,0,.7),bs(t,8,3.55,-3.35,14,0,.7),t.add(Q(8.6,.25,6.4),C(0,4,-.4),dt.timber,{grad:[4,4.25,.7,1]}),qc(t,8.4,6.2,4.25,e,.5),t.add(Q(4.6,2.1,3.8),C(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(Q(4.7,.3,3.9),C(.3,6.35,-1.2,1,1,1),dt.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;Fo(t,a,l,o,n,i,r,dt.roofClay,8),t.add(tt(.12,.12,n+.8,6),C(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),dt.timber),tf(t,a-2.7,l+r-.1,o,1.1),tf(t,a+2.7,l+r-.1,o,1.1),t.add(tt(.45,.55,.8,8),C(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(Q(7.4,.2,2.6),C(0,.6,3.25),dt.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])Ly(t,c,.8,3.7,2.35);t.add(Q(7.6,.35,2.4),C(0,4.1,3.2),dt.timber,{grad:[4.1,4.45,.7,1]}),t.add(Q(7.7,.5,.3),C(0,4.4,4.45),8947848,{...Pi}),t.add(Q(7.6,.18,2.5),C(0,4.45,3.2),dt.roofClay,{grad:[4.45,4.65,.8,1.1]}),Qi(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])oi(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])oi(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(Q(3.2,2.3,4.4),C(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(Q(3.4,.22,4.6),C(c*5.6,2.9,-.8),dt.timber,{grad:[2.9,3.12,.7,1]}),qc(t,3.2,4.4,3.12,e,.38),bs(t,3.2,2.7,1.45,5,0,.5),oi(t,c*5.6,1.6,1.42,.5,.7);na(t,-5.9,.5,4.6,6.2,2.2),na(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(tt(.22,.36,.7,8),C(c,.2,5.9),dt.bronze,{grad:[0,.7,.7,1.2]}),t.add(Bt(.2,0),C(c,1,5.9),16747050,{...zo});return t.build()}function ia(s,t){let e=new Vt,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=Iy(n(4)),l=(s-1)%5;if(e.add(Q(i+.3,.55,r+.3),C(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(tt(c,c+.08,a+.3,12),C(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(xe(c+.55,2.1,12),C(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(tt(.1,.1,.5,5),C(0,.3+a+2,0),dt.timberDark),Qi(e,0,.3,c+.02,.85,1.55),oi(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(Q(c,u,h),C(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(Q(c+.2,.2,h+.2),C(0,.3+u,0),dt.timber,{grad:[0,.2,.7,1]}),qc(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(Q(c+.25,.14,h+.25),C(0,.3+u,0),dt.timber),Fo(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(Q(.4,1.2,.4),C(c*.28,.3+u+.6,-h*.15),dt.stone)}bs(e,c,u-.05,h/2,5,0,.45),bs(e,c,u-.05,-h/2,5,0,.45),Qi(e,-c*.18,.3,h/2+.02,.85,1.55),oi(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&oi(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&oi(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(Q(.5,.2,.5),C(-c*.18,.3,h/2+.55),dt.stone),l===0&&(n(6)>.5?(e.add(Q(c*.55,1.4,h*.6),C(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(Q(c*.62,.18,h*.68),C(-c*.12,2.1+u,-h*.1),dt.timber),oi(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(tt(.3,.38,.6,8),C(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(tt(.12,.3,.2,8),C(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(Q(.6,.38*(c+1),.5),C(i/2+.35,.3,-r*.35+c*.5),dt.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(tt(.05,.06,1.7,5),C(-i/2-.9,.2,r*.35),dt.timberDark),e.add(tt(.05,.06,1.7,5),C(-i/2-.9,.2,-r*.1),dt.timberDark),e.add(tt(.04,.04,r*.5,5),C(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),dt.timber);let c=new ke(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,C(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new ke(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,C(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),dt.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(tt(.2,.3,.55,8),C(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(tt(.16,.22,.4,8),C(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function jc(){let s=new Vt;s.add(Q(8.6,.3,6.4),C(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(tt(.2,.24,3,7),C(r,.2,a),dt.timber,{grad:[.2,3.2,.65,1.05]});s.add(Q(8.8,.22,.4),C(0,3.15,2.8),dt.timberDark),s.add(Q(8.8,.22,.4),C(0,3.15,-2.8),dt.timberDark);let t=9.6,e=7,n=2.3;Fo(s,0,3.2,0,t,e,n,13214810,12),s.add(Q(9.8,.2,.5),C(0,3.2+n-.05,0),6965802),s.add(Q(9.7,.4,.2),C(0,2.7,3.2),8947848,{...Pi});let i=(r,a,o,l)=>{s.add(tt(.2*o,.35*o,.45*o,8),C(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(Bt(1,1),C(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(tt(.12*o,.17*o,.35*o,8),C(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(Bt(1,1),C(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(Q(.9,.7,.9),C(1.6+r*1,.2,1.4),dt.timber,{grad:[.2,.9,.7,1.05]});return s.add(Q(1.1,.7,1.1),C(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(Q(1.8,.2,1.1),C(-1.2,.55,1.4),dt.timber),s.add(tt(.45,.45,.12,12),C(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),dt.timberDark),s.add(tt(.45,.45,.12,12),C(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),dt.timberDark),s.build()}function No(s){let t=new Vt,e=9,n=7;t.add(Q(e+.8,.14,n+.8),C(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(Q(e,.22,n/i*.55),C(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(xe(.1,h,4),C(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(tt(.07,.09,.8,5),C(a,0,o),dt.timber);t.add(tt(.05,.07,1.9,5),C(e/2-1.3,0,.5),dt.timber),t.add(tt(.04,.04,1.2,5),C(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),dt.timber),t.add(Bt(.22,1),C(e/2-1.3,2,.5),14272928),t.add(xe(.34,.3,6),C(e/2-1.3,2.15,.5),6965802);let r=new ke(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,C(e/2-1.3,1.45,.5),dt.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function $c(s){let t=new Vt;t.add(Q(12.4,.5,6.6),C(0,-.2,0),dt.stone,{grad:[-.2,.3,.7,1.05]}),t.add(Q(11.4,2.5,4.4),C(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(Q(11.5,.4,4.5),C(0,2.2,-.8),8947848,{...Pi}),bs(t,11.4,2.7,1.43,16,0,.6),bs(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;Fo(t,0,2.8,-.8,e,n,i,dt.roofClay,8),t.add(tt(.1,.1,e+.6,6),C((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),dt.timber),Qi(t,0,.3,1.43,1.9,2),Qi(t,-4,.3,1.43,1.4,1.8),Qi(t,4,.3,1.43,1.4,1.8),oi(t,-2,1.5,1.45,.45,.6),oi(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(Q(.12,1.1,.12),C(a,.2,2.5),dt.timberDark),t.add(Q(1,.1,.1),C(a+.5,.9,2.5),dt.timberDark),t.add(tt(.025,.025,2.4,4),C(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(xe(.06,.22,4),C(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(tt(.5,.5,.1,14),C(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...Pi}),t.add(Bt(.14,0),C(-3.6+r*2.4,1.3,1.62),dt.bronze);t.add(tt(3.2,3.2,.1,24),C(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(tt(.12,.14,1.9,6),C(r,0,6.4),dt.timber),t.add(Q(.9,.12,.12),C(r,1.3,6.4),dt.timber),t.add(Bt(.2,0),C(r,1.85,6.4),13087364);return na(t,5.6,0,3.1,5.2,1.8),t.build()}function Kc(s){let t=new Vt;t.add(tt(2.6,2.9,.6,10),C(0,-.3,0),dt.stone,{grad:[0,.6,.7,1.1]}),t.add(tt(1.7,2.2,6.4,10),C(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(tt(1.75,1.75,.5,10),C(0,3.7,0),8947848,{...Pi}),t.add(tt(2.35,1.75,.6,10),C(0,6.5,0),dt.timber,{grad:[6.5,7.1,.7,1]}),t.add(tt(2.4,2.4,.22,10),C(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(Q(.7,.8,.5),C(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}Qi(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(Q(.2,.7,.35),C(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...zo});return t.add(tt(.07,.09,4,6),C(0,7,0),dt.timberDark),na(t,0,7,0,4.2,2),t.build()}function Dy(){let s=new Vt,t=15;s.add(Q(t,.22,1.9),C(-t/2+1,.55,0),dt.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(Q(.02,.01,1.92),C(-t+1+e*(t/28),.77,0),dt.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(tt(.13,.15,2.6,6),C(-t+1.3+e*2.2,-1.6,n),dt.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(tt(.2,.2,.5,8),C(-t+3+e*4,.77,1.2),6965802);return s.add(Q(1,.6,.8),C(-3.8,.77,-.6),dt.timber),s.add(Q(.9,.5,.7),C(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(tt(.18,.28,.55,8),C(-6.1,.77,-.5),10834735),s.add(tt(.18,.28,.55,8),C(-6.5,.77,.3),9652266),s.build()}function nf(s){let t=new Vt,e=9,n=14,i=new ce,r=[],a=[],o=[],l=v=>{let b=v/n,T=(b-.5)*e,E=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),R=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),U=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:T,beam:E,sheer:R,keel:U}},c=(v,b,T)=>[v,b,T],h=(v,b,T,E,R)=>{r.push(...v,...b,...T);for(let U=0;U<3;U++)a.push(E.r,E.g,E.b),o.push(R)},u=new it(9067058),d=new it(5913122),p=new it(8947848);for(let v=0;v<n;v++){let b=l(v),T=l(v+1);for(let E of[-1,1]){let R=c(b.x,b.keel,0),U=c(T.x,T.keel,0),_=c(b.x,(b.keel+b.sheer)*.4,E*b.beam),w=c(T.x,(T.keel+T.sheer)*.4,E*T.beam),F=c(b.x,b.sheer,E*b.beam*.92),V=c(T.x,T.sheer,E*T.beam*.92),Z=c(b.x,b.sheer-.34,E*b.beam*.97),L=c(T.x,T.sheer-.34,E*T.beam*.97);E>0?(h(R,U,w,d,0),h(R,w,_,d,0),h(_,w,L,u,0),h(_,L,Z,u,0),h(Z,L,V,p,1),h(Z,V,F,p,1)):(h(R,w,U,d,0),h(R,_,w,d,0),h(_,L,w,u,0),h(_,Z,L,u,0),h(Z,V,L,p,1),h(Z,F,V,p,1))}}i.setAttribute("position",new jt(r,3)),i.setAttribute("color",new jt(a,3)),i.setAttribute("aTeam",new jt(o,1));let f=i.attributes.position;for(let v=0;v<f.count;v+=3);i.computeVertexNormals(),t.add(Q(e*.78,.12,1.9),C(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(Q(.12,.2,2.5),C(-3+v*1.5,.82,0),dt.timber);let x=v=>{t.add(tt(.11,.17,2.2,6),C(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),dt.timber),t.add(Bt(.3,0),C(v*(e/2+.7),3,0),dt.bronze)};x(1),x(-1),t.add(tt(.12,.17,6.6,7),C(.4,.6,0),dt.timberDark,{grad:[.6,7.2,.7,1]}),t.add(tt(.07,.07,4.6,6),C(2.7,6,0,1,1,1,0,0,Math.PI/2),dt.timber),t.add(tt(.07,.07,4.6,6),C(2.7,2.8,0,1,1,1,0,0,Math.PI/2),dt.timber);let g=new ke(4.3,3.1,10,6);g.translate(0,1.55,0),t.add(g,C(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,b)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let b of[-1,1])t.add(tt(.035,.035,2.3,4),C(-2.2+v*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(tt(.2,.3,.55,8),C(-1.8+v*.5,.64,.4),10834735);let m=t.build();return Uy([i,m])}function Uy(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new ce,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new Ae(a,r))}return e}function sf(s){let t=Xn("A"),e=Xn("B"),n={},i=(a,o,l,c,h,u,d)=>{let p=new Qt(o,l);return p.castShadow=!0,p.receiveShadow=!0,p.position.set(c,d??bt(c,h),h),p.rotation.y=u,s.add(p),n[a]=p,p},r=a=>si(a);return i("hearth",ky("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,ia(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",jc(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",No(1),(()=>{let a=Xn("A");return Ji(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",No(2),(()=>{let a=Xn("A");return Ji(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",$c("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",Kc("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",Dy(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}function rf(){let s=new Vt;s.add(tt(3,3.1,.2,14),C(0,-.1,0),10718054,{grad:[-.1,.1,.8,1]}),s.add(tt(2.6,2.7,1.5,14),C(0,.1,0),14733992,{grad:[.1,1.6,.75,1.1]}),s.add(xe(2.9,2.2,14),C(0,1.6,0),13811600,{grad:[1.6,3.8,.7,1.15]}),s.add(tt(2.72,2.72,.3,14),C(0,1,0),8947848,{...Pi}),s.add(tt(.05,.07,1.6,5),C(0,3.7,0),dt.timberDark),na(s,0,3.8,0,1.4,1.2),Qi(s,0,.1,2.62,1.1,1.2);for(let t=0;t<3;t++)s.add(Q(.7,.5,.6),C(2.2+t*.1,.1+t*.45,-1.8,1,1,1,0,.3*t,0),dt.timber);for(let t=0;t<6;t++){let e=t*1.05;s.add(tt(.05,.05,1.2,4),C(Math.cos(e)*3.3,0,Math.sin(e)*3.3,1,1,1,0,0,0),dt.timberDark)}return s.build()}function af(){let s=new Vt;s.add(Q(7.4,.3,6.2),C(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[t,e]of[[-3.2,2.5],[3.2,2.5],[-3.2,-2.5],[3.2,-2.5]])s.add(tt(.16,.2,3.2,6),C(t,.2,e),dt.timber,{grad:[.2,3.4,.65,1.05]});for(let t=0;t<8;t++)s.add(Q(.92,.1,6.4),C(-3.2+t*.92,3.3+t%2*.02,0,1,1,1,0,0,(t%2,0)),t%2?15260864:8010394,{grad:[3.3,3.45,.9,1.1]});s.add(Q(7.5,.4,.2),C(0,3,3.1),8947848,{...Pi}),s.add(Q(5.6,.9,1),C(0,.2,-1.9),dt.timber,{grad:[.2,1.1,.7,1.05]});for(let t=0;t<5;t++)s.add(tt(.2,.34,.45,8),C(-2.4+t*1.1,1.1,-1.9),t%2?11557167:10243626,{grad:[1.1,1.55,.7,1.2]});s.add(tt(.04,.04,1.5,4),C(2.4,.2,1.3),dt.timberDark),s.add(Q(1.2,.05,.05),C(2.4,1.7,1.3),dt.bronze),s.add(tt(.25,.25,.04,10),C(1.85,1.35,1.3),dt.bronze),s.add(tt(.25,.25,.04,10),C(2.95,1.35,1.3),dt.bronze);for(let t=0;t<3;t++)s.add(tt(.3,.3,1,8),C(-2.8+t*.7,.2,1.5,1,1,1,Math.PI/2,.2*t,0),[6965898,14263882,4885114][t],{grad:[.2,1.2,.8,1.15]});return s.build()}function of(){let s=new Vt;s.add(tt(1.3,1.5,.5,8),C(0,-.1,0),9407104,{grad:[-.1,.4,.8,1]}),s.add(tt(.7,1,4.2,8),C(0,.4,0),14736587,{grad:[.4,4.6,.7,1.1]});for(let t of[1.4,2.6])s.add(tt(.74,.74,.3,8),C(0,t,0),3828354,{grad:[t,t+.3,.9,1]});return s.add(tt(1,.8,.3,8),C(0,4.6,0),6969928),s.add(tt(.9,.5,.5,8),C(0,4.9,0),8947848,{...Pi}),s.add(Bt(.55,1),C(0,5.5,0),16756800,{...zo}),s.build()}var lf=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],ve=ne;var Ny=`
attribute float aPart; attribute float aTeam; attribute vec4 aAnim; attribute vec3 aTeamCol;
uniform float uTime;
vec3 rotX(vec3 p, vec3 pv, float a){ float c=cos(a), s=sin(a); vec3 d=p-pv; return pv + vec3(d.x, d.y*c - d.z*s, d.y*s + d.z*c); }
// aAnim: x fasoffset, y tillst\xE5nd (0 stilla, 1 g\xE5, 2 arbeta, 3 sl\xE5ss), z hastighet, w slump
void unitAnim(inout vec3 p, inout vec3 n){
  float st = aAnim.y; float t = uTime*aAnim.z*(st==1.0?5.2:1.0) + aAnim.x;
  float sw = sin(t);
  float legA = 0.0, armLA = 0.0, armRA = 0.0, bob = 0.0, lean = 0.0, lunge = 0.0;
  if (st == 1.0) { legA = sw*0.75; armLA = -sw*0.65; armRA = sw*0.35; bob = abs(sw)*0.05; lean = 0.08; }
  else if (st == 2.0) { float w = uTime*5.4 + aAnim.x; armRA = -1.0 - sin(w)*0.95; armLA = -0.5 + sin(w)*0.2; lean = 0.18 + max(0.0, sin(w))*0.12; bob = abs(sin(w))*0.015; }
  else if (st == 3.0) { float w = uTime*(2.4+aAnim.w*0.9) + aAnim.x; float k = max(0.0, sin(w)); armRA = -1.3 - k*1.6; armLA = -0.9; lunge = k*0.2; lean = 0.15 + k*0.2; legA = (sin(w*2.0)*0.25); bob = k*0.02; }
  else { bob = sin(uTime*1.6 + aAnim.x)*0.008; armLA = sin(uTime*1.3 + aAnim.x)*0.04; armRA = -armLA; }
  float part = aPart;
  vec3 hip = vec3(0.0, 0.62, 0.0);
  if (part > 0.5 && part < 1.5) { p = rotX(p, vec3(0.11, 0.62, 0.0), legA); n = rotX(n, vec3(0.0), legA); }
  else if (part > 1.5 && part < 2.5) { p = rotX(p, vec3(-0.11, 0.62, 0.0), -legA); n = rotX(n, vec3(0.0), -legA); }
  else if (part > 2.5 && part < 3.5) { p = rotX(p, vec3(0.3, 1.08, 0.0), armLA); n = rotX(n, vec3(0.0), armLA); }
  else if (part > 3.5 && part < 4.5) { p = rotX(p, vec3(-0.3, 1.08, 0.0), armRA); n = rotX(n, vec3(0.0), armRA); }
  // kroppen lutar fram\xE5t kring h\xF6ften
  p = rotX(p, hip, lean); n = rotX(n, vec3(0.0), lean);
  p.y += bob; p.z += lunge;
}
`;function Zc(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=he.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Ny}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function Tn(s,t,e,n=.16,i=0){s.add(Bt(n,1),C(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(Bt(.035,0),C(0,t-.01,i+n*.95),3810328)}function qn(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(tt(i*.8,i,.6,6),C(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(tt(i*.95,i*1.15,.3,6),C(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(Q(.12,.06,.24),C(r*.11,0,.05),4862752,{extra:{aPart:a}})}function Yn(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(tt(.045,.06,.5,6),C(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(Bt(.06,0),C(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(tt(.065,.075,.2,6),C(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}var De={aTeam:1};function jn(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(tt(e*.85,e*.7,n-.62,8),C(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(tt(e*.74,e*.74,.07,8),C(0,.78,0,1,1,.7),r),i&&s.add(tt(e*.72,e*1.05,i,9),C(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function zy(){let s=new Vt,t=13209443;return qn(s,13281146,0,!0),jn(s,14930856,.28,1.1,.22),Yn(s,t,14008977),Tn(s,1.27,t),s.add(tt(.3,.3,.025,12),C(0,1.4,0),14730090),s.add(xe(.16,.14,8),C(0,1.4,0),13676629),s.add(Bt(.2,1),C(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(Q(.5,.06,.34),C(0,1.05,-.12),8947848,{extra:De}),s.add(tt(.02,.025,.95,5),C(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(Q(.3,.06,.1),C(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function Fy(){let s=new Vt,t=12156244;return qn(s,12556906,ve.bronze,!0,.085),jn(s,15326659,.34,1.14,.2),s.add(Q(.66,.1,.38),C(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),s.add(tt(.3,.26,.38,8),C(0,.78,0,1,1,.72),ve.bronze,{grad:[.78,1.16,.75,1.3]}),Yn(s,t,15326659),Tn(s,1.3,t,.15),s.add(Bt(.2,1),C(0,1.34,0,1,.85,1),ve.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(Q(.05,.2,.42),C(0,1.5,-.02),8947848,{extra:De}),s.add(Q(.05,.16,.12),C(.17,1.22,.06),ve.bronze),s.add(Q(.05,.16,.12),C(-.17,1.22,.06),ve.bronze),s.add(tt(.44,.44,.07,16),C(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.46,.46,.05,16),C(.4,.64,.1,1,1,1,Math.PI/2,0,0),ve.bronze,{extra:{aPart:3}}),s.add(Bt(.1,1),C(.4,1.06,.2,1,1,.5),ve.bronze,{extra:{aPart:3}}),s.add(tt(.022,.026,2.3,5),C(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(xe(.065,.3,5),C(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function Oy(){let s=new Vt,t=14726284;return qn(s,13217920,0,!0,.065),jn(s,13809798,.25,1.08,.17),s.add(Q(.5,.07,.34),C(0,.62,0),8947848,{extra:De,grad:[.62,.7,1,1]}),Yn(s,t,13809798),Tn(s,1.24,t,.145),s.add(tt(.155,.155,.05,10),C(0,1.27,0),8947848,{extra:De}),s.add(Bt(.16,1),C(0,1.33,-.02,1,.5,1),3810328),s.add(Bt(.12,1),C(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(Bt(.04,0),C(.2,.84,.1),10131088),s.add(tt(.012,.012,.8,4),C(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.045,0),C(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(Q(.07,.1,.05),C(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function By(){let s=new Vt,t=14263418;qn(s,10123858,0,!0,.07),jn(s,9402966,.25,1.08,.12,4862752),s.add(Q(.5,.07,.32),C(0,.9,0),8947848,{extra:De,grad:[.9,.97,1,1]}),Yn(s,t,9402966),Tn(s,1.24,t,.145),s.add(Bt(.165,1),C(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(Q(.04,.22,.04),C(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:De}),s.add(tt(.27,.27,.05,12),C(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(Bt(.07,1),C(.36,1.05,.18,1,1,.5),ve.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(tt(.016,.018,1.5,4),C(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(xe(.045,.2,4),C(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function Hy(){let s=new Vt,t=12156244;qn(s,12556906,ve.bronze,!0,.09),jn(s,15326659,.36,1.16,.24),s.add(tt(.36,.3,.42,8),C(0,.78,0,1,1,.74),ve.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(Q(.7,.1,.4),C(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),Yn(s,t,ve.bronze),Tn(s,1.32,t,.155),s.add(Bt(.21,1),C(0,1.36,0,1,.9,1),ve.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(Q(.08,.32,.5),C(0,1.5,-.02),8947848,{extra:De}),s.add(Q(.06,.12,.62),C(0,1.8,-.04),8947848,{extra:De});let e=new ke(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,C(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:De});let n=e.clone();return n.rotateY(Math.PI),s.add(n,C(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:De}),s.add(tt(.38,.38,.06,16),C(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.4,.4,.045,16),C(.42,.7,.1,1,1,1,Math.PI/2,0,0),ve.bronze,{extra:{aPart:3}}),s.add(Q(.07,1,.025),C(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.2,.04,.05),C(-.3,.07,.24),ve.bronze,{extra:{aPart:4}}),s.build()}function Vy(){let s=new Vt,t=12156244;return qn(s,9075292,ve.bronze,!0,.1),jn(s,12166266,.4,1.12,.12),s.add(Q(.8,.12,.45),C(0,.66,0),8947848,{extra:De,grad:[.62,.78,1,1]}),Yn(s,t,9075292),Tn(s,1.3,t,.16),s.add(Bt(.2,1),C(0,1.34,0,1,.75,1),6965802,{grad:[1.2,1.5,.8,1.2]}),s.add(tt(.14,.16,2.1,7),C(0,1.05,0,1,1,1,Math.PI/2,0,0),8018486,{extra:{aPart:0}}),s.add(xe(.2,.35,6),C(0,1.05,1.2,1,1,1,Math.PI/2,0,0),ve.bronze),s.add(tt(.2,.2,.06,8),C(0,1.05,.5,1,1,1,Math.PI/2,0,0),ve.bronze),s.build()}function Gy(){let s=new Vt,t=14263418;s.add(Q(.5,.5,1.5),C(0,.55,0),8016432,{grad:[.55,1.05,.8,1.1],jitter:.02}),s.add(Q(.4,.55,.4),C(0,.95,.75,1,1,1,-.5,0,0),8016432),s.add(Q(.26,.3,.5),C(0,1.2,1.05,1,1,1,-.3,0,0),6964262),s.add(Q(.54,.06,.8),C(0,1.05,-.05),8947848,{extra:De});for(let[e,n,i]of[[.18,.55,1],[-.18,.55,2],[.18,-.55,2],[-.18,-.55,1]])s.add(tt(.06,.08,.65,5),C(e,0,n),5913120,{extra:{aPart:i}});return s.add(Q(.08,.5,.1),C(0,.85,-.78,1,1,1,.5,0,0),2759184),s.add(tt(.13,.12,.5,6),C(0,1,-.05),13217920),Tn(s,1.62,t,.13,-.05),s.add(tt(.015,.015,1.5,4),C(.28,.9,0,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(xe(.04,.2,4),C(.28,2.35,.1),13813671,{extra:{aPart:4}}),s.build()}function Wy(){let s=new Vt,t=13209443;return qn(s,5917290,0,!0,.07),jn(s,6965898,.28,1.1,.2,14263882),s.add(Q(.55,.07,.34),C(0,.9,0),8947848,{extra:De}),Yn(s,t,6965898),Tn(s,1.25,t,.145),s.add(Bt(.16,1),C(0,1.3,0,1,.7,1),14263882,{grad:[1.2,1.45,.8,1.2]}),s.add(Bt(.1,1),C(-.2,.7,.1),14271594,{jitter:.02}),s.add(Q(.06,.7,.03),C(-.3,.1,.12,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.2,.04,.05),C(-.3,.75,.12),ve.bronze,{extra:{aPart:4}}),s.build()}function Xy(){let s=new Vt,t=14726284;return qn(s,3824234,0,!0,.065),jn(s,4881034,.27,1.12,.3),s.add(Q(.5,.06,.32),C(0,.92,0),8947848,{extra:De}),Yn(s,t,4881034),Tn(s,1.27,t,.145),s.add(xe(.2,.45,7),C(0,1.35,-.02),2771546),s.add(tt(.02,.025,2.3,5),C(-.3,-.3,.1,1,1,1,.04,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.12,1),C(-.3,2,.2),8376575,{extra:{aPart:4,aTeam:0}}),s.add(Q(.5,.7,.04),C(0,.55,-.2,1,1,1,.1,0,0),5933722),s.build()}function qy(){let s=new Vt,t=12156244;return qn(s,10127978,ve.bronze,!0,.095),jn(s,14273706,.38,1.14,.22),s.add(tt(.38,.32,.46,8),C(0,.78,0,1,1,.76),ve.bronze,{grad:[.78,1.24,.75,1.35]}),s.add(Q(.72,.1,.42),C(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),Yn(s,t,ve.bronze),Tn(s,1.32,t,.155),s.add(Bt(.22,1),C(0,1.37,0,1,.95,1),ve.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(Q(.62,.95,.07),C(.38,.35,.16),16777215,{extra:{aPart:3,aTeam:1}}),s.add(Q(.66,.99,.05),C(.38,.33,.12),ve.bronze,{extra:{aPart:3}}),s.add(tt(.02,.025,2,5),C(-.3,-.1,.1,1,1,1,.06,0,0),9071162,{extra:{aPart:4}}),s.add(xe(.05,.28,4),C(-.3,1.9,.22),13813671,{extra:{aPart:4}}),s.build()}function Yy(){let s=new Vt,t=14263418;s.add(Q(.46,.46,1.4),C(0,.55,0),12096614,{grad:[.55,1,.8,1.1],jitter:.02}),s.add(Q(.38,.52,.38),C(0,.95,.7,1,1,1,-.5,0,0),12096614),s.add(Q(.24,.28,.46),C(0,1.18,.98,1,1,1,-.3,0,0),10518354),s.add(Q(.5,.06,.74),C(0,1.02,-.05),8947848,{extra:De});for(let[e,n,i]of[[.17,.5,1],[-.17,.5,2],[.17,-.5,2],[-.17,-.5,1]])s.add(tt(.055,.075,.62,5),C(e,0,n),6965802,{extra:{aPart:i}});return s.add(tt(.12,.11,.46,6),C(0,.98,-.05),5933642),Tn(s,1.58,t,.125,-.05),s.add(xe(.1,.35,5),C(0,1.72,-.05),15788752),s.add(tt(.015,.02,1.2,4),C(-.3,.9,.15,1,1,1,0,0,0),6961690,{extra:{aPart:4}}),s.add(Q(.04,.9,.04),C(.28,1,0,1,1,1,.1,0,.3),9071162,{extra:{aPart:4}}),s.build()}function jy(){let s=new Vt,t=13209443;return qn(s,3811914,ve.bronze,!0,.09),jn(s,4860522,.36,1.14,.2,14263882),s.add(Q(.7,.1,.4),C(0,.9,0),8947848,{extra:De}),s.add(tt(.36,.3,.4,8),C(0,.8,0,1,1,.74),14263882,{grad:[.8,1.2,.75,1.3]}),Yn(s,t,4860522),Tn(s,1.3,t,.15),s.add(Bt(.18,1),C(0,1.35,0,1,.8,1),2759226,{grad:[1.2,1.5,.8,1.2]}),s.add(Bt(.07,0),C(0,1.52,0),14263882),s.add(Q(.1,1.15,.03),C(-.3,0,.2,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.28,.05,.06),C(-.3,.12,.2),14263882,{extra:{aPart:4}}),s.build()}function $y(){let s=new Vt,t=14726284;return qn(s,3824234,ve.bronze,!0,.09),jn(s,4881034,.36,1.14,.26),s.add(Q(.7,.1,.4),C(0,.62,0),8947848,{extra:De}),s.add(tt(.35,.3,.42,8),C(0,.8,0,1,1,.74),6982292,{grad:[.8,1.2,.75,1.3]}),Yn(s,t,4881034),Tn(s,1.3,t,.15),s.add(xe(.2,.4,7),C(0,1.36,-.02),2771546),s.add(Bt(.3,1),C(.4,.75,.15,.4,1.4,1),16777215,{extra:{aPart:3,aTeam:1}}),s.add(tt(.035,.04,1.3,5),C(-.3,-.05,.1,1,1,1,.1,0,0),5913120,{extra:{aPart:4}}),s.add(Bt(.16,1),C(-.3,1.25,.2),8030868,{extra:{aPart:4}}),s.build()}var Ky={worker:zy,holder:Fy,slinger:Oy,runner:By,chief:Hy,breaker:Vy,rider:Gy,hireling:Wy,stormer:Xy,guard:qy,archer:Yy,bodyguard:jy,wavebreaker:$y},Zy={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28,breaker:1.2,rider:1.1,hireling:.98,stormer:1,guard:1.1,archer:1.1,bodyguard:1.08,wavebreaker:1.08},Jc=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=Ky[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new jt(new Float32Array(r),1));let a=new Pe({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:Ha,stencilZPass:sd});Zc(a,!0,!0),this.mesh=new Ce(i,a,e),this.anim=new Ei(new Float32Array(e*4),4),this.anim.setUsage(od),this.tcol=new Ei(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new fs({depthPacking:qr});Zc(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Ce(i,Jy(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};function Jy(){let s=new Le({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:Sc,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:rd,stencilFail:Kn,stencilZFail:Kn,stencilZPass:Kn});Zc(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}var Oo={A:new it(ne.teamA),B:new it(ne.teamB)};function hf(s,t,e){if(Oo.A.setHex(s),Oo.B.setHex(t),e)for(let n of e.agents){let i=e.meshes[n.type],r=Oo[n.team];i.tcol.setXYZ(n.slot,r.r,r.g,r.b),i.tcol.needsUpdate=!0}}var cf={idle:0,walk:1,work:2,fight:3},_r=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new se;this.meshes={};for(let n of lf)this.meshes[n]=new Jc(n,n==="chief"?40:n==="worker"||n==="holder"||n==="slinger"||n==="runner"?e:Math.max(320,e),t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:Zy[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,cf[n.mode],1,Math.random());let i=Oo[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}release(t){let e=this.agents.indexOf(t);if(e<0)return;this.agents.splice(e,1);let n=this.meshes[t.type],i=--n.n;if(t.slot!==i){let r=this.agents.find(a=>a.type===t.type&&a.slot===i);r.slot=t.slot,n.tcol.copyAt(t.slot,n.tcol,i),n.anim.copyAt(t.slot,n.anim,i),n.tcol.needsUpdate=!0}n.mesh.count=n.xray.count=n.n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=bt(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,cf[e.mode],r,n.anim.getW(e.slot))}for(let e of lf){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}};var Mr={uNight:{value:0},uPx:{value:1}};function Bo(s){let t=new ce,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new Ae(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new Ae(e,4)),t.boundingSphere=new On(s.origin.clone(),200);let n=new de({transparent:!0,depthWrite:!1,blending:s.additive?js:Bi,uniforms:{uTime:he.time,uWind:he.wind,uNight:Mr.uNight,uPx:Mr.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new it(s.color0)},uC1:{value:new it(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
      attribute vec4 aSeed; uniform float uTime, uLife, uWindK, uS0, uS1, uAlpha, uFlick, uNightOnly, uNight, uPx; uniform vec3 uOrigin, uSpread, uVel; uniform vec2 uWind;
      varying float vA; varying float vAge;
      void main(){
        float a = fract(uTime/uLife + aSeed.x);
        vAge = a;
        vec3 p = uOrigin + (aSeed.yzw-0.5)*uSpread + uVel*a*uLife;
        p.xz += uWind*uWindK*a*a*uLife + vec2(sin(uTime*0.9+aSeed.y*20.0*a), cos(uTime*0.8+aSeed.z*20.0*a))*0.25*a;
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_Position = projectionMatrix*mv;
        float s = mix(uS0, uS1, a);
        gl_PointSize = s * uPx * 600.0 / max(1.0, -mv.z);
        float fl = 1.0 + uFlick*(sin(uTime*18.0+aSeed.x*40.0)*0.5);
        vA = uAlpha * smoothstep(0.0,0.12,a) * (1.0-smoothstep(0.55,1.0,a)) * fl * mix(1.0, uNight, uNightOnly);
      }`,fragmentShader:`
      uniform vec3 uC0, uC1; varying float vA; varying float vAge;
      void main(){ float d = length(gl_PointCoord-0.5); float k = smoothstep(0.5, 0.05, d); if (k<0.01) discard;
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new io(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function uf(s){let t=si("hearth"),e=(r,a,o)=>new k(r,a,o),n=[],i=(r,a,o,l=1)=>Bo({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=si(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(Bo({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(Bo({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(Bo({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var Ho=class{constructor(t){this.el=t;this.target=new k(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new k(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.rpend=null;this.wasDrag=!1;this.lx=0;this.ly=0;this.mouse=new xt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new ar;this.cam=new hn(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===2&&(this.rpend={x:e.clientX,y:e.clientY},this.wasDrag=!1),e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag&&(this.el.style.cursor=""),this.drag=!1,this.rpend=null}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.rpend&&!this.drag&&Math.hypot(e.clientX-this.rpend.x,e.clientY-this.rpend.y)>7&&(this.drag=!0,this.wasDrag=!0,this.lx=e.clientX,this.ly=e.clientY,this.introOn=!1,this.el.style.cursor="grabbing"),this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=mn(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new k;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(bt(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=mn(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=mn(this.tDist*(1+t*1.2),14,120)),this.tT.x=mn(this.tT.x,-en,en),this.tT.z=mn(this.tT.z,-en,en);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),p=d*d*(3-2*d),f=new k(-58,22,30),x=new k(this.tT.x,0,this.tT.z);this.target.set(Xe.lerp(-28,this.tT.x,p),2.5,Xe.lerp(14,this.tT.z,p)),this.yaw=Xe.lerp(-.7,this.tYaw,p),this.dist=Xe.lerp(28,this.tDist,p),this.pitch=Xe.lerp(.5,.92,p),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=bt(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}};var Vo=class{constructor(t,e){this.v=t;this.scene=e;this.flags=[];this.rings=[];this.built=!1;this.mat=Xn("A");this.ray=new k}build(){if(this.built)return;let t=this.v.sim.villages;t.list.length&&(this.built=!0,t.list.forEach((e,n)=>{for(let o=0;o<3;o++){let l=o*2.1+n,c=3.2+o%2*.8,h=new Qt(ia(n+o,"A"),this.mat);h.scale.setScalar(.62),h.position.set(e.x+Math.cos(l)*c,bt(e.x+Math.cos(l)*c,e.z+Math.sin(l)*c)-.05,e.z+Math.sin(l)*c),h.rotation.y=-l+1.2,h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let i=new Qt(new ir(.07,.09,4.6,6),new Pe({color:4862752}));i.position.set(e.x,bt(e.x,e.z)+2.3,e.z),i.castShadow=!0,this.scene.add(i);let r=new Qt(new Si(1.6,.9,.06),new Pe({color:8947848,emissive:2236962}));r.position.set(e.x+.85,bt(e.x,e.z)+4,e.z),this.scene.add(r),this.flags.push(r);let a=new Qt(new wi(4.6,5,40,1,0,.01),new Le({color:16777215,transparent:!0,opacity:.8,side:In,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e.x,bt(e.x,e.z)+.15,e.z),a.renderOrder=3,this.scene.add(a),this.rings.push(a)}))}update(){if(!this.built)return;let t=this.v.sim.villages,e=this.v.folks;t.list.forEach((n,i)=>{let r=n.owner<0?8947848:new it(Vn[e[n.owner]].color).multiplyScalar(n.owner===1&&e[0]===e[1]?.55:1).getHex(),a=this.flags[i].material;a.color.setHex(r),a.emissive.setHex(r).multiplyScalar(.25);let o=Math.max(.02,n.trust/100),l=this.rings[i].geometry,c=Math.round(o*40);(this.rings[i].userData.key??-1)!==c&&(this.rings[i].userData.key=c,l.dispose(),this.rings[i].geometry=new wi(4.6,5,40,1,0,Math.PI*2*o)),this.rings[i].material.color.setHex(r),this.rings[i].visible=n.owner>=0&&this.v.sim.fog.at(0,n.x,n.z)>0})}pick(t,e){if(!this.built)return-1;let n=-1,i=46;return this.v.sim.villages.list.forEach((r,a)=>{if(this.ray.set(r.x,bt(r.x,r.z)+2,r.z).project(this.v.rc.cam),this.ray.z>1)return;let o=Math.hypot((this.ray.x*.5+.5)*innerWidth-t,(-this.ray.y*.5+.5)*innerHeight-e);o<i&&(i=o,n=a)}),n}};var df=Ro,Ue=s=>document.getElementById(s),ff=s=>s.map((t,e)=>t?`${t} ${Gn[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",pf={KeyH:K.house,KeyL:K.store,KeyG:K.field,KeyK:K.barracks,KeyY:K.tower,KeyB:K.camp,KeyV:K.market,KeyN:K.beacon},Go=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.selVillage=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=Xn("A");this.matB=Xn("B");this.ray=new ar;this.houseN=3;this.groveIdx=new Map;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this.growing=new Map;this.solTap={t:0,idle:!1};this._rb="";let r=t.sim.eco;this.nStatic=fr.length+2,this.statics=fr.map(g=>n[g.id]),this.meshes=this.statics.slice();let a=new Vt;for(let g=0;g<6;g++){let m=g*1.05;a.add(Bt(.1,1),C(Math.cos(m)*.36,.55+g%2*.22,Math.sin(m)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(g=>g.kind==="bus").length,c=r.nodes.filter(g=>g.kind==="ore").length;this.berries=new Ce(o,new Pe({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new Vt;for(let g=0;g<5;g++){let m=g*1.3;h.add(xe(.34,1.3+g%3*.35,5),C(Math.cos(m)*.7,.2,Math.sin(m)*.7,1,1,1,.15*g,m,.2),16777215,{})}this.ores=new Ce(h.build(),new Pe({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+6*ri);let u=new Vt;for(let g=0;g<7;g++){let m=g*.9;u.add(xe(.07,1.5+g%3*.4,4),C(Math.cos(m)*.4,.7,Math.sin(m)*.4,1,1,1,.12*(g%3-1),m,.1),16777215,{})}this.reeds=new Ce(u.build(),new Pe({color:9224282,roughness:.8,flatShading:!0}),14*ri),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new Vt;for(let g=0;g<4;g++){let m=g*1.6;d.add(xe(.9,2.6-g%2*.5,7),C(Math.cos(m)*.9,.2,Math.sin(m)*.9),16777215,{})}this.groves=new Ce(d.build(),new Pe({color:4161338,roughness:.9,flatShading:!0}),10*ri),this.groves.count=0,this.groves.frustumCulled=!1,this.groves.castShadow=!0,e.add(this.groves);let p=new se,f=0,x=0;r.nodes.forEach((g,m)=>{g.kind==="bus"?(p.position.set(g.x,bt(g.x,g.z),g.z),p.scale.setScalar(1.15),p.rotation.set(0,m,0),p.updateMatrix(),this.berries.setMatrixAt(f,p.matrix),this.berryIdx.set(m,f++)):g.kind==="ore"&&(p.position.set(g.x,bt(g.x,g.z)+.1,g.z),p.scale.setScalar(Math.max(.8,g.reach*.3)),p.rotation.set(0,m*2,0),p.updateMatrix(),this.ores.setMatrixAt(x,p.matrix),this.oreIdx.set(m,x++))}),this.oreN=x,this.berries.count=f,this.ores.count=x;for(let g of[this.berries,this.ores])g.frustumCulled=!1,g.castShadow=!0,g.instanceMatrix.needsUpdate=!0,e.add(g);this.outline=new no(new ce().setAttribute("position",new jt(new Float32Array(12),3)),new Hr({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===K.house?ia(e,"A"):t===K.store?jc():t===K.field?No(e):t===K.tower?Kc("A"):t===K.camp?rf():t===K.market?af():t===K.beacon?of():$c("A")}groundH(t,e,n,i){return Math.max(bt(t,e),bt(t-n,e-i),bt(t+n,e-i),bt(t-n,e+i),bt(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new Qt(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===K.field?.02:.1),i.z),i.kind===K.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==K.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(Ao[r.kind]+" klar"),Oe.build())}this.growGroves(t),this.toastT-=t,this.toastT<0&&(Ue("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,bt(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}restoreNodes(t){this.v.sim.eco.nodes.forEach((e,n)=>{n>=t&&e.alive&&this.addNode(n),n<t&&!e.alive&&this.nodeGone(n,e)});for(let e of this.v.sim.eco.buildings)e.dead&&this.collapse.set(e.id,1)}nodeGone(t,e){if(this.growing.delete(t),e.kind==="reed"){let n=this.reedIdx.get(t);n!==void 0&&(this.reeds.setMatrixAt(n,new te().makeScale(0,0,0)),this.reeds.instanceMatrix.needsUpdate=!0)}else if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new te().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new te().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else if(e.kind==="sapl"){let n=this.groveIdx.get(t);n!==void 0&&(this.groves.setMatrixAt(n,new te().makeScale(0,0,0)),this.groves.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&e.idx>=0&&this.hideProp(e.kind,e.idx)}growGroves(t){if(!this.growing.size)return;let e=new se;for(let[n,i]of this.growing){let r=this.v.sim.eco.nodes[n],a=Math.min(1,i+t/6);e.position.set(r.x,bt(r.x,r.z),r.z),e.rotation.set(0,n,0),e.scale.setScalar(.1+a*1.05),e.updateMatrix(),this.groves.setMatrixAt(this.groveIdx.get(n),e.matrix),a>=1?this.growing.delete(n):this.growing.set(n,a)}this.groves.instanceMatrix.needsUpdate=!0}addNode(t){let e=this.v.sim.eco.nodes[t],n=new se;if(n.position.set(e.x,e.kind==="ore"?bt(e.x,e.z)+.1:bt(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="sapl"){n.scale.setScalar(.1),n.position.y=bt(e.x,e.z),n.updateMatrix();let i=this.groves.count++;this.groves.setMatrixAt(i,n.matrix),this.groveIdx.set(t,i),this.growing.set(t,0)}else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=Bc[t.node??0];t.text==="warn"&&Oe.horn(),t.text==="done"&&(Oe.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"&&e.revealed(0)?this.toast(`Skifte ${Oc[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=Ue("skbtn"),r=Ue("skban"),a=Ue("skpop"),o=Ue("science"),l=t.research.available(0);o.hidden=!this.v.started||!e.level[0]||t.winner>=0,o.textContent=l?"Forskning +"+l:"Forskning",t.winner>=0&&(Ue("tracks").hidden=!0);let c=e.cost(0),h=f=>["Mat","Virke","Malm"].map((x,g)=>f[g]?`${f[g]} ${x}`:"").filter(Boolean).join(" + "),u=e.level[0]===e.stage&&!e.pending&&e.stage<ri,d=e.level[0]<e.stage&&e.follow[0]<0,p=e.pending&&t.folk[0]!==1&&e.pending.team!==0&&e.pending.at-t.tick>600;if(e.pending&&p)r.style.display="block",r.innerHTML="<b>N\xE5got r\xF6r sig i v\xE4rlden</b><br><small>St\xE4ppvandrarna hade sett det komma. Du f\xE5r veta mer om en stund.</small>";else if(e.pending){let f=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${Bc[e.pending.variant]}</b> om ${f} s<br><small>${e.pending.variant===2?"Storm: skogen rycks upp och nya lundar v\xE4xer.":e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(e.pending?.variant===0&&!p){let f=n.buildings.filter(x=>!x.dead&&x.team===0&&e.threatened(0,x.x,x.z));r.innerHTML+="<br>Hotade byggnader p\xE5 minikartan \xB7 "+f.length}if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=ri||!u&&!d&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",u)i.textContent=`Skifte ${Oc[e.stage]}`,i.title=c?h(c):"",i.classList.add("go");else if(d){let f=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=f>0?`Eftersken: halv kostnad ${f} s`:"L\xE4r Skiftet",i.title=c?h(c):"",i.classList.toggle("go",f>0)}else i.style.display="none";!u&&!d&&(a.style.display="none")}bindSkifte(){let t=Ue("skpop");Ue("skbtn").addEventListener("click",()=>{Ue("tracks").hidden=!0;let e=this.v.sim,n=e.skifte;if(n.level[0]<n.stage){e.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0);if(!i)return;let r=[0,1,2].every(c=>e.eco.res[c]>=i[c]),a=(c,h,u)=>`<button data-v="${c}" class="${r?"":"no"}"><b>${h}</b>${u}<br><small>${["Mat","Virke","Malm"].map((d,p)=>i[p]?i[p]+" "+d:"").filter(Boolean).join(" + ")}</small></button>`,o=e.folk[0]===3?a(2,"Storm","Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar v\xE4xer p\xE5 \xF6ppna platser. Havet st\xE5r still."):"",l=e.eco.buildings.filter(c=>!c.dead&&c.team===0&&n.threatened(0,c.x,c.z));t.innerHTML=a(0,"V\xE5tt \xB7 "+l.length+(l.length===1?" hotad byggnad":" hotade byggnader"),"Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar.")+o,t.style.display=t.style.display==="flex"?"none":"flex",t.onmouseleave=()=>{this.v.preview=-1},t.querySelectorAll("button").forEach(c=>{c.onmouseenter=c.onfocus=()=>{this.v.preview=Number(c.dataset.v)}}),t.querySelectorAll("button").forEach(c=>c.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}e.command({type:"shift",ids:[],kind:parseInt(c.dataset.v,10),team:0}),t.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&Oe.err();let e=Ue("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new k,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,bt(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new xt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===K.field&&!1||a.kind===K.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.selVillage=-1,this.refresh(!0)}selectVillage(t){this.selVillage=t,this.selBld=-1,this.refresh(!0)}startPlace(t){if(this.v.amoveMode=!1,this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new Qt(this.geoFor(t,1),new Le({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===K.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new xt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=gr[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast(this.v.sim.eco.canPlace(this.placing,this.ghostPos.x,this.ghostPos.z,0)??"V\xE4lj en plats p\xE5 marken"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i,r=!1){let a=this.v,o=a.sim,l=[...a.selected];if(this.placing)return this.cancelPlace(),!0;if(!l.length&&this.selBld>=0){let d=o.eco.buildings[this.selBld];if(!d||!o.eco.trainable(d).length)return!0;let p=this.nodeAt(t,e);return o.command({type:"rally",ids:[],bld:d.id,x:n,z:i,node:p}),a.flash(p>=0?o.eco.nodes[p].x:n,p>=0?o.eco.nodes[p].z:i),!0}let c=l.filter(d=>o.type[d]===0);if(!c.length)return!1;let h=this.buildingAt(t,e);if(h>=0){let d=o.eco.buildings[h];if(d.team===0&&!d.done){o.command({type:"assist",append:r,ids:c,bld:h});let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}}let u=this.nodeAt(t,e);if(u>=0){o.command({type:"gather",append:r,ids:c,node:u});let d=o.eco.nodes[u];a.flash(d.x,d.z);let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=Ue("tip");if(this.v.amoveMode){n.style.display="none",this.v.canvas.style.cursor="crosshair";return}if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="sapl"?"Ny lund":r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${Gn[Math.min(2,r.type)]} kvar`;let o=[...this.v.selected].some(l=>this.v.sim.type[l]===0);o&&(n.textContent+=" \xB7 H\xF6gerklicka f\xF6r att samla"),this.v.canvas.style.cursor=o?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"&&!(!this.v.started||this.v.paused||this.v.sim.winner>=0)){if(t.code in pf&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)){let e=pf[t.code];Qr[e]!==void 0&&Qr[e]!==this.v.sim.folk[0]?this.toast("Det \xE4r inte ditt folks byggnad"):this.startPlace(e)}if(t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=this.v.sim.eco.trainable(e)[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),t.code==="Comma"&&this.selectSoldiers(!0),(t.code==="Slash"||t.code==="Minus"||t.code==="NumpadSubtract")&&this.selectSoldiers(!1),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),Ue("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="feed"?this.v.sim.command({type:"feed",ids:[],kind:i}):n==="trade"?this.v.sim.command({type:"trade",ids:[],kind:i}):n==="pack"?this.v.sim.command({type:"pack",ids:[],tbld:this.selBld}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),Ue("idle").addEventListener("click",()=>this.selectIdle()),Ue("idlesol").addEventListener("click",()=>this.selectSoldiers(!0)),Ue("allsol").addEventListener("click",()=>this.selectSoldiers(!1))}soldiers(t){let e=this.v.sim,n=e.combat,i=[];for(let r=0;r<e.count;r++)e.team[r]===0&&n.alive[r]&&e.type[r]!==0&&(!t||e.ord[r]===0&&n.tgt[r]<0&&n.tgtB[r]<0)&&i.push(r);return i}selectSoldiers(t){let e=this.soldiers(t);if(!e.length){this.toast(t?"Inga lediga soldater":"Inga soldater");return}this.v.setSelection(e),this.selBld=-1;let n=performance.now();if(t||this.solTap.idle===t&&n-this.solTap.t<450){let i=this.v.centre(e);i&&this.v.rc.moveTo(i.x,i.z)}this.solTap={t:n,idle:t},this.toast(`${e.length} ${t?"lediga soldater":"soldater"} valda. H\xF6gerklicka d\xE4r de ska g\xE5.`)}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${Gn[0]} <b>${e.res[0]}</b></span><span class="r r1">${Gn[1]} <b>${e.res[1]}</b></span><span class="r r2">${Gn[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(Ue("resvals").innerHTML=o,this._rb=o),this.skHud();let l=Ue("idle");l.innerHTML=`Lediga arbetare ${i} <kbd>.</kbd>`,l.classList.toggle("on",i>0);let c=this.soldiers(!0).length,h=this.soldiers(!1).length,u=Ue("idlesol");u.innerHTML=`Lediga soldater ${c} <kbd>,</kbd>`,u.classList.toggle("on",c>0),Ue("allsol").innerHTML=`Alla soldater ${h} <kbd>-</kbd>`,this.v.selected.size&&this.selBld>=0&&(this.selBld=-1),e.buildings[this.selBld]?.dead&&(this.selBld=-1);let d=this.selBld>=0?e.buildings[this.selBld]:null,p=[...this.v.selected].some(y=>n.type[y]===0),f=n.villages,x=this.selVillage>=0?f.list[this.selVillage]:null,g=JSON.stringify([x?[x.owner,x.trust>>2,e.res[0]>=60]:0,f.on?f.held(0)*3+f.held(1):0,this.v.selSig(),this.selBld,d?[d.prog*20/Math.max(1,d.total)|0,d.queue,d.timer/20|0,d.done]:0,p?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(y=>y>=0?1:0),this.afford(d)]);if(!t&&g===this.sig)return;this.sig=g;let m=Ue("selpanel");if(x&&!d){let y=x.owner===0,v=x.owner===1;m.innerHTML=`<div class="tot">${x.name} (by)</div><div class="bar"><i style="width:${x.trust|0}%"></i></div><div class="sub">Trohet ${x.trust|0} %. ${y?"Du f\xF6rs\xF6rjer byn: 20 Mat per minut.":v?"Datorn f\xF6rs\xF6rjer byn. Plundra den med soldater f\xF6r att skaka trohet.":"Ingen f\xF6rs\xF6rjer byn."} F\xF6rbundsseger: h\xE5ll tre byar med minst 50 % trohet i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${y||e.res[0]>=60?"":'class="no"'}>${y?"Sl\xE4pp byn":"F\xF6rs\xF6rj byn <small>60 Mat + 20 Mat/min</small>"}</button></div>`;return}if(d){let y=`<div class="tot">${Ao[d.kind]}${d.team?" (fiende)":""}</div>`;if(!d.done)y+=`<div class="bar"><i style="width:${100*d.prog/d.total|0}%"></i></div><div class="sub">Byggs ${100*d.prog/d.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let v=this.v.sim.eco.trainable(d);if(v.length){y+='<div class="btns">';for(let b of v){let T=b===3&&!n.skifte.level[0],E=!T&&this.canAfford($e[b]);y+=`<button data-a="train" data-n="${b}" ${E?"":'class="no"'}>${df[b]}<small>${T?"Kr\xE4ver Skifte I":ff($e[b])+" \xB7 "+Jr[b]/20+" s"}</small></button>`}y+="</div>",d.queue.length&&(y+='<div class="chips">',d.queue.forEach((b,T)=>{y+=`<span class="chip" data-a="cancel" data-n="${T}" title="Avbryt">${df[b]}${T===0?" "+Math.ceil(d.timer/20)+" s":""} \u2715</span>`}),y+="</div>"),y+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else d.kind===K.house?y+='<div class="sub">Ger +'+(8+2*n.research.levels[0][1])+" i folkgr\xE4ns.</div>":d.kind===K.store?y+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':d.kind===K.field?y+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>':d.kind===K.tower&&(y+='<div class="sub">Skjuter mot fiender inom 12 meter.</div>')}d.done&&(y+=this.folkExtra(d)),m.innerHTML=y;return}this.v.renderUnitPanel(m,p?this.buildMenu():"")}folkExtra(t){let e="";if(t.kind===K.camp&&t.team===0&&(e+='<div class="btns"><button data-a="pack">Packa l\xE4gret <small>50 Virke tillbaka</small></button></div><div class="sub">+4 i folkgr\xE4ns, arbetare l\xE4mnar h\xE4r. Packa och bygg om d\xE4r du beh\xF6ver.</div>'),t.kind===K.market&&t.team===0){e+='<div class="sub">V\xE4xla 100 mot 75 (25 % f\xF6rlust). Hyrlingar kostar Malm och f\xF6rsvinner efter 5 min.</div><div class="btns">';for(let n=0;n<3;n++)for(let i=0;i<3;i++)n!==i&&(e+=`<button data-a="trade" data-n="${n*3+i}" ${this.v.sim.eco.res[n]>=100?"":'class="no"'}>100 ${Gn[n]} \u2192 75 ${Gn[i]}</button>`);e+="</div>"}return e}afford(t){return[this.canAfford(wn[1]),this.canAfford(wn[2]),this.canAfford(wn[3]),this.canAfford(wn[4]),t?$e.map((e,n)=>this.canAfford($e[n])?1:0):0,[0,1,2].map(e=>this.v.sim.eco.res[e]>=100?1:0)]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){let t=[[K.house,"H"],[K.store,"L"],[K.field,"G"],[K.barracks,"K"]],e=this.v.sim.folk[0];return t.push(e===0?[K.tower,"Y"]:e===1?[K.camp,"B"]:e===2?[K.market,"V"]:[K.beacon,"N"]),'<div class="btns build">'+t.map(([n,i])=>`<button data-a="build" data-n="${n}" ${this.canAfford(wn[n])?"":'class="no"'}>${Ao[n]} <kbd>${i}</kbd><small>${ff(wn[n])} \xB7 ${wo[n]/20} s</small></button>`).join("")+"</div>"}};var Wo=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new nr(this.data,i,i,Xr,Qn),this.tex.minFilter=Ye,this.tex.magFilter=Ye,this.tex.needsUpdate=!0,this.mat=new de({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new te},uCamW:{value:new te},uCam:{value:new k},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
        uniform sampler2D uTex; uniform mat4 uInv, uCamW; uniform vec3 uCam; uniform float uO, uN; varying vec2 vN;
        float f(vec2 uv){ return texture2D(uTex, uv).r; }
        void main(){
          vec4 q = uInv * vec4(vN, 1.0, 1.0); q /= q.w; vec3 d = normalize((uCamW * vec4(q.xyz, 0.0)).xyz);
          if (d.y > -0.03) discard;
          float t = (2.5 - uCam.y) / d.y; vec3 g = uCam + d * t; vec2 uv = (g.xz - uO) / uN;
          if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) { gl_FragColor = vec4(0.012, 0.016, 0.03, 0.97); return; }
          float e = 1.0 / uN; float v = (f(uv) * 4.0 + f(uv + vec2(e, 0.0)) + f(uv - vec2(e, 0.0)) + f(uv + vec2(0.0, e)) + f(uv - vec2(0.0, e))) / 8.0;
          float a = v < 0.5 ? mix(0.95, 0.48, v * 2.0) : mix(0.48, 0.0, smoothstep(0.5, 0.9, v));
          gl_FragColor = vec4(0.012, 0.016, 0.03, a);
        }`}),this.mesh=new Qt(new ke(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},Xo=class{constructor(t,e){this.v=t;this.tr=[];this.d=new se;let n=new ke(1,1),i=900;this.fill=new Ei(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new de({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Ce(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new Wi(.1,0),o=new Le({color:14209208});for(let l=0;l<40;l++){let c=new Qt(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new k,b:new k,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,p)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(p,.13*Math.max(1,p/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=So[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,p=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,p)!==2||l(d,bt(d,p)+(h===4?2.5:1.85)*e,p,u/So[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=ji[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,bt(c.x,c.z)+5,c.z,c.hp/ji[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}};var Qc=Ro,Qy=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],Se=s=>document.getElementById(s),li=class s{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.formation=0;this.preview=-1;this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=Se("selbox");this.down=null;this.boxing=!1;this.mini=Se("mini");this.miniDrag=!1;this.tmp=new k;this.d=new se;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.league=!1;this.goalT=0;this.altKeep=!1;this.rdown=null;this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.forecastKey="";this.forecastCanvas=document.createElement("canvas");this.sim=new vr(Fc(),1200),this.sim.setupMatch(),this.crowd=new _r(t,500);let a=[new it(ne.teamA),new it(ne.teamB)],o=new wi(.34,.54,20);o.rotateX(-Math.PI/2);let l=new Le({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Ce(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new wi(.58,.72,24);c.rotateX(-Math.PI/2);let h=new Le({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Ce(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new wi(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new Qt(u,new Le({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new Go(this,t,i,r),this.vv=new Vo(this,t),this.fogV=new Wo(this,t,e.cam),this.cv=new Xo(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){if(!t.combat.alive[e]){this.agents[e]=null;continue}let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:Qy[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:Gc[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[p,f]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),x=this.addUnit(d,u,p,f);x>=0&&o.push(x)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new k(e.wx(t),bt(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new k(e.x,bt(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(t=!1){if(!this.started||this.sim.winner>=0)return!1;try{let e={v:ea,map:be,seed:window.__seed,level:this.level,persona:this.persona,state:Vd(this.sim)};return localStorage.setItem(t?"skiftet.auto5":"skiftet.manual5",JSON.stringify(e)),!0}catch{return!1}}static hasSave(t=!1){try{return!!localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5")}catch{return!1}}load(t=!1){try{let e=localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5");if(!e)throw new Error("Ingen sparfil");let n=JSON.parse(e);if(n.v!==ea||!Number.isInteger(n.seed)||![0,1].includes(n.map))throw new Error("Version");if(this.started||n.map!==be||n.seed!==window.__seed){location.href=location.pathname+"?seed="+n.seed+(n.map?"&map=1":"")+"&load="+(t?"auto":"manual");return}let i=Gd(Fc(),n.state),r=this.sim.eco.nodes.length;this.sim=i,this.level=n.level,this.persona=n.persona,this.folks=i.folk.slice(),this.applyColors(),this.camp=i.scn?.idx??-1,this.league=i.villages.on,this.league&&this.vv.build(),this.ecoV.restoreNodes(r),this.started=!0,Se("menu").style.display="none",this.ecoV.toast("Partiet laddat")}catch{Se("saveError").textContent="Kunde inte l\xE4sa sparfilen. Prova den andra sparplatsen."}}tips(){let t=this.sim.eco,e=this.sim,n=Se("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0],h=e.progress,u=[["Markera en arbetare och h\xF6gerklicka p\xE5 ett tr\xE4d eller en \xE5ker. Visa p\xE5 kartan v\xE4ljer en arbetare \xE5t dig.",h.gathered,-1],["Markera Hj\xE4rtat, tryck T och v\xE4nta tills din nya arbetare \xE4r klar.",h.trained[0]>0,K.hearth,"[data-a=train]"],["Markera en arbetare. Tryck H och klicka p\xE5 gr\xF6n mark. V\xE4nta tills huset \xE4r klart.",h.built[K.house]>0,-1,'[data-a=build][data-n="1"]']];for(this.camp===0?u.push(["Markera en arbetare. Tryck L och bygg ett lager n\xE4ra skogen.",h.built[K.store]>0,-1,'[data-a=build][data-n="2"]'],["Tr\xE4na fler arbetare vid Hj\xE4rtat med T tills du har 24 inv\xE5nare. Skicka arbetare till \xE5krarna om maten tar slut.",i>=24,K.hearth,"[data-a=train]"]):u.push(["Tryck K med en arbetare vald. Bygg en ny kasern f\xF6r att kunna tr\xE4na fler samtidigt.",h.built[K.barracks]>0,-1,'[data-a=build][data-n="4"]'],["Markera kasernen och tr\xE4na en soldat. V\xE4nta tills den \xE4r klar.",h.trained[1]>0,K.barracks,"[data-a=train]"],["V\xE4lj Alla soldater. Tryck C och klicka en bit fr\xE5n byn f\xF6r anfallsmarsch.",h.marched,void 0,"#allsol"],...this.league?[["Klicka p\xE5 en neutral by och v\xE4lj F\xF6rs\xF6rj byn. Samla 60 mat f\xF6rst.",e.villages.list.some(f=>f.owner===0),-2,"[data-a=feed]"]]:[],["V\xE4lj ett Skifte. H\xE5ll pekaren \xF6ver V\xE5tt eller Torrt f\xF6r att se prognosen p\xE5 minikartan. V\xE4nta tills Skiftet \xE4r klart.",e.skifte.level[0]>0,void 0,"#skbtn"],["V\xE4lj din f\xF6rsta forskningsinriktning. Varje nytt Skifte ger ytterligare ett val.",e.research.levels[0].some(f=>f>0),void 0,"#science"]);this.tutIdx<u.length&&u[this.tutIdx][1];)this.tutIdx++;document.querySelectorAll(".guide").forEach(f=>f.classList.remove("guide"));let d=Se("showMe");if(d.hidden=!0,this.tutIdx<u.length&&(this.camp===0||e.tick<1200*25)){let[f,,x,g]=u[this.tutIdx];n.style.display="block",Se("tip2txt").textContent="Steg "+(this.tutIdx+1)+" av "+u.length+" \xB7 "+f,g&&document.querySelector(g)?.classList.add("guide"),d.hidden=x===void 0,d.onclick=()=>{if(x===-1){let m=e.team.findIndex((y,v)=>!y&&!!e.combat.alive[v]&&!e.type[v]&&t.job[v]<4);m>=0&&(this.setSelection([m]),this.rc.moveTo(e.wx(m),e.wz(m)))}else if(x===-2){let m=e.villages.list.findIndex(y=>y.owner<0);if(m>=0){let y=e.villages.list[m];this.setSelection([]),this.ecoV.selectVillage(m),this.rc.moveTo(y.x,y.z)}}else{let m=t.buildings.find(y=>y.team===0&&y.kind===x&&y.done&&!y.dead);m&&(this.setSelection([]),this.ecoV.selectBld(m.id),this.rc.moveTo(m.x,m.z))}};return}let p="";if(e.tick<1800&&!h.gathered?p="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?p=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga arbetare uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:h.trained[0]?i+3>=r?p="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?p="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?p="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(p="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):p="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!p||c.dead){n.style.display="none";return}n.style.display="block",Se("tip2txt").textContent=p}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}enableLeague(){this.league=!0,this.sim.villages.on=!0,this.sim.villages.setup(),this.vv.build()}applyColors(){let t=Vn[this.folks[0]].color,e=Vn[this.folks[1]].color;this.folks[0]===this.folks[1]&&(e=new it(e).multiplyScalar(.55).getHex()),hf(t,e,this.crowd),ef(t,e)}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice(),this.applyColors(),this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new Ri(this.sim,1,ys(t,e))),Se("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+Vn[this.folks[0]].name+", datorn \xE4r "+ys(t,e).name+" ("+Vn[this.folks[1]].name+")")}startMission(t,e=!0){this.camp=t;let n=Dn[t],i=Ld(this.sim,t);this.level=n.level,this.persona=n.persona,this.folks=this.sim.folk.slice(),n.league&&(this.league=!0,this.vv.build()),this.applyColors(),this.sim.ais.push(new Ri(this.sim,1,i)),this.started=!0,Se("menu").style.display="none",e&&(Se("brieftitle").textContent=`Uppdrag ${t+1} av ${Dn.length}: ${n.name}`,Se("briefbody").innerHTML=n.intro.map(r=>`<p>${r}</p>`).join("")+`<p class="goal">M\xE5l: ${n.goalText}</p><p class="sub">${n.tip}</p>`,Se("brief").style.display="flex",this.paused=!0,Se("briefgo").onclick=()=>{Se("brief").style.display="none",this.paused=!1})}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0)try{localStorage.setItem("skiftet.camp",String(Math.max(s.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?Oe.win():Oe.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);Se("overtitle").textContent=t?"Seger":"Nederlag",Se("overtitle").className=t?"win":"lose";let r=this.sim.reason,a=r==="f\xF6rbund"?t?"Byarna skrev under f\xF6rbundet":"Datorn samlade byarna i ett f\xF6rbund":r==="\xF6verlevde"?"Du h\xF6ll ut och Skiftet gick \xF6ver":r==="h\xF6vding"?"H\xF6vdingen f\xF6ll och riket f\xF6ll med honom":r==="handledning"?"Byn klarar vintern":t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll";Se("overtxt").textContent=`${a} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let o=Se("nextm");o.style.display=t&&this.camp>=0&&this.camp+1<Dn.length?"inline-block":"none",Se("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused||this.over)&&(t=0),this.started&&!this.over&&(this.saveT+=t,this.tipsT+=t,this.saveT>=30&&(this.saveT=0,this.save(!0)||this.ecoV.toast("Kunde inte autospara. Kontrollera ledigt utrymme.")),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25);let n=0,i=1/ta;for(;this.acc>=i&&n<6&&this.sim.winner<0;)this.sim.step(),this.acc-=i,n++;n===6&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=Xe.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?Oe.shot():Oe.hit())}if(l.kind==="destroyed"&&Oe.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&Oe.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.groups=this.groups.map(h=>h.filter(u=>u!==l.unit)),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1;if(!h&&(c.vis??1)<.02){this.crowd.release(c),this.agents[l]=null;continue}let u=(a.px[l]+(a.x[l]-a.px[l])*r)/ot,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/ot,p=a.team[l]===0||a.fog.at(0,u,d)===2,f=h&&p?1:0;c.vis=c.vis??1,c.vis+=(f-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5;let x=a.x[l]-a.px[l],g=a.z[l]-a.pz[l],m=x*x+g*g>4,y=h&&!m&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?m?"walk":y?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(x,g)/ot*ta),m?c.targetYaw=Math.atan2(x,g):y&&(c.targetYaw=a.combat.face[l]/1e3)}if(this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.goalT-=t,this.goalT<=0){this.goalT=.5;let l=Dd(this.sim),c=Se("goal");c.textContent=l,c.style.display=l&&this.started?"block":"none"}this.vv.update(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*ta;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/ot,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/ot,h=bt(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),bt(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1),this.ecoV.selVillage=-1;for(let n of t)this.sim.team[n]===0&&this.sim.combat.alive[n]&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let p=0;p<this.sim.count;p++)this.sim.team[p]!==0||!this.visible(p)||this.screenOf(p,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(p);let d=u.filter(p=>this.sim.type[p]!==0);this.setSelection(d.length&&!this.altKeep?d:u,r)}command(t,e,n=!1){if(!this.selected.size&&this.ecoV.selBld<0)return;let i=this.rc.groundAt(new xt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!i)return;let r=[...this.selected].filter(a=>this.sim.type[a]!==0&&this.sim.combat.alive[a]);if(r.length){let a=this.pick(t,e);if(a>=0&&this.sim.team[a]!==0){this.sim.command({type:"attack",append:n,ids:r,target:a}),this.flash(this.sim.wx(a),this.sim.wz(a));return}let o=this.ecoV.buildingAt(t,e),l=o>=0?this.sim.eco.buildings[o]:null;if(l&&l.team!==0&&!l.dead&&this.sim.fog.at(0,l.x,l.z)>0){this.sim.command({type:"attack",append:n,ids:r,tbld:o}),this.flash(l.x,l.z);return}}this.ecoV.context(t,e,i.x,i.z,n)||this.moveTo(i.x,i.z,n)}flash(t,e){this.marker.position.set(t,bt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e,n=!1){this.selected.size&&(this.sim.command({type:"move",append:n,formation:this.formation,ids:[...this.selected].sort((i,r)=>i-r),x:t,z:e}),this.marker.position.set(t,bt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new xt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",append:n.shiftKey,formation:this.formation,ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&(this.rdown={x:n.clientX,y:n.clientY})}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===2&&this.rdown){let i=this.rdown;this.rdown=null,!this.rc.wasDrag&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=7&&this.command(n.clientX,n.clientY,n.shiftKey);return}if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.altKeep=n.altKey,this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&this.sim.team[this.lastTap.id]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.vv.pick(n.clientX,n.clientY);if(o>=0){this.setSelection([]),this.ecoV.selectVillage(o),this.lastTap={t:a,id:r};return}let l=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);l>=0&&this.sim.eco.buildings[l].team===0?(this.setSelection([]),this.ecoV.selectBld(l)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(!this.started||this.paused||this.over||n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>this.sim.combat.alive[l]);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.ecoV.cancelPlace(),this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*en*1.15,z:(a-.5)*2*en*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z,n.shiftKey):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=Qc.map(()=>0);for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga. Shift + h\xF6gerklick k\xF6ar n\xE4sta order. En ruta \xF6ver b\xE5de arbetare och soldater v\xE4ljer bara soldaterna (h\xE5ll Alt f\xF6r alla).<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 , lediga soldater \xB7 . lediga arbetare \xB7 - alla soldater \xB7 Ctrl+1..9 grupper \xB7 h\xE5ll h\xF6ger och dra f\xF6r att flytta kartan \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<Qc.length;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${Qc[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);if(i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,r){let a=document.createElement("button"),o=["Kompakt","Linje","Utspridd"];a.textContent=o[this.formation],a.title="V\xE4xla formation f\xF6r n\xE4sta marsch",a.onclick=()=>{this.formation=(this.formation+1)%o.length,a.textContent=o[this.formation]},t.querySelector(".cmd").append(a)}t.querySelectorAll(".cmd button[data-k]").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=en*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=bt(l,c),u,d,p;if(h<.15){let x=Math.min(1,-h/3);u=34-14*x,d=96-30*x,p=120-25*x}else if(En(l,c,-3.5))u=40,d=100,p=118;else{let x=Math.min(1,(h-.5)/12);u=128+70*x,d=140+20*x-30*x*x,p=78+90*x;let g=(bt(l-1.5,c-1.5)-bt(l+1.5,c+1.5))*10;u+=g,d+=g,p+=g}let f=(a*180+o)*4;i.data[f]=u,i.data[f+1]=d,i.data[f+2]=p,i.data[f+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=si(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-ei+n)*r:0,(-ei+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){let e=this.sim.skifte;this.shiftPulse=10;let n=Se("skflash");if(n.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",n.style.opacity="1",setTimeout(()=>{n.style.opacity="0"},2600),e.changed.length){let i=e.changed[0],r=1e9,a=this.sim.eco.buildings[0].x,o=this.sim.eco.buildings[0].z;for(let l of e.changed){let c=Math.hypot(l.x-a,l.z-o);c<r&&(r=c,i=l)}this.rc.moveTo(i.x,i.z),this.rc.dist=Math.max(this.rc.dist,60),this.rc.tDist=Math.max(this.rc.tDist,60)}}drawForecast(t,e,n){let i=this.sim,r=i.skifte,a=r.revealed(0)?r.pending.variant:Se("skpop").style.display==="flex"?this.preview:-1,o=e/(n*2),l=d=>(d+n)*o,c=i.eco.startSites[1];if(c&&!i.fog.at(0,c.x,c.z)&&(t.strokeStyle="#ff9274",t.lineWidth=2,t.strokeRect(l(c.x)-4,l(c.z)-4,8,8)),a!==0&&a!==1)return;let h=r.stage+"/"+a,u=i.grid;if(h!==this.forecastKey){this.forecastKey=h;let d=this.forecastCanvas;d.width=d.height=u.n;let p=d.getContext("2d");p.fillStyle=a===0?"#3ccfffcc":"#f7d06bd9",r.forecast(a).forEach((f,x)=>{f&&p.fillRect(x%u.n,Math.floor(x/u.n),1,1)})}t.drawImage(this.forecastCanvas,l(u.ox),l(u.oz),u.n*o,u.n*o),t.strokeStyle="#ff563f",t.lineWidth=2;for(let d of i.eco.buildings)!d.dead&&!d.team&&r.threatened(a,d.x,d.z)&&(t.beginPath(),t.arc(l(d.x),l(d.z),5,0,2*Math.PI),t.stroke())}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=en*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.dead||o.team&&!r.fog.at(0,o.x,o.z)||o.kind===K.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===K.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);for(let o of this.sim.villages.on?this.sim.villages.list:[])t.beginPath(),t.arc(i(o.x),i(o.z),4,0,6.3),t.fillStyle=o.owner<0?"#999":"#"+Vn[this.folks[o.owner]].color.toString(16).padStart(6,"0"),t.fill(),t.strokeStyle="#fff",t.lineWidth=1,t.stroke();this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),this.drawForecast(t,e,n),t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new xt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}};var Be=new URLSearchParams(location.search),Sr=parseInt(Be.get("camp")??"-1",10),tb=Sr>=0&&Dn[Sr]?Dn[Sr].seed:parseInt(Be.get("seed")??"",10)||7,ws=Nc(tb);zc();window.__seed=ws;var ih=document.getElementById("c"),Ee=new Br({canvas:ih,antialias:!0,stencil:!0,powerPreference:"high-performance"});Ee.outputColorSpace=Ne;Ee.toneMapping=Wr;Ee.shadowMap.enabled=!0;Ee.shadowMap.type=Mc;var Rn=new eo,ae=new Ho(ih),sn=new Do(Rn),sh=parseFloat(Be.get("t")??"16.4");sn.update(sh);var eb=performance.now(),nb=wd(360);Rn.add(nb);var vf=Wd(Td(512));Rn.add(vf);var rh=Jd(Rn,16e3),ib=sf(Rn),yf=[...rh.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=si(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;yf.push({x:t.x,z:t.z,r:e,a:.5})}Rn.add(Qd(yf));var nS=uf(Rn),sb={update(s){}},rb=Xn("A"),ab=nf("A"),bf=()=>{let s=new Qt(ab,rb);return s.castShadow=!0,s.receiveShadow=!0,Rn.add(s),s},jo=bf();jo.position.set(-45.5,.3,13.2);var th=bf(),Zo=new _r(Rn,120),St=new li(Rn,ae,ih,ib.objects,rh.hide),Ss=null,ci="high",Ii=!0,mf=new hr(new xt(512,512),.34,.65,1),_f=new cr({uniforms:{tDiffuse:{value:null},uRes:{value:new xt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uTilt, uVig; varying vec2 vUv;
    void main(){
      vec2 c = vUv - 0.5; float edge = smoothstep(0.18, 0.62, abs(c.y)); float rad = edge*uTilt*2.2;
      vec3 col = texture2D(tDiffuse, vUv).rgb * 0.4;
      vec2 px = rad / uRes; float wsum = 0.4;
      for (int i=0;i<8;i++){ float a = float(i)*0.785398; vec2 o = vec2(cos(a), sin(a))*px*(1.0 + 0.6*float(i%2)); col += texture2D(tDiffuse, vUv+o).rgb*0.075; wsum += 0.075; }
      col /= wsum;
      float lum = dot(col, vec3(0.2126,0.7152,0.0722));
      col = mix(vec3(lum), col, 1.1);
      col *= mix(vec3(0.97,1.0,1.04), vec3(1.05,1.0,0.93), smoothstep(0.1, 1.2, lum));
      float v = smoothstep(0.55, 1.15, length(c*vec2(1.0,1.15)));
      col *= 1.0 - 0.42*v*uVig;
      gl_FragColor = vec4(col, 1.0);
    }`}),An=null;function ob(){let s=Ee.getDrawingBufferSize(new xt),t=new je(s.x,s.y,{type:un,samples:4,stencilBuffer:!0});An=new mo(Ee,t),An.addPass(new go(Rn,ae.cam)),An.addPass(mf),An.addPass(_f),An.addPass(new xo),An.setSize(innerWidth,innerHeight),An.setPixelRatio(Ee.getPixelRatio()),mf.resolution.set(s.x/2,s.y/2)}function Es(s){ci=s;let t=devicePixelRatio||1;Ee.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;Ee.shadowMap.enabled=e>0,sn.sun.castShadow=e>0,e>0&&(sn.sun.shadow.mapSize.set(e,e),sn.sun.shadow.map?.dispose(),sn.sun.shadow.map=null,sn.sun.shadow.bias=-4e-4,sn.sun.shadow.normalBias=.05,sn.sun.shadow.radius=s==="high"?3:2),Rn.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),rh.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(An||ob(),An.setPixelRatio(Ee.getPixelRatio()),An.setSize(innerWidth,innerHeight)),Mr.uPx.value=Ee.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(Ii?"auto":s)))}function Mf(){Ee.setSize(innerWidth,innerHeight,!1),ae.resize(innerWidth,innerHeight),An?.setSize(innerWidth,innerHeight),_f.uniforms.uRes.value.set(innerWidth*Ee.getPixelRatio(),innerHeight*Ee.getPixelRatio()),Mr.uPx.value=Ee.getPixelRatio()*innerHeight/1e3}addEventListener("resize",Mf);var ht=s=>document.getElementById(s),lb=ht("fps"),Jo=ht("panel"),$o=!1,ts=sh;ht("gear").onclick=()=>{Jo.style.display=Jo.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{if(s.code==="F3"&&(ht("fps").style.display=ht("fps").style.display==="none"?"block":"none"),!(!St.started||St.sim.winner>=0||s.repeat||ht("brief").style.display==="flex")){if(s.code==="KeyP"){ra(!St.paused);return}s.code==="Escape"&&(St.paused?ra(!1):ht("tracks").hidden?ht("skpop").style.display==="flex"?ht("skpop").style.display="none":St.ecoV.placing?St.ecoV.cancelPlace():St.amoveMode?(St.amoveMode=!1,St.canvas.style.cursor="",St.ecoV.toast("Anfallsmarsch avbruten")):Jo.style.display==="block"?Jo.style.display="none":ra(!0):ht("tracks").hidden=!0)}});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(Ii=!0,Ko=0,Es("med")):(Ii=!1,Es(t))});ht("hour").oninput=s=>{ts=parseFloat(s.target.value),Er(ts)};function Er(s){ts=(s%24+24)%24,sn.update(ts),ht("hour").value=String(ts);let t=Math.floor(ts),e=Math.floor((ts-t)*60);ht("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),Ee.toneMappingExposure=sn.exposure}ht("play").onclick=()=>{$o=!$o,ht("play").classList.toggle("on",$o)};ht("goldn").onclick=()=>Er(17.6);ht("night").onclick=()=>Er(22.5);ht("edge").onclick=()=>{ae.edge=!ae.edge,ht("edge").classList.toggle("on",ae.edge)};ht("intro").onclick=()=>{ae.intro=0,ae.introOn=!0};ht("stress").onclick=()=>{Ss||(Ss=St.stress(400),ae.introOn=!1)};var Ms=[],tl=0,Sf=0;function el(){Ms.length=0,tl=1,Sf=performance.now(),Ef("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function Ef(s,t=!0){ht("card").style.display="block",ht("cardtxt").textContent=s,ht("cardcopy").textContent="Kopiera",ht("cardcopy").style.display=t?"inline-block":"none",ht("cardclose").style.display=t?"inline-block":"none";let e=ht("res");e.style.display="block",e.textContent=s}ht("bench").onclick=el;ht("benchbtn").onclick=el;ht("cardclose").onclick=()=>{ht("card").style.display="none"};ht("cardcopy").onclick=()=>{navigator.clipboard?.writeText(ht("cardtxt").textContent??"").then(()=>{ht("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!tl&&el()});function cb(){tl=0;let s=[...Ms].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=Ms.reduce((o,l)=>o+l,0)/Ms.length,n=Ee.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet \xB7 m\xE4tning
GPU: ${r}
Kvalitet: ${Ii?"auto ("+ci+")":ci}
Uppl\xF6sning: ${Ee.domElement.width}x${Ee.domElement.height}
Enheter: ${Zo.count+St.crowd.count}
Bildrutor: ${Ms.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;Ef(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:Ms.length,quality:ci,units:Zo.count+St.crowd.count,w:Ee.domElement.width,h:Ee.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}var gf=!1,hb=new rr,sa=0,qo=0,Ko=0,eh=0,nh=0,xf=0,iS=new k,_s=0;function wf(){let s=hb.getDelta(),t=Math.min(s,.1);he.time.value+=t,$o&&Er(ts+t*.35),Mr.uNight.value=sn.glow,Yc.uNight.value=sn.glow,_s+=(St.sim.skifte.sea-_s)*(window.__seaSnap?1:Math.min(1,t*.35)),vf.position.y=_s,Wn.uSea.value=_s;let e=St.sim.skifte,n=e.pending,i=n?.variant===0&&e.revealed(0);he.tide.value.set(_s,i?Math.max(0,1-(n.at-St.sim.tick)/1200):0),ae.update(t,he.time.value),Zo.update(t),St.update(t,ae.dist);let r=he.time.value;sb.update(r),jo.position.y=_s+.3+Math.sin(r*1.1)*.06,jo.rotation.z=Math.sin(r*.9)*.025,jo.rotation.x=Math.sin(r*.7+1)*.02;let a=r*.012,o=-66+Math.cos(a)*12,l=Math.sin(a)*44;th.position.set(o,_s+.3+Math.sin(r*1.3)*.07,l),th.rotation.set(Math.sin(r*.8)*.02,Math.atan2(-Math.cos(a)*44,- -Math.sin(a)*12*-1),Math.sin(r*1)*.045),th.rotation.y=-Math.atan2(Math.cos(a)*44,-Math.sin(a)*12)+0;let c=Xe.clamp(ae.dist*.95+16,34,100),h=sn.sun.shadow.camera;if(h.left=-c,h.right=c,h.top=c,h.bottom=-c,h.near=10,h.far=340,h.updateProjectionMatrix(),sn.follow(ae.target,2*c/Math.max(512,sn.sun.shadow.mapSize.x)),Ee.toneMappingExposure=sn.exposure,An&&ci==="high"?An.render(t):Ee.render(Rn,ae.cam),sa+=s,qo++,sa>.5&&(lb.textContent=`${(qo/sa).toFixed(0)} fps \xB7 ${(sa/qo*1e3).toFixed(1)} ms \xB7 ${ci}${Ii?" (auto)":""}`,sa=0,qo=0),tl&&(Ms.push(s*1e3),performance.now()-Sf>1e4&&cb()),Ii&&!ae.introOn&&(Ko+=s,nh+=s,eh++,Ko>3)){let u=nh/eh*1e3;Ko=0,nh=0,eh=0,u>30&&ci!=="low"?(gf=!0,Es(ci==="high"?"med":"low")):u<9&&ci!=="high"&&!gf&&Es(ci==="low"?"med":"high")}xf+=s,xf>22&&(ht("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(wf)}var ah=ht("folk");Vn.forEach((s,t)=>ah.add(new Option(s.name,String(t))));var Tf=()=>{ht("folkinfo").textContent=Vn[ah.selectedIndex].info};ah.onchange=Tf;Tf();ht("learn").onclick=()=>{location.href=location.pathname+"?start=1&camp=0"};ht("science").onclick=()=>{let s=ht("tracks"),t=St.sim.research;if(!s.hidden){s.hidden=!0;return}ht("skpop").style.display="none",s.textContent="Ett permanent val per inl\xE4rt Skifte. Tv\xE5 steg per inriktning.",$r.forEach((e,n)=>{let i=t.levels[0][n],r=document.createElement("button");r.disabled=i>=2||!t.available(0),r.textContent=e.title+" \xB7 "+i+"/2";let a=document.createElement("small");a.textContent=e.effects[i]??"F\xE4rdigforskat",r.append(a),r.onclick=()=>{St.sim.command({type:"research",ids:[],kind:n}),s.hidden=!0},s.append(r)}),s.hidden=!1};var Yo=Be.get("q");Yo==="low"||Yo==="med"||Yo==="high"?(Ii=!1,Es(Yo)):(Ii=!0,Es("med"));Er(sh);Mf();ae.introOn=Be.get("intro")!=="0";Be.get("start")&&Sr>=0&&Dn[Sr]?St.startMission(Sr,!Be.get("nobrief")):Be.get("start")&&(Be.get("league")&&St.enableLeague(),St.start(parseInt(Be.get("ai")??"1",10),parseInt(Be.get("p")??"0",10),parseInt(Be.get("f")??"0",10),parseInt(Be.get("of")??"-1",10)));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>{ht("leaguechk").checked&&St.enableLeague(),St.start(parseInt(s.dataset.lv,10),parseInt(ht("persona").value,10),parseInt(ht("folk").value,10))});var oh=be?"&map=1":"";ht("mapsize").value=String(be);ht("mapsize").onchange=()=>{location.href=location.pathname+"?seed="+ws+(ht("mapsize").value==="1"?"&map=1":"")};ht("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s+oh};ht("seedtxt").textContent="Karta "+ws;var Af=()=>{let s=St.save()?"Partiet sparat":"Kunde inte spara. Kontrollera ledigt utrymme.";ht("saveStatus").textContent=s,St.ecoV.toast(s)};ht("savebtn").onclick=Af;ht("loadbtn").onclick=()=>{li.hasSave()||li.hasSave(!0)?St.load(!li.hasSave()):St.ecoV.toast("Inget sparat parti")};Be.has("load")&&St.load(Be.get("load")==="auto");li.hasSave()&&(ht("contbtn").style.display="inline-block",ht("contbtn").onclick=()=>St.load());li.hasSave(!0)&&(ht("autoBtn").hidden=!1,ht("autoBtn").onclick=()=>St.load(!0));try{localStorage.getItem("skiftet.save")&&(ht("saveError").textContent="En \xE4ldre sparfil finns kvar. Den kr\xE4ver f\xF6reg\xE5ende spelversion.")}catch{ht("saveError").textContent="Webbl\xE4saren till\xE5ter inte lokala sparfiler."}ht("tipx").onclick=()=>{St.tipOff=!0,document.querySelectorAll(".guide").forEach(s=>s.classList.remove("guide")),ht("tip2").style.display="none"};ht("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+St.level+"&p="+St.persona+"&f="+St.folks[0]+"&of="+St.folks[1]+"&seed="+ws+oh+(St.camp>=0?"&camp="+St.camp:"")+(St.league&&St.camp<0?"&league=1":"")};Be.get("stress")&&(Ss=St.stress(parseInt(Be.get("stress"),10)));if(Be.get("cam")){let[s,t,e,n]=Be.get("cam").split(",").map(Number);ae.target.set(s,2.5,t),ae.tT.set(s,2.5,t),ae.dist=ae.tDist=e,n!==void 0&&(ae.yaw=ae.tYaw=n),ae.introOn=!1}setTimeout(()=>{ht("loading").style.opacity="0",setTimeout(()=>ht("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-eb;window.__setHour=Er;window.__runBench=el;window.__setQ=s=>{Ii=!1,Es(s)};window.__crowd=Zo;window.__cam=(s,t,e,n)=>{ae.target.set(s,2.5,t),ae.tT.set(s,2.5,t),ae.dist=ae.tDist=e,ae.yaw=ae.tYaw=n,ae.introOn=!1};window.__stressPos=()=>Ss;window.__stress=s=>(Ss||(Ss=St.stress(s)),Ss);window.__view=St;window.__bot=(s,t)=>{St.sim.ais.push(new Ri(St.sim,0,ys(s,t)))};wf();addEventListener("pointerdown",()=>{Oe.init(),Oe.startMusic(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&Oe.click()},!0);var Qo=ht("vol"),Rf=ht("mute"),lh=()=>{let s=!1;try{s=localStorage.getItem("skiftet.mute")==="1"}catch{}Oe.set(parseFloat(Qo.value),s),Rf.textContent=s?"Ljud av":"Ljud p\xE5"};try{Qo.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}Qo.oninput=()=>{try{localStorage.setItem("skiftet.vol",Qo.value)}catch{}lh()};Rf.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}lh()};lh();var ub=ht("pausemenu");function ra(s){ht("saveStatus").textContent="",St.paused=s,ub.style.display=s?"flex":"none"}window.__setPause=ra;var Cf=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+St.level+"&p="+St.persona+"&f="+St.folks[0]+"&of="+St.folks[1]+"&seed="+ws+oh+(St.camp>=0?"&camp="+St.camp:"")+(St.league&&St.camp<0?"&league=1":""))},Pf=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+ws)};ht("pm-resume").onclick=()=>ra(!1);ht("pm-restart").onclick=Cf;ht("pm-new").onclick=Pf;ht("pm-save").onclick=Af;ht("restartbtn").onclick=Cf;ht("newbtn").onclick=Pf;ht("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+ws};{let s=li.campDone(),t=ht("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+Dn.map((e,n)=>`<button data-c="${n}" ${n>s?'disabled style="opacity:.4"':""} style="margin:2px">${n+1}. ${e.name}</button>`).join(""),t.querySelectorAll("button").forEach(e=>e.onclick=()=>{let n=parseInt(e.dataset.c,10);n>s||(location.href=location.pathname+`?start=1&camp=${n}`)}),ht("nextm").onclick=()=>{location.href=location.pathname+`?start=1&camp=${St.camp+1}`}}var If=ht("music"),Lf=()=>{let s=!0;try{s=localStorage.getItem("skiftet.music")!=="0"}catch{}Oe.setMusic(s),If.textContent=s?"Musik p\xE5":"Musik av"};If.onclick=()=>{try{localStorage.setItem("skiftet.music",localStorage.getItem("skiftet.music")==="0"?"1":"0")}catch{}Lf()};Lf();setInterval(()=>{if(!St.started)return;let s=St.sim,t=0;if(s.skifte.pending)t=2;else for(let e of s.eco.buildings)if(!(e.team!==0||e.dead||e.kind===3)){for(let n=0;n<s.count&&t===0;n++)s.team[n]===1&&s.combat.alive[n]&&s.type[n]!==0&&Math.abs(s.x[n]/256-e.x)<24&&Math.abs(s.z[n]/256-e.z)<24&&(t=1);if(t)break}Oe.setMood(t)},1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
