"use strict";(()=>{var vf=0,nh=1,_f=2;var Du=1,fc=2,hi=3,Di=0,Ke=1,An=2;var jn=0,Ii=1,Bs=2,ih=3,sh=4,yf=5,ts=100,bf=101,Mf=102,rh=103,ah=104,Sf=200,Ef=201,wf=202,Tf=203,Rl=204,Cl=205,Af=206,Rf=207,Cf=208,Pf=209,If=210,Lf=211,Df=212,Uf=213,kf=214,Nf=0,zf=1,Ff=2,Sa=3,Of=4,Bf=5,pc=6,Hf=7,Uu=0,Vf=1,Gf=2,Li=0,mc=1,gc=2,xc=3,kr=4,Wf=5,vc=6;var ku=300,Hs=301,Vs=302,Pl=303,Il=304,Za=306,Ll=1e3,gn=1001,Dl=1002,Ge=1003,oh=1004;var Zo=1005;var We=1006,Xf=1007;var Ar=1008;var Kn=1009,qf=1010,Yf=1011,_c=1012,Nu=1013,Ri=1014,Ci=1015,on=1016,zu=1017,Fu=1018,ns=1020,$f=1021,kn=1023,jf=1024,Kf=1025,is=1026,Gs=1027,Nr=1028,Ou=1029,Zf=1030,Bu=1031,Hu=1033,Jo=33776,Qo=33777,tl=33778,el=33779,lh=35840,ch=35841,hh=35842,uh=35843,Vu=36196,dh=37492,fh=37496,ph=37808,mh=37809,gh=37810,xh=37811,vh=37812,_h=37813,yh=37814,bh=37815,Mh=37816,Sh=37817,Eh=37818,wh=37819,Th=37820,Ah=37821,nl=36492,Rh=36494,Ch=36495,Jf=36283,Ph=36284,Ih=36285,Lh=36286;var Ea=2300,wa=2301,il=2302,Dh=2400,Uh=2401,kh=2402;var Gu=3e3,ss=3001,Qf=3200,zr=3201,Wu=0,tp=1,Rn="",De="srgb",pi="srgb-linear",yc="display-p3",Ja="display-p3-linear",Ta="linear",ce="srgb",Aa="rec709",Ra="p3";var Yn=7680,Xu=7681;var qu=517;var Ca=519,ep=512,np=513,ip=514,Yu=515,sp=516,rp=517,ap=518,op=519,Nh=35044,$u=35048;var zh="300 es",Ul=1035,fi=2e3,Pa=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=1234567,Sr=Math.PI/180,Rr=180/Math.PI;function Qs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function je(s,t,e){return Math.max(t,Math.min(e,s))}function bc(s,t){return(s%t+t)%t}function lp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function cp(s,t,e){return s!==t?(e-s)/(t-s):0}function Er(s,t,e){return(1-e)*s+e*t}function hp(s,t,e,n){return Er(s,t,1-Math.exp(-e*n))}function up(s,t=1){return t-Math.abs(bc(s,t*2)-t)}function dp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function fp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mp(s,t){return s+Math.random()*(t-s)}function gp(s){return s*(.5-Math.random())}function xp(s){s!==void 0&&(Fh=s);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(s){return s*Sr}function _p(s){return s*Rr}function kl(s){return(s&s-1)===0&&s!==0}function yp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ia(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Us(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var He={DEG2RAD:Sr,RAD2DEG:Rr,generateUUID:Qs,clamp:je,euclideanModulo:bc,mapLinear:lp,inverseLerp:cp,lerp:Er,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:xp,degToRad:vp,radToDeg:_p,isPowerOfTwo:kl,ceilPowerOfTwo:yp,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:bp,normalize:sn,denormalize:Us},vt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],m=i[0],p=i[3],g=i[6],_=i[1],v=i[4],b=i[7],P=i[2],T=i[5],A=i[8];return r[0]=a*m+o*_+l*P,r[3]=a*p+o*v+l*T,r[6]=a*g+o*b+l*A,r[1]=c*m+h*_+u*P,r[4]=c*p+h*v+u*T,r[7]=c*g+h*b+u*A,r[2]=d*m+f*_+x*P,r[5]=d*p+f*v+x*T,r[8]=d*g+f*b+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/x;return t[0]=u*m,t[1]=(i*c-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=d*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new Zt;function ju(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function La(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mp(){let s=La("canvas");return s.style.display="block",s}var Oh={};function wr(s){s in Oh||(Oh[s]=!0,console.warn(s))}var Bh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kr={[pi]:{transfer:Ta,primaries:Aa,toReference:s=>s,fromReference:s=>s},[De]:{transfer:ce,primaries:Aa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ja]:{transfer:Ta,primaries:Ra,toReference:s=>s.applyMatrix3(Hh),fromReference:s=>s.applyMatrix3(Bh)},[yc]:{transfer:ce,primaries:Ra,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Hh),fromReference:s=>s.applyMatrix3(Bh).convertLinearToSRGB()}},Sp=new Set([pi,Ja]),se={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Sp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Kr[t].toReference,i=Kr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Kr[s].primaries},getTransfer:function(s){return s===Rn?Ta:Kr[s].transfer}};function Fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,Da=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=La("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fs(e[n]/255)*255):e[n]=Fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Qs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(al(i[a].image)):r.push(al(i[a]))}else r=al(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wp=0,xn=class s extends Ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=gn,i=gn,r=We,a=Ar,o=kn,l=Kn,c=s.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Qs(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ss?De:Rn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ll:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ll:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===De?ss:Gu}set encoding(t){wr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ss?De:Rn}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ku;xn.DEFAULT_ANISOTROPY=1;var Be=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],m=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,P=(g+1)/2,T=(h+d)/4,A=(u+m)/4,k=(x+p)/4;return v>b&&v>P?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=A/n):b>P?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=k/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=A/r,i=k/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(u-m)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(wr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ss?De:Rn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],m=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=m;return}if(u!==m||l!==d||c!==f||h!==x){let p=1-o,g=l*d+c*f+h*x+u*m,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let P=Math.sqrt(v),T=Math.atan2(P,g*_);p=Math.sin(p*T)/P,o=Math.sin(o*T)/P}let b=o*_;if(l=l*p+d*b,c=c*p+f*b,h=h*p+x*b,u=u*p+m*b,p===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new D,Vh=new Zn,mi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Jr.subVectors(this.max,xr),_s.subVectors(t.a,xr),ys.subVectors(t.b,xr),bs.subVectors(t.c,xr),Si.subVectors(ys,_s),Ei.subVectors(bs,ys),ji.subVectors(_s,bs);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-ji.z,ji.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,ji.z,0,-ji.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-ji.y,ji.x,0];return!ll(e,_s,ys,bs,Jr)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,_s,ys,bs,Jr))?!1:(Qr.crossVectors(Si,Ei),e=[Qr.x,Qr.y,Qr.z],ll(e,_s,ys,bs,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ri=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,Zr=new mi,_s=new D,ys=new D,bs=new D,Si=new D,Ei=new D,ji=new D,xr=new D,Jr=new D,Qr=new D,Ki=new D;function ll(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ki.fromArray(s,r);let o=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tp=new mi,vr=new D,cl=new D,Nn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(cl)),this.expandByPoint(vr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new D,hl=new D,ta=new D,wi=new D,ul=new D,ea=new D,dl=new D,Ws=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=wi.dot(this.direction),l=-wi.dot(ta),c=wi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let m=1/h;u*=m,d*=m,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hl).addScaledVector(ta,d),f}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){ul.subVectors(e,t),ea.subVectors(n,t),dl.crossVectors(ul,ea);let a=this.direction.dot(dl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,t);let l=o*this.direction.dot(ea.crossVectors(wi,ea));if(l<0)return null;let c=o*this.direction.dot(ul.cross(wi));if(c<0||l+c>a)return null;let h=-o*wi.dot(dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,m,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,m,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,m=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-m*c,e[9]=-o*l,e[2]=m-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,m=c*u;e[0]=d+m*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=m+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,m=c*u;e[0]=d-m*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=m-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,m=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,m=o*c;e[0]=l*h,e[4]=m-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-m*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,m=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,n){let i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ti.crossVectors(n,pn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ti.crossVectors(n,pn)),Ti.normalize(),na.crossVectors(pn,Ti),i[0]=Ti.x,i[4]=na.x,i[8]=pn.x,i[1]=Ti.y,i[5]=na.y,i[9]=pn.y,i[2]=Ti.z,i[6]=na.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],m=n[6],p=n[10],g=n[14],_=n[3],v=n[7],b=n[11],P=n[15],T=i[0],A=i[4],k=i[8],y=i[12],E=i[1],F=i[5],B=i[9],J=i[13],L=i[2],M=i[6],I=i[10],N=i[14],z=i[3],V=i[7],H=i[11],$=i[15];return r[0]=a*T+o*E+l*L+c*z,r[4]=a*A+o*F+l*M+c*V,r[8]=a*k+o*B+l*I+c*H,r[12]=a*y+o*J+l*N+c*$,r[1]=h*T+u*E+d*L+f*z,r[5]=h*A+u*F+d*M+f*V,r[9]=h*k+u*B+d*I+f*H,r[13]=h*y+u*J+d*N+f*$,r[2]=x*T+m*E+p*L+g*z,r[6]=x*A+m*F+p*M+g*V,r[10]=x*k+m*B+p*I+g*H,r[14]=x*y+m*J+p*N+g*$,r[3]=_*T+v*E+b*L+P*z,r[7]=_*A+v*F+b*M+P*V,r[11]=_*k+v*B+b*I+P*H,r[15]=_*y+v*J+b*N+P*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],m=t[7],p=t[11],g=t[15];return x*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+m*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],m=t[13],p=t[14],g=t[15],_=u*p*c-m*d*c+m*l*f-o*p*f-u*l*g+o*d*g,v=x*d*c-h*p*c-x*l*f+a*p*f+h*l*g-a*d*g,b=h*m*c-x*u*c+x*o*f-a*m*f-h*o*g+a*u*g,P=x*u*l-h*m*l-x*o*d+a*m*d+h*o*p-a*u*p,T=e*_+n*v+i*b+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(m*d*r-u*p*r-m*i*f+n*p*f+u*i*g-n*d*g)*A,t[2]=(o*p*r-m*l*r+m*i*c-n*p*c-o*i*g+n*l*g)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=v*A,t[5]=(h*p*r-x*d*r+x*i*f-e*p*f-h*i*g+e*d*g)*A,t[6]=(x*l*r-a*p*r-x*i*c+e*p*c+a*i*g-e*l*g)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=b*A,t[9]=(x*u*r-h*m*r-x*n*f+e*m*f+h*n*g-e*u*g)*A,t[10]=(a*m*r-x*o*r+x*n*c-e*m*c-a*n*g+e*o*g)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=P*A,t[13]=(h*m*i-x*u*i+x*n*d-e*m*d-h*n*p+e*u*p)*A,t[14]=(x*o*i-a*m*i-x*n*l+e*m*l+a*n*p-e*o*p)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,m=a*h,p=a*u,g=o*u,_=l*c,v=l*h,b=l*u,P=n.x,T=n.y,A=n.z;return i[0]=(1-(m+g))*P,i[1]=(f+b)*P,i[2]=(x-v)*P,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(d+g))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(x+v)*A,i[9]=(p-_)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ms.set(i[0],i[1],i[2]).length(),a=Ms.set(i[4],i[5],i[6]).length(),o=Ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Dn.copy(this);let c=1/r,h=1/a,u=1/o;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=fi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,x;if(o===fi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pa)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=fi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,x,m;if(o===fi)x=(a+r)*u,m=-2*u;else if(o===Pa)x=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new D,Dn=new te,Ap=new D(0,0,0),Rp=new D(1,1,1),Ti=new D,na=new D,pn=new D,Gh=new te,Wh=new Zn,Xs=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,Xh=new D,Ss=new Zn,oi=new te,ia=new D,_r=new D,Pp=new D,Ip=new Zn,qh=new D(1,0,0),Yh=new D(0,1,0),$h=new D(0,0,1),Lp={type:"added"},Dp={type:"removed"},ie=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Xs,n=new Zn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(_r,ia,this.up):oi.lookAt(ia,_r,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix(oi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Lp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ie.DEFAULT_UP=new D(0,1,0);ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new D,li=new D,fl=new D,ci=new D,Es=new D,ws=new D,jh=new D,pl=new D,ml=new D,gl=new D,sa=!1,ks=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Un.subVectors(t,e),i.cross(Un);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Un.subVectors(i,e),li.subVectors(n,e),fl.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(li),l=Un.dot(fl),c=li.dot(li),h=li.dot(fl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getUV(t,e,n,i,r,a,o,l){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static isFrontFacing(t,e,n,i){return Un.subVectors(n,e),li.subVectors(t,e),Un.cross(li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Es.subVectors(i,n),ws.subVectors(r,n),pl.subVectors(t,n);let l=Es.dot(pl),c=ws.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,i);let h=Es.dot(ml),u=ws.dot(ml);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);gl.subVectors(t,r);let f=Es.dot(gl),x=ws.dot(gl);if(x>=0&&f<=x)return e.copy(r);let m=f*c-l*x;if(m<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ws,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return jh.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(jh,o);let g=1/(p+m+d);return a=m*g,o=d*g,e.copy(n).addScaledVector(Es,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},ra={h:0,s:0,l:0};function xl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=bc(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xl(a,r,t+1/3),this.g=xl(a,r,t),this.b=xl(a,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=rl(t.r),this.g=rl(t.g),this.b=rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return se.fromWorkingColorSpace($e.copy(this),t),Math.round(je($e.r*255,0,255))*65536+Math.round(je($e.g*255,0,255))*256+Math.round(je($e.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,i=$e.g,r=$e.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=De){se.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,i=$e.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(ra);let n=Er(Ai.h,ra.h,e),i=Er(Ai.s,ra.s,e),r=Er(Ai.l,ra.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new it;it.NAMES=Ku;var Up=0,gi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Ii,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ca,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yn,this.stencilZFail=Yn,this.stencilZPass=Yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rl&&(n.blendSrc=this.blendSrc),this.blendDst!==Cl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ca&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pe=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},di=kp();function kp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Np(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=je(s,-65504,65504),di.floatView[0]=s;let t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function zp(s){let t=s>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(s&1023)]+di.exponentTable[t],di.floatView[0]}var Zu={toHalfFloat:Np,fromHalfFloat:zp},Ce=new D,aa=new vt,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nh&&(t.usage=this.usage),t}};var Na=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var za=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Fp=0,Tn=new te,vl=new ie,Ts=new D,mn=new mi,yr=new mi,Oe=new D,le=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?za:Na)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(mn.min,yr.min),mn.expandByPoint(Oe),Oe.addVectors(mn.max,yr.max),mn.expandByPoint(Oe)):(mn.expandByPoint(yr.min),mn.expandByPoint(yr.max))}mn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(t,c),Oe.add(Ts)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new D,h[E]=new D;let u=new D,d=new D,f=new D,x=new vt,m=new vt,p=new vt,g=new D,_=new D;function v(E,F,B){u.fromArray(i,E*3),d.fromArray(i,F*3),f.fromArray(i,B*3),x.fromArray(a,E*2),m.fromArray(a,F*2),p.fromArray(a,B*2),d.sub(u),f.sub(u),m.sub(x),p.sub(x);let J=1/(m.x*p.y-p.x*m.y);isFinite(J)&&(g.copy(d).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(J),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-p.x).multiplyScalar(J),c[E].add(g),c[F].add(g),c[B].add(g),h[E].add(_),h[F].add(_),h[B].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,F=b.length;E<F;++E){let B=b[E],J=B.start,L=B.count;for(let M=J,I=J+L;M<I;M+=3)v(n[M+0],n[M+1],n[M+2])}let P=new D,T=new D,A=new D,k=new D;function y(E){A.fromArray(r,E*3),k.copy(A);let F=c[E];P.copy(F),P.sub(A.multiplyScalar(A.dot(F))).normalize(),T.crossVectors(k,F);let J=T.dot(h[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=J}for(let E=0,F=b.length;E<F;++E){let B=b[E],J=B.start,L=B.count;for(let M=J,I=J+L;M<I;M+=3)y(n[M+0]),y(n[M+1]),y(n[M+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),m=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kh=new te,Zi=new Ws,oa=new Nn,Zh=new D,As=new D,Rs=new D,Cs=new D,_l=new D,la=new D,ca=new vt,ha=new vt,ua=new vt,Jh=new D,Qh=new D,tu=new D,da=new D,fa=new D,Qt=class extends ie{constructor(t=new le,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_l.fromBufferAttribute(u,t),a?la.addScaledVector(_l,h):la.addScaledVector(_l.sub(e),h))}e.add(la)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(oa.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(oa,Zh)===null||Zi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Kh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,m=d.length;x<m;x++){let p=d[x],g=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let T=o.getX(b),A=o.getX(b+1),k=o.getX(b+2);i=pa(this,g,t,n,c,h,u,T,A,k),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=x,g=m;p<g;p+=3){let _=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);i=pa(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,m=d.length;x<m;x++){let p=d[x],g=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let T=b,A=b+1,k=b+2;i=pa(this,g,t,n,c,h,u,T,A,k),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let p=x,g=m;p<g;p+=3){let _=p,v=p+1,b=p+2;i=pa(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Op(s,t,e,n,i,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Di,o),l===null)return null;fa.copy(o),fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:s}}function pa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,As),s.getVertexPosition(l,Rs),s.getVertexPosition(c,Cs);let h=Op(s,t,e,n,As,Rs,Cs,da);if(h){i&&(ca.fromBufferAttribute(i,o),ha.fromBufferAttribute(i,l),ua.fromBufferAttribute(i,c),h.uv=ks.getInterpolation(da,As,Rs,Cs,ca,ha,ua,new vt)),r&&(ca.fromBufferAttribute(r,o),ha.fromBufferAttribute(r,l),ua.fromBufferAttribute(r,c),h.uv1=ks.getInterpolation(da,As,Rs,Cs,ca,ha,ua,new vt),h.uv2=h.uv1),a&&(Jh.fromBufferAttribute(a,o),Qh.fromBufferAttribute(a,l),tu.fromBufferAttribute(a,c),h.normal=ks.getInterpolation(da,As,Rs,Cs,Jh,Qh,tu,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};ks.getNormal(As,Rs,Cs,u.normal),h.face=u}return h}var xi=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(m,p,g,_,v,b,P,T,A,k,y){let E=b/A,F=P/k,B=b/2,J=P/2,L=T/2,M=A+1,I=k+1,N=0,z=0,V=new D;for(let H=0;H<I;H++){let $=H*F-J;for(let et=0;et<M;et++){let Y=et*E-B;V[m]=Y*_,V[p]=$*v,V[g]=L,c.push(V.x,V.y,V.z),V[m]=0,V[p]=0,V[g]=T>0?1:-1,h.push(V.x,V.y,V.z),u.push(et/A),u.push(1-H/k),N+=1}}for(let H=0;H<k;H++)for(let $=0;$<A;$++){let et=d+$+M*H,Y=d+$+M*(H+1),Z=d+($+1)+M*(H+1),ht=d+($+1)+M*H;l.push(et,Y,ht),l.push(Y,Z,ht),z+=6}o.addGroup(f,z,y),f+=z,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=qs(s[e]);for(let i in n)t[i]=n[i]}return t}function Bp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ju(s){return s.getRenderTarget()===null?s.outputColorSpace:se.workingColorSpace}var Ni={clone:qs,merge:rn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fa=class extends ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},an=class extends Fa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,Fl=class extends ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Ps,Is,t,e);i.layers=this.layers,this.add(i);let r=new an(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new an(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new an(Ps,Is,t,e);o.layers=this.layers,this.add(o);let l=new an(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new an(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oa=class extends xn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ol=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(wr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ss?De:Rn),this.texture=new Oa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xi(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:jn});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Ar&&(e.minFilter=We),new Fl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},yl=new D,Gp=new D,Wp=new Zt,ui=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yl.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wp.getNormalMatrix(t),i=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Nn,ma=new D,Pr=class{constructor(t=new ui,e=new ui,n=new ui,i=new ui,r=new ui,a=new ui){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],x=i[9],m=i[10],p=i[11],g=i[12],_=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,p-f,b-g).normalize(),n[1].setComponents(l+r,d+c,p+f,b+g).normalize(),n[2].setComponents(l+a,d+h,p+x,b+_).normalize(),n[3].setComponents(l-a,d-h,p-x,b-_).normalize(),n[4].setComponents(l-o,d-u,p-m,b-v).normalize(),e===fi)n[5].setComponents(l+o,d+u,p+m,b+v).normalize();else if(e===Pa)n[5].setComponents(o,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ma.x=i.normal.x>0?t.max.x:t.min.x,ma.y=i.normal.y>0?t.max.y:t.min.y,ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Xp(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,u,d),c.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)m=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&x.length===0&&s.bufferSubData(u,0,d),x.length!==0){for(let m=0,p=x.length;m<p;m++){let g=x[m];e?s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Ie=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],m=[],p=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let b=v*u-r;x.push(b,-_,0),m.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,b=_+c*(g+1),P=_+1+c*(g+1),T=_+1+c*g;f.push(v,b,T),f.push(b,P,T)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},qp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`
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
}`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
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
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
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
}`,Um=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,qm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,$0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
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
}`,Z0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,cg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
}`,vg=`#define TOON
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
}`,yg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:qp,alphahash_pars_fragment:Yp,alphamap_fragment:$p,alphamap_pars_fragment:jp,alphatest_fragment:Kp,alphatest_pars_fragment:Zp,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:am,clipping_planes_fragment:om,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:vm,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:bm,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:Em,envmap_common_pars_fragment:wm,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_fragment:Um,lightmap_pars_fragment:km,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:zm,lights_pars_begin:Fm,lights_toon_fragment:Bm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:$m,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:o0,morphtarget_vertex:l0,normal_fragment_begin:c0,normal_fragment_maps:h0,normal_pars_fragment:u0,normal_pars_vertex:d0,normal_vertex:f0,normalmap_pars_fragment:p0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:g0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:v0,opaque_fragment:_0,packing:y0,premultiplied_alpha_fragment:b0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:E0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:R0,shadowmap_vertex:C0,shadowmask_pars_fragment:P0,skinbase_vertex:I0,skinning_pars_vertex:L0,skinning_vertex:D0,skinnormal_vertex:U0,specularmap_fragment:k0,specularmap_pars_fragment:N0,tonemapping_fragment:z0,tonemapping_pars_fragment:F0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:H0,uv_pars_vertex:V0,uv_vertex:G0,worldpos_vertex:W0,background_vert:X0,background_frag:q0,backgroundCube_vert:Y0,backgroundCube_frag:$0,cube_vert:j0,cube_frag:K0,depth_vert:Z0,depth_frag:J0,distanceRGBA_vert:Q0,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:og,meshlambert_frag:lg,meshmatcap_vert:cg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:dg,meshphong_vert:fg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:vg,points_vert:_g,points_frag:yg,shadow_vert:bg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:Eg},ct={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},$n={basic:{uniforms:rn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:rn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:rn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:rn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:rn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:rn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:rn([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:rn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:rn([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:rn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:rn([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:rn([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:rn([ct.lights,ct.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};$n.physical={uniforms:rn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ga={r:0,b:0,g:0};function wg(s,t,e,n,i,r,a){let o=new it(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(p,g){let _=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?m(o,l):v&&v.isColor&&(m(v,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Za)?(h===void 0&&(h=new Qt(new xi(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:qs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=se.getTransfer(v.colorSpace)!==ce,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qt(new Ie(2,2),new he({name:"BackgroundMaterial",uniforms:qs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function m(p,g){p.getRGB(ga,Ju(s)),n.buffers.color.setClear(ga.r,ga.g,ga.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),l=g,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,m(o,l)},render:x}}function Tg(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(L,M,I,N,z){let V=!1;if(a){let H=m(N,I,M);c!==H&&(c=H,f(c.object)),V=g(L,N,I,z),V&&_(L,N,I,z)}else{let H=M.wireframe===!0;(c.geometry!==N.id||c.program!==I.id||c.wireframe!==H)&&(c.geometry=N.id,c.program=I.id,c.wireframe=H,V=!0)}z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,k(L,M,I,N),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function x(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function m(L,M,I){let N=I.wireframe===!0,z=o[L.id];z===void 0&&(z={},o[L.id]=z);let V=z[M.id];V===void 0&&(V={},z[M.id]=V);let H=V[N];return H===void 0&&(H=p(d()),V[N]=H),H}function p(L){let M=[],I=[],N=[];for(let z=0;z<i;z++)M[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function g(L,M,I,N){let z=c.attributes,V=M.attributes,H=0,$=I.getAttributes();for(let et in $)if($[et].location>=0){let Z=z[et],ht=V[et];if(ht===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(ht=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(ht=L.instanceColor)),Z===void 0||Z.attribute!==ht||ht&&Z.data!==ht.data)return!0;H++}return c.attributesNum!==H||c.index!==N}function _(L,M,I,N){let z={},V=M.attributes,H=0,$=I.getAttributes();for(let et in $)if($[et].location>=0){let Z=V[et];Z===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let ht={};ht.attribute=Z,Z&&Z.data&&(ht.data=Z.data),z[et]=ht,H++}c.attributes=z,c.attributesNum=H,c.index=N}function v(){let L=c.newAttributes;for(let M=0,I=L.length;M<I;M++)L[M]=0}function b(L){P(L,0)}function P(L,M){let I=c.newAttributes,N=c.enabledAttributes,z=c.attributeDivisors;I[L]=1,N[L]===0&&(s.enableVertexAttribArray(L),N[L]=1),z[L]!==M&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,M),z[L]=M)}function T(){let L=c.newAttributes,M=c.enabledAttributes;for(let I=0,N=M.length;I<N;I++)M[I]!==L[I]&&(s.disableVertexAttribArray(I),M[I]=0)}function A(L,M,I,N,z,V,H){H===!0?s.vertexAttribIPointer(L,M,I,z,V):s.vertexAttribPointer(L,M,I,N,z,V)}function k(L,M,I,N){if(n.isWebGL2===!1&&(L.isInstancedMesh||N.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let z=N.attributes,V=I.getAttributes(),H=M.defaultAttributeValues;for(let $ in V){let et=V[$];if(et.location>=0){let Y=z[$];if(Y===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let Z=Y.normalized,ht=Y.itemSize,gt=e.get(Y);if(gt===void 0)continue;let xt=gt.buffer,Ut=gt.type,Nt=gt.bytesPerElement,Lt=n.isWebGL2===!0&&(Ut===s.INT||Ut===s.UNSIGNED_INT||Y.gpuType===Nu);if(Y.isInterleavedBufferAttribute){let ne=Y.data,G=ne.stride,tn=Y.offset;if(ne.isInstancedInterleavedBuffer){for(let At=0;At<et.locationSize;At++)P(et.location+At,ne.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let At=0;At<et.locationSize;At++)b(et.location+At);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let At=0;At<et.locationSize;At++)A(et.location+At,ht/et.locationSize,Ut,Z,G*Nt,(tn+ht/et.locationSize*At)*Nt,Lt)}else{if(Y.isInstancedBufferAttribute){for(let ne=0;ne<et.locationSize;ne++)P(et.location+ne,Y.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<et.locationSize;ne++)b(et.location+ne);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let ne=0;ne<et.locationSize;ne++)A(et.location+ne,ht/et.locationSize,Ut,Z,ht*Nt,ht/et.locationSize*ne*Nt,Lt)}}else if(H!==void 0){let Z=H[$];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(et.location,Z);break;case 3:s.vertexAttrib3fv(et.location,Z);break;case 4:s.vertexAttrib4fv(et.location,Z);break;default:s.vertexAttrib1fv(et.location,Z)}}}}T()}function y(){B();for(let L in o){let M=o[L];for(let I in M){let N=M[I];for(let z in N)x(N[z].object),delete N[z];delete M[I]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let M=o[L.id];for(let I in M){let N=M[I];for(let z in N)x(N[z].object),delete N[z];delete M[I]}delete o[L.id]}function F(L){for(let M in o){let I=o[M];if(I[L.id]===void 0)continue;let N=I[L.id];for(let z in N)x(N[z].object),delete N[z];delete I[L.id]}}function B(){J(),h=!0,c!==l&&(c=l,f(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:J,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:T}}function Ag(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,x;if(i)f=s,x="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Rg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||t.has("OES_texture_float"),P=v&&b,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:T}}function Cg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ui,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,v=_*4,b=g.clippingState||null;l.value=b,b=h(x,d,v,f);for(let P=0;P!==v;++P)b[P]=e[P];g.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let m=u!==null?u.length:0,p=null;if(m!==0){if(p=l.value,x!==!0||p===null){let g=f+m*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,b=f;v!==m;++v,b+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Pg(s){let t=new WeakMap;function e(a,o){return o===Pl?a.mapping=Hs:o===Il&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Pl||o===Il)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ol(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ys=class extends Fa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ns=4,eu=[.125,.215,.35,.446,.526,.582],es=20,bl=new Ys,nu=new it,Ml=null,Sl=0,El=0,Qi=(1+Math.sqrt(5))/2,Ls=1/Qi,iu=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Qi,Ls),new D(0,Qi,-Ls),new D(Ls,0,Qi),new D(-Ls,0,Qi),new D(Qi,Ls,0),new D(-Qi,Ls,0)],Ba=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ml,Sl,El),t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),El=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:on,format:kn,colorSpace:pi,depthBuffer:!1},i=su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=su(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(r)),this._blurMaterial=Lg(r,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,bl)}_sceneToCubeUV(t,e,n,i){let o=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(nu),h.toneMapping=Li,h.autoClear=!1;let f=new Pe({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),x=new Qt(new xi,f),m=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,m=!0):(f.color.copy(nu),m=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):_===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;xa(i,_*v,g>2?v:0,v,v),h.setRenderTarget(i),m&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Hs||t.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,bl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=iu[(i-1)%iu.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),m=r/x,p=isFinite(r)?1+Math.floor(h*m):es;p>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${es}`);let g=[],_=0;for(let A=0;A<es;++A){let k=A/m,y=Math.exp(-k*k/2);g.push(y),A===0?_+=y:A<p&&(_+=2*y)}for(let A=0;A<g.length;A++)g[A]=g[A]/_;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let b=this._sizeLods[i],P=3*b*(i>v-Ns?i-v+Ns:0),T=4*(this._cubeSize-b);xa(e,P,T,3*b,2*b),l.setRenderTarget(e),l.render(u,bl)}};function Ig(s){let t=[],e=[],n=[],i=s,r=s-Ns+1+eu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ns?l=eu[a-s+Ns-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,m=3,p=2,g=1,_=new Float32Array(m*x*f),v=new Float32Array(p*x*f),b=new Float32Array(g*x*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,k=T>2?0:-1,y=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];_.set(y,m*x*T),v.set(d,p*x*T);let E=[T,T,T,T,T,T];b.set(E,g*x*T)}let P=new le;P.setAttribute("position",new Ee(_,m)),P.setAttribute("uv",new Ee(v,p)),P.setAttribute("faceIndex",new Ee(b,g)),t.push(P),i>Ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function su(s,t,e){let n=new Xe(s,t,e);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Lg(s,t,e){let n=new Float32Array(es),i=new D(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ru(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function au(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Mc(){return`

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
	`}function Dg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Pl||l===Il,h=l===Hs||l===Vs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ba(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ba(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ug(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function kg(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let m=d.morphAttributes[x];for(let p=0,g=m.length;p<g;p++)t.remove(m[p])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let m=f[x];for(let p=0,g=m.length;p<g;p++)t.update(m[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,m=0;if(f!==null){let _=f.array;m=f.version;for(let v=0,b=_.length;v<b;v+=3){let P=_[v+0],T=_[v+1],A=_[v+2];d.push(P,T,T,A,A,P)}}else if(x!==void 0){let _=x.array;m=x.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let P=v+0,T=v+1,A=v+2;d.push(P,T,T,A,A,P)}}else return;let p=new(ju(d)?za:Na)(d,1);p.version=m;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ng(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,x){s.drawElements(r,x,o,f*l),e.update(x,r,1)}function u(f,x,m){if(m===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,x,o,f*l,m),e.update(x,r,m)}function d(f,x,m){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<m;g++)this.render(f[g]/l,x[g]);else{p.multiDrawElementsWEBGL(r,x,0,o,f,0,m);let g=0;for(let _=0;_<m;_++)g+=x[_];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function zg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fg(s,t){return s[0]-t[0]}function Og(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Bg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Be,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,m=r.get(h);if(m===void 0||m.count!==x){let L=function(){B.dispose(),r.delete(h),h.removeEventListener("dispose",L)};m!==void 0&&m.texture.dispose();let _=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],k=0;_===!0&&(k=1),v===!0&&(k=2),b===!0&&(k=3);let y=h.attributes.position.count*k,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let F=new Float32Array(y*E*4*x),B=new ka(F,y,E,x);B.type=Ci,B.needsUpdate=!0;let J=k*4;for(let M=0;M<x;M++){let I=P[M],N=T[M],z=A[M],V=y*E*4*M;for(let H=0;H<I.count;H++){let $=H*J;_===!0&&(a.fromBufferAttribute(I,H),F[V+$+0]=a.x,F[V+$+1]=a.y,F[V+$+2]=a.z,F[V+$+3]=0),v===!0&&(a.fromBufferAttribute(N,H),F[V+$+4]=a.x,F[V+$+5]=a.y,F[V+$+6]=a.z,F[V+$+7]=0),b===!0&&(a.fromBufferAttribute(z,H),F[V+$+8]=a.x,F[V+$+9]=a.y,F[V+$+10]=a.z,F[V+$+11]=z.itemSize===4?a.w:1)}}m={count:x,texture:B,size:new vt(y,E)},r.set(h,m),h.addEventListener("dispose",L)}let p=0;for(let _=0;_<d.length;_++)p+=d[_];let g=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{let f=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let v=0;v<f;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<f;v++){let b=x[v];b[0]=v,b[1]=d[v]}x.sort(Og);for(let v=0;v<8;v++)v<f&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Fg);let m=h.morphAttributes.position,p=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let b=o[v],P=b[0],T=b[1];P!==Number.MAX_SAFE_INTEGER&&T?(m&&h.getAttribute("morphTarget"+v)!==m[P]&&h.setAttribute("morphTarget"+v,m[P]),p&&h.getAttribute("morphNormal"+v)!==p[P]&&h.setAttribute("morphNormal"+v,p[P]),i[v]=T,g+=T):(m&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let _=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Hg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ha=class extends xn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:is,h!==is&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Ri),n===void 0&&h===Gs&&(n=ns),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ge,this.minFilter=l!==void 0?l:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},td=new xn,ed=new Ha(1,1);ed.compareFunction=Yu;var nd=new ka,id=new zl,sd=new Oa,ou=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function tr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=ou[i];if(r===void 0&&(r=new Float32Array(i),ou[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qa(s,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function qg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;uu.set(n),s.uniformMatrix2fv(this.addr,!1,uu),ke(e,n)}}function Yg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;hu.set(n),s.uniformMatrix3fv(this.addr,!1,hu),ke(e,n)}}function $g(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ue(e,n))return;cu.set(n),s.uniformMatrix4fv(this.addr,!1,cu),ke(e,n)}}function jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function Qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function ix(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ed:td;e.setTexture2D(t||r,i)}function sx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||id,i)}function rx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sd,i)}function ax(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nd,i)}function ox(s){switch(s){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return $g;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(s,t){s.uniform1fv(this.addr,t)}function cx(s,t){let e=tr(t,this.size,2);s.uniform2fv(this.addr,e)}function hx(s,t){let e=tr(t,this.size,3);s.uniform3fv(this.addr,e)}function ux(s,t){let e=tr(t,this.size,4);s.uniform4fv(this.addr,e)}function dx(s,t){let e=tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fx(s,t){let e=tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function px(s,t){let e=tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function mx(s,t){s.uniform1iv(this.addr,t)}function gx(s,t){s.uniform2iv(this.addr,t)}function xx(s,t){s.uniform3iv(this.addr,t)}function vx(s,t){s.uniform4iv(this.addr,t)}function _x(s,t){s.uniform1uiv(this.addr,t)}function yx(s,t){s.uniform2uiv(this.addr,t)}function bx(s,t){s.uniform3uiv(this.addr,t)}function Mx(s,t){s.uniform4uiv(this.addr,t)}function Sx(s,t,e){let n=this.cache,i=t.length,r=Qa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||td,r[a])}function Ex(s,t,e){let n=this.cache,i=t.length,r=Qa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||id,r[a])}function wx(s,t,e){let n=this.cache,i=t.length,r=Qa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||sd,r[a])}function Tx(s,t,e){let n=this.cache,i=t.length,r=Qa(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nd,r[a])}function Ax(s){switch(s){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return vx;case 5125:return _x;case 36294:return yx;case 36295:return bx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}var Bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ox(e.type)}},Hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ax(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function du(s,t){s.seq.push(t),s.map[t.id]=t}function Rx(s,t,e){let n=s.name,i=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),a=wl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){du(e,c===void 0?new Bl(o,s,t):new Hl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Vl(o),du(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Rx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function fu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Cx=37297,Px=0;function Ix(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Lx(s){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(s),n;switch(t===e?n="":t===Ra&&e===Aa?n="LinearDisplayP3ToLinearSRGB":t===Aa&&e===Ra&&(n="LinearSRGBToLinearDisplayP3"),s){case pi:case Ja:return[n,"LinearTransferOETF"];case De:case yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function pu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Ix(s.getShaderSource(t),a)}else return i}function Dx(s,t){let e=Lx(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ux(s,t){let e;switch(t){case mc:e="Linear";break;case gc:e="Reinhard";break;case xc:e="OptimizedCineon";break;case kr:e="ACESFilmic";break;case vc:e="AgX";break;case Wf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function kx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(zs).join(`
`)}function Nx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(zs).join(`
`)}function zx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Fx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function zs(s){return s!==""}function mu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(Ox,Hx)}var Bx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Hx(s,t){let e=Wt[t];if(e===void 0){let n=Bx.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gl(e)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(s){return s.replace(Vx,Gx)}function Gx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vu(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function Xx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Yx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Uu:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Gf:t="ENVMAP_BLENDING_ADD";break}return t}function $x(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wx(e),c=Xx(e),h=qx(e),u=Yx(e),d=$x(e),f=e.isWebGL2?"":kx(e),x=Nx(e),m=zx(r),p=i.createProgram(),g,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),g.length>0&&(g+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(zs).join(`
`),_.length>0&&(_+=`
`)):(g=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),_=[f,vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Li?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Dx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),a=Gl(a),a=mu(a,e),a=gu(a,e),o=Gl(o),o=mu(o,e),o=gu(o,e),a=xu(a),o=xu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=v+g+a,P=v+_+o,T=fu(i,i.VERTEX_SHADER,b),A=fu(i,i.FRAGMENT_SHADER,P);i.attachShader(p,T),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function k(B){if(s.debug.checkShaderErrors){let J=i.getProgramInfoLog(p).trim(),L=i.getShaderInfoLog(T).trim(),M=i.getShaderInfoLog(A).trim(),I=!0,N=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,T,A);else{let z=pu(i,T,"vertex"),V=pu(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+z+`
`+V)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||M==="")&&(N=!1);N&&(B.diagnostics={runnable:I,programLog:J,vertexShader:{log:L,prefix:g},fragmentShader:{log:M,prefix:_}})}i.deleteShader(T),i.deleteShader(A),y=new Os(i,p),E=Fx(i,p)}let y;this.getUniforms=function(){return y===void 0&&k(this),y};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(p,Cx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=A,this}var Kx=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xl(t),e.set(t,n)),n}},Xl=class{constructor(t){this.id=Kx++,this.code=t,this.usedTimes=0}};function Zx(s,t,e,n,i,r,a){let o=new Cr,l=new Wl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return y===0?"uv":`uv${y}`}function p(y,E,F,B,J){let L=B.fog,M=J.geometry,I=y.isMeshStandardMaterial?B.environment:null,N=(y.isMeshStandardMaterial?e:t).get(y.envMap||I),z=N&&N.mapping===Za?N.image.height:null,V=x[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let H=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,$=H!==void 0?H.length:0,et=0;M.morphAttributes.position!==void 0&&(et=1),M.morphAttributes.normal!==void 0&&(et=2),M.morphAttributes.color!==void 0&&(et=3);let Y,Z,ht,gt;if(V){let en=$n[V];Y=en.vertexShader,Z=en.fragmentShader}else Y=y.vertexShader,Z=y.fragmentShader,l.update(y),ht=l.getVertexShaderID(y),gt=l.getFragmentShaderID(y);let xt=s.getRenderTarget(),Ut=J.isInstancedMesh===!0,Nt=J.isBatchedMesh===!0,Lt=!!y.map,ne=!!y.matcap,G=!!N,tn=!!y.aoMap,At=!!y.lightMap,Ft=!!y.bumpMap,Mt=!!y.normalMap,_e=!!y.displacementMap,Xt=!!y.emissiveMap,C=!!y.metalnessMap,S=!!y.roughnessMap,X=y.anisotropy>0,rt=y.clearcoat>0,st=y.iridescence>0,at=y.sheen>0,Et=y.transmission>0,pt=X&&!!y.anisotropyMap,yt=rt&&!!y.clearcoatMap,It=rt&&!!y.clearcoatNormalMap,qt=rt&&!!y.clearcoatRoughnessMap,nt=st&&!!y.iridescenceMap,oe=st&&!!y.iridescenceThicknessMap,Jt=at&&!!y.sheenColorMap,zt=at&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,bt=!!y.specularColorMap,Gt=!!y.specularIntensityMap,ae=Et&&!!y.transmissionMap,Me=Et&&!!y.thicknessMap,jt=!!y.gradientMap,lt=!!y.alphaMap,U=y.alphaTest>0,dt=!!y.alphaHash,ft=!!y.extensions,Dt=!!M.attributes.uv1,Rt=!!M.attributes.uv2,ue=!!M.attributes.uv3,de=Li;return y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(de=s.toneMapping),{isWebGL2:h,shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:Z,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Nt,instancing:Ut,instancingColor:Ut&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:pi,map:Lt,matcap:ne,envMap:G,envMapMode:G&&N.mapping,envMapCubeUVHeight:z,aoMap:tn,lightMap:At,bumpMap:Ft,normalMap:Mt,displacementMap:d&&_e,emissiveMap:Xt,normalMapObjectSpace:Mt&&y.normalMapType===tp,normalMapTangentSpace:Mt&&y.normalMapType===Wu,metalnessMap:C,roughnessMap:S,anisotropy:X,anisotropyMap:pt,clearcoat:rt,clearcoatMap:yt,clearcoatNormalMap:It,clearcoatRoughnessMap:qt,iridescence:st,iridescenceMap:nt,iridescenceThicknessMap:oe,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:zt,specularMap:Tt,specularColorMap:bt,specularIntensityMap:Gt,transmission:Et,transmissionMap:ae,thicknessMap:Me,gradientMap:jt,opaque:y.transparent===!1&&y.blending===Ii,alphaMap:lt,alphaTest:U,alphaHash:dt,combine:y.combine,mapUv:Lt&&m(y.map.channel),aoMapUv:tn&&m(y.aoMap.channel),lightMapUv:At&&m(y.lightMap.channel),bumpMapUv:Ft&&m(y.bumpMap.channel),normalMapUv:Mt&&m(y.normalMap.channel),displacementMapUv:_e&&m(y.displacementMap.channel),emissiveMapUv:Xt&&m(y.emissiveMap.channel),metalnessMapUv:C&&m(y.metalnessMap.channel),roughnessMapUv:S&&m(y.roughnessMap.channel),anisotropyMapUv:pt&&m(y.anisotropyMap.channel),clearcoatMapUv:yt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:It&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&m(y.sheenRoughnessMap.channel),specularMapUv:Tt&&m(y.specularMap.channel),specularColorMapUv:bt&&m(y.specularColorMap.channel),specularIntensityMapUv:Gt&&m(y.specularIntensityMap.channel),transmissionMapUv:ae&&m(y.transmissionMap.channel),thicknessMapUv:Me&&m(y.thicknessMap.channel),alphaMapUv:lt&&m(y.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Mt||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:Dt,vertexUv2s:Rt,vertexUv3s:ue,pointsUvs:J.isPoints===!0&&!!M.attributes.uv&&(Lt||lt),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:et,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===An,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ft&&y.extensions.derivatives===!0,extensionFragDepth:ft&&y.extensions.fragDepth===!0,extensionDrawBuffers:ft&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function g(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(_(E,y),v(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){let E=x[y.type],F;if(E){let B=$n[E];F=Ni.clone(B.uniforms)}else F=y.uniforms;return F}function P(y,E){let F;for(let B=0,J=c.length;B<J;B++){let L=c[B];if(L.cacheKey===E){F=L,++F.usedTimes;break}}return F===void 0&&(F=new jx(s,E,y,r),c.push(F)),F}function T(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:b,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:k}}function Jx(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Qx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function _u(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,x,m,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=x,g.renderOrder=u.renderOrder,g.z=m,g.group=p),t++,g}function o(u,d,f,x,m,p){let g=a(u,d,f,x,m,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,d,f,x,m,p){let g=a(u,d,f,x,m,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Qx),n.length>1&&n.sort(d||_u),i.length>1&&i.sort(d||_u)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function tv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new yu,s.set(n,[a])):i>=r.length?(a=new yu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ev(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new it};break;case"SpotLight":e={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var iv=0;function sv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rv(s,t){let e=new ev,n=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let r=new D,a=new te,o=new te;function l(h,u){let d=0,f=0,x=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let m=0,p=0,g=0,_=0,v=0,b=0,P=0,T=0,A=0,k=0,y=0;h.sort(sv);let E=u===!0?Math.PI:1;for(let B=0,J=h.length;B<J;B++){let L=h[B],M=L.color,I=L.intensity,N=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=M.r*I*E,f+=M.g*I*E,x+=M.b*I*E;else if(L.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(L.sh.coefficients[V],I);y++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let H=L.shadow,$=n.get(L);$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=V,m++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(M).multiplyScalar(I*E),V.distance=N,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[g]=V;let H=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,H.updateMatrices(L),L.castShadow&&k++),i.spotLightMatrix[g]=H.matrix,L.castShadow){let $=n.get(L);$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=z,T++}g++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(M).multiplyScalar(I),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=V,_++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity*E),V.distance=L.distance,V.decay=L.decay,L.castShadow){let H=L.shadow,$=n.get(L);$.shadowBias=H.bias,$.shadowNormalBias=H.normalBias,$.shadowRadius=H.radius,$.shadowMapSize=H.mapSize,$.shadowCameraNear=H.camera.near,$.shadowCameraFar=H.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=L.shadow.matrix,P++}i.point[p]=V,p++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(I*E),V.groundColor.copy(L.groundColor).multiplyScalar(I*E),i.hemi[v]=V,v++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=x;let F=i.hash;(F.directionalLength!==m||F.pointLength!==p||F.spotLength!==g||F.rectAreaLength!==_||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==P||F.numSpotShadows!==T||F.numSpotMaps!==A||F.numLightProbes!==y)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=_,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=T+A-k,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=y,F.directionalLength=m,F.pointLength=p,F.spotLength=g,F.rectAreaLength=_,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=P,F.numSpotShadows=T,F.numSpotMaps=A,F.numLightProbes=y,i.version=iv++)}function c(h,u){let d=0,f=0,x=0,m=0,p=0,g=u.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let b=h[_];if(b.isDirectionalLight){let P=i.directional[d];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),d++}else if(b.isSpotLight){let P=i.spot[x];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let P=i.rectArea[m];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let P=i.point[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let P=i.hemi[p];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:i}}function bu(s,t){let e=new rv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new bu(s,t),e.set(r,[l])):a>=o.length?(l=new bu(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var rs=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`;function cv(s,t,e){let n=new Pr,i=new vt,r=new vt,a=new Be,o=new rs({depthPacking:zr}),l=new ql,c={},h=e.maxTextureSize,u={[Di]:Ke,[Ke]:Di,[An]:An},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new le;x.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Qt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let g=this.type;this.render=function(T,A,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(jn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=g!==hi&&this.type===hi,L=g===hi&&this.type!==hi;for(let M=0,I=T.length;M<I;M++){let N=T[M],z=N.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let V=z.getFrameExtents();if(i.multiply(V),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,z.mapSize.y=r.y)),z.map===null||J===!0||L===!0){let $=this.type!==hi?{minFilter:Ge,magFilter:Ge}:{};z.map!==null&&z.map.dispose(),z.map=new Xe(i.x,i.y,$),z.map.texture.name=N.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let H=z.getViewportCount();for(let $=0;$<H;$++){let et=z.getViewport($);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),B.viewport(a),z.updateMatrices(N,$),n=z.getFrustum(),b(A,k,z.camera,N,this.type)}z.isPointLightShadow!==!0&&this.type===hi&&_(z,k),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(y,E,F)};function _(T,A){let k=t.update(m);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xe(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,k,d,m,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,k,f,m,null)}function v(T,A,k,y){let E=null,F=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)E=F;else if(E=k.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=E.uuid,J=A.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let M=L[J];M===void 0&&(M=E.clone(),L[J]=M,A.addEventListener("dispose",P)),E=M}if(E.visible=A.visible,E.wireframe=A.wireframe,y===hi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=s.properties.get(E);B.light=k}return E}function b(T,A,k,y,E){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===hi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);let J=t.update(T),L=T.material;if(Array.isArray(L)){let M=J.groups;for(let I=0,N=M.length;I<N;I++){let z=M[I],V=L[z.materialIndex];if(V&&V.visible){let H=v(T,V,y,E);T.onBeforeShadow(s,T,A,k,J,H,z),s.renderBufferDirect(k,null,J,H,T,z),T.onAfterShadow(s,T,A,k,J,H,z)}}}else if(L.visible){let M=v(T,L,y,E);T.onBeforeShadow(s,T,A,k,J,M,null),s.renderBufferDirect(k,null,J,M,T,null),T.onAfterShadow(s,T,A,k,J,M,null)}}let B=T.children;for(let J=0,L=B.length;J<L;J++)b(B[J],A,k,y,E)}function P(T){T.target.removeEventListener("dispose",P);for(let k in c){let y=c[k],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function hv(s,t,e){let n=e.isWebGL2;function i(){let U=!1,dt=new Be,ft=null,Dt=new Be(0,0,0,0);return{setMask:function(Rt){ft!==Rt&&!U&&(s.colorMask(Rt,Rt,Rt,Rt),ft=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,ue,de,ze,en){en===!0&&(Rt*=ze,ue*=ze,de*=ze),dt.set(Rt,ue,de,ze),Dt.equals(dt)===!1&&(s.clearColor(Rt,ue,de,ze),Dt.copy(dt))},reset:function(){U=!1,ft=null,Dt.set(-1,0,0,0)}}}function r(){let U=!1,dt=null,ft=null,Dt=null;return{setTest:function(Rt){Rt?Nt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(Rt){dt!==Rt&&!U&&(s.depthMask(Rt),dt=Rt)},setFunc:function(Rt){if(ft!==Rt){switch(Rt){case Nf:s.depthFunc(s.NEVER);break;case zf:s.depthFunc(s.ALWAYS);break;case Ff:s.depthFunc(s.LESS);break;case Sa:s.depthFunc(s.LEQUAL);break;case Of:s.depthFunc(s.EQUAL);break;case Bf:s.depthFunc(s.GEQUAL);break;case pc:s.depthFunc(s.GREATER);break;case Hf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Rt}},setLocked:function(Rt){U=Rt},setClear:function(Rt){Dt!==Rt&&(s.clearDepth(Rt),Dt=Rt)},reset:function(){U=!1,dt=null,ft=null,Dt=null}}}function a(){let U=!1,dt=null,ft=null,Dt=null,Rt=null,ue=null,de=null,ze=null,en=null;return{setTest:function(fe){U||(fe?Nt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!U&&(s.stencilMask(fe),dt=fe)},setFunc:function(fe,nn,qn){(ft!==fe||Dt!==nn||Rt!==qn)&&(s.stencilFunc(fe,nn,qn),ft=fe,Dt=nn,Rt=qn)},setOp:function(fe,nn,qn){(ue!==fe||de!==nn||ze!==qn)&&(s.stencilOp(fe,nn,qn),ue=fe,de=nn,ze=qn)},setLocked:function(fe){U=fe},setClear:function(fe){en!==fe&&(s.clearStencil(fe),en=fe)},reset:function(){U=!1,dt=null,ft=null,Dt=null,Rt=null,ue=null,de=null,ze=null,en=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,m=[],p=null,g=!1,_=null,v=null,b=null,P=null,T=null,A=null,k=null,y=new it(0,0,0),E=0,F=!1,B=null,J=null,L=null,M=null,I=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=V>=2);let $=null,et={},Y=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),ht=new Be().fromArray(Y),gt=new Be().fromArray(Z);function xt(U,dt,ft,Dt){let Rt=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<ft;de++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(dt,0,s.RGBA,1,1,Dt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(dt+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return ue}let Ut={};Ut[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ut[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Nt(s.DEPTH_TEST),l.setFunc(Sa),Xt(!1),C(nh),Nt(s.CULL_FACE),Mt(jn);function Nt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Lt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function ne(U,dt){return f[U]!==dt?(s.bindFramebuffer(U,dt),f[U]=dt,n&&(U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=dt),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=dt)),!0):!1}function G(U,dt){let ft=m,Dt=!1;if(U)if(ft=x.get(dt),ft===void 0&&(ft=[],x.set(dt,ft)),U.isWebGLMultipleRenderTargets){let Rt=U.texture;if(ft.length!==Rt.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,de=Rt.length;ue<de;ue++)ft[ue]=s.COLOR_ATTACHMENT0+ue;ft.length=Rt.length,Dt=!0}}else ft[0]!==s.COLOR_ATTACHMENT0&&(ft[0]=s.COLOR_ATTACHMENT0,Dt=!0);else ft[0]!==s.BACK&&(ft[0]=s.BACK,Dt=!0);Dt&&(e.isWebGL2?s.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function tn(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let At={[ts]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};if(n)At[rh]=s.MIN,At[ah]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(At[rh]=U.MIN_EXT,At[ah]=U.MAX_EXT)}let Ft={[Sf]:s.ZERO,[Ef]:s.ONE,[wf]:s.SRC_COLOR,[Rl]:s.SRC_ALPHA,[If]:s.SRC_ALPHA_SATURATE,[Cf]:s.DST_COLOR,[Af]:s.DST_ALPHA,[Tf]:s.ONE_MINUS_SRC_COLOR,[Cl]:s.ONE_MINUS_SRC_ALPHA,[Pf]:s.ONE_MINUS_DST_COLOR,[Rf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[Df]:s.ONE_MINUS_CONSTANT_COLOR,[Uf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(U,dt,ft,Dt,Rt,ue,de,ze,en,fe){if(U===jn){g===!0&&(Lt(s.BLEND),g=!1);return}if(g===!1&&(Nt(s.BLEND),g=!0),U!==yf){if(U!==_||fe!==F){if((v!==ts||T!==ts)&&(s.blendEquation(s.FUNC_ADD),v=ts,T=ts),fe)switch(U){case Ii:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.ONE,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,P=null,A=null,k=null,y.set(0,0,0),E=0,_=U,F=fe}return}Rt=Rt||dt,ue=ue||ft,de=de||Dt,(dt!==v||Rt!==T)&&(s.blendEquationSeparate(At[dt],At[Rt]),v=dt,T=Rt),(ft!==b||Dt!==P||ue!==A||de!==k)&&(s.blendFuncSeparate(Ft[ft],Ft[Dt],Ft[ue],Ft[de]),b=ft,P=Dt,A=ue,k=de),(ze.equals(y)===!1||en!==E)&&(s.blendColor(ze.r,ze.g,ze.b,en),y.copy(ze),E=en),_=U,F=!1}function _e(U,dt){U.side===An?Lt(s.CULL_FACE):Nt(s.CULL_FACE);let ft=U.side===Ke;dt&&(ft=!ft),Xt(ft),U.blending===Ii&&U.transparent===!1?Mt(jn):Mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Dt=U.stencilWrite;c.setTest(Dt),Dt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),X(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Nt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(U){B!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),B=U)}function C(U){U!==vf?(Nt(s.CULL_FACE),U!==J&&(U===nh?s.cullFace(s.BACK):U===_f?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),J=U}function S(U){U!==L&&(z&&s.lineWidth(U),L=U)}function X(U,dt,ft){U?(Nt(s.POLYGON_OFFSET_FILL),(M!==dt||I!==ft)&&(s.polygonOffset(dt,ft),M=dt,I=ft)):Lt(s.POLYGON_OFFSET_FILL)}function rt(U){U?Nt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function st(U){U===void 0&&(U=s.TEXTURE0+N-1),$!==U&&(s.activeTexture(U),$=U)}function at(U,dt,ft){ft===void 0&&($===null?ft=s.TEXTURE0+N-1:ft=$);let Dt=et[ft];Dt===void 0&&(Dt={type:void 0,texture:void 0},et[ft]=Dt),(Dt.type!==U||Dt.texture!==dt)&&($!==ft&&(s.activeTexture(ft),$=ft),s.bindTexture(U,dt||Ut[U]),Dt.type=U,Dt.texture=dt)}function Et(){let U=et[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){ht.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function ae(U){gt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function Me(U,dt){let ft=u.get(dt);ft===void 0&&(ft=new WeakMap,u.set(dt,ft));let Dt=ft.get(U);Dt===void 0&&(Dt=s.getUniformBlockIndex(dt,U.name),ft.set(U,Dt))}function jt(U,dt){let Dt=u.get(dt).get(U);h.get(dt)!==Dt&&(s.uniformBlockBinding(dt,Dt,U.__bindingPointIndex),h.set(dt,Dt))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},$=null,et={},f={},x=new WeakMap,m=[],p=null,g=!1,_=null,v=null,b=null,P=null,T=null,A=null,k=null,y=new it(0,0,0),E=0,F=!1,B=null,J=null,L=null,M=null,I=null,ht.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Nt,disable:Lt,bindFramebuffer:ne,drawBuffers:G,useProgram:tn,setBlending:Mt,setMaterial:_e,setFlipSided:Xt,setCullFace:C,setLineWidth:S,setPolygonOffset:X,setScissorTest:rt,activeTexture:st,bindTexture:at,unbindTexture:Et,compressedTexImage2D:pt,compressedTexImage3D:yt,texImage2D:Tt,texImage3D:bt,updateUBOMapping:Me,uniformBlockBinding:jt,texStorage2D:Jt,texStorage3D:zt,texSubImage2D:It,texSubImage3D:qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:oe,scissor:Gt,viewport:ae,reset:lt}}function uv(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return f?new OffscreenCanvas(C,S):La("canvas")}function m(C,S,X,rt){let st=1;if((C.width>rt||C.height>rt)&&(st=rt/Math.max(C.width,C.height)),st<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let at=S?Ia:Math.floor,Et=at(st*C.width),pt=at(st*C.height);u===void 0&&(u=x(Et,pt));let yt=X?x(Et,pt):u;return yt.width=Et,yt.height=pt,yt.getContext("2d").drawImage(C,0,0,Et,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Et+"x"+pt+")."),yt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function p(C){return kl(C.width)&&kl(C.height)}function g(C){return o?!1:C.wrapS!==gn||C.wrapT!==gn||C.minFilter!==Ge&&C.minFilter!==We}function _(C,S){return C.generateMipmaps&&S&&C.minFilter!==Ge&&C.minFilter!==We}function v(C){s.generateMipmap(C)}function b(C,S,X,rt,st=!1){if(o===!1)return S;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at=S;if(S===s.RED&&(X===s.FLOAT&&(at=s.R32F),X===s.HALF_FLOAT&&(at=s.R16F),X===s.UNSIGNED_BYTE&&(at=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(at=s.R8UI),X===s.UNSIGNED_SHORT&&(at=s.R16UI),X===s.UNSIGNED_INT&&(at=s.R32UI),X===s.BYTE&&(at=s.R8I),X===s.SHORT&&(at=s.R16I),X===s.INT&&(at=s.R32I)),S===s.RG&&(X===s.FLOAT&&(at=s.RG32F),X===s.HALF_FLOAT&&(at=s.RG16F),X===s.UNSIGNED_BYTE&&(at=s.RG8)),S===s.RGBA){let Et=st?Ta:se.getTransfer(rt);X===s.FLOAT&&(at=s.RGBA32F),X===s.HALF_FLOAT&&(at=s.RGBA16F),X===s.UNSIGNED_BYTE&&(at=Et===ce?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function P(C,S,X){return _(C,X)===!0||C.isFramebufferTexture&&C.minFilter!==Ge&&C.minFilter!==We?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){return C===Ge||C===oh||C===Zo?s.NEAREST:s.LINEAR}function A(C){let S=C.target;S.removeEventListener("dispose",A),y(S),S.isVideoTexture&&h.delete(S)}function k(C){let S=C.target;S.removeEventListener("dispose",k),F(S)}function y(C){let S=n.get(C);if(S.__webglInit===void 0)return;let X=C.source,rt=d.get(X);if(rt){let st=rt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(C),Object.keys(rt).length===0&&d.delete(X)}n.remove(C)}function E(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let X=C.source,rt=d.get(X);delete rt[S.__cacheKey],a.memory.textures--}function F(C){let S=C.texture,X=n.get(C),rt=n.get(S);if(rt.__webglTexture!==void 0&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(X.__webglFramebuffer[st]))for(let at=0;at<X.__webglFramebuffer[st].length;at++)s.deleteFramebuffer(X.__webglFramebuffer[st][at]);else s.deleteFramebuffer(X.__webglFramebuffer[st]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[st])}else{if(Array.isArray(X.__webglFramebuffer))for(let st=0;st<X.__webglFramebuffer.length;st++)s.deleteFramebuffer(X.__webglFramebuffer[st]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let st=0;st<X.__webglColorRenderbuffer.length;st++)X.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[st]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let st=0,at=S.length;st<at;st++){let Et=n.get(S[st]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(S[st])}n.remove(S),n.remove(C)}let B=0;function J(){B=0}function L(){let C=B;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),B+=1,C}function M(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function I(C,S){let X=n.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(X,C,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function N(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){ht(X,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function z(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){ht(X,C,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function V(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){gt(X,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let H={[Ll]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[Dl]:s.MIRRORED_REPEAT},$={[Ge]:s.NEAREST,[oh]:s.NEAREST_MIPMAP_NEAREST,[Zo]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Xf]:s.LINEAR_MIPMAP_NEAREST,[Ar]:s.LINEAR_MIPMAP_LINEAR},et={[ep]:s.NEVER,[op]:s.ALWAYS,[np]:s.LESS,[Yu]:s.LEQUAL,[ip]:s.EQUAL,[ap]:s.GEQUAL,[sp]:s.GREATER,[rp]:s.NOTEQUAL};function Y(C,S,X){if(X?(s.texParameteri(C,s.TEXTURE_WRAP_S,H[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,H[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,H[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,$[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,$[S.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==gn||S.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,T(S.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==Ge&&S.minFilter!==We&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ge||S.minFilter!==Zo&&S.minFilter!==Ar||S.type===Ci&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===on&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Z(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));let rt=S.source,st=d.get(rt);st===void 0&&(st={},d.set(rt,st));let at=M(S);if(at!==C.__cacheKey){st[at]===void 0&&(st[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[at].usedTimes++;let Et=st[C.__cacheKey];Et!==void 0&&(st[C.__cacheKey].usedTimes--,Et.usedTimes===0&&E(S)),C.__cacheKey=at,C.__webglTexture=st[at].texture}return X}function ht(C,S,X){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);let st=Z(C,S),at=S.source;e.bindTexture(rt,C.__webglTexture,s.TEXTURE0+X);let Et=n.get(at);if(at.version!==Et.__version||st===!0){e.activeTexture(s.TEXTURE0+X);let pt=se.getPrimaries(se.workingColorSpace),yt=S.colorSpace===Rn?null:se.getPrimaries(S.colorSpace),It=S.colorSpace===Rn||pt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let qt=g(S)&&p(S.image)===!1,nt=m(S.image,qt,!1,i.maxTextureSize);nt=Xt(S,nt);let oe=p(nt)||o,Jt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Tt=b(S.internalFormat,Jt,zt,S.colorSpace,S.isVideoTexture);Y(rt,S,oe);let bt,Gt=S.mipmaps,ae=o&&S.isVideoTexture!==!0&&Tt!==Vu,Me=Et.__version===void 0||st===!0,jt=P(S,nt,oe);if(S.isDepthTexture)Tt=s.DEPTH_COMPONENT,o?S.type===Ci?Tt=s.DEPTH_COMPONENT32F:S.type===Ri?Tt=s.DEPTH_COMPONENT24:S.type===ns?Tt=s.DEPTH24_STENCIL8:Tt=s.DEPTH_COMPONENT16:S.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===is&&Tt===s.DEPTH_COMPONENT&&S.type!==_c&&S.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ri,zt=r.convert(S.type)),S.format===Gs&&Tt===s.DEPTH_COMPONENT&&(Tt=s.DEPTH_STENCIL,S.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ns,zt=r.convert(S.type))),Me&&(ae?e.texStorage2D(s.TEXTURE_2D,1,Tt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Tt,nt.width,nt.height,0,Jt,zt,null));else if(S.isDataTexture)if(Gt.length>0&&oe){ae&&Me&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let lt=0,U=Gt.length;lt<U;lt++)bt=Gt[lt],ae?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,bt.width,bt.height,Jt,zt,bt.data):e.texImage2D(s.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,Jt,zt,bt.data);S.generateMipmaps=!1}else ae?(Me&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,Jt,zt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Tt,nt.width,nt.height,0,Jt,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&Me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Tt,Gt[0].width,Gt[0].height,nt.depth);for(let lt=0,U=Gt.length;lt<U;lt++)bt=Gt[lt],S.format!==kn?Jt!==null?ae?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,nt.depth,Jt,bt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Tt,bt.width,bt.height,nt.depth,0,bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,nt.depth,Jt,zt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Tt,bt.width,bt.height,nt.depth,0,Jt,zt,bt.data)}else{ae&&Me&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let lt=0,U=Gt.length;lt<U;lt++)bt=Gt[lt],S.format!==kn?Jt!==null?ae?e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,bt.width,bt.height,Jt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,bt.width,bt.height,Jt,zt,bt.data):e.texImage2D(s.TEXTURE_2D,lt,Tt,bt.width,bt.height,0,Jt,zt,bt.data)}else if(S.isDataArrayTexture)ae?(Me&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Tt,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isData3DTexture)ae?(Me&&e.texStorage3D(s.TEXTURE_3D,jt,Tt,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isFramebufferTexture){if(Me)if(ae)e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height);else{let lt=nt.width,U=nt.height;for(let dt=0;dt<jt;dt++)e.texImage2D(s.TEXTURE_2D,dt,Tt,lt,U,0,Jt,zt,null),lt>>=1,U>>=1}}else if(Gt.length>0&&oe){ae&&Me&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let lt=0,U=Gt.length;lt<U;lt++)bt=Gt[lt],ae?e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Jt,zt,bt):e.texImage2D(s.TEXTURE_2D,lt,Tt,Jt,zt,bt);S.generateMipmaps=!1}else ae?(Me&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Jt,zt,nt)):e.texImage2D(s.TEXTURE_2D,0,Tt,Jt,zt,nt);_(S,oe)&&v(rt),Et.__version=at.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function gt(C,S,X){if(S.image.length!==6)return;let rt=Z(C,S),st=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let at=n.get(st);if(st.version!==at.__version||rt===!0){e.activeTexture(s.TEXTURE0+X);let Et=se.getPrimaries(se.workingColorSpace),pt=S.colorSpace===Rn?null:se.getPrimaries(S.colorSpace),yt=S.colorSpace===Rn||Et===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,qt=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let lt=0;lt<6;lt++)!It&&!qt?nt[lt]=m(S.image[lt],!1,!0,i.maxCubemapSize):nt[lt]=qt?S.image[lt].image:S.image[lt],nt[lt]=Xt(S,nt[lt]);let oe=nt[0],Jt=p(oe)||o,zt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),bt=b(S.internalFormat,zt,Tt,S.colorSpace),Gt=o&&S.isVideoTexture!==!0,ae=at.__version===void 0||rt===!0,Me=P(S,oe,Jt);Y(s.TEXTURE_CUBE_MAP,S,Jt);let jt;if(It){Gt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Me,bt,oe.width,oe.height);for(let lt=0;lt<6;lt++){jt=nt[lt].mipmaps;for(let U=0;U<jt.length;U++){let dt=jt[U];S.format!==kn?zt!==null?Gt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U,0,0,dt.width,dt.height,zt,dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U,bt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U,0,0,dt.width,dt.height,zt,Tt,dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U,bt,dt.width,dt.height,0,zt,Tt,dt.data)}}}else{jt=S.mipmaps,Gt&&ae&&(jt.length>0&&Me++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Me,bt,nt[0].width,nt[0].height));for(let lt=0;lt<6;lt++)if(qt){Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,nt[lt].width,nt[lt].height,zt,Tt,nt[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,bt,nt[lt].width,nt[lt].height,0,zt,Tt,nt[lt].data);for(let U=0;U<jt.length;U++){let ft=jt[U].image[lt].image;Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U+1,0,0,ft.width,ft.height,zt,Tt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U+1,bt,ft.width,ft.height,0,zt,Tt,ft.data)}}else{Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,zt,Tt,nt[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,bt,zt,Tt,nt[lt]);for(let U=0;U<jt.length;U++){let dt=jt[U];Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U+1,0,0,zt,Tt,dt.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,U+1,bt,zt,Tt,dt.image[lt])}}}_(S,Jt)&&v(s.TEXTURE_CUBE_MAP),at.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,X,rt,st,at){let Et=r.convert(X.format,X.colorSpace),pt=r.convert(X.type),yt=b(X.internalFormat,Et,pt,X.colorSpace);if(!n.get(S).__hasExternalTextures){let qt=Math.max(1,S.width>>at),nt=Math.max(1,S.height>>at);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,at,yt,qt,nt,S.depth,0,Et,pt,null):e.texImage2D(st,at,yt,qt,nt,0,Et,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Mt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,st,n.get(X).__webglTexture,0,Ft(S)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,st,n.get(X).__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(C,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let rt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Mt(S)){let st=S.depthTexture;st&&st.isDepthTexture&&(st.type===Ci?rt=s.DEPTH_COMPONENT32F:st.type===Ri&&(rt=s.DEPTH_COMPONENT24));let at=Ft(S);Mt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,rt,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,at,rt,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let rt=Ft(S);X&&Mt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):Mt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let rt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let st=0;st<rt.length;st++){let at=rt[st],Et=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),yt=b(at.internalFormat,Et,pt,at.colorSpace),It=Ft(S);X&&Mt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,yt,S.width,S.height):Mt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,yt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,yt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);let rt=n.get(S.depthTexture).__webglTexture,st=Ft(S);if(S.depthTexture.format===is)Mt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Gs)Mt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(C){let S=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,C)}else if(X){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]=s.createRenderbuffer(),Ut(S.__webglDepthbuffer[rt],C,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Ut(S.__webglDepthbuffer,C,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(C,S,X){let rt=n.get(C);S!==void 0&&xt(rt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Lt(C)}function G(C){let S=C.texture,X=n.get(C),rt=n.get(S);C.addEventListener("dispose",k),C.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,a.memory.textures++);let st=C.isWebGLCubeRenderTarget===!0,at=C.isWebGLMultipleRenderTargets===!0,Et=p(C)||o;if(st){X.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[pt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)X.__webglFramebuffer[pt][yt]=s.createFramebuffer()}else X.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)X.__webglFramebuffer[pt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(at)if(i.drawBuffers){let pt=C.texture;for(let yt=0,It=pt.length;yt<It;yt++){let qt=n.get(pt[yt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&Mt(C)===!1){let pt=at?S:[S];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<pt.length;yt++){let It=pt[yt];X.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);let qt=r.convert(It.format,It.colorSpace),nt=r.convert(It.type),oe=b(It.internalFormat,qt,nt,It.colorSpace,C.isXRRenderTarget===!0),Jt=Ft(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,oe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Ut(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Y(s.TEXTURE_CUBE_MAP,S,Et);for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)xt(X.__webglFramebuffer[pt][yt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else xt(X.__webglFramebuffer[pt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(S,Et)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let pt=C.texture;for(let yt=0,It=pt.length;yt<It;yt++){let qt=pt[yt],nt=n.get(qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),Y(s.TEXTURE_2D,qt,Et),xt(X.__webglFramebuffer,C,qt,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),_(qt,Et)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?pt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,rt.__webglTexture),Y(pt,S,Et),o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)xt(X.__webglFramebuffer[yt],C,S,s.COLOR_ATTACHMENT0,pt,yt);else xt(X.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,pt,0);_(S,Et)&&v(pt),e.unbindTexture()}C.depthBuffer&&Lt(C)}function tn(C){let S=p(C)||o,X=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let rt=0,st=X.length;rt<st;rt++){let at=X[rt];if(_(at,S)){let Et=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,pt=n.get(at).__webglTexture;e.bindTexture(Et,pt),v(Et),e.unbindTexture()}}}function At(C){if(o&&C.samples>0&&Mt(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],X=C.width,rt=C.height,st=s.COLOR_BUFFER_BIT,at=[],Et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(C),yt=C.isWebGLMultipleRenderTargets===!0;if(yt)for(let It=0;It<S.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let It=0;It<S.length;It++){at.push(s.COLOR_ATTACHMENT0+It),C.depthBuffer&&at.push(Et);let qt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(qt===!1&&(C.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),yt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[It]),qt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Et]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Et])),yt){let nt=n.get(S[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,X,rt,0,0,X,rt,st,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let It=0;It<S.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,pt.__webglColorRenderbuffer[It]);let qt=n.get(S[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function Ft(C){return Math.min(i.maxSamples,C.samples)}function Mt(C){let S=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _e(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Xt(C,S){let X=C.colorSpace,rt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Ul||X!==pi&&X!==Rn&&(se.getTransfer(X)===ce?o===!1?t.has("EXT_sRGB")===!0&&rt===kn?(C.format=Ul,C.minFilter=We,C.generateMipmaps=!1):S=Da.sRGBToLinear(S):(rt!==kn||st!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=V,this.rebindTextures=ne,this.setupRenderTarget=G,this.updateRenderTargetMipmap=tn,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt}function dv(s,t,e){let n=e.isWebGL2;function i(r,a=Rn){let o,l=se.getTransfer(a);if(r===Kn)return s.UNSIGNED_BYTE;if(r===zu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Fu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===qf)return s.BYTE;if(r===Yf)return s.SHORT;if(r===_c)return s.UNSIGNED_SHORT;if(r===Nu)return s.INT;if(r===Ri)return s.UNSIGNED_INT;if(r===Ci)return s.FLOAT;if(r===on)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===$f)return s.ALPHA;if(r===kn)return s.RGBA;if(r===jf)return s.LUMINANCE;if(r===Kf)return s.LUMINANCE_ALPHA;if(r===is)return s.DEPTH_COMPONENT;if(r===Gs)return s.DEPTH_STENCIL;if(r===Ul)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Nr)return s.RED;if(r===Ou)return s.RED_INTEGER;if(r===Zf)return s.RG;if(r===Bu)return s.RG_INTEGER;if(r===Hu)return s.RGBA_INTEGER;if(r===Jo||r===Qo||r===tl||r===el)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===el)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===el)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lh||r===ch||r===hh||r===uh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===lh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ch)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===uh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dh||r===fh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dh)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===fh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ph||r===mh||r===gh||r===xh||r===vh||r===_h||r===yh||r===bh||r===Mh||r===Sh||r===Eh||r===wh||r===Th||r===Ah)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ph)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===vh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Sh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Eh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Th)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ah)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nl||r===Rh||r===Ch)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===nl)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ch)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jf||r===Ph||r===Ih||r===Lh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===nl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ph)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ns?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Yl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pi=class extends ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(c,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$l=class extends Ui{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,m=e.getContextAttributes(),p=null,g=null,_=[],v=[],b=new vt,P=null,T=new an;T.layers.enable(1),T.viewport=new Be;let A=new an;A.layers.enable(2),A.viewport=new Be;let k=[T,A],y=new Yl;y.layers.enable(1),y.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=_[Y];return Z===void 0&&(Z=new Tr,_[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=_[Y];return Z===void 0&&(Z=new Tr,_[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=_[Y];return Z===void 0&&(Z=new Tr,_[Y]=Z),Z.getHandSpace()};function B(Y){let Z=v.indexOf(Y.inputSource);if(Z===-1)return;let ht=_[Z];ht!==void 0&&(ht.update(Y.inputSource,Y.frame,c||a),ht.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",L);for(let Y=0;Y<_.length;Y++){let Z=v[Y];Z!==null&&(v[Y]=null,_[Y].disconnect(Z))}E=null,F=null,t.setRenderTarget(p),f=null,d=null,u=null,i=null,g=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",J),i.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Z={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Xe(f.framebufferWidth,f.framebufferHeight,{format:kn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,ht=null,gt=null;m.depth&&(gt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?Gs:is,ht=m.stencil?ns:Ri);let xt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(xt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new Xe(d.textureWidth,d.textureHeight,{format:kn,type:Kn,depthTexture:new Ha(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let Ut=t.properties.get(g);Ut.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(Y){for(let Z=0;Z<Y.removed.length;Z++){let ht=Y.removed[Z],gt=v.indexOf(ht);gt>=0&&(v[gt]=null,_[gt].disconnect(ht))}for(let Z=0;Z<Y.added.length;Z++){let ht=Y.added[Z],gt=v.indexOf(ht);if(gt===-1){for(let Ut=0;Ut<_.length;Ut++)if(Ut>=v.length){v.push(ht),gt=Ut;break}else if(v[Ut]===null){v[Ut]=ht,gt=Ut;break}if(gt===-1)break}let xt=_[gt];xt&&xt.connect(ht)}}let M=new D,I=new D;function N(Y,Z,ht){M.setFromMatrixPosition(Z.matrixWorld),I.setFromMatrixPosition(ht.matrixWorld);let gt=M.distanceTo(I),xt=Z.projectionMatrix.elements,Ut=ht.projectionMatrix.elements,Nt=xt[14]/(xt[10]-1),Lt=xt[14]/(xt[10]+1),ne=(xt[9]+1)/xt[5],G=(xt[9]-1)/xt[5],tn=(xt[8]-1)/xt[0],At=(Ut[8]+1)/Ut[0],Ft=Nt*tn,Mt=Nt*At,_e=gt/(-tn+At),Xt=_e*-tn;Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xt),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let C=Nt+_e,S=Lt+_e,X=Ft-Xt,rt=Mt+(gt-Xt),st=ne*Lt/S*C,at=G*Lt/S*C;Y.projectionMatrix.makePerspective(X,rt,st,at,C,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function z(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;y.near=A.near=T.near=Y.near,y.far=A.far=T.far=Y.far,(E!==y.near||F!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,F=y.far);let Z=Y.parent,ht=y.cameras;z(y,Z);for(let gt=0;gt<ht.length;gt++)z(ht[gt],Z);ht.length===2?N(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),V(Y,y,Z)};function V(Y,Z,ht){ht===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ht.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)};let H=null;function $(Y,Z){if(h=Z.getViewerPose(c||a),x=Z,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(g,f.framebuffer),t.setRenderTarget(g));let gt=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let xt=0;xt<ht.length;xt++){let Ut=ht[xt],Nt=null;if(f!==null)Nt=f.getViewport(Ut);else{let ne=u.getViewSubImage(d,Ut);Nt=ne.viewport,xt===0&&(t.setRenderTargetTextures(g,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(g))}let Lt=k[xt];Lt===void 0&&(Lt=new an,Lt.layers.enable(xt),Lt.viewport=new Be,k[xt]=Lt),Lt.matrix.fromArray(Ut.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Ut.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),xt===0&&(y.matrix.copy(Lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(Lt)}}for(let ht=0;ht<_.length;ht++){let gt=v[ht],xt=_[ht];gt!==null&&xt!==void 0&&xt.update(gt,Z,c||a)}H&&H(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let et=new Qu;et.setAnimationLoop($),this.setAnimationLoop=function(Y){H=Y},this.dispose=function(){}}};function pv(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ju(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,v,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ke&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ke&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*v,e(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function c(_,v){let b=i[_.id];b===void 0&&(x(_),b=h(_),i[_.id]=b,_.addEventListener("dispose",p));let P=v.program;n.updateUBOMapping(_,P);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let b=s.createBuffer(),P=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,P,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],b=_.uniforms,P=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,A=b.length;T<A;T++){let k=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=k.length;y<E;y++){let F=k[y];if(f(F,T,y,P)===!0){let B=F.__offset,J=Array.isArray(F.value)?F.value:[F.value],L=0;for(let M=0;M<J.length;M++){let I=J[M],N=m(I);typeof I=="number"||typeof I=="boolean"?(F.__data[0]=I,s.bufferSubData(s.UNIFORM_BUFFER,B+L,F.__data)):I.isMatrix3?(F.__data[0]=I.elements[0],F.__data[1]=I.elements[1],F.__data[2]=I.elements[2],F.__data[3]=0,F.__data[4]=I.elements[3],F.__data[5]=I.elements[4],F.__data[6]=I.elements[5],F.__data[7]=0,F.__data[8]=I.elements[6],F.__data[9]=I.elements[7],F.__data[10]=I.elements[8],F.__data[11]=0):(I.toArray(F.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,b,P){let T=_.value,A=v+"_"+b;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{let k=P[A];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return P[A]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function x(_){let v=_.uniforms,b=0,P=16;for(let A=0,k=v.length;A<k;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,F=y.length;E<F;E++){let B=y[E],J=Array.isArray(B.value)?B.value:[B.value];for(let L=0,M=J.length;L<M;L++){let I=J[L],N=m(I),z=b%P;z!==0&&P-z<N.boundary&&(b+=P-z),B.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=N.storage}}}let T=b%P;return T>0&&(b+=P-T),_.__size=b,_.__cache={},this}function m(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Ir=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,g=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this._useLegacyLights=!1,this.toneMapping=Li,this.toneMappingExposure=1;let v=this,b=!1,P=0,T=0,A=null,k=-1,y=null,E=new Be,F=new Be,B=null,J=new it(0),L=0,M=e.width,I=e.height,N=1,z=null,V=null,H=new Be(0,0,M,I),$=new Be(0,0,M,I),et=!1,Y=new Pr,Z=!1,ht=!1,gt=null,xt=new te,Ut=new vt,Nt=new D,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return A===null?N:1}let G=n;function tn(w,O){for(let q=0;q<w.length;q++){let j=w[q],W=e.getContext(j,O);if(W!==null)return W}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",dt,!1),G===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),G=tn(O,w),G===null)throw tn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let At,Ft,Mt,_e,Xt,C,S,X,rt,st,at,Et,pt,yt,It,qt,nt,oe,Jt,zt,Tt,bt,Gt,ae;function Me(){At=new Ug(G),Ft=new Rg(G,At,t),At.init(Ft),bt=new dv(G,At,Ft),Mt=new hv(G,At,Ft),_e=new zg(G),Xt=new Jx,C=new uv(G,At,Mt,Xt,Ft,bt,_e),S=new Pg(v),X=new Dg(v),rt=new Xp(G,Ft),Gt=new Tg(G,At,rt,Ft),st=new kg(G,rt,_e,Gt),at=new Hg(G,st,rt,_e),Jt=new Bg(G,Ft,C),qt=new Cg(Xt),Et=new Zx(v,S,X,At,Ft,Gt,qt),pt=new pv(v,Xt),yt=new tv,It=new av(At,Ft),oe=new wg(v,S,X,Mt,at,d,l),nt=new cv(v,at,Ft),ae=new mv(G,_e,Ft,Mt),zt=new Ag(G,At,_e,Ft),Tt=new Ng(G,At,_e,Ft),_e.programs=Et.programs,v.capabilities=Ft,v.extensions=At,v.properties=Xt,v.renderLists=yt,v.shadowMap=nt,v.state=Mt,v.info=_e}Me();let jt=new $l(v,G);this.xr=jt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(w){w!==void 0&&(N=w,this.setSize(M,I,!1))},this.getSize=function(w){return w.set(M,I)},this.setSize=function(w,O,q=!0){if(jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=w,I=O,e.width=Math.floor(w*N),e.height=Math.floor(O*N),q===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(M*N,I*N).floor()},this.setDrawingBufferSize=function(w,O,q){M=w,I=O,N=q,e.width=Math.floor(w*q),e.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(H)},this.setViewport=function(w,O,q,j){w.isVector4?H.set(w.x,w.y,w.z,w.w):H.set(w,O,q,j),Mt.viewport(E.copy(H).multiplyScalar(N).floor())},this.getScissor=function(w){return w.copy($)},this.setScissor=function(w,O,q,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,O,q,j),Mt.scissor(F.copy($).multiplyScalar(N).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){Mt.setScissorTest(et=w)},this.setOpaqueSort=function(w){z=w},this.setTransparentSort=function(w){V=w},this.getClearColor=function(w){return w.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(w=!0,O=!0,q=!0){let j=0;if(w){let W=!1;if(A!==null){let mt=A.texture.format;W=mt===Hu||mt===Bu||mt===Ou}if(W){let mt=A.texture.type,wt=mt===Kn||mt===Ri||mt===_c||mt===ns||mt===zu||mt===Fu,Ct=oe.getClearColor(),kt=oe.getClearAlpha(),Yt=Ct.r,Ot=Ct.g,Ht=Ct.b;wt?(f[0]=Yt,f[1]=Ot,f[2]=Ht,f[3]=kt,G.clearBufferuiv(G.COLOR,0,f)):(x[0]=Yt,x[1]=Ot,x[2]=Ht,x[3]=kt,G.clearBufferiv(G.COLOR,0,x))}else j|=G.COLOR_BUFFER_BIT}O&&(j|=G.DEPTH_BUFFER_BIT),q&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),yt.dispose(),It.dispose(),Xt.dispose(),S.dispose(),X.dispose(),at.dispose(),Gt.dispose(),ae.dispose(),Et.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",en),jt.removeEventListener("sessionend",fe),gt&&(gt.dispose(),gt=null),nn.stop()};function lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=_e.autoReset,O=nt.enabled,q=nt.autoUpdate,j=nt.needsUpdate,W=nt.type;Me(),_e.autoReset=w,nt.enabled=O,nt.autoUpdate=q,nt.needsUpdate=j,nt.type=W}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ft(w){let O=w.target;O.removeEventListener("dispose",ft),Dt(O)}function Dt(w){Rt(w),Xt.remove(w)}function Rt(w){let O=Xt.get(w).programs;O!==void 0&&(O.forEach(function(q){Et.releaseProgram(q)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,j,W,mt){O===null&&(O=Lt);let wt=W.isMesh&&W.matrixWorld.determinant()<0,Ct=pf(w,O,q,j,W);Mt.setMaterial(j,wt);let kt=q.index,Yt=1;if(j.wireframe===!0){if(kt=st.getWireframeAttribute(q),kt===void 0)return;Yt=2}let Ot=q.drawRange,Ht=q.attributes.position,we=Ot.start*Yt,fn=(Ot.start+Ot.count)*Yt;mt!==null&&(we=Math.max(we,mt.start*Yt),fn=Math.min(fn,(mt.start+mt.count)*Yt)),kt!==null?(we=Math.max(we,0),fn=Math.min(fn,kt.count)):Ht!=null&&(we=Math.max(we,0),fn=Math.min(fn,Ht.count));let Fe=fn-we;if(Fe<0||Fe===1/0)return;Gt.setup(W,j,Ct,q,kt);let si,ye=zt;if(kt!==null&&(si=rt.get(kt),ye=Tt,ye.setIndex(si)),W.isMesh)j.wireframe===!0?(Mt.setLineWidth(j.wireframeLinewidth*ne()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if(W.isLine){let Kt=j.linewidth;Kt===void 0&&(Kt=1),Mt.setLineWidth(Kt*ne()),W.isLineSegments?ye.setMode(G.LINES):W.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else W.isPoints?ye.setMode(G.POINTS):W.isSprite&&ye.setMode(G.TRIANGLES);if(W.isBatchedMesh)ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ye.renderInstances(we,Fe,W.count);else if(q.isInstancedBufferGeometry){let Kt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Yo=Math.min(q.instanceCount,Kt);ye.renderInstances(we,Fe,Yo)}else ye.render(we,Fe)};function ue(w,O,q){w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,jr(w,O,q),w.side=Di,w.needsUpdate=!0,jr(w,O,q),w.side=An):jr(w,O,q)}this.compile=function(w,O,q=null){q===null&&(q=w),p=It.get(q),p.init(),_.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==q&&w.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights(v._useLegacyLights);let j=new Set;return w.traverse(function(W){let mt=W.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let Ct=mt[wt];ue(Ct,q,W),j.add(Ct)}else ue(mt,q,W),j.add(mt)}),_.pop(),p=null,j},this.compileAsync=function(w,O,q=null){let j=this.compile(w,O,q);return new Promise(W=>{function mt(){if(j.forEach(function(wt){Xt.get(wt).currentProgram.isReady()&&j.delete(wt)}),j.size===0){W(w);return}setTimeout(mt,10)}At.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let de=null;function ze(w){de&&de(w)}function en(){nn.stop()}function fe(){nn.start()}let nn=new Qu;nn.setAnimationLoop(ze),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(w){de=w,jt.setAnimationLoop(w),w===null?nn.stop():nn.start()},jt.addEventListener("sessionstart",en),jt.addEventListener("sessionend",fe),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(O),O=jt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,A),p=It.get(w,_.length),p.init(),_.push(p),xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(xt),ht=this.localClippingEnabled,Z=qt.init(this.clippingPlanes,ht),m=yt.get(w,g.length),m.init(),g.push(m),qn(w,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,V),this.info.render.frame++,Z===!0&&qt.beginShadows();let q=p.state.shadowsArray;if(nt.render(q,w,O),Z===!0&&qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(m,w),p.setupLights(v._useLegacyLights),O.isArrayCamera){let j=O.cameras;for(let W=0,mt=j.length;W<mt;W++){let wt=j[W];Kc(m,w,wt,wt.viewport)}}else Kc(m,w,O);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,O),Gt.resetDefaultState(),k=-1,y=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function qn(w,O,q,j){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){j&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let wt=at.update(w),Ct=w.material;Ct.visible&&m.push(w,wt,Ct,q,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){let wt=at.update(w),Ct=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Nt.copy(wt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Ct)){let kt=wt.groups;for(let Yt=0,Ot=kt.length;Yt<Ot;Yt++){let Ht=kt[Yt],we=Ct[Ht.materialIndex];we&&we.visible&&m.push(w,wt,we,q,Nt.z,Ht)}}else Ct.visible&&m.push(w,wt,Ct,q,Nt.z,null)}}let mt=w.children;for(let wt=0,Ct=mt.length;wt<Ct;wt++)qn(mt[wt],O,q,j)}function Kc(w,O,q,j){let W=w.opaque,mt=w.transmissive,wt=w.transparent;p.setupLightsView(q),Z===!0&&qt.setGlobalState(v.clippingPlanes,q),mt.length>0&&ff(W,mt,O,q),j&&Mt.viewport(E.copy(j)),W.length>0&&$r(W,O,q),mt.length>0&&$r(mt,O,q),wt.length>0&&$r(wt,O,q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ff(w,O,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let mt=Ft.isWebGL2;gt===null&&(gt=new Xe(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?on:Kn,minFilter:Ar,samples:mt?4:0})),v.getDrawingBufferSize(Ut),mt?gt.setSize(Ut.x,Ut.y):gt.setSize(Ia(Ut.x),Ia(Ut.y));let wt=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(J),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Ct=v.toneMapping;v.toneMapping=Li,$r(w,q,j),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt);let kt=!1;for(let Yt=0,Ot=O.length;Yt<Ot;Yt++){let Ht=O[Yt],we=Ht.object,fn=Ht.geometry,Fe=Ht.material,si=Ht.group;if(Fe.side===An&&we.layers.test(j.layers)){let ye=Fe.side;Fe.side=Ke,Fe.needsUpdate=!0,Zc(we,q,j,fn,Fe,si),Fe.side=ye,Fe.needsUpdate=!0,kt=!0}}kt===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt)),v.setRenderTarget(wt),v.setClearColor(J,L),v.toneMapping=Ct}function $r(w,O,q){let j=O.isScene===!0?O.overrideMaterial:null;for(let W=0,mt=w.length;W<mt;W++){let wt=w[W],Ct=wt.object,kt=wt.geometry,Yt=j===null?wt.material:j,Ot=wt.group;Ct.layers.test(q.layers)&&Zc(Ct,O,q,kt,Yt,Ot)}}function Zc(w,O,q,j,W,mt){w.onBeforeRender(v,O,q,j,W,mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(v,O,q,j,w,mt),W.transparent===!0&&W.side===An&&W.forceSinglePass===!1?(W.side=Ke,W.needsUpdate=!0,v.renderBufferDirect(q,O,j,W,w,mt),W.side=Di,W.needsUpdate=!0,v.renderBufferDirect(q,O,j,W,w,mt),W.side=An):v.renderBufferDirect(q,O,j,W,w,mt),w.onAfterRender(v,O,q,j,W,mt)}function jr(w,O,q){O.isScene!==!0&&(O=Lt);let j=Xt.get(w),W=p.state.lights,mt=p.state.shadowsArray,wt=W.state.version,Ct=Et.getParameters(w,W.state,mt,O,q),kt=Et.getProgramCacheKey(Ct),Yt=j.programs;j.environment=w.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(w.isMeshStandardMaterial?X:S).get(w.envMap||j.environment),Yt===void 0&&(w.addEventListener("dispose",ft),Yt=new Map,j.programs=Yt);let Ot=Yt.get(kt);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===wt)return Qc(w,Ct),Ot}else Ct.uniforms=Et.getUniforms(w),w.onBuild(q,Ct,v),w.onBeforeCompile(Ct,v),Ot=Et.acquireProgram(Ct,kt),Yt.set(kt,Ot),j.uniforms=Ct.uniforms;let Ht=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=qt.uniform),Qc(w,Ct),j.needsLights=gf(w),j.lightsStateVersion=wt,j.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Ot,j.uniformsList=null,Ot}function Jc(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Os.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Qc(w,O){let q=Xt.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function pf(w,O,q,j,W){O.isScene!==!0&&(O=Lt),C.resetTextureUnits();let mt=O.fog,wt=j.isMeshStandardMaterial?O.environment:null,Ct=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:pi,kt=(j.isMeshStandardMaterial?X:S).get(j.envMap||wt),Yt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ot=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!q.morphAttributes.position,we=!!q.morphAttributes.normal,fn=!!q.morphAttributes.color,Fe=Li;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=v.toneMapping);let si=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=si!==void 0?si.length:0,Kt=Xt.get(j),Yo=p.state.lights;if(Z===!0&&(ht===!0||w!==y)){let wn=w===y&&j.id===k;qt.setState(j,w,wn)}let Se=!1;j.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Yo.state.version||Kt.outputColorSpace!==Ct||W.isBatchedMesh&&Kt.batching===!1||!W.isBatchedMesh&&Kt.batching===!0||W.isInstancedMesh&&Kt.instancing===!1||!W.isInstancedMesh&&Kt.instancing===!0||W.isSkinnedMesh&&Kt.skinning===!1||!W.isSkinnedMesh&&Kt.skinning===!0||W.isInstancedMesh&&Kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Kt.instancingColor===!1&&W.instanceColor!==null||Kt.envMap!==kt||j.fog===!0&&Kt.fog!==mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==qt.numPlanes||Kt.numIntersection!==qt.numIntersection)||Kt.vertexAlphas!==Yt||Kt.vertexTangents!==Ot||Kt.morphTargets!==Ht||Kt.morphNormals!==we||Kt.morphColors!==fn||Kt.toneMapping!==Fe||Ft.isWebGL2===!0&&Kt.morphTargetsCount!==ye)&&(Se=!0):(Se=!0,Kt.__version=j.version);let Yi=Kt.currentProgram;Se===!0&&(Yi=jr(j,O,W));let th=!1,gr=!1,$o=!1,qe=Yi.getUniforms(),$i=Kt.uniforms;if(Mt.useProgram(Yi.program)&&(th=!0,gr=!0,$o=!0),j.id!==k&&(k=j.id,gr=!0),th||y!==w){qe.setValue(G,"projectionMatrix",w.projectionMatrix),qe.setValue(G,"viewMatrix",w.matrixWorldInverse);let wn=qe.map.cameraPosition;wn!==void 0&&wn.setValue(G,Nt.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&qe.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qe.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,gr=!0,$o=!0)}if(W.isSkinnedMesh){qe.setOptional(G,W,"bindMatrix"),qe.setOptional(G,W,"bindMatrixInverse");let wn=W.skeleton;wn&&(Ft.floatVertexTextures?(wn.boneTexture===null&&wn.computeBoneTexture(),qe.setValue(G,"boneTexture",wn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(qe.setOptional(G,W,"batchingTexture"),qe.setValue(G,"batchingTexture",W._matricesTexture,C));let jo=q.morphAttributes;if((jo.position!==void 0||jo.normal!==void 0||jo.color!==void 0&&Ft.isWebGL2===!0)&&Jt.update(W,q,Yi),(gr||Kt.receiveShadow!==W.receiveShadow)&&(Kt.receiveShadow=W.receiveShadow,qe.setValue(G,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&($i.envMap.value=kt,$i.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),gr&&(qe.setValue(G,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&mf($i,$o),mt&&j.fog===!0&&pt.refreshFogUniforms($i,mt),pt.refreshMaterialUniforms($i,j,N,I,gt),Os.upload(G,Jc(Kt),$i,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Os.upload(G,Jc(Kt),$i,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qe.setValue(G,"center",W.center),qe.setValue(G,"modelViewMatrix",W.modelViewMatrix),qe.setValue(G,"normalMatrix",W.normalMatrix),qe.setValue(G,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let wn=j.uniformsGroups;for(let Ko=0,xf=wn.length;Ko<xf;Ko++)if(Ft.isWebGL2){let eh=wn[Ko];ae.update(eh,Yi),ae.bind(eh,Yi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yi}function mf(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function gf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,q){Xt.get(w.texture).__webglTexture=O,Xt.get(w.depthTexture).__webglTexture=q;let j=Xt.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,O){let q=Xt.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,q=0){A=w,P=O,T=q;let j=!0,W=null,mt=!1,wt=!1;if(w){let kt=Xt.get(w);kt.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(G.FRAMEBUFFER,null),j=!1):kt.__webglFramebuffer===void 0?C.setupRenderTarget(w):kt.__hasExternalTextures&&C.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);let Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(wt=!0);let Ot=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?W=Ot[O][q]:W=Ot[O],mt=!0):Ft.isWebGL2&&w.samples>0&&C.useMultisampledRTT(w)===!1?W=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[q]:W=Ot,E.copy(w.viewport),F.copy(w.scissor),B=w.scissorTest}else E.copy(H).multiplyScalar(N).floor(),F.copy($).multiplyScalar(N).floor(),B=et;if(Mt.bindFramebuffer(G.FRAMEBUFFER,W)&&Ft.drawBuffers&&j&&Mt.drawBuffers(w,W),Mt.viewport(E),Mt.scissor(F),Mt.setScissorTest(B),mt){let kt=Xt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,q)}else if(wt){let kt=Xt.get(w.texture),Yt=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.__webglTexture,q||0,Yt)}k=-1},this.readRenderTargetPixels=function(w,O,q,j,W,mt,wt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){Mt.bindFramebuffer(G.FRAMEBUFFER,Ct);try{let kt=w.texture,Yt=kt.format,Ot=kt.type;if(Yt!==kn&&bt.convert(Yt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Ot===on&&(At.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&At.has("EXT_color_buffer_float"));if(Ot!==Kn&&bt.convert(Ot)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===Ci&&(Ft.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-j&&q>=0&&q<=w.height-W&&G.readPixels(O,q,j,W,bt.convert(Yt),bt.convert(Ot),mt)}finally{let kt=A!==null?Xt.get(A).__webglFramebuffer:null;Mt.bindFramebuffer(G.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(w,O,q=0){let j=Math.pow(2,-q),W=Math.floor(O.image.width*j),mt=Math.floor(O.image.height*j);C.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,w.x,w.y,W,mt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,O,q,j=0){let W=O.image.width,mt=O.image.height,wt=bt.convert(q.format),Ct=bt.convert(q.type);C.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment),O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,w.x,w.y,W,mt,wt,Ct,O.image.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,w.x,w.y,O.mipmaps[0].width,O.mipmaps[0].height,wt,O.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,j,w.x,w.y,wt,Ct,O.image),j===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,q,j,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let mt=w.max.x-w.min.x+1,wt=w.max.y-w.min.y+1,Ct=w.max.z-w.min.z+1,kt=bt.convert(j.format),Yt=bt.convert(j.type),Ot;if(j.isData3DTexture)C.setTexture3D(j,0),Ot=G.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)C.setTexture2DArray(j,0),Ot=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);let Ht=G.getParameter(G.UNPACK_ROW_LENGTH),we=G.getParameter(G.UNPACK_IMAGE_HEIGHT),fn=G.getParameter(G.UNPACK_SKIP_PIXELS),Fe=G.getParameter(G.UNPACK_SKIP_ROWS),si=G.getParameter(G.UNPACK_SKIP_IMAGES),ye=q.isCompressedTexture?q.mipmaps[W]:q.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,w.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,w.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,w.min.z),q.isDataTexture||q.isData3DTexture?G.texSubImage3D(Ot,W,O.x,O.y,O.z,mt,wt,Ct,kt,Yt,ye.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Ot,W,O.x,O.y,O.z,mt,wt,Ct,kt,ye.data)):G.texSubImage3D(Ot,W,O.x,O.y,O.z,mt,wt,Ct,kt,Yt,ye),G.pixelStorei(G.UNPACK_ROW_LENGTH,Ht),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),G.pixelStorei(G.UNPACK_SKIP_PIXELS,fn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Fe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,si),W===0&&j.generateMipmaps&&G.generateMipmap(Ot),Mt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){P=0,T=0,A=null,Mt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yc?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===Ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===De?ss:Gu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ss?De:pi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},jl=class extends Ir{};jl.prototype.isWebGL1Renderer=!0;var Va=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ga=class extends ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var $s=class extends xn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ge,h=Ge,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new te,Mu=new te,va=[],Su=new mi,gv=new te,br=new Qt,Mr=new Nn,Te=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Su.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Mr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ds),Mu.multiplyMatrices(n,Ds),br.matrixWorld=Mu,br.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Lr=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Eu=new D,wu=new D,Tu=new te,Tl=new Ws,_a=new Nn,Kl=class extends ie{constructor(t=new le,e=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Eu.fromBufferAttribute(e,i-1),wu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Eu.distanceTo(wu);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Tu.copy(i).invert(),Tl.copy(t.ray).applyMatrix4(Tu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,u=new D,d=new D,f=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let g=Math.max(0,a.start),_=Math.min(x.count,a.start+a.count);for(let v=g,b=_-1;v<b;v+=f){let P=x.getX(v),T=x.getX(v+1);if(c.fromBufferAttribute(p,P),h.fromBufferAttribute(p,T),Tl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(d);k<t.near||k>t.far||e.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=g,b=_-1;v<b;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Tl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var Wa=class extends Kl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zl=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Au=new te,Jl=new Ws,ya=new Nn,ba=new D,Xa=class extends ie{constructor(t=new le,e=new Zl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(i),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Au.copy(i).invert(),Jl.copy(t.ray).applyMatrix4(Au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,m=f;x<m;x++){let p=c.getX(x);ba.fromBufferAttribute(u,p),Ru(ba,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,m=f;x<m;x++)ba.fromBufferAttribute(u,x),Ru(ba,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ru(s,t,e,n,i,r,a){let o=Jl.distanceSqToPoint(s);if(o<e){let l=new D;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var qa=class extends xn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var js=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,m=[],p=n/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){let b=new D,P=new D,T=0,A=(e-t)/n;for(let k=0;k<=r;k++){let y=[],E=k/r,F=E*(e-t)+t;for(let B=0;B<=i;B++){let J=B/i,L=J*l+o,M=Math.sin(L),I=Math.cos(L);P.x=F*M,P.y=-E*n+p,P.z=F*I,u.push(P.x,P.y,P.z),b.set(M,A,I).normalize(),d.push(b.x,b.y,b.z),f.push(J,1-E),y.push(x++)}m.push(y)}for(let k=0;k<i;k++)for(let y=0;y<r;y++){let E=m[y][k],F=m[y+1][k],B=m[y+1][k+1],J=m[y][k+1];h.push(E,F,J),h.push(F,B,J),T+=6}c.addGroup(g,T,0),g+=T}function v(b){let P=x,T=new vt,A=new D,k=0,y=b===!0?t:e,E=b===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),x++;let F=x;for(let B=0;B<=i;B++){let L=B/i*l+o,M=Math.cos(L),I=Math.sin(L);A.x=y*I,A.y=p*E,A.z=y*M,u.push(A.x,A.y,A.z),d.push(0,E,0),T.x=M*.5+.5,T.y=I*.5*E+.5,f.push(T.x,T.y),x++}for(let B=0;B<i;B++){let J=P+B,L=F+B;b===!0?h.push(L,L+1,J):h.push(L+1,L,J),k+=3}c.addGroup(g,k,b===!0?1:2),g+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ql=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new D,b=new D,P=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],b),f(e[T+2],P),l(v,b,P,_)}function l(_,v,b,P){let T=P+1,A=[];for(let k=0;k<=T;k++){A[k]=[];let y=_.clone().lerp(b,k/T),E=v.clone().lerp(b,k/T),F=T-k;for(let B=0;B<=F;B++)B===0&&k===T?A[k][B]=y:A[k][B]=y.clone().lerp(E,B/F)}for(let k=0;k<T;k++)for(let y=0;y<2*(T-k)-1;y++){let E=Math.floor(y/2);y%2===0?(d(A[k][E+1]),d(A[k+1][E]),d(A[k][E])):(d(A[k][E+1]),d(A[k+1][E+1]),d(A[k+1][E]))}}function c(_){let v=new D;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let b=p(_)/2/Math.PI+.5,P=g(_)/Math.PI+.5;a.push(b,1-P)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],b=a[_+2],P=a[_+4],T=Math.max(v,b,P),A=Math.min(v,b,P);T>.9&&A<.1&&(v<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let b=_*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){let _=new D,v=new D,b=new D,P=new D,T=new vt,A=new vt,k=new vt;for(let y=0,E=0;y<r.length;y+=9,E+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),T.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),k.set(a[E+4],a[E+5]),P.copy(_).add(v).add(b).divideScalar(3);let F=p(P);m(T,E+0,_,F),m(A,E+2,v,F),m(k,E+4,b,F)}}function m(_,v,b,P){P<0&&_.x===1&&(a[v]=_.x-1),b.x===0&&b.z===0&&(a[v]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var ki=class s extends Ql{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var _i=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new D,x=new vt;for(let m=0;m<=i;m++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let m=0;m<i;m++){let p=m*(n+1);for(let g=0;g<n;g++){let _=g+p,v=_,b=_+n+1,P=_+n+2,T=_+1;o.push(v,b,T),o.push(b,P,T)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Dr=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],x=[],m=[],p=[];for(let g=0;g<=n;g++){let _=[],v=g/n,b=0;g===0&&a===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),p.push(T+b,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],b=h[g][_],P=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(v,b,T),(g!==n-1||l<Math.PI)&&f.push(b,P,T)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ya=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ae=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ma(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ks=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,o=2*e-n;break;case kh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=t,l=2*n-e;break;case kh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),m=x*x,p=m*x,g=-d*p+2*d*m-d*x,_=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*x+1,v=(-1-f)*p+(1.5+f)*m+.5*x,b=f*p-f*m;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+_*a[c+P]+v*a[l+P]+b*a[u+P];return r}},ec=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},nc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ma(e,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ma(t.times,Array),values:Ma(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&xv(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let m=e[u+x];if(m!==e[d+x]||m!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=wa;var as=class extends zn{};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ea;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends zn{};ic.prototype.ValueTypeName="color";var sc=class extends zn{};sc.prototype.ValueTypeName="number";var rc=class extends Ks{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends zn{InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.DefaultInterpolation=wa;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends zn{};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ea;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends zn{};ac.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},vv=new oc,lc=class{constructor(t){this.manager=t!==void 0?t:vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ja=class extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Al=new te,Cu=new D,Pu=new D,cc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hc=class extends cc{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Iu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Iu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Iu(){return(typeof performance>"u"?Date:performance).now()}var Sc="\\[\\]\\.:\\/",_v=new RegExp("["+Sc+"]","g"),Ec="[^"+Sc+"]",yv="[^"+Sc.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Mv=/(WCOD+)?/.source.replace("WCOD",yv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),wv=new RegExp("^"+bv+Mv+Sv+Ev+"$"),Tv=["material","materials","bones","map"],uc=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(t){let e=wv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=uc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var Js=class{constructor(t,e,n=0,i=1/0){this.ray=new Ws(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return dc(t,this,n,e),n.sort(Lu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)dc(t[i],this,n,e);return n.sort(Lu),n}};function Lu(s,t){return s.distance-t.distance}function dc(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)dc(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var to={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Av=new Ys(-1,1,1,-1,0,1),wc=class extends le{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},Rv=new wc,zi=class{constructor(t){this._mesh=new Qt(Rv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Av)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var er=class extends vn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ni.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fr=class extends vn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},eo=class extends vn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var no=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new er(to),this.copyPass.material.blending=jn,this.clock=new Zs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fr!==void 0&&(a instanceof Fr?n=!0:a instanceof eo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var io=class extends vn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var rd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nr=class s extends vn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new it(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:on}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Xe(r,a,{type:on});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Xe(r,a,{type:on});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=rd;this.highPassUniforms=Ni.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=to;this.copyUniforms=Ni.clone(h.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new it,this.oldClearAlpha=1,this.basic=new Pe,this.fsQuad=new zi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new he({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new he({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};nr.BlurDirectionX=new vt(1,0);nr.BlurDirectionY=new vt(0,1);var ad={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var so=class extends vn{constructor(){super();let t=ad;this.uniforms=Ni.clone(t.uniforms),this.material=new Ya({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function cs(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Cv=.5*(Math.sqrt(3)-1),Or=(3-Math.sqrt(3))/6,Tc=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],ls=class{constructor(t=1){this.perm=new Uint8Array(512);let e=cs(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*Cv,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*Or,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+Or,d=l-h+Or,f=o-1+2*Or,x=l-1+2*Or,m=i&255,p=r&255,g=this.perm,_=0,v=.5-o*o-l*l;if(v>0){let b=Tc[g[m+g[p]]&7];v*=v,_+=v*v*(b[0]*o+b[1]*l)}if(v=.5-u*u-d*d,v>0){let b=Tc[g[m+c+g[p+h]]&7];v*=v,_+=v*v*(b[0]*u+b[1]*d)}if(v=.5-f*f-x*x,v>0){let b=Tc[g[m+1+g[p+1]]&7];v*=v,_+=v*v*(b[0]*f+b[1]*x)}return 70*_}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},un=(s,t,e)=>s<t?t:s>e?e:s,_n=(s,t,e)=>s+(t-s)*e,me=(s,t,e)=>{let n=un((e-s)/(t-s),0,1);return n*n*(3-2*n)};var Qn=240,On=70,ln=new ls(7),ir=new ls(19),od=7,ld={x:2,z:2};function Pv(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*ln.n2(s*.03,3.1)}var hs={x:34,z:24,r:9};function _t(s,t){let e=Pv(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=me(112,86,i),a=me(6,46,n),o=ln.fbm(s*.028+4,t*.028-2,4)*5.2+ir.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(ln.n2(s*.02+9,t*.02+1))),3)*6*me(-6,-44,t),c=me(-30,-62,t)*11*(.55+.45*ir.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-ld.x,(t-ld.z)*1.15),d=1-me(24,46,u);h=_n(h,2.5+.35*ir.n2(s*.08,t*.08),d);let f=Math.hypot(s-hs.x,t-hs.z);h-=4.2*Math.exp(-(f*f)/(hs.r*hs.r*.75))*(1-me(0,1,0));let x;if(n<0)x=-(.9+un(-n*.11,0,5.5))+ir.n2(s*.05,t*.05)*.2;else{let m=me(0,9,n);x=_n(-.9+n*.16,h,m),n<5.5&&(x=Math.max(x,-.9+n*.22))}return _n(-4.5,x,r)}function Cn(s,t){let n=_t(s+.6,t)-_t(s-.6,t),i=_t(s,t+.6)-_t(s,t-.6);return Math.hypot(n,i)/(2*.6)}var Iv=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];function Fi(s,t){let e=1e9;for(let i of Iv)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,f=t-o,x=un((h*d+u*f)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*x),t-(o+u*x)))}let n=ir.n2(s*.5,t*.5)*.35;return 1-me(.9+n,1.9+n,e)}var Fn=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];function ti(s){let t=Fn.find(e=>e.id===s);if(!t)throw new Error(s);return t}function sr(s,t,e=0){for(let n of Fn)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}var rr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];function cd(s,t,e=0){for(let n of rr){let i=ti(n.id),r=s-i.x,a=t-i.z;if(n.r){if(Math.hypot(r,a)<n.r+e)return!0;continue}let o=Math.cos(i.rot),l=Math.sin(i.rot),c=r*o-a*l,h=r*l+a*o;if(Math.abs(c)<n.hw+e&&Math.abs(h-n.cz)<n.hd+e)return!0}return!1}function yn(s,t,e=0){return Math.hypot(s-hs.x,t-hs.z)<hs.r+3+e}function hd(){let e=new Uint8Array(25600);for(let c=0;c<160;c++)for(let h=0;h<160;h++){let u=-80+h+.5,d=-80+c+.5;e[c*160+h]=_t(u,d)>=.25&&Cn(u,d)<=.9&&!yn(u,d,-1.5)?1:0}let n=new Uint8Array(25600),i=Math.floor(84),a=[Math.floor(92)*160+i];n[a[0]]=1;for(let c=0;c<a.length;c++){let h=a[c],u=h%160,d=h/160|0;for(let f=0;f<4;f++){let x=u+[1,-1,0,0][f],m=d+[0,0,1,-1][f];if(x<0||m<0||x>=160||m>=160)continue;let p=m*160+x;n[p]||!e[p]||(n[p]=1,a.push(p))}}let o=null,l=-1e9;for(let c=-62;c<=62;c+=3)for(let h=-62;h<=62;h+=3){let u=Math.hypot(h-4,c);if(u<44||u>90)continue;let d=!0,f=0;for(let m=0;m<16&&d;m++)for(let p of[6,12,17]){let g=h+Math.cos(m*.3927)*p,_=c+Math.sin(m*.3927)*p,v=Math.floor(_- -80)*160+Math.floor(g- -80);if(!e[v]||!n[v]){d=!1;break}f+=Cn(g,_)}if(!d||_t(h,c)<1.2)continue;let x=Math.min(u,70)-f*2-Math.abs(u-62)*.2;x>l&&(l=x,o={x:h,z:c})}return o}var Jn=hd();Jn&&Fn.push({id:"enemy",x:Jn.x,z:Jn.z,rot:0,r:20});function Ac(s){for(let t=0;t<40;t++){let e=s+t*131;ln=new ls(e),ir=new ls(19+(e-7)*13),od=e;let n=Fn.findIndex(i=>i.id==="enemy");if(n>=0&&Fn.splice(n,1),Jn=hd(),Jn)return Fn.push({id:"enemy",x:Jn.x,z:Jn.z,rot:0,r:20}),e}return od}var Lv={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},ee=Lv;var ar=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`;var pe={time:{value:0},sunDir:{value:new D(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new vt(.6,.25)}};function ud(s=360){let t=new Ie(Qn,Qn,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new it(ee.grassLush),dry:new it(ee.grassDry),olive:new it(ee.grassOlive),earth:new it(ee.earth),sand:new it(ee.sand),wet:new it(ee.wetSand),rock:new it(ee.rock),rockD:new it(ee.rockDark),path:new it(ee.path)},a=new it,o=new it;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),f=_t(u,d);e.setY(h,f);let x=Cn(u,d),m=ln.fbm(u*.045+30,d*.045-10,3)*.5+.5,p=ln.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,me(.3,.8,p)),a.lerp(r.dry,me(.45,.78,m)*.62),a.lerp(r.earth,me(5.5,10,f)*.5);let g=Math.max(me(.55,1.05,x),me(10,15,f)*.8);o.copy(r.rock).lerp(r.rockD,un(ln.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,g);let _=Fi(u,d);a.lerp(r.path,_*.85*(1-g));let v=(1-me(.55,1.35,f))*me(-.6,0,f);a.lerp(r.sand,v);let b=1-me(-.9,.12,f);a.lerp(r.wet,b*.9),yn(u,d)&&a.lerp(r.earth,(1-me(-.3,.8,f))*.6);let P=.88+.12*un(x*-1.2+1,0,1);a.multiplyScalar(P*(.94+.12*ln.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new Ee(i,3)),t.computeVertexNormals();let l=new Ae({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTime=pe.time,h.uniforms.uCloud=pe.cloudAmount,h.uniforms.uWind=pe.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${ar}`).replace("#include <color_fragment>",`#include <color_fragment>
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
          diffuseColor.rgb = base;
          // molnskuggor
          float cs = fbm2(q*0.012 + uWind*uTime*0.012);
          float shade = smoothstep(0.52 - uCloud*0.16, 0.7 - uCloud*0.1, cs);
          diffuseColor.rgb *= 1.0 - 0.34*shade;
        }`)};let c=new Qt(t,l);return c.receiveShadow=!0,c}function dd(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*Qn,a=(n/(s-1)-.5)*Qn;t[n*s+i]=Zu.toHalfFloat(_t(r,a))}let e=new $s(t,s,s,Nr,on);return e.minFilter=e.magFilter=We,e.wrapS=e.wrapT=gn,e.needsUpdate=!0,e}var Br=null;function Rc(){Br=null}function or(){if(Br)return Br;let s=cs(2025),t=(f,x)=>f+(x-f)*s(),e=f=>f[Math.floor(s()*f.length)],n=[],i=(f,x,m)=>{for(let p of n)if(Math.hypot(p.x-f,p.z-x)<p.r+m)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=14e3;for(let f=0;f<h;f++){let x=t(-95,95),m=t(-95,95),p=_t(x,m);if(p<.95||p>13||sr(x,m,1.4)||yn(x,m,-1)||Fi(x,m)>.12||Cn(x,m)>.75)continue;let _=ln.fbm(x*.05+3,m*.05+9,3)*.5+.5,v=Math.hypot(x-2,m-2),b=me(.5,.72,_)*me(20,42,v),P=1-me(1,4.5,p),T=s();if(T<b*.7){let A=s(),k=t(.8,1.35);if(p>5.5||A<.5){let y=1.6*k;i(x,m,y)&&(l.push({x,z:m,s:k,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:m,r:y}),r.push({x,z:m,r:2.4*k,a:.4}))}else if(A<.8){let y=1.3*k;i(x,m,y)&&(a.push({x,z:m,s:k,rot:t(0,6.28),tint:s(),type:0}),n.push({x,z:m,r:y}),r.push({x,z:m,r:1.5*k,a:.35}))}else{let y=1.5*k;i(x,m,y)&&(o.push({x,z:m,s:k,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:m,r:y}),r.push({x,z:m,r:2.2*k,a:.35}))}}else if(P>.2&&T<.03+P*.04){let A=t(.9,1.3),k=1.6*A;i(x,m,k)&&(l.push({x,z:m,s:A,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:m,r:k}),r.push({x,z:m,r:2.4*A,a:.4}))}else if(v<40&&T>.985&&p<7){let A=t(.8,1.15),k=1.4*A;i(x,m,k)&&(s()<.5?a.push({x,z:m,s:A,rot:t(0,6.28),tint:s(),type:0}):o.push({x,z:m,s:A,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:m,r:k}),r.push({x,z:m,r:1.8*A,a:.33}))}else if(T>.9&&_>.4){let A=t(.7,1.4),k=.7*A;i(x,m,k)&&(c.push({x,z:m,s:A,rot:t(0,6.28),tint:s(),type:3}),n.push({x,z:m,r:k*.7}))}}let u=[];for(let f=0;f<9e3&&u.length<420;f++){let x=t(-100,100),m=t(-100,100),p=_t(x,m);if(p<-.3||sr(x,m,3.2)||yn(x,m,-3))continue;let g=Cn(x,m);if(!(g>.5||p>8||p>-.2&&p<1.2&&s()<.05||s()<.01)||Fi(x,m)>.2)continue;let v=(g>.5||p>8)&&s()<.55;u.push({x,z:m,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let f of u)f.s>.8&&r.push({x:f.x,z:f.z,r:f.s*1.5,a:.3});let d=[...a,...o,...l].map(f=>({x:f.x,z:f.z,r:1.2*f.s}));return Br={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Br}var oo=[25,120,45,80,300,150,65,70,65,190,60,110,150],fd=[3,8,7,9,14,6,8,9,11,8,6,10,9],Dv={5:32},ro=[1.2,1.2,7,1.2,1.4,1.4,1.2,1.2,8.5,1.4,6,1.2,1.2],pd=[20,20,28,16,20,30,16,18,36,22,22,18,18],Hr=[8,9,11,11,10,8,12,8,11,8,12,9,10],yi=[[0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0],[0,5,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0],[0,4,0,0,0,0,0,0,0]];for(let s of yi)for(;s.length<13;)s.push(0);for(;yi.length<13;)yi.push(new Array(13).fill(0));yi[9][6]=6;yi[10][1]=4;yi[11][2]=4;yi[12][5]=5;yi[12][3]=3;var Oi=[1500,250,350,150,800,600,320,380,420],Uv=2,Bi=[{name:"Palatsfolket",short:"A",info:"Bofasta: byggnader n\xE4ra Hj\xE4rtat ger +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. D\xE5liga mot V\xE5tt.",color:4161488},{name:"St\xE4ppvandrarna",short:"B",info:"Vandrare: L\xE4ger som kan packas, n\xE5got snabbare enheter, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.",color:5941322},{name:"Hamnst\xE4derna",short:"C",info:"Handlare: Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.",color:10115272},{name:"Havsvandrarna",short:"D",info:"Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).",color:14716973}],ao=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}init(t,e){this.hp[t]=oo[e],this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*ot),this.mvz[i]=Math.round(n*ot))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===K.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;if(t.tick%30===0)for(let i of e.buildings){if(i.dead||!i.done||i.kind!==K.tower)continue;let r=-1,a=144;for(let o=0;o<n;o++){if(!this.alive[o]||t.team[o]===i.team)continue;let l=t.x[o]/ot-i.x,c=t.z[o]/ot-i.z,h=l*l+c*c;h<a&&(a=h,r=o)}r>=0&&(this.hp[r]-=9,e.events.push({kind:"shot",unit:-1,node:r,bld:i.id,text:"r"}),this.hp[r]<=0&&(this.kill(r,-1),this.kills[i.team]++))}if(t.tick%20===0)for(let i=0;i<n;i++)this.alive[i]&&t.type[i]===7&&t.tick-t.born[i]>6e3&&this.kill(i,-1);for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/ot,c=t.z[i]/ot;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Hr[r]*Hr[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let f=t.x[d]/ot-l,x=t.z[d]/ot-c,m=f*f+x*x;m<u&&(u=m,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===K.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===3){let d=this.mvx[i]/ot,f=this.mvz[i]/ot;Math.hypot(d-l,f-c)>3.5?t.orderMove([i],d,f):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/ot-l,f=u/ot-c,x=Math.sqrt(d*d+f*f);if(this.face[i]=Math.round(Math.atan2(d,f)*1e3),x<=ro[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=pd[r];let m=fd[r]+yi[r][t.type[a]];this.hp[a]-=m,e.events.push({kind:"shot",unit:i,node:a,text:ro[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&x>Hr[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=ro[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=pd[r],this.hurtBuilding(o,Dv[r]??Math.max(1,fd[r]/Uv|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:ro[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*ot),t.tz[i]=Math.round(d.z*ot))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}};var Bn=["Mat","Virke","Malm"],cn=0,cr=1,Hi=2,Ze=3,kv=[14,16,18,20],Nv=10,lo=5,K={hearth:0,house:1,store:2,field:3,barracks:4,tower:5,camp:6,market:7,beacon:8},uo=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn","L\xE4ger","Marknad","Fyr"],Gr={5:0,6:1,7:2,8:3},Pn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,100,60],[0,80,0],[0,120,0],[0,100,40]],co=[0,500,600,400,1e3,700,600,700,600],lr=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9],[3.6,3.2],[3.8,3],[2.4,2.4]],zv=8,Fv=20,Ov=150,Je=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150],[0,120,80],[110,0,55],[0,0,30],[50,30,45],[90,20,40],[100,0,55],[0,0,70],[40,50,30]],Vr=[300,400,400,440,800,700,480,200,520,560,500,420,480],fo=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding","Murbrytare","Ryttare","Hyrling","Stormb\xE4rare","Pansarvakt","Pilryttare","Livvakt","V\xE5gbrytare"],po=[[0],[],[],[],[1,2,3],[],[0,1,2],[]],Bv=[[[4,5],[4,9]],[[4,6],[6,6],[6,10]],[[7,7],[7,11]],[[4,8],[4,12]]],Vy=1200*5,Hv=[0,10,17,23,28,32,36,40],ho=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.enemy=null;this.jbld=new Int32Array(1200);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}setupWorld(t,e){let n=or(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(x,m)=>(x.x-m.x)**2+(x.z-m.z)**2,o=x=>r?Math.min(a(x,i),a(x,r)):a(x,i),l=(x,m)=>x.forEach((p,g)=>{o(p)<3025&&this.nodes.push({x:p.x,z:p.z,type:cr,kind:m,idx:g,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((x,m)=>{o(x)<1444&&this.nodes.push({x:x.x,z:x.z,type:cn,kind:"bus",idx:m,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((x,m)=>({r:x,idx:m})).filter(x=>x.r.s>1.2),h=x=>c.filter(m=>a(m.r,x)<4900).sort((m,p)=>a(m.r,x)-a(p.r,x)||m.idx-p.idx).slice(0,8),u=new Map;for(let x of h(i))u.set(x.idx,x);if(r)for(let x of h(r))u.set(x.idx,x);let d=[...u.values()].sort((x,m)=>x.idx-m.idx);for(let x of d)this.nodes.push({x:x.r.x,z:x.r.z,type:Hi,kind:"ore",idx:x.idx,amt:400,alive:!0,reach:x.r.s*.85+2.2,bld:-1});let f=x=>Fn.find(m=>m.id===x);for(let x of rr){let m=f(x.id),p=x.id==="hearth"?0:x.id.startsWith("house")?1:x.id==="store"?2:x.id==="barracks"?4:5,g=x.r??x.hw,_=x.r??x.hd;this.buildings.push({id:this.buildings.length,kind:p,team:0,x:m.x,z:m.z,c:t(m.rot),s:e(m.rot),hw:g,hd:_,cz:x.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:m.x,rz:m.z+8,rnode:-1,hp:Oi[p]})}for(let x of["field1","field2"]){let m=f(x);this.addField(m.x,m.z,!0)}r&&this.buildEnemyBase(r);for(let x=0;x<2;x++)this.res[x*3]=250,this.res[x*3+1]=250,this.res[x*3+2]=60}findEnemySite(){return Jn}buildEnemyBase(t){this.placeBuilding(0,1,t.x,t.z);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=lr[K.field],o={id:this.buildings.length,kind:K.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:co[K.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:Oi[K.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:Ze,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=Fv;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===K.house?e+=zv:n.team===t&&n.done&&!n.dead&&n.kind===K.camp&&(e+=6);return Math.min(Ov,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=lr[t],o=this.sim,l=o.grid;for(let f of this.buildings){if(f.dead||f.kind===K.field&&t!==K.field)continue;let x=Math.abs(e-f.x)-(r+f.hw),m=Math.abs(n-f.z)-(a+f.hd);if(f.c===1&&x<.2&&m<.2||f.c!==1&&Math.hypot(e-f.x,n-f.z)<f.hw+f.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let f=u;f<=d;f++)for(let x=c;x<=h;x++)if(x<0||f<0||x>=l.n||f>=l.n||l.blocked[f*l.n+x])return"Marken g\xE5r inte att bygga p\xE5";for(let f=0;f<o.count;f++){if(!o.combat.alive[f])continue;let x=o.x[f]/ot,m=o.z[f]/ot;if(Math.abs(x-e)<r+.5&&Math.abs(m-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz);for(let o=r;o<=a;o++)for(let l=n;l<=i;l++)e.blocked[o*e.n+l]=1;this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e){let n=this.nodes[e];if(!n||!n.alive)return;let i=this.sim;for(let r of this.workers(t)){if(n.type===Ze&&this.fieldCount(e,r)>=lo){this.msg("\xC5kern \xE4r full",i.team[r]);continue}this.ctype[r]!==n.type&&(this.carry[r]=0),this.ctype[r]=n.type,this.job[r]=1,this.jnode[r]=e,this.jtry[r]=0,this.orderTo(r,n.x,n.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>8||e===3&&!1)return;if(Gr[e]!==void 0&&Gr[e]!==this.sim.folk[a]){this.msg("Inte ditt folks byggnad",a);return}let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,Pn[e]);if(l>=0){this.msg("F\xF6r lite "+Bn[l],a);return}this.pay(a,Pn[e],1);let c;if(e===K.field)c=this.addField(n,i,!1,a);else{let[h,u]=lr[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:co[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:Oi[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/ot,this.sim.z[i]/ot);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!this.trainable(n).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,Je[e]);if(i>=0){this.msg("F\xF6r lite "+Bn[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,Je[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Vr[e])}trainable(t){let e=(po[t.kind]??[]).slice();for(let[n,i]of Bv[this.sim.folk[t.team]]??[])n===t.kind&&!e.includes(i)&&e.push(i);return e}trade(t,e){if(this.sim.folk[t]!==2)return;let n=Math.floor(e/3),i=e%3;if(!(n===i||n>2||i>2)){if(!this.buildings.some(r=>r.team===t&&r.kind===K.market&&r.done&&!r.dead)){this.msg("Du beh\xF6ver en Marknad",t);return}if(this.res[t*3+n]<100){this.msg("F\xF6r lite "+Bn[n],t);return}this.res[t*3+n]-=100,this.res[t*3+i]+=75}}pack(t,e){let n=this.buildings[t];!n||n.dead||n.team!==e||n.kind!==K.camp||!n.done||(this.destroy(t),this.res[e*3+1]+=50,this.msg("L\xE4gret packat, 50 Virke tillbaka",e))}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,Je[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Vr[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===Ze&&this.fieldCount(l,r)>=lo)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==K.hearth&&a.kind!==K.store&&a.kind!==K.camp)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/ot,a=t.z[n]/ot;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*this.gatherPct(n)>=kv[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===Ze?cn:o.type,o.type!==Ze&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=Nv&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===Ze?0:this.ctype[n];this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0;let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=Hv[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.kind===K.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue.shift(),r=this.spawnAt(n,i);n.queue.length&&(n.timer=Vr[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}gatherPct(t){let e=this.sim,n=e.team[t];if(e.folk[n]===2)return 114;if(e.folk[n]===3)return 116;if(e.folk[n]!==0)return 100;let i=this.buildings.find(o=>o.team===n&&o.kind===K.hearth&&!o.dead);if(!i)return 100;let r=e.x[t]/ot-i.x,a=e.z[t]/ot-i.z;return r*r+a*a<400?120:100}toDrop(t){let e=this.sim,n=e.x[t]/ot,i=e.z[t]/ot,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===K.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==K.field){let i=Math.max(e.hw,e.hd)+1.2,r=Math.floor(e.x-i-n.ox),a=Math.floor(e.x+i-n.ox),o=Math.floor(e.z-i-n.oz),l=Math.floor(e.z+i-n.oz);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){if(h<0||c<0||h>=n.n||c>=n.n)continue;let u=n.ox+h+.5,d=n.oz+c+.5;this.distToBld(e,u,d)<.35&&(n.blocked[c*n.n+h]=0)}this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=lr[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:Oi[t]};return t===K.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:Ze,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===K.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(cr,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}};var mo=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let f=0;f<d.length;f+=2){let x=h+d[f],m=u+d[f+1];x<0||m<0||x>=e||m>=e||(c[m*e+x]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/ot,t.z[r]/ot,Hr[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==K.field&&i(r.team,r.x,r.z,r.kind===K.hearth?14:r.kind===K.tower?13:r.kind===K.beacon?24:8);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}};var md=60,Vv=3,Gv=1200*5,Wv=50,Xv=["Sandviken","R\xF6dhamn","Korpholmen","Gr\xE4svall","Bryggebo"],go=class{constructor(t){this.sim=t;this.list=[];this.on=!1;this.timer=[0,0]}setup(){let t=this.sim,e=t.eco,n=t.grid;if(this.list.length)return;let i=e.buildings.find(b=>b.team===0&&b.kind===K.hearth),r=e.buildings.find(b=>b.team===1&&b.kind===K.hearth)??i,a=n.n,o=new Uint8Array(a*a),l=[],c=t.cellOf(i.x,i.z-7),h=t.freeCell(c.i,c.j);o[h]=1,l.push(h);for(let b=0;b<l.length;b++){let P=l[b],T=P%a,A=P/a|0;for(let[k,y]of[[1,0],[-1,0],[0,1],[0,-1]]){let E=T+k,F=A+y;if(E<0||F<0||E>=a||F>=a)continue;let B=F*a+E;!o[B]&&!n.blocked[B]&&(o[B]=1,l.push(B))}}let u=(i.x+r.x)/2,d=(i.z+r.z)/2,f=r.x-i.x,x=r.z-i.z,m=Math.hypot(f,x)||1,p=-x/m,g=f/m,_=[[0,0],[1,-.28],[1,.3],[-1,-.2],[-1,.25]],v=[[0,0],[24,-.24],[-24,.24],[24,.24],[-24,-.24]];for(let b=0;b<5;b++){let P=!1;for(let T=0;T<64&&!P;T+=2)for(let A=0;A<6.3&&!P;A+=.8){let k=Math.round(u+p*v[b][0]+f*v[b][1]+Math.cos(A)*T)+.5,y=Math.round(d+g*v[b][0]+x*v[b][1]+Math.sin(A)*T)+.5,E=t.cellOf(k,y);if(E.i<3||E.j<3||E.i>=a-3||E.j>=a-3)continue;let F=!0;for(let B=E.j-2;B<=E.j+2&&F;B++)for(let J=E.i-2;J<=E.i+2;J++)if(n.blocked[B*a+J]||!o[B*a+J]){F=!1;break}F&&(this.list.some(B=>Math.hypot(B.x-k,B.z-y)<14)||e.buildings.some(B=>!B.dead&&Math.hypot(B.x-k,B.z-y)<13)||(this.list.push({x:k,z:y,owner:-1,trust:0,name:Xv[b]}),P=!0))}}}feed(t,e){let n=this.list[e];if(!n||!this.on)return;let i=this.sim.eco;if(n.owner===t){n.owner=-1,n.trust=Math.min(n.trust,30),i.msg("Du sl\xE4ppte "+n.name,t);return}if(n.owner>=0&&n.trust>40){i.msg(n.name+" \xE4r redan bunden",t);return}if(i.res[t*3]<md){i.msg("F\xF6r lite Mat (60 beh\xF6vs)",t);return}i.res[t*3]-=md,n.owner=t,n.trust=25,i.msg(n.name+" f\xF6rs\xF6rjs nu av dig",t)}held(t){let e=0;for(let n of this.list)n.owner===t&&n.trust>=Wv&&e++;return e}step(){if(!this.on||!this.list.length)return;let t=this.sim,e=t.eco;if(t.tick%60===0)for(let n of this.list){n.owner>=0&&(e.res[n.owner*3]>=1?(e.res[n.owner*3]-=1,n.trust=Math.min(100,n.trust+2)):n.trust-=3);let i=0;for(let r=0;r<t.count;r++)!t.combat.alive[r]||t.type[r]===0||n.owner>=0&&t.team[r]===n.owner||Math.abs(t.x[r]/ot-n.x)<7&&Math.abs(t.z[r]/ot-n.z)<7&&i++;i&&(n.trust-=Math.min(10,3+i)),n.trust<=0&&(n.trust=0,n.owner>=0&&(e.msg(n.name+" f\xF6ll ifr\xE5n",n.owner),n.owner=-1))}for(let n=0;n<2;n++)this.timer[n]=this.held(n)>=Vv?this.timer[n]+1:0}winner(){for(let t=0;t<2;t++)if(this.timer[t]>=Gv)return t;return-1}hash(t){for(let e of this.list)t(e.owner+1),t(e.trust);t(this.timer[0]),t(this.timer[1])}};var qv=160;function xo(s,t,e){return _t(s,t)<e+.25||yn(s,t,-1.5+5*e)}function vo(s=!0){let t=qv,e=-80,n=-80,i=new Uint8Array(t*t);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=e+l+.5,h=n+o+.5,u=s&&xo(c,h,0)||Cn(c,h)>.9;!u&&cd(c,h,.1)&&(u=!0),i[o*t+l]=u?1:0}let r=or(),a=(o,l,c)=>{let h=Math.floor(o-c-e),u=Math.floor(o+c-e),d=Math.floor(l-c-n),f=Math.floor(l+c-n);for(let x=d;x<=f;x++)for(let m=h;m<=u;m++){if(m<0||x<0||m>=t||x>=t)continue;let p=e+m+.5,g=n+x+.5;Math.hypot(p-o,g-l)<=c+.5&&(i[x*t+m]=1)}};for(let o of r.trees)a(o.x,o.z,.45);for(let o of r.rocks)o.s>.7&&a(o.x,o.z,o.s*.85);return{n:t,ox:e,oz:n,blocked:i}}var gd=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],us=4,Cc=["I","II","III","IV"],xd=1200,Yv=1e3,$v=1800,Pc=["V\xE5tt","Torrt","Storm"],jv=[1.5,-1.2,0],_o=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=vo(!1).blocked,this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=xo(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice()}cost(t){let e=this.cost0(t);return e&&this.sim.folk[t]===3?e.map(n=>Math.floor(n*3/5)):e}cost0(t){let e=this.level[t];if(e>=us)return null;if(e===this.stage)return this.pending||this.stage>=us?null:gd[this.stage];let n=gd[e];return this.sim.tick-this.lastDone<=$v?n.map(r=>r>>1):n}script(t){this.pending||this.stage>=us||(this.pending={team:0,variant:t,at:this.sim.tick+xd,all:!0},this.sim.eco.events.push({kind:"shift",text:"warn",node:t,bld:this.stage}))}isLeader(t){return this.level[t]===this.stage&&this.stage<us&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===2&&this.sim.folk[t]===3?2:e===1?1:0,at:this.sim.tick+xd},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+Yv}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,e.all?this.level[0]=this.level[1]=this.stage:this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base;if(t===2){this.storm();return}let l=Math.max(-2.6,Math.min(3.2,this.sea+jv[t])),c=new Uint8Array(i*i);for(let m=0;m<i;m++)for(let p=0;p<i;p++)c[m*i+p]=xo(n.ox+p+.5,n.oz+m+.5,l)?1:0;let h=(m,p)=>{for(let g of r.buildings)if(!(g.dead||g.kind===K.field)&&r.distToBld(g,m,p)<.6)return!0;return!1},u=[],d=[];for(let m=0;m<i*i;m++){if(a[m]===c[m])continue;let p=n.ox+m%i+.5,g=n.oz+(m/i|0)+.5;c[m]?(n.blocked[m]=1,u.push(m)):!o[m]&&!h(p,g)&&(n.blocked[m]=0,d.push(m))}this.diff||(this.diff=new Int8Array(i*i));for(let m=0;m<i*i;m++)this.diff[m]=c[m]===this.initWater[m]?0:c[m]?1:-1;this.changed=[...u,...d].map(m=>({x:n.ox+m%i+.5,z:n.oz+(m/i|0)+.5})),this.water=c,this.sea=l,e.invalidateFlows();for(let m of r.buildings){if(m.dead)continue;let p=e.cellOf(m.x,m.z);p.i>=0&&p.j>=0&&p.i<i&&p.j<i&&c[p.j*i+p.i]&&a[p.j*i+p.i]===0&&r.destroy(m.id)}for(let m=0;m<e.count;m++)if(e.combat.alive[m]&&e.blockedFx(e.x[m],e.z[m])){let p=e.cellOf(e.x[m]/ot,e.z[m]/ot),g=e.freeCell(p.i,p.j);e.x[m]=e.px[m]=(n.ox+g%i+.5)*ot|0,e.z[m]=e.pz[m]=(n.oz+(g/i|0)+.5)*ot|0,e.ord[m]=0,r.clear(m)}r.nodes.forEach((m,p)=>{if(!m.alive||m.kind==="field")return;let g=e.cellOf(m.x,m.z);(g.i>=0&&g.j>=0&&c[g.j*i+g.i]&&!a[g.j*i+g.i]||t===1&&m.kind==="bus"&&m.idx%5<3||t===0&&m.kind==="ore"&&_t(m.x,m.z)<l+.9)&&(m.alive=!1,r.events.push({kind:"depleted",node:p}))});let f=(m,p,g,_,v)=>{let b=[];for(let P of m){if(b.length>=g)break;if(!v(P))continue;let T=n.ox+P%i+.5,A=n.oz+(P/i|0)+.5;if(b.some(y=>Math.hypot(y.x-T,y.z-A)<_))continue;b.push({x:T,z:A});let k=p(T,A);r.nodes.push(k),r.events.push({kind:"node",node:r.nodes.length-1})}},x=m=>{let p=0;for(let g of[1,-1,i,-i]){let _=m+g;_>=0&&_<i*i&&!n.blocked[_]&&p++}return p};t===1?f(d,(m,p)=>({x:m,z:p,type:Hi,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,m=>x(m)>=3):f(u,(m,p)=>({x:m,z:p,type:cn,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,m=>x(m)>=1)}storm(){this.init();let t=this.sim,e=t.grid,n=e.n,i=t.eco;this.changed=[],i.nodes.forEach((l,c)=>{l.alive&&(l.kind==="cyp"||l.kind==="oli"||l.kind==="pin")&&(l.idx*7+c)%5<2&&(l.alive=!1,this.changed.push({x:l.x,z:l.z}),i.events.push({kind:"depleted",node:c}))});let r=i.buildings[0],a=i.buildings.find(l=>l.team===1&&!l.dead)??r,o=0;for(let l=10;l<60&&o<10;l+=5)for(let c=0;c<6.3&&o<10;c+=.7){let h=o%2?a:r,u=Math.round(h.x+Math.cos(c+l)*l)+.5,d=Math.round(h.z+Math.sin(c+l)*l)+.5,f=t.cellOf(u,d);f.i<1||f.j<1||f.i>=n-1||f.j>=n-1||e.blocked[f.j*n+f.i]||i.canPlace(2,u,d,0)||i.nodes.some(x=>x.alive&&Math.hypot(x.x-u,x.z-d)<6)||(i.nodes.push({x:u,z:d,type:1,kind:"sapl",idx:-1,amt:60,alive:!0,reach:2.2,bld:-1}),i.events.push({kind:"node",node:i.nodes.length-1}),this.changed.push({x:u,z:d}),o++)}t.invalidateFlows()}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}};var Kv=[{name:"L\xE4rling",workers:14,wave0:11,waveGrow:3,grace:1200*6.5,period:24,barracks:1},{name:"Ges\xE4ll",workers:22,wave0:16,waveGrow:4,grace:1200*5,period:12,barracks:2},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3},{name:"Veteran",workers:40,wave0:22,waveGrow:6,grace:1200*3.5,period:4,barracks:4}];function Gi(s,t){let e=Kv[s];return t===2?{...e,name:e.name+" (Skuggan)",wave0:Math.max(7,e.wave0-5),grace:e.grace-600}:t===3?{...e,name:e.name+" (F\xF6rbundaren)",wave0:e.wave0+3}:{...e,name:e.name+(t===0?" (Vargen)":" (Bonden)")}}var Vi=class{constructor(t,e,n,i=0){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.phase=0;this.stageT=0;this.saving=!1;this.saveStart=-1;this.saveCool=0;this.oreLack=!1;this.thr=n.wave0+i%4-1,i&&(this.cfg={...n,workers:n.workers+i%3*2-2,grace:n.grace+(i*7%5-2)*400})}persona(){let t=this.cfg.name;return t.includes("Bonden")?1:t.includes("Skuggan")?2:t.includes("F\xF6rbundaren")?3:0}save(t){let e=this.sim,n=this.team;if(this.saveStart<0&&(this.saveStart=e.tick),e.tick-this.saveStart>1200*4){this.saveStart=-1,this.saveCool=e.tick+1200*3;return}this.saving=!0,this.oreLack=e.eco.res[n*3+2]<t[2]+40}skifte(){if(this.saving=!1,this.oreLack=!1,this.sim.tick<this.saveCool)return;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0)return;let r=t.eco,a=[0,1,2].every(l=>r.res[n*3+l]>=i[l]+40);if(e.level[n]<e.stage){a?this.cmd({type:"shift",ids:[],kind:0}):this.save(i);return}let o=1200*[4.5,9,14,19][e.stage]*(t.folk[n]===3?.8:1);if(!(t.tick<o)){if(!a){this.save(i);return}this.saveStart=-1,this.cmd({type:"shift",ids:[],kind:t.folk[n]===3&&e.stage===2?2:e.stage===0?1:1-(e.variants[e.stage-1]??0)%2})}}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;this.skifte();let r=e.buildings.find(M=>M.team===n&&M.kind===K.hearth&&M.done&&!M.dead),a=M=>e.res[n*3+M],o=M=>a(0)>=M[0]&&a(1)>=M[1]&&a(2)>=M[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0,0,0,0,0,0,0,0,0],d=t.folk[n];for(let M=0;M<t.count;M++)if(!(t.team[M]!==n||!t.combat.alive[M]))if(u[t.type[M]]++,t.type[M]===0){l.push(M);let I=e.job[M];I>=1&&I<=3&&e.jnode[M]>=0&&h[e.nodes[e.jnode[M]].type]++}else c.push(M);let f=l.filter(M=>e.job[M]===0&&t.ord[M]===0),x=e.buildings.filter(M=>M.team===n&&M.kind===K.barracks&&!M.dead),m=r??x[0],p=m?m.x:0,g=m?m.z:0,_=e.buildings.some(M=>M.team===n&&!M.done&&!M.dead&&M.kind!==K.field);r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&!(this.saving&&l.length>=14)&&o(Je[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let v=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,b=()=>f[0]??l.find(M=>e.job[M]===1||e.job[M]===2);if(!_&&m&&l.length&&!(this.saving&&!v)){if(v&&a(1)>=Pn[K.house][1]){let M=this.spot(K.house,p,g),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:l.filter(N=>N===I||e.job[N]===2&&Math.hypot(t.x[N]/ot-M.x,t.z[N]/ot-M.z)<20).slice(0,3),kind:K.house,x:M.x,z:M.z})}else if(x.length<i.barracks&&a(1)>=Pn[K.barracks][1]+20&&l.length>=8){let M=this.spot(K.barracks,p,g),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I,l[l.length-1]],kind:K.barracks,x:M.x,z:M.z})}}let P=e.buildings.filter(M=>M.team===n&&M.kind===K.field&&!M.dead).length;if(!_&&!this.saving&&m&&a(1)>=60&&h[cn]+h[Ze]>P*lo-1&&l.length>=8){let M=this.spot(K.field,p,g),I=b();M&&I!==void 0&&P<6&&this.cmd({type:"build",ids:[I],kind:K.field,x:M.x,z:M.z})}let T=e.buildings.filter(M=>M.team===n&&M.kind===K.store&&!M.dead).length;if(!_&&!this.saving&&a(1)>=60&&T<4&&l.length>=8){let M=-1,I=15;for(let N of l){let z=e.job[N];if(z<1||z>3)continue;let V=e.nodes[e.jnode[N]];if(!V||V.type===Hi)continue;let H=1e9;for(let $ of e.buildings)$.team===n&&!$.dead&&$.done&&($.kind===K.hearth||$.kind===K.store)&&(H=Math.min(H,e.distToBld($,V.x,V.z)));H>I&&(I=H,M=e.jnode[N])}if(M>=0){let N=e.nodes[M],z=!1;for(let V=4;V<11&&!z;V+=1.5)for(let H=0;H<6.3&&!z;H+=.5){let $=Math.round((N.x+Math.cos(H)*V)*2)/2,et=Math.round((N.z+Math.sin(H)*V)*2)/2;if(!e.canPlace(d===1?K.camp:K.store,$,et,n)){let Y=l.filter(Z=>(e.job[Z]===1||e.job[Z]===2)&&Math.hypot(t.x[Z]/ot-N.x,t.z[Z]/ot-N.z)<14).slice(0,2);Y.length&&(this.cmd({type:"build",ids:Y,kind:d===1?K.camp:K.store,x:$,z:et}),z=!0)}}}}let A=Math.max(1,l.length);if(l.length>=10){for(let M=0;M<3;M++)if(a(M)>650){let I=-1,N=400;for(let z=0;z<3;z++)z!==M&&a(z)<N&&!(z===2&&x.length===0)&&(N=a(z),I=z);if(I>=0){let z=l.filter(H=>{let $=e.job[H];return($===1||$===2)&&e.jnode[H]>=0&&(e.nodes[e.jnode[H]].type===M||M===0&&e.nodes[e.jnode[H]].type===Ze)}).slice(0,2),V=I===0?Ze:I===1?cr:Hi;for(let H of z){let $=e.nearestNode(V,p,g,70,H);$>=0&&this.cmd({type:"gather",ids:[H],node:$})}}}}let k=this.saving?this.oreLack?[.4,.3,.3]:[.4,.5,.1]:[.6,.28,.12];for(let M of f){let I=cn,N=-9;for(let H of[cn,cr,Hi]){if(H===Hi&&x.length===0)continue;let $=k[H]*A-(h[H]+(H===cn?h[Ze]:0));$>N&&(N=$,I=H)}let z=I===cn?e.nearestNode(Ze,p,g,40,M):-1,V=I===cn?e.nearestNode(cn,p,g,45,M):-1;I===cn&&V>=0&&(z<0||h[Ze]>h[cn])&&(z=V),I!==cn&&(z=e.nearestNode(I,p,g,70,M)),z<0&&(z=e.nearestNode(cr,p,g,80,M)),z>=0&&(this.cmd({type:"gather",ids:[M],node:z}),h[e.nodes[z].type]++)}let y=t.villages;if(y.on&&m&&t.tick%(i.period*(this.persona()===3?3:5))===n*7%(i.period*(this.persona()===3?3:5))&&y.list.filter(I=>I.owner===n).length<(this.persona()===3?5:4)&&a(0)>=200){let I=-1,N=1e9;y.list.forEach((z,V)=>{if(z.owner===n||z.owner>=0&&z.trust>40)return;let H=Math.hypot(z.x-p,z.z-g);H<N&&(N=H,I=V)}),I>=0&&this.cmd({type:"feed",ids:[],kind:I})}if(m&&!_&&!this.saving){if(d===0&&e.buildings.filter(M=>M.team===n&&M.kind===K.tower&&!M.dead).length<Math.min(3,Math.floor(t.tick/(1200*3)))&&a(1)>=100&&a(2)>=60){let M=this.spot(K.tower,p,g),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.tower,x:M.x,z:M.z})}if(d===2&&!e.buildings.some(M=>M.team===n&&M.kind===K.market&&!M.dead)&&a(1)>=140&&l.length>=10){let M=this.spot(K.market,p,g),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.market,x:M.x,z:M.z})}}if(d===2&&t.tick%400===n*60%400&&e.buildings.some(M=>M.team===n&&M.kind===K.market&&M.done&&!M.dead)){let M=0,I=0;for(let z=1;z<3;z++)a(z)>a(M)&&(M=z),a(z)<a(I)&&(I=z);a(M)>=450&&a(I)<130&&M!==I&&this.cmd({type:"trade",ids:[],kind:M*3+I});let N=e.buildings.find(z=>z.team===n&&z.kind===K.market&&z.done&&!z.dead);N&&N.queue.length<2&&u[11]<4&&c.length>=8&&o(Je[11])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.cmd({type:"train",ids:[],bld:N.id,utype:11}),N&&N.queue.length<2&&u[7]<6&&c.length>=this.thr-8&&o(Je[7])&&e.pop(n)<e.popCap(n)&&t.tick>=i.grace-1200&&this.cmd({type:"train",ids:[],bld:N.id,utype:7})}if(d===1){let M=e.buildings.find(I=>I.team===n&&I.kind===K.camp&&I.done&&!I.dead);M&&M.queue.length<2&&u[10]<4&&c.length>=8&&o(Je[10])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&t.tick%100===n*20%100&&this.cmd({type:"train",ids:[],bld:M.id,utype:10})}if(d===3&&m&&!_&&!this.saving&&t.tick>1200*4&&!e.buildings.some(M=>M.team===n&&M.kind===K.beacon&&!M.dead)&&a(1)>=130&&a(2)>=50){let M=this.spot(K.beacon,p,g),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:K.beacon,x:M.x,z:M.z})}for(let M of x){if(!M.done||M.queue.length>=2||this.saving&&e.pop(n)>14)continue;let I=d===0?9:d===3?12:-1;if(I>=0&&u[I]<4&&c.length>=8&&o(Je[I])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4){this.cmd({type:"train",ids:[],bld:M.id,utype:I}),u[I]++;continue}let N=d===0?5:d===1?6:d===3?8:-1,z=N===5?3:N===6?7:5;if(N>=0&&u[N]<z&&c.length>=5&&o(Je[N])&&e.pop(n)<e.popCap(n)&&t.tick>1200*3){this.cmd({type:"train",ids:[],bld:M.id,utype:N}),u[N]++;continue}let V=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];(this.persona()===0||this.persona()===2)&&u[3]<(u[1]+u[2])*.7?V.splice(0,0,...V.splice(V.indexOf(3),1)):u[3]*5>(u[1]+u[2]+3)*1.5&&V.splice(V.indexOf(3),1);for(let H of V)if(o(Je[H])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:M.id,utype:H}),u[H]++;break}}let E=this.sim.eco.buildings.filter(M=>M.team!==n&&!M.dead&&M.kind!==K.field),F=-1,B=e.buildings.filter(M=>M.team===n&&!M.dead&&M.kind!==K.field);if(B.length){for(let M=0;M<t.count&&F<0;M++)if(!(t.team[M]===n||!t.combat.alive[M])){for(let I of B)if(Math.hypot(t.x[M]/ot-I.x,t.z[M]/ot-I.z)<18){F=M;break}}}let J=c.filter(M=>t.combat.tgt[M]<0&&t.combat.tgtB[M]<0&&t.ord[M]!==2);if(F>=0){let M=J.filter(I=>!t.combat.amove[I]||t.ord[I]===0);M.length&&this.cmd({type:"move",ids:M,x:t.x[F]/ot,z:t.z[F]/ot,amove:!0});return}let L=t.tick>1200*3.5||E.some(M=>t.fog.at(n,M.x,M.z)>0);if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&L&&E.length&&(this.waving=!0,this.phase=0,this.stageT=t.tick,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!E.length){this.waving=!1,m&&this.cmd({type:"move",ids:c,x:p+4,z:g+4});return}let M=0,I=0;for(let H of c)M+=t.x[H]/ot,I+=t.z[H]/ot;M/=c.length,I/=c.length;let N=E[0],z=1e18;if(t.villages.on){let H=t.villages.list.filter($=>$.owner>=0&&$.owner!==n&&$.trust>=30).sort(($,et)=>Math.hypot($.x-M,$.z-I)-Math.hypot(et.x-M,et.z-I))[0];if(H&&(this.persona()===2||t.tick%2400<1500)){let $=J.filter(et=>t.ord[et]===0||!t.combat.amove[et]);$.length&&this.cmd({type:"move",ids:$,x:H.x,z:H.z,amove:!0});return}}for(let H of E){let et=(H.x-M)**2+(H.z-I)**2-(H.kind===K.hearth?400:0)-0;et<z&&(z=et,N=H)}if(this.phase===0&&m){let H=p-N.x,$=g-N.z,et=Math.hypot(H,$)||1,Y=N.x+H/et*24,Z=N.z+$/et*24,ht=0;for(let gt of c)Math.hypot(t.x[gt]/ot-Y,t.z[gt]/ot-Z)<11&&ht++;if(ht>=c.length*.8||t.tick-this.stageT>1e3)this.phase=1;else{let gt=c.filter(xt=>t.combat.tgt[xt]<0&&t.combat.tgtB[xt]<0&&Math.hypot(t.x[xt]/ot-Y,t.z[xt]/ot-Z)>9);gt.length&&(t.tick-this.stageT)%(i.period*6)<i.period&&this.cmd({type:"move",ids:gt,x:Y,z:Z,amove:!0});return}}let V=J.filter(H=>t.ord[H]===0||!t.combat.amove[H]);V.length&&this.cmd({type:"move",ids:V,x:N.x,z:N.z,amove:!0})}}};var In=[{name:"F\xF6rsta h\xF6sten",seed:7,level:0,persona:1,folk:0,opp:1,goal:"tutorial",passive:!0,intro:["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.","Havsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.","Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],goalText:"Bygg ett Hus och ett Lager och v\xE4xa till 24 folk.",tip:"Handledningen i h\xF6rnet visar n\xE4sta steg."},{name:"Sv\xE4lten",seed:21,level:0,persona:1,folk:0,opp:2,goal:"conquer",nodeScale:.6,startRes:[120,120,0],intro:["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.","Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.","Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",tip:"Bygg \xE5krar tidigt, de tar aldrig slut."},{name:"Vadst\xE4llet",seed:33,level:1,persona:0,folk:0,opp:1,goal:"survive",minutes:12,shifts:[{at:5,variant:0}],intro:["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.","\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.","H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],goalText:"\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",tip:"Bygg inte f\xF6r n\xE4ra stranden. V\xE5gen tar husen."},{name:"Torkans pris",seed:58,level:1,persona:1,folk:3,opp:2,goal:"conquer",shifts:[{at:3,variant:1}],intro:["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.","Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Bergsfolket i norr kommer snart.","Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",tip:"Efter torkan finns ny malm i den torra botten."},{name:"Byarna",seed:91,level:1,persona:1,folk:2,opp:1,goal:"league",league:!0,intro:["Mellan er och St\xE4ppvandrarna ligger fyra byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.","Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.","Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],goalText:"F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",tip:"Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."},{name:"H\xF6vdingens fall",seed:117,level:1,persona:0,folk:1,opp:0,goal:"chief",towers:3,intro:["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.","St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.","N\xE4r h\xF6vdingen faller, faller riket."],goalText:"F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",tip:"Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."},{name:"Sista Skiftet",seed:140,level:2,persona:1,folk:0,opp:3,goal:"conquer",shifts:[{at:3,variant:0},{at:7,variant:1},{at:11,variant:2}],intro:["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.","Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.","Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",tip:"Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."}];function vd(s,t){let e=In[t];s.folk=[e.folk,e.opp],s.scn={idx:t,shifts:(e.shifts??[]).map(r=>({tick:Math.round(r.at*1200),variant:r.variant,done:!1})),baseHouses:0,baseStores:0};let n=s.eco;if(e.nodeScale)for(let r of n.nodes)r.type!==3&&(r.amt=Math.max(8,Math.round(r.amt*e.nodeScale)));if(e.startRes)for(let r=0;r<3;r++)n.res[r]=e.startRes[r];if(e.towers){let r=n.buildings.find(o=>o.team===1&&o.kind===K.hearth),a=0;for(let o=11;o<24&&a<e.towers;o+=1.5)for(let l=.3;l<6.3&&a<e.towers;l+=1.1){let c=Math.round(r.x+Math.cos(l)*o)+.5,h=Math.round(r.z+Math.sin(l)*o)+.5;n.placeBuilding(K.tower,1,c,h)&&a++}}e.league&&(s.villages.on=!0,s.villages.setup()),s.scn.baseHouses=n.buildings.filter(r=>r.team===0&&r.kind===K.house&&!r.dead).length,s.scn.baseStores=n.buildings.filter(r=>r.team===0&&r.kind===K.store&&!r.dead).length;let i=Gi(e.level,e.persona);return e.passive?{...i,grace:1200*90,waveGrow:0}:i}function _d(s){let t=s.scn;if(!t)return null;let e=In[t.idx],n=s.eco;for(let i of t.shifts)!i.done&&s.tick>=i.tick-1200&&!s.skifte.pending&&(i.done=!0,s.skifte.script(i.variant));if(e.goal==="survive"&&s.tick>=(e.minutes??10)*1200)return[0,"\xF6verlevde"];if(e.goal==="chief"){let i=!1;for(let r=0;r<s.count;r++)if(s.team[r]===1&&s.type[r]===4&&s.combat.alive[r]){i=!0;break}if(!i)return[0,"h\xF6vding"]}if(e.goal==="tutorial"){let i=n.buildings.filter(a=>a.team===0&&a.kind===K.house&&a.done&&!a.dead).length,r=n.buildings.filter(a=>a.team===0&&a.kind===K.store&&a.done&&!a.dead).length;if(i>t.baseHouses&&r>t.baseStores&&n.pop(0,!1)>=24)return[0,"handledning"]}return null}function yd(s){let t=s.scn,e=s.villages;if(!t)return e.on?`F\xF6rbund: du ${e.held(0)}/3 byar, datorn ${e.held(1)}/3`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:""):"";let n=In[t.idx],i=s.eco;if(n.goal==="survive"){let a=Math.max(0,(n.minutes??10)*60-Math.floor(s.tick/20));return`\xD6verlev: ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} kvar`}if(n.goal==="league")return`F\xF6rbund: du ${e.held(0)}/3 byar`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:", datorn "+e.held(1)+"/3");if(n.goal==="chief")return"F\xE4ll fiendens h\xF6vding";if(n.goal==="tutorial"){let a=i.buildings.filter(l=>l.team===0&&l.kind===K.house&&l.done&&!l.dead).length-t.baseHouses,o=i.buildings.filter(l=>l.team===0&&l.kind===K.store&&l.done&&!l.dead).length-t.baseStores;return`Hus ${Math.min(1,a)}/1 \xB7 Lager ${Math.min(1,o)}/1 \xB7 Folk ${Math.min(24,i.pop(0,!1))}/24`}let r=t.shifts.find(a=>!a.done);return"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern"+(r?` \xB7 Skifte om ${Math.max(0,Math.ceil((r.tick-s.tick)/1200))} min`:"")}var Wr=20,yo=1/Wr,ot=256,Dc=[1.4,1.7,1.9,2.8,1.9,1.3,3.3,2.5,1.8,1.5,3.2,2.2,1.9];var Ic=[1,1,0,-1,-1,-1,0,1],Lc=[0,1,1,1,0,-1,-1,-1],Zv=[10,14,10,14,10,14,10,14],Jv=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],Qv=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678],bo=class{constructor(t,e=1200){this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.scn=null;this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new ho(this),this.combat=new ao(this),this.fog=new mo(this),this.skifte=new _o(this),this.villages=new go(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.born=new Int32Array(e),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++)if(!n.blocked[a*i+o])for(let l=0;l<8;l++){let c=o+Ic[l],h=a+Lc[l];if(c<0||h<0||c>=i||h>=i||n.blocked[h*i+c]){this.near[a*i+o]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1)}setupVillage(){this.eco.setupWorld(bd,Md)}spawn(t,e,n,i){if(this.count>=this.cap)return-1;let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*ot),this.z[r]=this.pz[r]=Math.round(i*ot),this.type[r]=t,this.team[r]=e,this.born[r]=this.tick,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/ot}wz(t){return this.z[t]/ot}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=x=>{let m=c++;for(l[m]=x;m>0;){let p=m-1>>1;if(l[p]<=l[m])break;let g=l[p];l[p]=l[m],l[m]=g,m=p}},u=()=>{let x=l[0];l[0]=l[--c];let m=0;for(;;){let p=2*m+1,g=p+1,_=m;if(p<c&&l[p]<l[_]&&(_=p),g<c&&l[g]<l[_]&&(_=g),_===m)break;let v=l[_];l[_]=l[m],l[m]=v,m=_}return x};for(o[t]=0,h(t);c>0;){let x=u(),m=x&65535,p=x>>>16;if(p>o[m])continue;let g=m%i,_=m/i|0;for(let v=0;v<8;v++){let b=g+Ic[v],P=_+Lc[v];if(b<0||P<0||b>=i||P>=i)continue;let T=P*i+b;if(n.blocked[T]||v&1&&(n.blocked[_*i+b]||n.blocked[P*i+g]))continue;let A=p+Zv[v]+(this.near[T]?5:0);A<o[T]&&(o[T]=A,h(A<<16|T))}}let d=new Uint8Array(r).fill(255);for(let x=0;x<r;x++){if(o[x]>=a||x===t)continue;let m=x%i,p=x/i|0,g=a,_=255;for(let v=0;v<8;v++){let b=m+Ic[v],P=p+Lc[v];if(b<0||P<0||b>=i||P>=i)continue;let T=P*i+b;o[T]>=a||n.blocked[T]||v&1&&(n.blocked[p*i+b]||n.blocked[P*i+m])||o[T]<g&&(g=o[T],_=v)}d[x]=_}let f={dir:d,cost:o,key:t};if(this.flows.set(t,f),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let x=this.flowOrder.shift();this.activeFlow(x)?this.flowOrder.push(x):this.flows.delete(x)}return f}chaseFlow(t){let e=this.cellOf(this.tx[t]/ot,this.tz[t]/ot),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}applyCmd(t){let e=this.eco;if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="feed"){this.villages.feed(t.team??0,t.kind??0);return}if(t.type==="trade"){e.trade(t.team??0,t.kind??0);return}if(t.type==="pack"){e.pack(t.tbld??-1,t.team??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n){let i={ids:t,x:e,z:n};{let r=i.ids.filter(_=>_>=0&&_<this.count).sort((_,v)=>_-v);if(!r.length)return;let a=this.grid,o=this.cellOf(i.x,i.z),l=this.nearestFree(o.i,o.j),c=l%a.n,h=l/a.n|0,u=a.ox+c+.5,d=a.oz+h+.5,f=this.flowFor(l),x=r.length,m=[],p=2.399963229728653;for(let _=0,v=0;m.length<x&&v<x*14;v++,_++){let b=.95*Math.sqrt(_+.5)*.9,P=_*p,T=i.x+0+b*bd(P),A=i.z+0+b*Md(P);if(this.isBlocked(T,A))continue;let k=this.cellOf(T,A),y=k.j*a.n+k.i;k.i<0||k.j<0||k.i>=a.n||k.j>=a.n||f.cost[y]>Math.round(b*15+40)||m.push([T,A])}for(;m.length<x;)m.push([u,d]);r.map(_=>({id:_,d:(this.x[_]/ot-u)**2+(this.z[_]/ot-d)**2})).sort((_,v)=>_.d-v.d||_.id-v.id).forEach((_,v)=>{let b=_.id;this.tx[b]=Math.round(m[v][0]*ot),this.tz[b]=Math.round(m[v][1]*ot),this.ord[b]=1,this.flowId[b]=f.key,this.stall[b]=0,this.lx[b]=this.x[b],this.lz[b]=this.z[b]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.applyCmd(a);this.queue.length=0}if(this.eco.step(),this.combat.step(),this.skifte.step(),this.villages.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/ot,l=this.z[a]/ot,c=Dc[this.type[a]]*(this.folk[this.team[a]]===1?1.02:1),h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,f=(this.z[a]>>8)-e.oz>>1;for(let P=-1;P<=1;P++)for(let T=-1;T<=1;T++){let A=d+T,k=f+P;if(!(A<0||k<0||A>=this.hn||k>=this.hn))for(let y=this.head[k*this.hn+A];y!==-1;y=this.next[y]){if(y===a)continue;let E=o-this.x[y]/ot,F=l-this.z[y]/ot,B=E*E+F*F;if(B>=r)continue;let J=Math.sqrt(B),L,M;if(J<.001){let N=a*2654435761>>>0&3;L=N&1?1:-1,M=N&2?1:-1,J=.001}else L=E/J,M=F/J;let I=(i-J)/i*(this.ord[y]?.7:1)*(this.team[y]===this.team[a]?1:1.2);h+=L*I,u+=M*I}}let x=0,m=0;if(this.ord[a]){let P=this.tx[a]/ot,T=this.tz[a]/ot,A=P-o,k=T-l,y=Math.sqrt(A*A+k*k);if((this.tick+a)%10===0){let F=Math.abs(this.x[a]-this.lx[a])/ot+Math.abs(this.z[a]-this.lz[a])/ot;this.lx[a]=this.x[a],this.lz[a]=this.z[a],F<c*.5*10*yo?this.stall[a]+=10:this.stall[a]=0}let E=this.ord[a]===2;if(!E&&(y<.22||y<3.2&&this.stall[a]>=30||this.stall[a]>=120)||E&&this.stall[a]>=120)this.ord[a]=0,this.stall[a]=0,E&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,P,T)?1:0);let F=A/y,B=k/y;if(!this.los[a]){let L=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(L){let M=o-e.ox-.5,I=l-e.oz-.5,N=Math.floor(M),z=Math.floor(I),V=M-N,H=I-z,$=0,et=0,Y=0;for(let Z=0;Z<2;Z++)for(let ht=0;ht<2;ht++){let gt=N+ht,xt=z+Z;if(gt<0||xt<0||gt>=t||xt>=t)continue;let Ut=L.dir[xt*t+gt];if(Ut===255)continue;let Nt=(ht?V:1-V)*(Z?H:1-H)+.001;$+=Jv[Ut]*Nt,et+=Qv[Ut]*Nt,Y+=Nt}if(Y>0){let Z=Math.sqrt($*$+et*et);Z>.001&&(F=$/Z,B=et/Z)}}}let J=Math.min(c,y/yo);x=F*J,m=B*J}}let p=this.ord[a]?2.2:1.6;x+=h*p,m+=u*p;let g=Math.sqrt(x*x+m*m),_=c*1.25;g>_&&(x=x/g*_,m=m/g*_),!this.ord[a]&&g<.12&&(x=0,m=0);let v=Math.round((o+x*yo)*ot),b=Math.round((l+m*yo)*ot);this.blockedFx(v,b)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],b)?(v=this.x[a],b=this.z[a]):v=this.x[a]:b=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=v,this.z[a]=b}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(a,o)=>{this.winner=a,this.endTick=this.tick,this.reason=o},i=_d(this);if(i){n(i[0],i[1]);return}let r=this.villages.on?this.villages.winner():-1;r>=0?n(r,"f\xF6rbund"):e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e),this.villages.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/ot,this.z[e]/ot)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},hr=1024,Sd=new Float64Array(hr),Ed=new Float64Array(hr);(()=>{let s=6.283185307179586;for(let t=0;t<hr;t++){let e=t/hr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));Ed[t]=n,Sd[t]=i}})();function wd(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*hr)&hr-1}function bd(s){return Sd[wd(s)]}function Md(s){return Ed[wd(s)]}var Uc=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null;this.musicOn=!0;this.mood=0;this.mTimer=null;this.mStep=0;this.mGain=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}setMusic(t){this.musicOn=t,this.mGain&&(this.mGain.gain.value=t?.55:0)}setMood(t){this.mood=t}startMusic(){if(!this.ctx||this.mTimer!==null)return;let t=this.ctx;this.mGain=t.createGain(),this.mGain.gain.value=this.musicOn?.55:0,this.mGain.connect(this.master);let e=[0,3,5,7,10,12,7,5],n=[0,1,5,6,7,3,1,0],i=[0,-2,3,1,-5,0,-2,-5],r=(o,l,c,h,u=0)=>{let d=t.currentTime+u,f=t.createOscillator(),x=t.createGain();f.type=c,f.frequency.value=o,this.env(x,d,.35,l,h),f.connect(x),x.connect(this.mGain),f.start(d),f.stop(d+l+.5)},a=()=>{if(!this.ctx||!this.musicOn||this.muted)return;let o=this.mood,l=o===2?i:o===1?n:e,c=o===2?98:o===1?110:123.47,h=this.mStep++,u=l[(h*3+(h>>2))%l.length],d=c*Math.pow(2,(u+(o===0&&h%8===7,12))/12);r(d,o===1?1.4:2.6,o===2?"sawtooth":"triangle",o===2?.05:.08),h%4===0&&(r(c/2,7,"sine",.16),r(c*.75,7,"sine",.07,.1)),o===1&&h%2===0&&this.tone(c,c*.9,.18,"square",.03)};a(),this.mTimer=window.setInterval(a,1900)}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},Ne=new Uc;var Hn={uTime:pe.time,uSun:pe.sunDir,uShallow:{value:new it(ee.waterShallow)},uDeep:{value:new it(ee.waterDeep)},uFoam:{value:new it(ee.foam)},uSkyH:{value:new it(12572904)},uSkyZ:{value:new it(4884168)},uSunCol:{value:new it(16773328)},uFogCol:{value:new it(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:Qn},uLight:{value:1},uSea:{value:0}};function Td(s){Hn.uHeight.value=s;let t=new Ie(Qn*1.6,Qn*1.6,1,1);t.rotateX(-Math.PI/2);let e=new he({uniforms:Hn,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${ar}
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
        float foam = smoothstep(band, band*0.35, depth) * smoothstep(-0.02, 0.04, depth);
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
      }`});e.toneMapped=!0;let n=new Qt(t,e);return n.position.y=0,n.renderOrder=2,n}var ei=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),Mo=[ei(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),ei(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),ei(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),ei(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),ei(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),ei(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),ei(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),ei(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),ei(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),ei(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],B1=new it,t_=new it,ur=(s,t,e,n)=>s.setHex(t).lerp(t_.setHex(e),n),So=class{constructor(t){this.sun=new Ka(16777215,3);this.hemi=new ja(16777215,5592388,1);this.fog=new Va(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new D;this.exposure=1.05;this.uni={uZen:{value:new it},uHor:{value:new it},uSunDir:pe.sunDir,uSunCol:{value:new it},uTime:pe.time,uCloud:pe.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new Dr(900,48,24),n=new he({uniforms:this.uni,side:Ke,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${ar}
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
        }`});this.sky=new Qt(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<Mo.length-2&&e>Mo[n+1].h;)n++;let i=Mo[n],r=Mo[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let x=(e-5.5)/14;o=4+Math.sin(x*Math.PI)*56,l=_n(-100,100,x)}else{let m=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(m*Math.PI)*40,l=_n(80,-80,m)}let c=He.degToRad(o),h=He.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),pe.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;ur(this.sun.color,i.sun,r.sun,a),this.sun.intensity=_n(i.sunI,r.sunI,a),ur(this.hemi.color,i.sky,r.sky,a),ur(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=_n(i.hemiI,r.hemiI,a)*.95,ur(this.uni.uZen.value,i.zen,r.zen,a),ur(this.uni.uHor.value,i.hor,r.hor,a),ur(this.fog.color,i.fog,r.fog,a),this.fog.density=_n(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=_n(i.expo,r.expo,a),pe.cloudAmount.value=_n(i.cloud,r.cloud,a);let d=u?0:1,f=e<12?1-He.smoothstep(e,5.6,7.4):He.smoothstep(e,18.2,20.2);this.glow=Math.max(d,f),this.uni.uNight.value=this.glow,Hn.uSkyH.value.copy(this.uni.uHor.value),Hn.uSkyZ.value.copy(this.uni.uZen.value),Hn.uSunCol.value.copy(this.sun.color),Hn.uFogCol.value.copy(this.fog.color),Hn.uFogDen.value=this.fog.density,Hn.uLight.value=He.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}};var Vt=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new te;this.v=new D;this.c=new it}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=m=>{var g;let p=(g=this.ex)[m]??(g[m]=[]);for(;p.length<o;)p.push(0);return p},[c,h,u,d]=i.grad??[0,1,1,1],f=i.jitter??0;for(let m=0;m<a.count;m++){if(this.v.fromBufferAttribute(a,m),f){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,P=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*f,this.v.y+=(b-Math.floor(b)-.5)*f,this.v.z+=(P-Math.floor(P)-.5)*f}let p=He.clamp((this.v.y-c)/(h-c||1),0,1),g=(u+(d-u)*p)*(i.shade??1),_=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),_)for(let v in _)l(v).push(_[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*g,this.c.g*g,this.c.b*g),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let x=this.pos.length/3;for(let m in this.ex)for(;this.ex[m].length<x;)this.ex[m].push(0);r.dispose()}build(){let t=new le;t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("color",new $t(this.col,3));for(let e in this.ex)t.setAttribute(e,new $t(this.ex[e],1));return t.computeVertexNormals(),t}},G1=new te,Ad=new Zn,Rd=new Xs,Cd=new D,Pd=new D;function R(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return Rd.set(a,o,l),Ad.setFromEuler(Rd),Cd.set(s,t,e),Pd.set(n,i,r),new te().compose(Cd,Ad,Pd)}var Q=(s,t,e)=>{let n=new xi(s,t,e);return n.translate(0,t/2,0),n},tt=(s,t,e,n=8)=>{let i=new js(s,t,e,n);return i.translate(0,e/2,0),i},ge=(s,t,e=8)=>tt(.001,s,t,e),Bt=(s=1,t=1)=>new ki(s,t);function Wi(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=pe.time,i.uniforms.uWind=pe.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function Id(s,t){let e=new rs({depthPacking:zr});return Wi(e,s,t),e}var Eo=cs(77),dn=(s,t)=>s+(t-s)*Eo(),Ld=s=>s[Math.floor(Eo()*s.length)];function e_(){let s=new Vt;s.add(tt(.12,.2,.9,6),R(),5913894,{grad:[0,.9,.6,1]});let n=ee.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(Bt(1,1),R(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(ge(.2,.9,6),R(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function n_(){let s=new Vt,t=7231032;return s.add(tt(.2,.3,1.2,6),R(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(tt(.12,.2,1.4,6),R(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(tt(.1,.17,1.1,5),R(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(Bt(1,1),R(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function i_(){let s=new Vt,t=6965806;return s.add(tt(.18,.3,3.6,7),R(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(tt(.1,.15,1.3,5),R(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(Bt(1,1),R(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function s_(){let s=new Vt;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(Bt(1,1),R(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function r_(s){let t=new Vt,e=cs(s),n=Bt(1,1);return t.add(n,R(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function a_(){let s=new Vt;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new le,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new Ee(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,R(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function Dd(s,t,e,n,i={}){let r=new Ae({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Wi(r,e,n);let a=new Te(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=Id(e,n)),a.frustumCulled=!1,a}var o_=[];function Ud(s,t){let e=new Pi;e.name="props";let n=new ie,i=new it,r=or(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(M,I,N,z,V,H=0)=>{let $=Dd(M,I.length,z,V);return I.forEach((et,Y)=>{let Z=_t(et.x,et.z)+H-.05;n.position.set(et.x,Z,et.z),n.rotation.set(0,et.rot,0),n.scale.set(et.s*(.9+et.tint*.2),et.s*(.9+(1-et.tint)*.25),et.s*(.9+et.tint*.2)),n.updateMatrix(),$.setMatrixAt(Y,n.matrix),i.setHex(Ld(N)).multiplyScalar(.86+et.tint*.3),$.setColorAt(Y,i),o_.push({x:et.x,z:et.z,r:1.2*et.s})}),$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),e.add($),$},f=d(e_(),a,[16777215],5.3,.22),x=d(n_(),o,ee.treeOlive,3.6,.16),m=d(i_(),l,ee.treePine,6.2,.2),p=d(s_(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),g={cyp:f,oli:x,pin:m,bus:p},_=new te().makeScale(0,0,0),v=(M,I)=>{let N=g[M];N&&(N.setMatrixAt(I,_),N.instanceMatrix.needsUpdate=!0)},b=[ee.rock,ee.rockDark,11708820,9077880];for(let M=0;M<3;M++){let I=h.filter((z,V)=>V%3===M),N=Dd(r_(11+M*7),I.length,1,0,{roughness:.96});I.forEach((z,V)=>{n.position.set(z.x,_t(z.x,z.z)-z.s*.12,z.z),n.rotation.set(dn(-.1,.1),z.rot,dn(-.1,.1)),n.scale.set(z.s,z.s*dn(.7,1.1),z.s*dn(.85,1.2)),n.updateMatrix(),N.setMatrixAt(V,n.matrix),i.setHex(Ld(b)).multiplyScalar(dn(.85,1.12)),N.setColorAt(V,i)}),N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),e.add(N)}let P=a_(),T=new Ae({vertexColors:!0,roughness:1});Wi(T,1,.5);let A=new Te(P,T,t);A.receiveShadow=!1,A.castShadow=!1,A.frustumCulled=!1;let k=0;for(let M=0;M<t*5&&k<t;M++){let I=dn(-72,72),N=dn(-72,72),z=_t(I,N);if(z<1.05||sr(I,N,0)||yn(I,N,0)||Cn(I,N)>.7||Fi(I,N)>.3&&Eo()<.9)continue;let V=ln.fbm(I*.09+2,N*.09-5,2)*.5+.5;if(Eo()>V*1.3)continue;let H=dn(.32,.7)*(.7+V*.6);n.position.set(I,z-.02,N),n.rotation.set(0,dn(0,6.28),0),n.scale.set(H*1.3,H,H*1.3),n.updateMatrix(),A.setMatrixAt(k,n.matrix);let $=me(.42,.72,ln.fbm(I*.045+30,N*.045-10,3)*.5+.5);i.setHex(ee.grassLush).lerp(new it(ee.grassDry),$).multiplyScalar(dn(.85,1.25)),A.setColorAt(k,i),k++}A.count=k,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),e.add(A);let y=new Vt;y.add(new ki(.07,0),R(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),y.add(tt(.012,.012,.28,3),R(),5799994);let E=new Ae({vertexColors:!0,roughness:.7});Wi(E,.36,.5);let F=1800,B=new Te(y.build(),E,F);B.frustumCulled=!1;let J=[15979322,16249832,11561680,15231578,15769648],L=0;for(let M=0;M<F*6&&L<F;M++){let I=dn(-70,70),N=dn(-70,70),z=_t(I,N);if(z<1.2||z>7||sr(I,N,0)||yn(I,N)||Fi(I,N)>.2||Cn(I,N)>.6)continue;let V=ln.fbm(I*.15+5,N*.15-8,2);if(V<.12)continue;n.position.set(I,z-.02,N),n.rotation.set(0,dn(0,6),0);let H=dn(.8,1.5);n.scale.set(H,H,H),n.updateMatrix(),B.setMatrixAt(L,n.matrix),i.setHex(J[Math.floor(V*40)%J.length]),B.setColorAt(L,i),L++}return B.count=L,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),e.add(B),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function kd(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new qa(t),r=new Ie(2,2);r.rotateX(-Math.PI/2);let a=new Pe({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Te(r,a,s.length),l=new ie;return s.forEach((c,h)=>{l.position.set(c.x,_t(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var zc={uNight:{value:0}},kc={A:new it(ee.teamA),B:new it(ee.teamB)};function zd(s,t){kc.A.setHex(s),kc.B.setHex(t)}function Vn(s){let t=new Ae({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=pe.time,e.uniforms.uTeam={value:kc[s]},e.uniforms.uNight=zc.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}var ut=ee,l_=new it(ut.wall),c_=s=>l_.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),bi={extra:{aTeam:1}},To={extra:{aGlow:1}};function Xi(s,t,e,n,i,r,a=0){s.add(Q(i+.3,r+.18,.16),R(t,e,n,1,1,1,0,a,0),ut.timberDark),s.add(Q(i,r,.2),R(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function ni(s,t,e,n,i,r,a=0){s.add(Q(i+.14,r+.14,.1),R(t,e-.07,n,1,1,1,0,a,0),ut.timberDark),s.add(Q(i,r,.14),R(t,e,n+.01,1,1,1,0,a,0),14263882,To)}function ds(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(tt(.09,.09,a,6),R(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),ut.timber,{grad:[0,a,.6,1]})}}function Nc(s,t,e,n,i,r=.35){s.add(Q(t+.3,r,.28),R(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(Q(t+.3,r,.28),R(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(Q(.28,r,e),R(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(Q(.28,r,e),R(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function Nd(s,t,e,n,i){s.add(Q(.9*i,.25*i,.4*i),R(t,e,n),ut.stone,{grad:[0,.25*i,.8,1.1]}),s.add(ge(.16*i,1*i,6),R(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),ut.stone,{grad:[0,1*i,.85,1.2]}),s.add(ge(.16*i,1*i,6),R(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),ut.stone,{grad:[0,1*i,.85,1.2]})}function h_(s,t,e,n,i){s.add(tt(.34,.34,.2,8),R(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(tt(.42,.28,i,10),R(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(tt(.5,.42,.28,10),R(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(Q(1.1,.22,1.1),R(t,e+.48+i,n),ut.stone,{grad:[0,.22,.85,1.1]})}function Xr(s,t,e,n,i,r,a=0){s.add(tt(.07,.09,i,6),R(t,e,n,1,1,1,0,a,0),ut.timberDark,{grad:[0,i,.6,1]}),s.add(Bt(.16,0),R(t,e+i+.1,n),ut.bronze);let o=new Ie(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function Ao(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let f=u*(r/2)*(1-d/l),x=u*(r/2)*(1-(d+1)/l),m=h(f),p=h(x),g=new le,_=u>0?[-i/2,m,f,i/2,m,f,i/2,p,x,-i/2,m,f,i/2,p,x,-i/2,p,x]:[-i/2,m,f,i/2,p,x,i/2,m,f,-i/2,m,f,-i/2,p,x,i/2,p,x];g.setAttribute("position",new $t(_,3)),s.add(g,R(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new le,f=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new $t(f,3)),s.add(d,R(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function u_(s){let t=new Vt,e=ut.wall;t.add(Q(13,.7,10),R(0,-.5,0),ut.stone,{grad:[-.5,.2,.7,1.05]}),t.add(Q(12,.4,9),R(0,.2,0),ut.stone,{grad:[.2,.6,.85,1.1]}),t.add(Q(5.2,.2,1.1),R(0,0,5.4),ut.stone,{grad:[0,.2,.8,1]}),t.add(Q(5,.2,.8),R(0,.2,4.95),ut.stone,{grad:[0,.2,.9,1.1]}),t.add(Q(8.4,.5,6.2),R(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(Q(8,3,5.8),R(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(Q(8.1,.45,5.9),R(0,3.15,-.4),8947848,{...bi}),ds(t,8,3.55,2.55,14,0,.7),ds(t,8,3.55,-3.35,14,0,.7),t.add(Q(8.6,.25,6.4),R(0,4,-.4),ut.timber,{grad:[4,4.25,.7,1]}),Nc(t,8.4,6.2,4.25,e,.5),t.add(Q(4.6,2.1,3.8),R(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(Q(4.7,.3,3.9),R(.3,6.35,-1.2,1,1,1),ut.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;Ao(t,a,l,o,n,i,r,ut.roofClay,8),t.add(tt(.12,.12,n+.8,6),R(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),ut.timber),Nd(t,a-2.7,l+r-.1,o,1.1),Nd(t,a+2.7,l+r-.1,o,1.1),t.add(tt(.45,.55,.8,8),R(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(Q(7.4,.2,2.6),R(0,.6,3.25),ut.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])h_(t,c,.8,3.7,2.35);t.add(Q(7.6,.35,2.4),R(0,4.1,3.2),ut.timber,{grad:[4.1,4.45,.7,1]}),t.add(Q(7.7,.5,.3),R(0,4.4,4.45),8947848,{...bi}),t.add(Q(7.6,.18,2.5),R(0,4.45,3.2),ut.roofClay,{grad:[4.45,4.65,.8,1.1]}),Xi(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])ni(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])ni(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(Q(3.2,2.3,4.4),R(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(Q(3.4,.22,4.6),R(c*5.6,2.9,-.8),ut.timber,{grad:[2.9,3.12,.7,1]}),Nc(t,3.2,4.4,3.12,e,.38),ds(t,3.2,2.7,1.45,5,0,.5),ni(t,c*5.6,1.6,1.42,.5,.7);Xr(t,-5.9,.5,4.6,6.2,2.2),Xr(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(tt(.22,.36,.7,8),R(c,.2,5.9),ut.bronze,{grad:[0,.7,.7,1.2]}),t.add(Bt(.2,0),R(c,1,5.9),16747050,{...To});return t.build()}function qr(s,t){let e=new Vt,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=c_(n(4)),l=(s-1)%5;if(e.add(Q(i+.3,.55,r+.3),R(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(tt(c,c+.08,a+.3,12),R(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(ge(c+.55,2.1,12),R(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(tt(.1,.1,.5,5),R(0,.3+a+2,0),ut.timberDark),Xi(e,0,.3,c+.02,.85,1.55),ni(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(Q(c,u,h),R(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(Q(c+.2,.2,h+.2),R(0,.3+u,0),ut.timber,{grad:[0,.2,.7,1]}),Nc(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(Q(c+.25,.14,h+.25),R(0,.3+u,0),ut.timber),Ao(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(Q(.4,1.2,.4),R(c*.28,.3+u+.6,-h*.15),ut.stone)}ds(e,c,u-.05,h/2,5,0,.45),ds(e,c,u-.05,-h/2,5,0,.45),Xi(e,-c*.18,.3,h/2+.02,.85,1.55),ni(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&ni(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&ni(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(Q(.5,.2,.5),R(-c*.18,.3,h/2+.55),ut.stone),l===0&&(n(6)>.5?(e.add(Q(c*.55,1.4,h*.6),R(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(Q(c*.62,.18,h*.68),R(-c*.12,2.1+u,-h*.1),ut.timber),ni(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(tt(.3,.38,.6,8),R(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(tt(.12,.3,.2,8),R(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(Q(.6,.38*(c+1),.5),R(i/2+.35,.3,-r*.35+c*.5),ut.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(tt(.05,.06,1.7,5),R(-i/2-.9,.2,r*.35),ut.timberDark),e.add(tt(.05,.06,1.7,5),R(-i/2-.9,.2,-r*.1),ut.timberDark),e.add(tt(.04,.04,r*.5,5),R(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),ut.timber);let c=new Ie(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,R(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new Ie(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,R(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),ut.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(tt(.2,.3,.55,8),R(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(tt(.16,.22,.4,8),R(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function Fc(){let s=new Vt;s.add(Q(8.6,.3,6.4),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(tt(.2,.24,3,7),R(r,.2,a),ut.timber,{grad:[.2,3.2,.65,1.05]});s.add(Q(8.8,.22,.4),R(0,3.15,2.8),ut.timberDark),s.add(Q(8.8,.22,.4),R(0,3.15,-2.8),ut.timberDark);let t=9.6,e=7,n=2.3;Ao(s,0,3.2,0,t,e,n,13214810,12),s.add(Q(9.8,.2,.5),R(0,3.2+n-.05,0),6965802),s.add(Q(9.7,.4,.2),R(0,2.7,3.2),8947848,{...bi});let i=(r,a,o,l)=>{s.add(tt(.2*o,.35*o,.45*o,8),R(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(Bt(1,1),R(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(tt(.12*o,.17*o,.35*o,8),R(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(Bt(1,1),R(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(Q(.9,.7,.9),R(1.6+r*1,.2,1.4),ut.timber,{grad:[.2,.9,.7,1.05]});return s.add(Q(1.1,.7,1.1),R(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(Q(1.8,.2,1.1),R(-1.2,.55,1.4),ut.timber),s.add(tt(.45,.45,.12,12),R(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),ut.timberDark),s.add(tt(.45,.45,.12,12),R(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),ut.timberDark),s.build()}function wo(s){let t=new Vt,e=9,n=7;t.add(Q(e+.8,.14,n+.8),R(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(Q(e,.22,n/i*.55),R(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(ge(.1,h,4),R(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(tt(.07,.09,.8,5),R(a,0,o),ut.timber);t.add(tt(.05,.07,1.9,5),R(e/2-1.3,0,.5),ut.timber),t.add(tt(.04,.04,1.2,5),R(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),ut.timber),t.add(Bt(.22,1),R(e/2-1.3,2,.5),14272928),t.add(ge(.34,.3,6),R(e/2-1.3,2.15,.5),6965802);let r=new Ie(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,R(e/2-1.3,1.45,.5),ut.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function Oc(s){let t=new Vt;t.add(Q(12.4,.5,6.6),R(0,-.2,0),ut.stone,{grad:[-.2,.3,.7,1.05]}),t.add(Q(11.4,2.5,4.4),R(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(Q(11.5,.4,4.5),R(0,2.2,-.8),8947848,{...bi}),ds(t,11.4,2.7,1.43,16,0,.6),ds(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;Ao(t,0,2.8,-.8,e,n,i,ut.roofClay,8),t.add(tt(.1,.1,e+.6,6),R((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),ut.timber),Xi(t,0,.3,1.43,1.9,2),Xi(t,-4,.3,1.43,1.4,1.8),Xi(t,4,.3,1.43,1.4,1.8),ni(t,-2,1.5,1.45,.45,.6),ni(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(Q(.12,1.1,.12),R(a,.2,2.5),ut.timberDark),t.add(Q(1,.1,.1),R(a+.5,.9,2.5),ut.timberDark),t.add(tt(.025,.025,2.4,4),R(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(ge(.06,.22,4),R(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(tt(.5,.5,.1,14),R(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...bi}),t.add(Bt(.14,0),R(-3.6+r*2.4,1.3,1.62),ut.bronze);t.add(tt(3.2,3.2,.1,24),R(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(tt(.12,.14,1.9,6),R(r,0,6.4),ut.timber),t.add(Q(.9,.12,.12),R(r,1.3,6.4),ut.timber),t.add(Bt(.2,0),R(r,1.85,6.4),13087364);return Xr(t,5.6,0,3.1,5.2,1.8),t.build()}function Bc(s){let t=new Vt;t.add(tt(2.6,2.9,.6,10),R(0,-.3,0),ut.stone,{grad:[0,.6,.7,1.1]}),t.add(tt(1.7,2.2,6.4,10),R(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(tt(1.75,1.75,.5,10),R(0,3.7,0),8947848,{...bi}),t.add(tt(2.35,1.75,.6,10),R(0,6.5,0),ut.timber,{grad:[6.5,7.1,.7,1]}),t.add(tt(2.4,2.4,.22,10),R(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(Q(.7,.8,.5),R(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}Xi(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(Q(.2,.7,.35),R(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...To});return t.add(tt(.07,.09,4,6),R(0,7,0),ut.timberDark),Xr(t,0,7,0,4.2,2),t.build()}function d_(){let s=new Vt,t=15;s.add(Q(t,.22,1.9),R(-t/2+1,.55,0),ut.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(Q(.02,.01,1.92),R(-t+1+e*(t/28),.77,0),ut.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(tt(.13,.15,2.6,6),R(-t+1.3+e*2.2,-1.6,n),ut.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(tt(.2,.2,.5,8),R(-t+3+e*4,.77,1.2),6965802);return s.add(Q(1,.6,.8),R(-3.8,.77,-.6),ut.timber),s.add(Q(.9,.5,.7),R(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(tt(.18,.28,.55,8),R(-6.1,.77,-.5),10834735),s.add(tt(.18,.28,.55,8),R(-6.5,.77,.3),9652266),s.build()}function Fd(s){let t=new Vt,e=9,n=14,i=new le,r=[],a=[],o=[],l=v=>{let b=v/n,P=(b-.5)*e,T=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),A=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),k=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:P,beam:T,sheer:A,keel:k}},c=(v,b,P)=>[v,b,P],h=(v,b,P,T,A)=>{r.push(...v,...b,...P);for(let k=0;k<3;k++)a.push(T.r,T.g,T.b),o.push(A)},u=new it(9067058),d=new it(5913122),f=new it(8947848);for(let v=0;v<n;v++){let b=l(v),P=l(v+1);for(let T of[-1,1]){let A=c(b.x,b.keel,0),k=c(P.x,P.keel,0),y=c(b.x,(b.keel+b.sheer)*.4,T*b.beam),E=c(P.x,(P.keel+P.sheer)*.4,T*P.beam),F=c(b.x,b.sheer,T*b.beam*.92),B=c(P.x,P.sheer,T*P.beam*.92),J=c(b.x,b.sheer-.34,T*b.beam*.97),L=c(P.x,P.sheer-.34,T*P.beam*.97);T>0?(h(A,k,E,d,0),h(A,E,y,d,0),h(y,E,L,u,0),h(y,L,J,u,0),h(J,L,B,f,1),h(J,B,F,f,1)):(h(A,E,k,d,0),h(A,y,E,d,0),h(y,L,E,u,0),h(y,J,L,u,0),h(J,B,L,f,1),h(J,F,B,f,1))}}i.setAttribute("position",new $t(r,3)),i.setAttribute("color",new $t(a,3)),i.setAttribute("aTeam",new $t(o,1));let x=i.attributes.position;for(let v=0;v<x.count;v+=3);i.computeVertexNormals(),t.add(Q(e*.78,.12,1.9),R(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(Q(.12,.2,2.5),R(-3+v*1.5,.82,0),ut.timber);let m=v=>{t.add(tt(.11,.17,2.2,6),R(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),ut.timber),t.add(Bt(.3,0),R(v*(e/2+.7),3,0),ut.bronze)};m(1),m(-1),t.add(tt(.12,.17,6.6,7),R(.4,.6,0),ut.timberDark,{grad:[.6,7.2,.7,1]}),t.add(tt(.07,.07,4.6,6),R(2.7,6,0,1,1,1,0,0,Math.PI/2),ut.timber),t.add(tt(.07,.07,4.6,6),R(2.7,2.8,0,1,1,1,0,0,Math.PI/2),ut.timber);let p=new Ie(4.3,3.1,10,6);p.translate(0,1.55,0),t.add(p,R(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,b)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let b of[-1,1])t.add(tt(.035,.035,2.3,4),R(-2.2+v*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(tt(.2,.3,.55,8),R(-1.8+v*.5,.64,.4),10834735);let g=t.build();return f_([i,g])}function f_(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new le,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new Ee(a,r))}return e}function Od(s){let t=Vn("A"),e=Vn("B"),n={},i=(a,o,l,c,h,u,d)=>{let f=new Qt(o,l);return f.castShadow=!0,f.receiveShadow=!0,f.position.set(c,d??_t(c,h),h),f.rotation.y=u,s.add(f),n[a]=f,f},r=a=>ti(a);return i("hearth",u_("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,qr(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",Fc(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",wo(1),(()=>{let a=Vn("A");return Wi(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",wo(2),(()=>{let a=Vn("A");return Wi(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",Oc("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",Bc("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",d_(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}function Bd(){let s=new Vt;s.add(tt(3,3.1,.2,14),R(0,-.1,0),10718054,{grad:[-.1,.1,.8,1]}),s.add(tt(2.6,2.7,1.5,14),R(0,.1,0),14733992,{grad:[.1,1.6,.75,1.1]}),s.add(ge(2.9,2.2,14),R(0,1.6,0),13811600,{grad:[1.6,3.8,.7,1.15]}),s.add(tt(2.72,2.72,.3,14),R(0,1,0),8947848,{...bi}),s.add(tt(.05,.07,1.6,5),R(0,3.7,0),ut.timberDark),Xr(s,0,3.8,0,1.4,1.2),Xi(s,0,.1,2.62,1.1,1.2);for(let t=0;t<3;t++)s.add(Q(.7,.5,.6),R(2.2+t*.1,.1+t*.45,-1.8,1,1,1,0,.3*t,0),ut.timber);for(let t=0;t<6;t++){let e=t*1.05;s.add(tt(.05,.05,1.2,4),R(Math.cos(e)*3.3,0,Math.sin(e)*3.3,1,1,1,0,0,0),ut.timberDark)}return s.build()}function Hd(){let s=new Vt;s.add(Q(7.4,.3,6.2),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[t,e]of[[-3.2,2.5],[3.2,2.5],[-3.2,-2.5],[3.2,-2.5]])s.add(tt(.16,.2,3.2,6),R(t,.2,e),ut.timber,{grad:[.2,3.4,.65,1.05]});for(let t=0;t<8;t++)s.add(Q(.92,.1,6.4),R(-3.2+t*.92,3.3+t%2*.02,0,1,1,1,0,0,(t%2,0)),t%2?15260864:8010394,{grad:[3.3,3.45,.9,1.1]});s.add(Q(7.5,.4,.2),R(0,3,3.1),8947848,{...bi}),s.add(Q(5.6,.9,1),R(0,.2,-1.9),ut.timber,{grad:[.2,1.1,.7,1.05]});for(let t=0;t<5;t++)s.add(tt(.2,.34,.45,8),R(-2.4+t*1.1,1.1,-1.9),t%2?11557167:10243626,{grad:[1.1,1.55,.7,1.2]});s.add(tt(.04,.04,1.5,4),R(2.4,.2,1.3),ut.timberDark),s.add(Q(1.2,.05,.05),R(2.4,1.7,1.3),ut.bronze),s.add(tt(.25,.25,.04,10),R(1.85,1.35,1.3),ut.bronze),s.add(tt(.25,.25,.04,10),R(2.95,1.35,1.3),ut.bronze);for(let t=0;t<3;t++)s.add(tt(.3,.3,1,8),R(-2.8+t*.7,.2,1.5,1,1,1,Math.PI/2,.2*t,0),[6965898,14263882,4885114][t],{grad:[.2,1.2,.8,1.15]});return s.build()}function Vd(){let s=new Vt;s.add(tt(1.3,1.5,.5,8),R(0,-.1,0),9407104,{grad:[-.1,.4,.8,1]}),s.add(tt(.7,1,4.2,8),R(0,.4,0),14736587,{grad:[.4,4.6,.7,1.1]});for(let t of[1.4,2.6])s.add(tt(.74,.74,.3,8),R(0,t,0),3828354,{grad:[t,t+.3,.9,1]});return s.add(tt(1,.8,.3,8),R(0,4.6,0),6969928),s.add(tt(.9,.5,.5,8),R(0,4.9,0),8947848,{...bi}),s.add(Bt(.55,1),R(0,5.5,0),16756800,{...To}),s.build()}var Gd=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],xe=ee;var p_=`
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
`;function Hc(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=pe.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${p_}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function bn(s,t,e,n=.16,i=0){s.add(Bt(n,1),R(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(Bt(.035,0),R(0,t-.01,i+n*.95),3810328)}function Gn(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(tt(i*.8,i,.6,6),R(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(tt(i*.95,i*1.15,.3,6),R(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(Q(.12,.06,.24),R(r*.11,0,.05),4862752,{extra:{aPart:a}})}function Wn(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(tt(.045,.06,.5,6),R(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(Bt(.06,0),R(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(tt(.065,.075,.2,6),R(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}var Le={aTeam:1};function Xn(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(tt(e*.85,e*.7,n-.62,8),R(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(tt(e*.74,e*.74,.07,8),R(0,.78,0,1,1,.7),r),i&&s.add(tt(e*.72,e*1.05,i,9),R(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function m_(){let s=new Vt,t=13209443;return Gn(s,13281146,0,!0),Xn(s,14930856,.28,1.1,.22),Wn(s,t,14008977),bn(s,1.27,t),s.add(tt(.3,.3,.025,12),R(0,1.4,0),14730090),s.add(ge(.16,.14,8),R(0,1.4,0),13676629),s.add(Bt(.2,1),R(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(Q(.5,.06,.34),R(0,1.05,-.12),8947848,{extra:Le}),s.add(tt(.02,.025,.95,5),R(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(Q(.3,.06,.1),R(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function g_(){let s=new Vt,t=12156244;return Gn(s,12556906,xe.bronze,!0,.085),Xn(s,15326659,.34,1.14,.2),s.add(Q(.66,.1,.38),R(0,.62,0),8947848,{extra:Le,grad:[.62,.72,1,1]}),s.add(tt(.3,.26,.38,8),R(0,.78,0,1,1,.72),xe.bronze,{grad:[.78,1.16,.75,1.3]}),Wn(s,t,15326659),bn(s,1.3,t,.15),s.add(Bt(.2,1),R(0,1.34,0,1,.85,1),xe.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(Q(.05,.2,.42),R(0,1.5,-.02),8947848,{extra:Le}),s.add(Q(.05,.16,.12),R(.17,1.22,.06),xe.bronze),s.add(Q(.05,.16,.12),R(-.17,1.22,.06),xe.bronze),s.add(tt(.44,.44,.07,16),R(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.46,.46,.05,16),R(.4,.64,.1,1,1,1,Math.PI/2,0,0),xe.bronze,{extra:{aPart:3}}),s.add(Bt(.1,1),R(.4,1.06,.2,1,1,.5),xe.bronze,{extra:{aPart:3}}),s.add(tt(.022,.026,2.3,5),R(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.065,.3,5),R(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function x_(){let s=new Vt,t=14726284;return Gn(s,13217920,0,!0,.065),Xn(s,13809798,.25,1.08,.17),s.add(Q(.5,.07,.34),R(0,.62,0),8947848,{extra:Le,grad:[.62,.7,1,1]}),Wn(s,t,13809798),bn(s,1.24,t,.145),s.add(tt(.155,.155,.05,10),R(0,1.27,0),8947848,{extra:Le}),s.add(Bt(.16,1),R(0,1.33,-.02,1,.5,1),3810328),s.add(Bt(.12,1),R(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(Bt(.04,0),R(.2,.84,.1),10131088),s.add(tt(.012,.012,.8,4),R(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.045,0),R(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(Q(.07,.1,.05),R(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function v_(){let s=new Vt,t=14263418;Gn(s,10123858,0,!0,.07),Xn(s,9402966,.25,1.08,.12,4862752),s.add(Q(.5,.07,.32),R(0,.9,0),8947848,{extra:Le,grad:[.9,.97,1,1]}),Wn(s,t,9402966),bn(s,1.24,t,.145),s.add(Bt(.165,1),R(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(Q(.04,.22,.04),R(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:Le}),s.add(tt(.27,.27,.05,12),R(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(Bt(.07,1),R(.36,1.05,.18,1,1,.5),xe.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(tt(.016,.018,1.5,4),R(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(ge(.045,.2,4),R(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function __(){let s=new Vt,t=12156244;Gn(s,12556906,xe.bronze,!0,.09),Xn(s,15326659,.36,1.16,.24),s.add(tt(.36,.3,.42,8),R(0,.78,0,1,1,.74),xe.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(Q(.7,.1,.4),R(0,.62,0),8947848,{extra:Le,grad:[.62,.72,1,1]}),Wn(s,t,xe.bronze),bn(s,1.32,t,.155),s.add(Bt(.21,1),R(0,1.36,0,1,.9,1),xe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(Q(.08,.32,.5),R(0,1.5,-.02),8947848,{extra:Le}),s.add(Q(.06,.12,.62),R(0,1.8,-.04),8947848,{extra:Le});let e=new Ie(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Le});let n=e.clone();return n.rotateY(Math.PI),s.add(n,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Le}),s.add(tt(.38,.38,.06,16),R(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.4,.4,.045,16),R(.42,.7,.1,1,1,1,Math.PI/2,0,0),xe.bronze,{extra:{aPart:3}}),s.add(Q(.07,1,.025),R(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.2,.04,.05),R(-.3,.07,.24),xe.bronze,{extra:{aPart:4}}),s.build()}function y_(){let s=new Vt,t=12156244;return Gn(s,9075292,xe.bronze,!0,.1),Xn(s,12166266,.4,1.12,.12),s.add(Q(.8,.12,.45),R(0,.66,0),8947848,{extra:Le,grad:[.62,.78,1,1]}),Wn(s,t,9075292),bn(s,1.3,t,.16),s.add(Bt(.2,1),R(0,1.34,0,1,.75,1),6965802,{grad:[1.2,1.5,.8,1.2]}),s.add(tt(.14,.16,2.1,7),R(0,1.05,0,1,1,1,Math.PI/2,0,0),8018486,{extra:{aPart:0}}),s.add(ge(.2,.35,6),R(0,1.05,1.2,1,1,1,Math.PI/2,0,0),xe.bronze),s.add(tt(.2,.2,.06,8),R(0,1.05,.5,1,1,1,Math.PI/2,0,0),xe.bronze),s.build()}function b_(){let s=new Vt,t=14263418;s.add(Q(.5,.5,1.5),R(0,.55,0),8016432,{grad:[.55,1.05,.8,1.1],jitter:.02}),s.add(Q(.4,.55,.4),R(0,.95,.75,1,1,1,-.5,0,0),8016432),s.add(Q(.26,.3,.5),R(0,1.2,1.05,1,1,1,-.3,0,0),6964262),s.add(Q(.54,.06,.8),R(0,1.05,-.05),8947848,{extra:Le});for(let[e,n,i]of[[.18,.55,1],[-.18,.55,2],[.18,-.55,2],[-.18,-.55,1]])s.add(tt(.06,.08,.65,5),R(e,0,n),5913120,{extra:{aPart:i}});return s.add(Q(.08,.5,.1),R(0,.85,-.78,1,1,1,.5,0,0),2759184),s.add(tt(.13,.12,.5,6),R(0,1,-.05),13217920),bn(s,1.62,t,.13,-.05),s.add(tt(.015,.015,1.5,4),R(.28,.9,0,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.04,.2,4),R(.28,2.35,.1),13813671,{extra:{aPart:4}}),s.build()}function M_(){let s=new Vt,t=13209443;return Gn(s,5917290,0,!0,.07),Xn(s,6965898,.28,1.1,.2,14263882),s.add(Q(.55,.07,.34),R(0,.9,0),8947848,{extra:Le}),Wn(s,t,6965898),bn(s,1.25,t,.145),s.add(Bt(.16,1),R(0,1.3,0,1,.7,1),14263882,{grad:[1.2,1.45,.8,1.2]}),s.add(Bt(.1,1),R(-.2,.7,.1),14271594,{jitter:.02}),s.add(Q(.06,.7,.03),R(-.3,.1,.12,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.2,.04,.05),R(-.3,.75,.12),xe.bronze,{extra:{aPart:4}}),s.build()}function S_(){let s=new Vt,t=14726284;return Gn(s,3824234,0,!0,.065),Xn(s,4881034,.27,1.12,.3),s.add(Q(.5,.06,.32),R(0,.92,0),8947848,{extra:Le}),Wn(s,t,4881034),bn(s,1.27,t,.145),s.add(ge(.2,.45,7),R(0,1.35,-.02),2771546),s.add(tt(.02,.025,2.3,5),R(-.3,-.3,.1,1,1,1,.04,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.12,1),R(-.3,2,.2),8376575,{extra:{aPart:4,aTeam:0}}),s.add(Q(.5,.7,.04),R(0,.55,-.2,1,1,1,.1,0,0),5933722),s.build()}function E_(){let s=new Vt,t=12156244;return Gn(s,10127978,xe.bronze,!0,.095),Xn(s,14273706,.38,1.14,.22),s.add(tt(.38,.32,.46,8),R(0,.78,0,1,1,.76),xe.bronze,{grad:[.78,1.24,.75,1.35]}),s.add(Q(.72,.1,.42),R(0,.62,0),8947848,{extra:Le,grad:[.62,.72,1,1]}),Wn(s,t,xe.bronze),bn(s,1.32,t,.155),s.add(Bt(.22,1),R(0,1.37,0,1,.95,1),xe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(Q(.62,.95,.07),R(.38,.35,.16),16777215,{extra:{aPart:3,aTeam:1}}),s.add(Q(.66,.99,.05),R(.38,.33,.12),xe.bronze,{extra:{aPart:3}}),s.add(tt(.02,.025,2,5),R(-.3,-.1,.1,1,1,1,.06,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.05,.28,4),R(-.3,1.9,.22),13813671,{extra:{aPart:4}}),s.build()}function w_(){let s=new Vt,t=14263418;s.add(Q(.46,.46,1.4),R(0,.55,0),12096614,{grad:[.55,1,.8,1.1],jitter:.02}),s.add(Q(.38,.52,.38),R(0,.95,.7,1,1,1,-.5,0,0),12096614),s.add(Q(.24,.28,.46),R(0,1.18,.98,1,1,1,-.3,0,0),10518354),s.add(Q(.5,.06,.74),R(0,1.02,-.05),8947848,{extra:Le});for(let[e,n,i]of[[.17,.5,1],[-.17,.5,2],[.17,-.5,2],[-.17,-.5,1]])s.add(tt(.055,.075,.62,5),R(e,0,n),6965802,{extra:{aPart:i}});return s.add(tt(.12,.11,.46,6),R(0,.98,-.05),5933642),bn(s,1.58,t,.125,-.05),s.add(ge(.1,.35,5),R(0,1.72,-.05),15788752),s.add(tt(.015,.02,1.2,4),R(-.3,.9,.15,1,1,1,0,0,0),6961690,{extra:{aPart:4}}),s.add(Q(.04,.9,.04),R(.28,1,0,1,1,1,.1,0,.3),9071162,{extra:{aPart:4}}),s.build()}function T_(){let s=new Vt,t=13209443;return Gn(s,3811914,xe.bronze,!0,.09),Xn(s,4860522,.36,1.14,.2,14263882),s.add(Q(.7,.1,.4),R(0,.9,0),8947848,{extra:Le}),s.add(tt(.36,.3,.4,8),R(0,.8,0,1,1,.74),14263882,{grad:[.8,1.2,.75,1.3]}),Wn(s,t,4860522),bn(s,1.3,t,.15),s.add(Bt(.18,1),R(0,1.35,0,1,.8,1),2759226,{grad:[1.2,1.5,.8,1.2]}),s.add(Bt(.07,0),R(0,1.52,0),14263882),s.add(Q(.1,1.15,.03),R(-.3,0,.2,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(Q(.28,.05,.06),R(-.3,.12,.2),14263882,{extra:{aPart:4}}),s.build()}function A_(){let s=new Vt,t=14726284;return Gn(s,3824234,xe.bronze,!0,.09),Xn(s,4881034,.36,1.14,.26),s.add(Q(.7,.1,.4),R(0,.62,0),8947848,{extra:Le}),s.add(tt(.35,.3,.42,8),R(0,.8,0,1,1,.74),6982292,{grad:[.8,1.2,.75,1.3]}),Wn(s,t,4881034),bn(s,1.3,t,.15),s.add(ge(.2,.4,7),R(0,1.36,-.02),2771546),s.add(Bt(.3,1),R(.4,.75,.15,.4,1.4,1),16777215,{extra:{aPart:3,aTeam:1}}),s.add(tt(.035,.04,1.3,5),R(-.3,-.05,.1,1,1,1,.1,0,0),5913120,{extra:{aPart:4}}),s.add(Bt(.16,1),R(-.3,1.25,.2),8030868,{extra:{aPart:4}}),s.build()}var R_={worker:m_,holder:g_,slinger:x_,runner:v_,chief:__,breaker:y_,rider:b_,hireling:M_,stormer:S_,guard:E_,archer:w_,bodyguard:T_,wavebreaker:A_},C_={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28,breaker:1.2,rider:1.1,hireling:.98,stormer:1,guard:1.1,archer:1.1,bodyguard:1.08,wavebreaker:1.08},Vc=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=R_[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new $t(new Float32Array(r),1));let a=new Ae({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:Ca,stencilZPass:Xu});Hc(a,!0,!0),this.mesh=new Te(i,a,e),this.anim=new vi(new Float32Array(e*4),4),this.anim.setUsage($u),this.tcol=new vi(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new rs({depthPacking:zr});Hc(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Te(i,P_(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};function P_(){let s=new Pe({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:pc,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:qu,stencilFail:Yn,stencilZFail:Yn,stencilZPass:Yn});Hc(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}var Ro={A:new it(ee.teamA),B:new it(ee.teamB)};function Xd(s,t,e){if(Ro.A.setHex(s),Ro.B.setHex(t),e)for(let n of e.agents){let i=e.meshes[n.type],r=Ro[n.team];i.tcol.setXYZ(n.slot,r.r,r.g,r.b),i.tcol.needsUpdate=!0}}var Wd={idle:0,walk:1,work:2,fight:3},dr=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new ie;this.meshes={};for(let n of Gd)this.meshes[n]=new Vc(n,n==="chief"?40:n==="worker"||n==="holder"||n==="slinger"||n==="runner"?e:160,t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:C_[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,Wd[n.mode],1,Math.random());let i=Ro[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=_t(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,Wd[e.mode],r,n.anim.getW(e.slot))}for(let e of Gd){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}};var fr={uNight:{value:0},uPx:{value:1}};function Co(s){let t=new le,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new Ee(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new Ee(e,4)),t.boundingSphere=new Nn(s.origin.clone(),200);let n=new he({transparent:!0,depthWrite:!1,blending:s.additive?Bs:Ii,uniforms:{uTime:pe.time,uWind:pe.wind,uNight:fr.uNight,uPx:fr.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new it(s.color0)},uC1:{value:new it(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new Xa(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function qd(s){let t=ti("hearth"),e=(r,a,o)=>new D(r,a,o),n=[],i=(r,a,o,l=1)=>Co({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=ti(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(Co({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(Co({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(Co({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var Po=class{constructor(t){this.el=t;this.target=new D(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new D(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.lx=0;this.ly=0;this.mouse=new vt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new Js;this.cam=new an(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=un(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new D;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(_t(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=un(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=un(this.tDist*(1+t*1.2),14,120)),this.tT.x=un(this.tT.x,-On,On),this.tT.z=un(this.tT.z,-On,On);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),f=d*d*(3-2*d),x=new D(-58,22,30),m=new D(this.tT.x,0,this.tT.z);this.target.set(He.lerp(-28,this.tT.x,f),2.5,He.lerp(14,this.tT.z,f)),this.yaw=He.lerp(-.7,this.tYaw,f),this.dist=He.lerp(28,this.tDist,f),this.pitch=He.lerp(.5,.92,f),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=_t(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}};var Io=class{constructor(t,e){this.v=t;this.scene=e;this.flags=[];this.rings=[];this.built=!1;this.mat=Vn("A");this.ray=new D}build(){if(this.built)return;let t=this.v.sim.villages;t.list.length&&(this.built=!0,t.list.forEach((e,n)=>{for(let o=0;o<3;o++){let l=o*2.1+n,c=3.2+o%2*.8,h=new Qt(qr(n+o,"A"),this.mat);h.scale.setScalar(.62),h.position.set(e.x+Math.cos(l)*c,_t(e.x+Math.cos(l)*c,e.z+Math.sin(l)*c)-.05,e.z+Math.sin(l)*c),h.rotation.y=-l+1.2,h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let i=new Qt(new js(.07,.09,4.6,6),new Ae({color:4862752}));i.position.set(e.x,_t(e.x,e.z)+2.3,e.z),i.castShadow=!0,this.scene.add(i);let r=new Qt(new xi(1.6,.9,.06),new Ae({color:8947848,emissive:2236962}));r.position.set(e.x+.85,_t(e.x,e.z)+4,e.z),this.scene.add(r),this.flags.push(r);let a=new Qt(new _i(4.6,5,40,1,0,.01),new Pe({color:16777215,transparent:!0,opacity:.8,side:An,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e.x,_t(e.x,e.z)+.15,e.z),a.renderOrder=3,this.scene.add(a),this.rings.push(a)}))}update(){if(!this.built)return;let t=this.v.sim.villages,e=this.v.folks;t.list.forEach((n,i)=>{let r=n.owner<0?8947848:new it(Bi[e[n.owner]].color).multiplyScalar(n.owner===1&&e[0]===e[1]?.55:1).getHex(),a=this.flags[i].material;a.color.setHex(r),a.emissive.setHex(r).multiplyScalar(.25);let o=Math.max(.02,n.trust/100),l=this.rings[i].geometry,c=Math.round(o*40);(this.rings[i].userData.key??-1)!==c&&(this.rings[i].userData.key=c,l.dispose(),this.rings[i].geometry=new _i(4.6,5,40,1,0,Math.PI*2*o)),this.rings[i].material.color.setHex(r),this.rings[i].visible=n.owner>=0&&this.v.sim.fog.at(0,n.x,n.z)>0})}pick(t,e){if(!this.built)return-1;let n=-1,i=46;return this.v.sim.villages.list.forEach((r,a)=>{if(this.ray.set(r.x,_t(r.x,r.z)+2,r.z).project(this.v.rc.cam),this.ray.z>1)return;let o=Math.hypot((this.ray.x*.5+.5)*innerWidth-t,(-this.ray.y*.5+.5)*innerHeight-e);o<i&&(i=o,n=a)}),n}};var Yd=fo,Mn=s=>document.getElementById(s),$d=s=>s.map((t,e)=>t?`${t} ${Bn[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",jd={KeyH:K.house,KeyL:K.store,KeyG:K.field,KeyK:K.barracks,KeyY:K.tower,KeyB:K.camp,KeyV:K.market,KeyN:K.beacon},Lo=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.selVillage=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=Vn("A");this.matB=Vn("B");this.ray=new Js;this.houseN=3;this.groveIdx=new Map;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this.growing=new Map;this._rb="";let r=t.sim.eco;this.nStatic=rr.length+2,this.statics=rr.map(p=>n[p.id]),this.meshes=this.statics.slice();let a=new Vt;for(let p=0;p<6;p++){let g=p*1.05;a.add(Bt(.1,1),R(Math.cos(g)*.36,.55+p%2*.22,Math.sin(g)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(p=>p.kind==="bus").length,c=r.nodes.filter(p=>p.kind==="ore").length;this.berries=new Te(o,new Ae({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new Vt;for(let p=0;p<5;p++){let g=p*1.3;h.add(ge(.34,1.3+p%3*.35,5),R(Math.cos(g)*.7,.2,Math.sin(g)*.7,1,1,1,.15*p,g,.2),16777215,{})}this.ores=new Te(h.build(),new Ae({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+10);let u=new Vt;for(let p=0;p<7;p++){let g=p*.9;u.add(ge(.07,1.5+p%3*.4,4),R(Math.cos(g)*.4,.7,Math.sin(g)*.4,1,1,1,.12*(p%3-1),g,.1),16777215,{})}this.reeds=new Te(u.build(),new Ae({color:9224282,roughness:.8,flatShading:!0}),20),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new Vt;for(let p=0;p<4;p++){let g=p*1.6;d.add(ge(.9,2.6-p%2*.5,7),R(Math.cos(g)*.9,.2,Math.sin(g)*.9),16777215,{})}this.groves=new Te(d.build(),new Ae({color:4161338,roughness:.9,flatShading:!0}),30),this.groves.count=0,this.groves.frustumCulled=!1,this.groves.castShadow=!0,e.add(this.groves);let f=new ie,x=0,m=0;r.nodes.forEach((p,g)=>{p.kind==="bus"?(f.position.set(p.x,_t(p.x,p.z),p.z),f.scale.setScalar(1.15),f.rotation.set(0,g,0),f.updateMatrix(),this.berries.setMatrixAt(x,f.matrix),this.berryIdx.set(g,x++)):p.kind==="ore"&&(f.position.set(p.x,_t(p.x,p.z)+.1,p.z),f.scale.setScalar(Math.max(.8,p.reach*.3)),f.rotation.set(0,g*2,0),f.updateMatrix(),this.ores.setMatrixAt(m,f.matrix),this.oreIdx.set(g,m++))}),this.oreN=m,this.berries.count=x,this.ores.count=m;for(let p of[this.berries,this.ores])p.frustumCulled=!1,p.castShadow=!0,p.instanceMatrix.needsUpdate=!0,e.add(p);this.outline=new Wa(new le().setAttribute("position",new $t(new Float32Array(12),3)),new Lr({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===K.house?qr(e,"A"):t===K.store?Fc():t===K.field?wo(e):t===K.tower?Bc("A"):t===K.camp?Bd():t===K.market?Hd():t===K.beacon?Vd():Oc("A")}groundH(t,e,n,i){return Math.max(_t(t,e),_t(t-n,e-i),_t(t+n,e-i),_t(t-n,e+i),_t(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new Qt(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===K.field?.02:.1),i.z),i.kind===K.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==K.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(uo[r.kind]+" klar"),Ne.build())}this.growGroves(t),this.toastT-=t,this.toastT<0&&(Mn("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,_t(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}nodeGone(t,e){if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new te().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new te().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else if(e.kind==="sapl"){let n=this.groveIdx.get(t);n!==void 0&&(this.groves.setMatrixAt(n,new te().makeScale(0,0,0)),this.groves.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&e.kind!=="reed"&&e.idx>=0&&this.hideProp(e.kind,e.idx)}growGroves(t){if(!this.growing.size)return;let e=new ie;for(let[n,i]of this.growing){let r=this.v.sim.eco.nodes[n],a=Math.min(1,i+t/6);e.position.set(r.x,_t(r.x,r.z),r.z),e.rotation.set(0,n,0),e.scale.setScalar(.1+a*1.05),e.updateMatrix(),this.groves.setMatrixAt(this.groveIdx.get(n),e.matrix),a>=1?this.growing.delete(n):this.growing.set(n,a)}this.groves.instanceMatrix.needsUpdate=!0}addNode(t){let e=this.v.sim.eco.nodes[t],n=new ie;if(n.position.set(e.x,e.kind==="ore"?_t(e.x,e.z)+.1:_t(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="sapl"){n.scale.setScalar(.1),n.position.y=_t(e.x,e.z),n.updateMatrix();let i=this.groves.count++;this.groves.setMatrixAt(i,n.matrix),this.groveIdx.set(t,i),this.growing.set(t,0)}else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=Pc[t.node??0];t.text==="warn"&&Ne.horn(),t.text==="done"&&(Ne.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"?this.toast(`Skifte ${Cc[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=Mn("skbtn"),r=Mn("skban"),a=Mn("skpop"),o=e.cost(0),l=d=>["Mat","Virke","Malm"].map((f,x)=>d[x]?`${d[x]} ${f}`:"").filter(Boolean).join(" + "),c=e.level[0]===e.stage&&!e.pending&&e.stage<us,h=e.level[0]<e.stage&&e.follow[0]<0,u=e.pending&&t.folk[0]!==1&&e.pending.team!==0&&e.pending.at-t.tick>600;if(e.pending&&u)r.style.display="block",r.innerHTML="<b>N\xE5got r\xF6r sig i v\xE4rlden</b><br><small>St\xE4ppvandrarna hade sett det komma. Du f\xE5r veta mer om en stund.</small>";else if(e.pending){let d=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${Pc[e.pending.variant]}</b> om ${d} s<br><small>${e.pending.variant===2?"Storm: skogen rycks upp och nya lundar v\xE4xer.":e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=us||!c&&!h&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",c)i.textContent=`Skifte ${Cc[e.stage]}`,i.title=o?l(o):"",i.classList.add("go");else if(h){let d=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=d>0?`Eftersken: halv kostnad ${d} s`:"L\xE4r Skiftet",i.title=o?l(o):"",i.classList.toggle("go",d>0)}else i.style.display="none";!c&&!h&&(a.style.display="none")}bindSkifte(){let t=this.v.sim,e=Mn("skpop");Mn("skbtn").addEventListener("click",()=>{let n=t.skifte;if(n.level[0]<n.stage){t.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0),r=[0,1,2].every(l=>t.eco.res[l]>=i[l]),a=(l,c,h)=>`<button data-v="${l}" class="${r?"":"no"}"><b>${c}</b>${h}<br><small>${["Mat","Virke","Malm"].map((u,d)=>i[d]?i[d]+" "+u:"").filter(Boolean).join(" + ")}</small></button>`,o=t.folk[0]===3?a(2,"Storm","Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar v\xE4xer p\xE5 \xF6ppna platser. Havet st\xE5r still."):"";e.innerHTML=a(0,"V\xE5tt","Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar.")+o,e.style.display=e.style.display==="flex"?"none":"flex",e.querySelectorAll("button").forEach(l=>l.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}t.command({type:"shift",ids:[],kind:parseInt(l.dataset.v,10),team:0}),e.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&Ne.err();let e=Mn("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new D,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,_t(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new vt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===K.field&&!1||a.kind===K.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.selVillage=-1,this.refresh(!0)}selectVillage(t){this.selVillage=t,this.selBld=-1,this.refresh(!0)}startPlace(t){if(this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new Qt(this.geoFor(t,1),new Pe({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===K.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new vt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=lr[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast("H\xE4r g\xE5r det inte att bygga"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i){let r=this.v,a=r.sim,o=[...r.selected];if(this.placing)return this.cancelPlace(),!0;if(!o.length&&this.selBld>=0){let u=a.eco.buildings[this.selBld];if(!u||!po[u.kind]?.length)return!0;let d=this.nodeAt(t,e);return a.command({type:"rally",ids:[],bld:u.id,x:n,z:i,node:d}),r.flash(d>=0?a.eco.nodes[d].x:n,d>=0?a.eco.nodes[d].z:i),!0}let l=o.filter(u=>a.type[u]===0);if(!l.length)return!1;let c=this.buildingAt(t,e);if(c>=0){let u=a.eco.buildings[c];if(u.team===0&&!u.done){a.command({type:"assist",ids:l,bld:c});let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}}let h=this.nodeAt(t,e);if(h>=0){a.command({type:"gather",ids:l,node:h});let u=a.eco.nodes[h];r.flash(u.x,u.z);let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=Mn("tip");if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="sapl"?"Ny lund":r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${Bn[Math.min(2,r.type)]} kvar`,this.v.canvas.style.cursor=[...this.v.selected].some(o=>this.v.sim.type[o]===0)?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"){if(t.code==="Escape"&&this.cancelPlace(),t.code in jd&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)){let e=jd[t.code];Gr[e]!==void 0&&Gr[e]!==this.v.sim.folk[0]?this.toast("Det \xE4r inte ditt folks byggnad"):this.startPlace(e)}if(t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=po[e.kind]?.[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),Mn("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="feed"?this.v.sim.command({type:"feed",ids:[],kind:i}):n==="trade"?this.v.sim.command({type:"trade",ids:[],kind:i}):n==="pack"?this.v.sim.command({type:"pack",ids:[],tbld:this.selBld}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),Mn("idle").addEventListener("click",()=>this.selectIdle())}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${Bn[0]} <b>${e.res[0]}</b></span><span class="r r1">${Bn[1]} <b>${e.res[1]}</b></span><span class="r r2">${Bn[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(Mn("resvals").innerHTML=o,this._rb=o),this.skHud();let l=Mn("idle");l.textContent=`Lediga: ${i}`,l.classList.toggle("on",i>0),this.v.selected.size&&this.selBld>=0&&(this.selBld=-1);let c=this.selBld>=0?e.buildings[this.selBld]:null,h=[...this.v.selected].some(m=>n.type[m]===0),u=n.villages,d=this.selVillage>=0?u.list[this.selVillage]:null,f=JSON.stringify([d?[d.owner,d.trust>>2,e.res[0]>=60]:0,u.on?u.held(0)*3+u.held(1):0,this.v.selSig(),this.selBld,c?[c.prog*20/Math.max(1,c.total)|0,c.queue,c.timer/20|0,c.done]:0,h?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(m=>m>=0?1:0),this.afford(c)]);if(!t&&f===this.sig)return;this.sig=f;let x=Mn("selpanel");if(d&&!c){let m=d.owner===0,p=d.owner===1;x.innerHTML=`<div class="tot">${d.name} (by)</div><div class="bar"><i style="width:${d.trust|0}%"></i></div><div class="sub">Trohet ${d.trust|0} %. ${m?"Du f\xF6rs\xF6rjer byn: 20 Mat per minut.":p?"Datorn f\xF6rs\xF6rjer byn. Plundra den med soldater f\xF6r att skaka trohet.":"Ingen f\xF6rs\xF6rjer byn."} F\xF6rbundsseger: h\xE5ll tre byar \xF6ver 50 % i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${m||e.res[0]>=60?"":'class="no"'}>${m?"Sl\xE4pp byn":"F\xF6rs\xF6rj byn <small>60 Mat + 20 Mat/min</small>"}</button></div>`;return}if(c){let m=`<div class="tot">${uo[c.kind]}${c.team?" (fiende)":""}</div>`;if(!c.done)m+=`<div class="bar"><i style="width:${100*c.prog/c.total|0}%"></i></div><div class="sub">Byggs ${100*c.prog/c.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let p=this.v.sim.eco.trainable(c);if(p.length){m+='<div class="btns">';for(let g of p){let _=this.canAfford(Je[g]);m+=`<button data-a="train" data-n="${g}" ${_?"":'class="no"'}>${Yd[g]}<small>${$d(Je[g])} \xB7 ${Vr[g]/20} s</small></button>`}m+="</div>",c.queue.length&&(m+='<div class="chips">',c.queue.forEach((g,_)=>{m+=`<span class="chip" data-a="cancel" data-n="${_}" title="Avbryt">${Yd[g]}${_===0?" "+Math.ceil(c.timer/20)+" s":""} \u2715</span>`}),m+="</div>"),m+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else c.kind===K.house?m+='<div class="sub">Ger +8 i folkgr\xE4ns.</div>':c.kind===K.store?m+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':c.kind===K.field?m+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>':c.kind===K.tower&&(m+='<div class="sub">Skjuter mot fiender inom 12 meter.</div>')}c.done&&(m+=this.folkExtra(c)),x.innerHTML=m;return}this.v.renderUnitPanel(x,h?this.buildMenu():"")}folkExtra(t){let e="";if(t.kind===K.camp&&t.team===0&&(e+='<div class="btns"><button data-a="pack">Packa l\xE4gret <small>50 Virke tillbaka</small></button></div><div class="sub">+6 i folkgr\xE4ns, arbetare l\xE4mnar h\xE4r. Packa och bygg om d\xE4r du beh\xF6ver.</div>'),t.kind===K.market&&t.team===0){e+='<div class="sub">V\xE4xla 100 mot 75 (25 % f\xF6rlust). Hyrlingar kostar Malm och f\xF6rsvinner efter 5 min.</div><div class="btns">';for(let n=0;n<3;n++)for(let i=0;i<3;i++)n!==i&&(e+=`<button data-a="trade" data-n="${n*3+i}" ${this.v.sim.eco.res[n]>=100?"":'class="no"'}>100 ${Bn[n]} \u2192 75 ${Bn[i]}</button>`);e+="</div>"}return e}afford(t){return[this.canAfford(Pn[1]),this.canAfford(Pn[2]),this.canAfford(Pn[3]),this.canAfford(Pn[4]),t?Je.map((e,n)=>this.canAfford(Je[n])?1:0):0,[0,1,2].map(e=>this.v.sim.eco.res[e]>=100?1:0)]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){let t=[[K.house,"H"],[K.store,"L"],[K.field,"G"],[K.barracks,"K"]],e=this.v.sim.folk[0];return t.push(e===0?[K.tower,"Y"]:e===1?[K.camp,"B"]:e===2?[K.market,"V"]:[K.beacon,"N"]),'<div class="btns build">'+t.map(([n,i])=>`<button data-a="build" data-n="${n}" ${this.canAfford(Pn[n])?"":'class="no"'}>${uo[n]} <kbd>${i}</kbd><small>${$d(Pn[n])} \xB7 ${co[n]/20} s</small></button>`).join("")+"</div>"}};var Do=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new $s(this.data,i,i,Nr,Kn),this.tex.minFilter=We,this.tex.magFilter=We,this.tex.needsUpdate=!0,this.mat=new he({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new te},uCamW:{value:new te},uCam:{value:new D},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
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
        }`}),this.mesh=new Qt(new Ie(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},Uo=class{constructor(t,e){this.v=t;this.tr=[];this.d=new ie;let n=new Ie(1,1),i=900;this.fill=new vi(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new he({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Te(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new ki(.1,0),o=new Pe({color:14209208});for(let l=0;l<40;l++){let c=new Qt(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new D,b:new D,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,f)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(f,.13*Math.max(1,f/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=oo[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,f=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,f)!==2||l(d,_t(d,f)+(h===4?2.5:1.85)*e,f,u/oo[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=Oi[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,_t(c.x,c.z)+5,c.z,c.hp/Oi[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}};var I_=fo,L_=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],Re=s=>document.getElementById(s),fs=class s{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=Re("selbox");this.down=null;this.boxing=!1;this.mini=Re("mini");this.miniDrag=!1;this.tmp=new D;this.d=new ie;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.replay=null;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.league=!1;this.goalT=0;this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.sim=new bo(vo(),1200),this.sim.setupMatch(),this.crowd=new dr(t,500);let a=[new it(ee.teamA),new it(ee.teamB)],o=new _i(.34,.54,20);o.rotateX(-Math.PI/2);let l=new Pe({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Te(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new _i(.58,.72,24);c.rotateX(-Math.PI/2);let h=new Pe({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Te(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new _i(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new Qt(u,new Pe({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new Lo(this,t,i,r),this.vv=new Io(this,t),this.fogV=new Do(this,t,e.cam),this.cv=new Uo(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:L_[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:Dc[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[f,x]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),m=this.addUnit(d,u,f,x);m>=0&&o.push(m)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new D(e.wx(t),_t(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new D(e.x,_t(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(){try{localStorage.setItem("skiftet.save",JSON.stringify({v:4,camp:this.camp,league:this.league,folks:this.folks,seed:window.__seed,level:this.level,persona:this.persona,tick:this.sim.tick,log:this.sim.log.filter(t=>!t.ai)}))}catch{}}static hasSave(){try{return!!localStorage.getItem("skiftet.save")}catch{return!1}}load(){let t=localStorage.getItem("skiftet.save");if(!t)return;let e=JSON.parse(t);if(e.camp>=0&&e.seed&&e.seed===window.__seed){this.startMission(e.camp,!1),this.replay={tick:e.tick,cmds:e.log,i:0},Re("menu").style.display="none",this.ecoV.toast("Laddar sparat uppdrag \u2026");return}if(e.seed&&e.seed!==window.__seed){location.href=location.pathname+"?seed="+e.seed+"&load=1";return}this.level=e.level,this.persona=e.persona??0,this.folks=e.folks??[0,1],this.sim.folk=this.folks.slice(),this.applyColors(),e.league&&this.enableLeague(),this.sim.ais.push(new Vi(this.sim,1,Gi(e.level,this.persona))),this.replay={tick:e.tick,cmds:e.log,i:0},this.started=!0,Re("menu").style.display="none",this.ecoV.toast("Laddar sparat parti \u2026")}stepReplay(){let t=this.replay,e=performance.now()+18;for(;this.sim.tick<t.tick&&performance.now()<e;){for(;t.i<t.cmds.length&&t.cmds[t.i].tick===this.sim.tick;){let{tick:n,...i}=t.cmds[t.i++];this.sim.command(i)}this.sim.step()}this.sim.tick>=t.tick&&(this.replay=null,this.ecoV.toast("Partiet laddat"))}tips(){let t=this.sim.eco,e=this.sim,n=Re("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0],h=f=>()=>e.log.some(x=>!x.ai&&(x.team??0)===0&&f(x)),u=[["Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker.",h(f=>f.type==="gather")],["Klicka p\xE5 Hj\xE4rtat och tr\xE4na en arbetare (T). Fler arbetare ger mer Mat och Virke.",h(f=>f.type==="train"&&f.utype===0)],["Bygg ett Hus: markera arbetare, tryck H och klicka p\xE5 marken. Huset h\xF6jer folkgr\xE4nsen.",h(f=>f.type==="build"&&f.kind===1)],["Bygg en Kasern med K. Den beh\xF6ver Virke.",h(f=>f.type==="build"&&f.kind===4)],["Klicka p\xE5 Kasernen och tr\xE4na soldater: H\xE5llare, Kastare och L\xF6pare (L\xF6pare kr\xE4ver Skifte).",h(f=>f.type==="train"&&f.utype!==0)],["Markera soldater, tryck C och klicka mot datorns bas l\xE5ngt bort: anfallsmarsch.",h(f=>f.type==="move"&&f.amove)],["Skifte: \xE4ndra kartan med Skifte-knappen uppe i mitten. V\xE5tt eller Torrt, du har en minuts f\xF6rvarning.",h(f=>f.type==="shift")]];for(;this.tutIdx<u.length&&u[this.tutIdx][1]();)this.tutIdx++;if(this.tutIdx<u.length&&e.tick<1200*25){n.style.display="block",Re("tip2txt").textContent=`Steg ${this.tutIdx+1} av ${u.length}: ${u[this.tutIdx][0]}`;return}let d="";if(e.tick<1800&&!this.sim.log.some(f=>f.type==="gather"&&!f.ai&&f.tick>5)?d="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?d=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:e.log.some(f=>f.type==="train"&&!f.ai)?i+3>=r?d="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?d="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?d="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(d="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):d="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!d||c.dead){n.style.display="none";return}n.style.display="block",Re("tip2txt").textContent=d}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}enableLeague(){this.league=!0,this.sim.villages.on=!0,this.sim.villages.setup(),this.vv.build()}applyColors(){let t=Bi[this.folks[0]].color,e=Bi[this.folks[1]].color;this.folks[0]===this.folks[1]&&(e=new it(e).multiplyScalar(.55).getHex()),Xd(t,e,this.crowd),zd(t,e)}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice(),this.applyColors();try{localStorage.removeItem("skiftet.save")}catch{}this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new Vi(this.sim,1,Gi(t,e))),Re("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+Bi[this.folks[0]].name+", datorn \xE4r "+Gi(t,e).name+" ("+Bi[this.folks[1]].name+")")}startMission(t,e=!0){this.camp=t;let n=In[t],i=vd(this.sim,t);this.level=n.level,this.persona=n.persona,this.folks=this.sim.folk.slice(),n.league&&(this.league=!0,this.vv.build()),this.applyColors(),this.sim.ais.push(new Vi(this.sim,1,i)),this.started=!0,Re("menu").style.display="none",e&&(Re("brieftitle").textContent=`Uppdrag ${t+1} av ${In.length}: ${n.name}`,Re("briefbody").innerHTML=n.intro.map(r=>`<p>${r}</p>`).join("")+`<p class="goal">M\xE5l: ${n.goalText}</p><p class="sub">${n.tip}</p>`,Re("brief").style.display="flex",this.paused=!0,Re("briefgo").onclick=()=>{Re("brief").style.display="none",this.paused=!1})}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0)try{localStorage.setItem("skiftet.camp",String(Math.max(s.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?Ne.win():Ne.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);Re("overtitle").textContent=t?"Seger":"Nederlag",Re("overtitle").className=t?"win":"lose";let r=this.sim.reason,a=r==="f\xF6rbund"?t?"Byarna skrev under f\xF6rbundet":"Datorn samlade byarna i ett f\xF6rbund":r==="\xF6verlevde"?"Du h\xF6ll ut och Skiftet gick \xF6ver":r==="h\xF6vding"?"H\xF6vdingen f\xF6ll och riket f\xF6ll med honom":r==="handledning"?"Byn klarar vintern":t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll";Re("overtxt").textContent=`${a} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let o=Re("nextm");o.style.display=t&&this.camp>=0&&this.camp+1<In.length?"inline-block":"none",Re("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused)&&(t=0),this.replay?(this.stepReplay(),t=0,this.acc=0):this.started&&(this.saveT+=t,this.tipsT+=t,this.saveT>20&&(this.saveT=0,this.sim.winner<0&&this.save()),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25);let n=0,i=1/Wr;for(;this.acc>=i&&n<6;)this.sim.step(),this.acc-=i,n++;n===6&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=He.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?Ne.shot():Ne.hit())}if(l.kind==="destroyed"&&Ne.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&Ne.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1,u=(a.px[l]+(a.x[l]-a.px[l])*r)/ot,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/ot,f=a.team[l]===0||a.fog.at(0,u,d)===2,x=h&&f?1:0;c.vis=c.vis??1,c.vis+=(x-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5;let m=a.x[l]-a.px[l],p=a.z[l]-a.pz[l],g=m*m+p*p>4,_=h&&!g&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?g?"walk":_?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(m,p)/ot*Wr),g?c.targetYaw=Math.atan2(m,p):_&&(c.targetYaw=a.combat.face[l]/1e3)}if(this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.goalT-=t,this.goalT<=0){this.goalT=.5;let l=yd(this.sim),c=Re("goal");c.textContent=l,c.style.display=l&&this.started?"block":"none"}this.vv.update(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*Wr;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/ot,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/ot,h=_t(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),_t(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1),this.ecoV.selVillage=-1;for(let n of t)this.sim.team[n]===0&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let d=0;d<this.sim.count;d++)this.sim.team[d]!==0||!this.visible(d)||this.screenOf(d,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(d);this.setSelection(u,r)}command(t,e){if(!this.selected.size&&this.ecoV.selBld<0)return;let n=this.rc.groundAt(new vt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!n)return;let i=[...this.selected].filter(r=>this.sim.type[r]!==0&&this.sim.combat.alive[r]);if(i.length){let r=this.pick(t,e);if(r>=0&&this.sim.team[r]!==0){this.sim.command({type:"attack",ids:i,target:r}),this.flash(this.sim.wx(r),this.sim.wz(r));return}let a=this.ecoV.buildingAt(t,e),o=a>=0?this.sim.eco.buildings[a]:null;if(o&&o.team!==0&&!o.dead&&this.sim.fog.at(0,o.x,o.z)>0){this.sim.command({type:"attack",ids:i,tbld:a}),this.flash(o.x,o.z);return}}this.ecoV.context(t,e,n.x,n.z)||this.moveTo(n.x,n.z)}flash(t,e){this.marker.position.set(t,_t(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e){this.selected.size&&(this.sim.command({type:"move",ids:[...this.selected].sort((n,i)=>n-i),x:t,z:e}),this.marker.position.set(t,_t(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new vt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&this.command(n.clientX,n.clientY)}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.vv.pick(n.clientX,n.clientY);if(o>=0){this.setSelection([]),this.ecoV.selectVillage(o),this.lastTap={t:a,id:r};return}let l=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);l>=0&&this.sim.eco.buildings[l].team===0?(this.setSelection([]),this.ecoV.selectBld(l)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>l<this.sim.count);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="Escape"&&(this.amoveMode=!1,this.canvas.style.cursor=""),n.code==="KeyP"&&(this.paused=!this.paused,window.__setPause?.(this.paused)),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*On*1.15,z:(a-.5)*2*On*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=[0,0,0,0,0];for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga.<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 . lediga \xB7 Ctrl+1..9 grupper \xB7 mittenknapp panorera \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<9;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${I_[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,t.querySelectorAll(".cmd button").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=On*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=_t(l,c),u,d,f;if(h<.15){let m=Math.min(1,-h/3);u=34-14*m,d=96-30*m,f=120-25*m}else if(yn(l,c,-3.5))u=40,d=100,f=118;else{let m=Math.min(1,(h-.5)/12);u=128+70*m,d=140+20*m-30*m*m,f=78+90*m;let p=(_t(l-1.5,c-1.5)-_t(l+1.5,c+1.5))*10;u+=p,d+=p,f+=p}let x=(a*180+o)*4;i.data[x]=u,i.data[x+1]=d,i.data[x+2]=f,i.data[x+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=ti(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-80+n)*r:0,(-80+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){let e=this.sim.skifte;this.shiftPulse=10;let n=Re("skflash");if(n.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",n.style.opacity="1",setTimeout(()=>{n.style.opacity="0"},2600),e.changed.length){let i=e.changed[0],r=1e9,a=this.sim.eco.buildings[0].x,o=this.sim.eco.buildings[0].z;for(let l of e.changed){let c=Math.hypot(l.x-a,l.z-o);c<r&&(r=c,i=l)}this.rc.moveTo(i.x,i.z),this.rc.dist=Math.max(this.rc.dist,60),this.rc.tDist=Math.max(this.rc.tDist,60)}}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=On*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.kind===K.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===K.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);for(let o of this.sim.villages.on?this.sim.villages.list:[])t.beginPath(),t.arc(i(o.x),i(o.z),4,0,6.3),t.fillStyle=o.owner<0?"#999":"#"+Bi[this.folks[o.owner]].color.toString(16).padStart(6,"0"),t.fill(),t.strokeStyle="#fff",t.lineWidth=1,t.stroke();this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new vt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}};var Ve=new URLSearchParams(location.search),pr=parseInt(Ve.get("camp")??"-1",10),D_=pr>=0&&In[pr]?In[pr].seed:parseInt(Ve.get("seed")??"",10)||7,xs=Ac(D_);Rc();window.__seed=xs;var qc=document.getElementById("c"),be=new Ir({canvas:qc,antialias:!0,stencil:!0,powerPreference:"high-performance"});be.outputColorSpace=De;be.toneMapping=kr;be.shadowMap.enabled=!0;be.shadowMap.type=fc;var En=new Ga,re=new Po(qc),Qe=new So(En),Yc=parseFloat(Ve.get("t")??"16.4");Qe.update(Yc);var U_=performance.now(),k_=ud(360);En.add(k_);var Qd=Td(dd(512));En.add(Qd);var $c=Ud(En,16e3),N_=Od(En),tf=[...$c.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=ti(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;tf.push({x:t.x,z:t.z,r:e,a:.5})}En.add(kd(tf));var yM=qd(En),z_={update(s){}},F_=Vn("A"),O_=Fd("A"),ef=()=>{let s=new Qt(O_,F_);return s.castShadow=!0,s.receiveShadow=!0,En.add(s),s},Fo=ef();Fo.position.set(-45.5,.3,13.2);var Gc=ef(),Ho=new dr(En,120),Pt=new fs(En,re,qc,N_.objects,$c.hide),ms=null,ii="high",Mi=!0,Kd=new nr(new vt(512,512),.34,.65,1),nf=new er({uniforms:{tDiffuse:{value:null},uRes:{value:new vt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),Sn=null;function B_(){let s=be.getDrawingBufferSize(new vt),t=new Xe(s.x,s.y,{type:on,samples:4,stencilBuffer:!0});Sn=new no(be,t),Sn.addPass(new io(En,re.cam)),Sn.addPass(Kd),Sn.addPass(nf),Sn.addPass(new so),Sn.setSize(innerWidth,innerHeight),Sn.setPixelRatio(be.getPixelRatio()),Kd.resolution.set(s.x/2,s.y/2)}function gs(s){ii=s;let t=devicePixelRatio||1;be.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;be.shadowMap.enabled=e>0,Qe.sun.castShadow=e>0,e>0&&(Qe.sun.shadow.mapSize.set(e,e),Qe.sun.shadow.map?.dispose(),Qe.sun.shadow.map=null,Qe.sun.shadow.bias=-4e-4,Qe.sun.shadow.normalBias=.05,Qe.sun.shadow.radius=s==="high"?3:2),En.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),$c.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(Sn||B_(),Sn.setPixelRatio(be.getPixelRatio()),Sn.setSize(innerWidth,innerHeight)),fr.uPx.value=be.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(Mi?"auto":s)))}function sf(){be.setSize(innerWidth,innerHeight,!1),re.resize(innerWidth,innerHeight),Sn?.setSize(innerWidth,innerHeight),nf.uniforms.uRes.value.set(innerWidth*be.getPixelRatio(),innerHeight*be.getPixelRatio()),fr.uPx.value=be.getPixelRatio()*innerHeight/1e3}addEventListener("resize",sf);var St=s=>document.getElementById(s),H_=St("fps"),Vo=St("panel"),Oo=!1,qi=Yc;St("gear").onclick=()=>{Vo.style.display=Vo.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{s.code==="Escape"&&Pt.started&&Pt.sim.winner<0&&(Vo.style.display==="block"?Vo.style.display="none":qo(!Pt.paused)),s.code==="F3"&&(St("fps").style.display=St("fps").style.display==="none"?"block":"none")});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(Mi=!0,Bo=0,gs("med")):(Mi=!1,gs(t))});St("hour").oninput=s=>{qi=parseFloat(s.target.value),mr(qi)};function mr(s){qi=(s%24+24)%24,Qe.update(qi),St("hour").value=String(qi);let t=Math.floor(qi),e=Math.floor((qi-t)*60);St("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),be.toneMappingExposure=Qe.exposure}St("play").onclick=()=>{Oo=!Oo,St("play").classList.toggle("on",Oo)};St("goldn").onclick=()=>mr(17.6);St("night").onclick=()=>mr(22.5);St("edge").onclick=()=>{re.edge=!re.edge,St("edge").classList.toggle("on",re.edge)};St("intro").onclick=()=>{re.intro=0,re.introOn=!0};St("stress").onclick=()=>{ms||(ms=Pt.stress(400),re.introOn=!1)};var ps=[],Wo=0,rf=0;function Xo(){ps.length=0,Wo=1,rf=performance.now(),af("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function af(s,t=!0){St("card").style.display="block",St("cardtxt").textContent=s,St("cardcopy").textContent="Kopiera",St("cardcopy").style.display=t?"inline-block":"none",St("cardclose").style.display=t?"inline-block":"none";let e=St("res");e.style.display="block",e.textContent=s}St("bench").onclick=Xo;St("benchbtn").onclick=Xo;St("cardclose").onclick=()=>{St("card").style.display="none"};St("cardcopy").onclick=()=>{navigator.clipboard?.writeText(St("cardtxt").textContent??"").then(()=>{St("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!Wo&&Xo()});function V_(){Wo=0;let s=[...ps].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=ps.reduce((o,l)=>o+l,0)/ps.length,n=be.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet M0 m\xE4tning
GPU: ${r}
Kvalitet: ${Mi?"auto ("+ii+")":ii}
Uppl\xF6sning: ${be.domElement.width}x${be.domElement.height}
Enheter: ${Ho.count+Pt.sim.count}
Bildrutor: ${ps.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;af(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:ps.length,quality:ii,units:Ho.count+Pt.sim.count,w:be.domElement.width,h:be.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}var Zd=!1,G_=new Zs,Yr=0,ko=0,Bo=0,Wc=0,Xc=0,Jd=0,bM=new D,No=0;function of(){let s=G_.getDelta(),t=Math.min(s,.1);pe.time.value+=t,Oo&&mr(qi+t*.35),fr.uNight.value=Qe.glow,zc.uNight.value=Qe.glow,No+=(Pt.sim.skifte.sea-No)*(window.__seaSnap?1:Math.min(1,t*.35)),Qd.position.y=No,Hn.uSea.value=No,re.update(t,pe.time.value),Ho.update(t),Pt.update(t,re.dist);let e=pe.time.value;z_.update(e),Fo.position.y=.3+Math.sin(e*1.1)*.06,Fo.rotation.z=Math.sin(e*.9)*.025,Fo.rotation.x=Math.sin(e*.7+1)*.02;let n=e*.012,i=-66+Math.cos(n)*12,r=Math.sin(n)*44;Gc.position.set(i,.3+Math.sin(e*1.3)*.07,r),Gc.rotation.set(Math.sin(e*.8)*.02,Math.atan2(-Math.cos(n)*44,- -Math.sin(n)*12*-1),Math.sin(e*1)*.045),Gc.rotation.y=-Math.atan2(Math.cos(n)*44,-Math.sin(n)*12)+0;let a=He.clamp(re.dist*.95+16,34,100),o=Qe.sun.shadow.camera;if(o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=10,o.far=340,o.updateProjectionMatrix(),Qe.follow(re.target,2*a/Math.max(512,Qe.sun.shadow.mapSize.x)),be.toneMappingExposure=Qe.exposure,Sn&&ii==="high"?Sn.render(t):be.render(En,re.cam),Yr+=s,ko++,Yr>.5&&(H_.textContent=`${(ko/Yr).toFixed(0)} fps \xB7 ${(Yr/ko*1e3).toFixed(1)} ms \xB7 ${ii}${Mi?" (auto)":""}`,Yr=0,ko=0),Wo&&(ps.push(s*1e3),performance.now()-rf>1e4&&V_()),Mi&&!re.introOn&&(Bo+=s,Xc+=s,Wc++,Bo>3)){let l=Xc/Wc*1e3;Bo=0,Xc=0,Wc=0,l>30&&ii!=="low"?(Zd=!0,gs(ii==="high"?"med":"low")):l<9&&ii!=="high"&&!Zd&&gs(ii==="low"?"med":"high")}Jd+=s,Jd>22&&(St("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(of)}var zo=Ve.get("q");zo==="low"||zo==="med"||zo==="high"?(Mi=!1,gs(zo)):(Mi=!0,gs("med"));mr(Yc);sf();re.introOn=Ve.get("intro")!=="0";Ve.get("start")&&pr>=0&&In[pr]?Pt.startMission(pr,!Ve.get("nobrief")):Ve.get("start")&&(Ve.get("league")&&Pt.enableLeague(),Pt.start(parseInt(Ve.get("ai")??"1",10),parseInt(Ve.get("p")??"0",10),parseInt(Ve.get("f")??"0",10),parseInt(Ve.get("of")??"-1",10)));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>{St("leaguechk").checked&&Pt.enableLeague(),Pt.start(parseInt(s.dataset.lv,10),parseInt(St("persona").value,10),parseInt(St("folk").value,10))});St("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s};St("seedtxt").textContent="Karta "+xs;var W_=St("savebtn");W_.onclick=()=>{Pt.save(),Pt.ecoV.toast("Partiet sparat")};St("loadbtn").onclick=()=>{fs.hasSave()&&(location.href=location.pathname+"?seed="+xs+"&load=1")};Ve.get("load")&&Pt.load();if(fs.hasSave()){let s=St("contbtn");s.style.display="inline-block",s.onclick=()=>Pt.load()}St("tipx").onclick=()=>{Pt.tipOff=!0,St("tip2").style.display="none"};St("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+Pt.level+"&p="+Pt.persona+"&f="+Pt.folks[0]+"&of="+Pt.folks[1]+"&seed="+xs+(Pt.camp>=0?"&camp="+Pt.camp:"")+(Pt.league&&Pt.camp<0?"&league=1":"")};Ve.get("stress")&&(ms=Pt.stress(parseInt(Ve.get("stress"),10)));if(Ve.get("cam")){let[s,t,e,n]=Ve.get("cam").split(",").map(Number);re.target.set(s,2.5,t),re.tT.set(s,2.5,t),re.dist=re.tDist=e,n!==void 0&&(re.yaw=re.tYaw=n),re.introOn=!1}setTimeout(()=>{St("loading").style.opacity="0",setTimeout(()=>St("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-U_;window.__setHour=mr;window.__runBench=Xo;window.__setQ=s=>{Mi=!1,gs(s)};window.__crowd=Ho;window.__cam=(s,t,e,n)=>{re.target.set(s,2.5,t),re.tT.set(s,2.5,t),re.dist=re.tDist=e,re.yaw=re.tYaw=n,re.introOn=!1};window.__stressPos=()=>ms;window.__stress=s=>(ms||(ms=Pt.stress(s)),ms);window.__view=Pt;window.__bot=(s,t)=>{Pt.sim.ais.push(new Vi(Pt.sim,0,Gi(s,t)))};of();addEventListener("pointerdown",()=>{Ne.init(),Ne.startMusic(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&Ne.click()},!0);var Go=St("vol"),lf=St("mute"),jc=()=>{let s=localStorage.getItem("skiftet.mute")==="1";Ne.set(parseFloat(Go.value),s),lf.textContent=s?"Ljud av":"Ljud p\xE5"};try{Go.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}Go.oninput=()=>{try{localStorage.setItem("skiftet.vol",Go.value)}catch{}jc()};lf.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}jc()};jc();var X_=St("pausemenu");function qo(s){Pt.paused=s,X_.style.display=s?"flex":"none"}window.__setPause=qo;var cf=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+Pt.level+"&p="+Pt.persona+"&f="+Pt.folks[0]+"&of="+Pt.folks[1]+"&seed="+xs+(Pt.camp>=0?"&camp="+Pt.camp:"")+(Pt.league&&Pt.camp<0?"&league=1":""))},hf=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+xs)};St("pm-resume").onclick=()=>qo(!1);St("pm-restart").onclick=cf;St("pm-new").onclick=hf;St("pm-save").onclick=()=>{Pt.save(),Pt.ecoV.toast("Partiet sparat")};St("restartbtn").onclick=cf;St("newbtn").onclick=hf;addEventListener("keydown",s=>{s.code==="KeyP"&&Pt.started&&Pt.sim.winner<0&&qo(Pt.paused)});St("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+xs};{let s=fs.campDone(),t=St("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+In.map((e,n)=>`<button data-c="${n}" ${n>s?'disabled style="opacity:.4"':""} style="margin:2px">${n+1}. ${e.name}</button>`).join(""),t.querySelectorAll("button").forEach(e=>e.onclick=()=>{let n=parseInt(e.dataset.c,10);n>s||(location.href=location.pathname+`?start=1&camp=${n}`)}),St("nextm").onclick=()=>{location.href=location.pathname+`?start=1&camp=${Pt.camp+1}`}}var uf=St("music"),df=()=>{let s=localStorage.getItem("skiftet.music")!=="0";Ne.setMusic(s),uf.textContent=s?"Musik p\xE5":"Musik av"};uf.onclick=()=>{try{localStorage.setItem("skiftet.music",localStorage.getItem("skiftet.music")==="0"?"1":"0")}catch{}df()};df();setInterval(()=>{if(!Pt.started)return;let s=Pt.sim,t=0;if(s.skifte.pending)t=2;else for(let e of s.eco.buildings)if(!(e.team!==0||e.dead||e.kind===3)){for(let n=0;n<s.count&&t===0;n++)s.team[n]===1&&s.combat.alive[n]&&s.type[n]!==0&&Math.abs(s.x[n]/256-e.x)<24&&Math.abs(s.z[n]/256-e.z)<24&&(t=1);if(t)break}Ne.setMood(t)},1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
