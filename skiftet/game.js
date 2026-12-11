"use strict";(()=>{var wf=0,oh=1,Tf=2;var Fu=1,vc=2,di=3,Ni=0,Je=1,Cn=2;var Kn=0,Ui=1,Gs=2,lh=3,ch=4,Af=5,ss=100,Rf=101,Cf=102,hh=103,uh=104,Pf=200,If=201,Lf=202,Df=203,Dl=204,Ul=205,Uf=206,kf=207,Nf=208,zf=209,Ff=210,Of=211,Bf=212,Hf=213,Vf=214,Gf=0,Wf=1,Xf=2,Ta=3,qf=4,Yf=5,_c=6,$f=7,Ou=0,jf=1,Kf=2,ki=0,yc=1,bc=2,Mc=3,Fr=4,Zf=5,Sc=6;var Bu=300,Ws=301,Xs=302,kl=303,Nl=304,to=306,zl=1e3,_n=1001,Fl=1002,We=1003,dh=1004;var nl=1005;var Xe=1006,Jf=1007;var Pr=1008;var Zn=1009,Qf=1010,tp=1011,Ec=1012,Hu=1013,Ii=1014,Li=1015,hn=1016,Vu=1017,Gu=1018,as=1020,ep=1021,zn=1023,np=1024,ip=1025,os=1026,qs=1027,Or=1028,Wu=1029,sp=1030,Xu=1031,qu=1033,il=33776,sl=33777,rl=33778,al=33779,fh=35840,ph=35841,mh=35842,gh=35843,Yu=36196,xh=37492,vh=37496,_h=37808,yh=37809,bh=37810,Mh=37811,Sh=37812,Eh=37813,wh=37814,Th=37815,Ah=37816,Rh=37817,Ch=37818,Ph=37819,Ih=37820,Lh=37821,ol=36492,Dh=36494,Uh=36495,rp=36283,kh=36284,Nh=36285,zh=36286;var Aa=2300,Ra=2301,ll=2302,Fh=2400,Oh=2401,Bh=2402;var $u=3e3,ls=3001,ap=3200,Br=3201,ju=0,op=1,Pn="",Ue="srgb",gi="srgb-linear",wc="display-p3",eo="display-p3-linear",Ca="linear",ce="srgb",Pa="rec709",Ia="p3";var $n=7680,Ku=7681;var Zu=517;var La=519,lp=512,cp=513,hp=514,Ju=515,up=516,dp=517,fp=518,pp=519,Hh=35044,Qu=35048;var Vh="300 es",Ol=1035,mi=2e3,Da=2001,zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,Tr=Math.PI/180,Ir=180/Math.PI;function nr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ze(s,t,e){return Math.max(t,Math.min(e,s))}function Tc(s,t){return(s%t+t)%t}function mp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function gp(s,t,e){return s!==t?(e-s)/(t-s):0}function Ar(s,t,e){return(1-e)*s+e*t}function xp(s,t,e,n){return Ar(s,t,1-Math.exp(-e*n))}function vp(s,t=1){return t-Math.abs(Tc(s,t*2)-t)}function _p(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function yp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Mp(s,t){return s+Math.random()*(t-s)}function Sp(s){return s*(.5-Math.random())}function Ep(s){s!==void 0&&(Gh=s);let t=Gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(s){return s*Tr}function Tp(s){return s*Ir}function Bl(s){return(s&s-1)===0&&s!==0}function Ap(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ua(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function zs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function on(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ve={DEG2RAD:Tr,RAD2DEG:Ir,generateUUID:nr,clamp:Ze,euclideanModulo:Tc,mapLinear:mp,inverseLerp:gp,lerp:Ar,damp:xp,pingpong:vp,smoothstep:_p,smootherstep:yp,randInt:bp,randFloat:Mp,randFloatSpread:Sp,seededRandom:Ep,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Bl,ceilPowerOfTwo:Ap,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:Rp,normalize:on,denormalize:zs},xt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],p=i[3],m=i[6],_=i[1],v=i[4],b=i[7],C=i[2],T=i[5],A=i[8];return r[0]=a*g+o*_+l*C,r[3]=a*p+o*v+l*T,r[6]=a*m+o*b+l*A,r[1]=c*g+h*_+u*C,r[4]=c*p+h*v+u*T,r[7]=c*m+h*b+u*A,r[2]=d*g+f*_+x*C,r[5]=d*p+f*v+x*T,r[8]=d*m+f*b+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new Zt;function td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cp(){let s=ka("canvas");return s.style.display="block",s}var Wh={};function Rr(s){s in Wh||(Wh[s]=!0,console.warn(s))}var Xh=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),qh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[gi]:{transfer:Ca,primaries:Pa,toReference:s=>s,fromReference:s=>s},[Ue]:{transfer:ce,primaries:Pa,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[eo]:{transfer:Ca,primaries:Ia,toReference:s=>s.applyMatrix3(qh),fromReference:s=>s.applyMatrix3(Xh)},[wc]:{transfer:ce,primaries:Ia,toReference:s=>s.convertSRGBToLinear().applyMatrix3(qh),fromReference:s=>s.applyMatrix3(Xh).convertLinearToSRGB()}},Pp=new Set([gi,eo]),se={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Pp.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Qr[t].toReference,i=Qr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Qr[s].primaries},getTransfer:function(s){return s===Pn?Ca:Qr[s].transfer}};function Hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,Na=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=ka("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,za=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=nr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ul(i[a].image)):r.push(ul(i[a]))}else r=ul(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,yn=class s extends zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=_n,i=_n,r=Xe,a=Pr,o=zn,l=Zn,c=s.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=nr(),this.name="",this.source=new za(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ls?Ue:Pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zl:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zl:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ue?ls:$u}set encoding(t){Rr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ls?Ue:Pn}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Bu;yn.DEFAULT_ANISOTROPY=1;var He=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,C=(m+1)/2,T=(h+d)/4,A=(u+g)/4,k=(x+p)/4;return v>b&&v>C?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=A/n):b>C?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=k/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=k/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hl=class extends zi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Rr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ls?Ue:Pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new yn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new za(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let p=1-o,m=l*d+c*f+h*x+u*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),T=Math.atan2(C,m*_);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}let b=o*_;if(l=l*p+d*b,c=c*p+f*b,h=h*p+x*b,u=u*p+g*b,p===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new D,Yh=new Jn,xi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),ea.subVectors(this.max,yr),Ms.subVectors(t.a,yr),Ss.subVectors(t.b,yr),Es.subVectors(t.c,yr),Ti.subVectors(Ss,Ms),Ai.subVectors(Es,Ss),Qi.subVectors(Ms,Es);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Qi.y,Qi.x,0];return!fl(e,Ms,Ss,Es,ea)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Ms,Ss,Es,ea))?!1:(na.crossVectors(Ti,Ai),e=[na.x,na.y,na.z],fl(e,Ms,Ss,Es,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,ta=new xi,Ms=new D,Ss=new D,Es=new D,Ti=new D,Ai=new D,Qi=new D,yr=new D,ea=new D,na=new D,ts=new D;function fl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ts.fromArray(s,r);let o=i.x*Math.abs(ts.x)+i.y*Math.abs(ts.y)+i.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Dp=new xi,br=new D,pl=new D,Fn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(pl)),this.expandByPoint(br.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new D,ml=new D,ia=new D,Ri=new D,gl=new D,sa=new D,xl=new D,Ys=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ml.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=Ri.dot(this.direction),l=-Ri.dot(ia),c=Ri.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ml).addScaledVector(ia,d),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),i=li.dot(li)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,i,r){gl.subVectors(e,t),sa.subVectors(n,t),xl.crossVectors(gl,sa);let a=this.direction.dot(xl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);let l=o*this.direction.dot(sa.crossVectors(Ri,sa));if(l<0)return null;let c=o*this.direction.dot(gl.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(xl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,g,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,g,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d+g*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,kp)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ci.crossVectors(n,xn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ci.crossVectors(n,xn)),Ci.normalize(),ra.crossVectors(xn,Ci),i[0]=Ci.x,i[4]=ra.x,i[8]=xn.x,i[1]=Ci.y,i[5]=ra.y,i[9]=xn.y,i[2]=Ci.z,i[6]=ra.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],p=n[10],m=n[14],_=n[3],v=n[7],b=n[11],C=n[15],T=i[0],A=i[4],k=i[8],y=i[12],E=i[1],F=i[5],H=i[9],K=i[13],L=i[2],O=i[6],M=i[10],I=i[14],z=i[3],N=i[7],$=i[11],V=i[15];return r[0]=a*T+o*E+l*L+c*z,r[4]=a*A+o*F+l*O+c*N,r[8]=a*k+o*H+l*M+c*$,r[12]=a*y+o*K+l*I+c*V,r[1]=h*T+u*E+d*L+f*z,r[5]=h*A+u*F+d*O+f*N,r[9]=h*k+u*H+d*M+f*$,r[13]=h*y+u*K+d*I+f*V,r[2]=x*T+g*E+p*L+m*z,r[6]=x*A+g*F+p*O+m*N,r[10]=x*k+g*H+p*M+m*$,r[14]=x*y+g*K+p*I+m*V,r[3]=_*T+v*E+b*L+C*z,r[7]=_*A+v*F+b*O+C*N,r[11]=_*k+v*H+b*M+C*$,r[15]=_*y+v*K+b*I+C*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],p=t[11],m=t[15];return x*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+g*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],p=t[14],m=t[15],_=u*p*c-g*d*c+g*l*f-o*p*f-u*l*m+o*d*m,v=x*d*c-h*p*c-x*l*f+a*p*f+h*l*m-a*d*m,b=h*g*c-x*u*c+x*o*f-a*g*f-h*o*m+a*u*m,C=x*u*l-h*g*l-x*o*d+a*g*d+h*o*p-a*u*p,T=e*_+n*v+i*b+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=_*A,t[1]=(g*d*r-u*p*r-g*i*f+n*p*f+u*i*m-n*d*m)*A,t[2]=(o*p*r-g*l*r+g*i*c-n*p*c-o*i*m+n*l*m)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=v*A,t[5]=(h*p*r-x*d*r+x*i*f-e*p*f-h*i*m+e*d*m)*A,t[6]=(x*l*r-a*p*r-x*i*c+e*p*c+a*i*m-e*l*m)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=b*A,t[9]=(x*u*r-h*g*r-x*n*f+e*g*f+h*n*m-e*u*m)*A,t[10]=(a*g*r-x*o*r+x*n*c-e*g*c-a*n*m+e*o*m)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=C*A,t[13]=(h*g*i-x*u*i+x*n*d-e*g*d-h*n*p+e*u*p)*A,t[14]=(x*o*i-a*g*i-x*n*l+e*g*l+a*n*p-e*o*p)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,g=a*h,p=a*u,m=o*u,_=l*c,v=l*h,b=l*u,C=n.x,T=n.y,A=n.z;return i[0]=(1-(g+m))*C,i[1]=(f+b)*C,i[2]=(x-v)*C,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(d+m))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(x+v)*A,i[9]=(p-_)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ws.set(i[0],i[1],i[2]).length(),a=ws.set(i[4],i[5],i[6]).length(),o=ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],kn.copy(this);let c=1/r,h=1/a,u=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=mi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,x;if(o===mi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Da)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=mi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,x,g;if(o===mi)x=(a+r)*u,g=-2*u;else if(o===Da)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new D,kn=new te,Up=new D(0,0,0),kp=new D(1,1,1),Ci=new D,ra=new D,xn=new D,$h=new te,jh=new Jn,$s=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$s.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,Kh=new D,Ts=new Jn,ci=new te,aa=new D,Mr=new D,zp=new D,Fp=new Jn,Zh=new D(1,0,0),Jh=new D(0,1,0),Qh=new D(0,0,1),Op={type:"added"},Bp={type:"removed"},ie=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new $s,n=new Jn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Zt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?aa.copy(t):aa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Mr,aa,this.up):ci.lookAt(aa,Mr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(ci),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Op)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ie.DEFAULT_UP=new D(0,1,0);ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new D,hi=new D,vl=new D,ui=new D,As=new D,Rs=new D,tu=new D,_l=new D,yl=new D,bl=new D,oa=!1,Fs=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Nn.subVectors(i,e),hi.subVectors(n,e),vl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(hi),l=Nn.dot(vl),c=hi.dot(hi),h=hi.dot(vl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(t,e,n,i,r,a,o,l){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),hi.subVectors(t,e),Nn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Nn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),oa=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;As.subVectors(i,n),Rs.subVectors(r,n),_l.subVectors(t,n);let l=As.dot(_l),c=Rs.dot(_l);if(l<=0&&c<=0)return e.copy(n);yl.subVectors(t,i);let h=As.dot(yl),u=Rs.dot(yl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(As,a);bl.subVectors(t,r);let f=As.dot(bl),x=Rs.dot(bl);if(x>=0&&f<=x)return e.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Rs,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return tu.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(tu,o);let m=1/(p+g+d);return a=g*m,o=d*m,e.copy(n).addScaledVector(As,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},la={h:0,s:0,l:0};function Ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Tc(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ml(a,r,t+1/3),this.g=Ml(a,r,t),this.b=Ml(a,r,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=hl(t.r),this.g=hl(t.g),this.b=hl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return se.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ze(Ke.r*255,0,255))*65536+Math.round(Ze(Ke.g*255,0,255))*256+Math.round(Ze(Ke.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,i=Ke.g,r=Ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ue){se.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,i=Ke.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(la);let n=Ar(Pi.h,la.h,e),i=Ar(Pi.s,la.s,e),r=Ar(Pi.l,la.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new it;it.NAMES=ed;var Hp=0,vi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Ui,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Ul,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=La,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==La&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$n&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$n&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$n&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ie=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pi=Vp();function Vp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Gp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ze(s,-65504,65504),pi.floatView[0]=s;let t=pi.uint32View[0],e=t>>23&511;return pi.baseTable[e]+((t&8388607)>>pi.shiftTable[e])}function Wp(s){let t=s>>10;return pi.uint32View[0]=pi.mantissaTable[pi.offsetTable[t]+(s&1023)]+pi.exponentTable[t],pi.floatView[0]}var nd={toHalfFloat:Gp,fromHalfFloat:Wp},Pe=new D,ca=new xt,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hh&&(t.usage=this.usage),t}};var Oa=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Xp=0,Rn=new te,Sl=new ie,Cs=new D,vn=new xi,Sr=new xi,Be=new D,le=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Ba:Oa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(vn.min,Sr.min),vn.expandByPoint(Be),Be.addVectors(vn.max,Sr.max),vn.expandByPoint(Be)):(vn.expandByPoint(Sr.min),vn.expandByPoint(Sr.max))}vn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),Be.add(Cs)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new D,h[E]=new D;let u=new D,d=new D,f=new D,x=new xt,g=new xt,p=new xt,m=new D,_=new D;function v(E,F,H){u.fromArray(i,E*3),d.fromArray(i,F*3),f.fromArray(i,H*3),x.fromArray(a,E*2),g.fromArray(a,F*2),p.fromArray(a,H*2),d.sub(u),f.sub(u),g.sub(x),p.sub(x);let K=1/(g.x*p.y-p.x*g.y);isFinite(K)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-g.y).multiplyScalar(K),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(K),c[E].add(m),c[F].add(m),c[H].add(m),h[E].add(_),h[F].add(_),h[H].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,F=b.length;E<F;++E){let H=b[E],K=H.start,L=H.count;for(let O=K,M=K+L;O<M;O+=3)v(n[O+0],n[O+1],n[O+2])}let C=new D,T=new D,A=new D,k=new D;function y(E){A.fromArray(r,E*3),k.copy(A);let F=c[E];C.copy(F),C.sub(A.multiplyScalar(A.dot(F))).normalize(),T.crossVectors(k,F);let K=T.dot(h[E])<0?-1:1;l[E*4]=C.x,l[E*4+1]=C.y,l[E*4+2]=C.z,l[E*4+3]=K}for(let E=0,F=b.length;E<F;++E){let H=b[E],K=H.start,L=H.count;for(let O=K,M=K+L;O<M;O+=3)y(n[O+0]),y(n[O+1]),y(n[O+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new te,es=new Ys,ha=new Fn,nu=new D,Ps=new D,Is=new D,Ls=new D,El=new D,ua=new D,da=new xt,fa=new xt,pa=new xt,iu=new D,su=new D,ru=new D,ma=new D,ga=new D,Qt=class extends ie{constructor(t=new le,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(El.fromBufferAttribute(u,t),a?ua.addScaledVector(El,h):ua.addScaledVector(El.sub(e),h))}e.add(ua)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(ha.containsPoint(es.origin)===!1&&(es.intersectSphere(ha,nu)===null||es.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),es.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,C=v;b<C;b+=3){let T=o.getX(b),A=o.getX(b+1),k=o.getX(b+2);i=xa(this,m,t,n,c,h,u,T,A,k),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);i=xa(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,C=v;b<C;b+=3){let T=b,A=b+1,k=b+2;i=xa(this,m,t,n,c,h,u,T,A,k),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let _=p,v=p+1,b=p+2;i=xa(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function qp(s,t,e,n,i,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ni,o),l===null)return null;ga.copy(o),ga.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ga);return c<e.near||c>e.far?null:{distance:c,point:ga.clone(),object:s}}function xa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ps),s.getVertexPosition(l,Is),s.getVertexPosition(c,Ls);let h=qp(s,t,e,n,Ps,Is,Ls,ma);if(h){i&&(da.fromBufferAttribute(i,o),fa.fromBufferAttribute(i,l),pa.fromBufferAttribute(i,c),h.uv=Fs.getInterpolation(ma,Ps,Is,Ls,da,fa,pa,new xt)),r&&(da.fromBufferAttribute(r,o),fa.fromBufferAttribute(r,l),pa.fromBufferAttribute(r,c),h.uv1=Fs.getInterpolation(ma,Ps,Is,Ls,da,fa,pa,new xt),h.uv2=h.uv1),a&&(iu.fromBufferAttribute(a,o),su.fromBufferAttribute(a,l),ru.fromBufferAttribute(a,c),h.normal=Fs.getInterpolation(ma,Ps,Is,Ls,iu,su,ru,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Fs.getNormal(Ps,Is,Ls,u.normal),h.face=u}return h}var _i=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(g,p,m,_,v,b,C,T,A,k,y){let E=b/A,F=C/k,H=b/2,K=C/2,L=T/2,O=A+1,M=k+1,I=0,z=0,N=new D;for(let $=0;$<M;$++){let V=$*F-K;for(let Z=0;Z<O;Z++){let G=Z*E-H;N[g]=G*_,N[p]=V*v,N[m]=L,c.push(N.x,N.y,N.z),N[g]=0,N[p]=0,N[m]=T>0?1:-1,h.push(N.x,N.y,N.z),u.push(Z/A),u.push(1-$/k),I+=1}}for(let $=0;$<k;$++)for(let V=0;V<A;V++){let Z=d+V+O*$,G=d+V+O*($+1),Q=d+(V+1)+O*($+1),lt=d+(V+1)+O*$;l.push(Z,G,lt),l.push(G,Q,lt),z+=6}o.addGroup(f,z,y),f+=z,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ln(s){let t={};for(let e=0;e<s.length;e++){let n=js(s[e]);for(let i in n)t[i]=n[i]}return t}function Yp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function id(s){return s.getRenderTarget()===null?s.outputColorSpace:se.workingColorSpace}var Oi={clone:js,merge:ln},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends Ha{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Us=1,Gl=class extends ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(Ds,Us,t,e);i.layers=this.layers,this.add(i);let r=new cn(Ds,Us,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ds,Us,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ds,Us,t,e);o.layers=this.layers,this.add(o);let l=new cn(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Va=class extends yn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ws,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wl=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Rr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ls?Ue:Pn),this.texture=new Va(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _i(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Kn});r.uniforms.tEquirect.value=e;let a=new Qt(i,r),o=e.minFilter;return e.minFilter===Pr&&(e.minFilter=Xe),new Gl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},wl=new D,Kp=new D,Zp=new Zt,fi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wl.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zp.getNormalMatrix(t),i=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Fn,va=new D,Dr=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],x=i[9],g=i[10],p=i[11],m=i[12],_=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,p-f,b-m).normalize(),n[1].setComponents(l+r,d+c,p+f,b+m).normalize(),n[2].setComponents(l+a,d+h,p+x,b+_).normalize(),n[3].setComponents(l-a,d-h,p-x,b-_).normalize(),n[4].setComponents(l-o,d-u,p-g,b-v).normalize(),e===mi)n[5].setComponents(l+o,d+u,p+g,b+v).normalize();else if(e===Da)n[5].setComponents(o,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(va.x=i.normal.x>0?t.max.x:t.min.x,va.y=i.normal.y>0?t.max.y:t.min.y,va.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jp(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&x.length===0&&s.bufferSubData(u,0,d),x.length!==0){for(let g=0,p=x.length;g<p;g++){let m=x[g];e?s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):s.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Le=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let _=m*d-a;for(let v=0;v<c;v++){let b=v*u-r;x.push(b,-_,0),g.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,b=_+c*(m+1),C=_+1+c*(m+1),T=_+1+c*m;f.push(v,b,T),f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`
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
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Qp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:hm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:fm,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:xm,color_fragment:vm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:bm,common:Mm,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:Em,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Rm,colorspace_fragment:Cm,colorspace_pars_fragment:Pm,envmap_fragment:Im,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:km,fog_vertex:Nm,fog_pars_vertex:zm,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_fragment:Hm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:$m,lights_phong_fragment:jm,lights_phong_pars_fragment:Km,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:v0,normal_pars_vertex:_0,normal_vertex:y0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:w0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:P0,dithering_pars_fragment:I0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:k0,shadowmap_vertex:N0,shadowmask_pars_fragment:z0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:$0,uv_pars_vertex:j0,uv_vertex:K0,worldpos_vertex:Z0,background_vert:J0,background_frag:Q0,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distanceRGBA_vert:ag,distanceRGBA_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:vg,meshnormal_frag:_g,meshphong_vert:yg,meshphong_frag:bg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:Eg,meshtoon_frag:wg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Ig},ht={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},jn={basic:{uniforms:ln([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ln([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ln([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ln([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ln([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ln([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ln([ht.points,ht.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ln([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ln([ht.common,ht.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ln([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ln([ht.sprite,ht.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:ln([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:ln([ht.lights,ht.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};jn.physical={uniforms:ln([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var _a={r:0,b:0,g:0};function Lg(s,t,e,n,i,r,a){let o=new it(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(p,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?g(o,l):v&&v.isColor&&(g(v,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===to)?(h===void 0&&(h=new Qt(new _i(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:js(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=se.getTransfer(v.colorSpace)!==ce,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Qt(new Le(2,2),new he({name:"BackgroundMaterial",uniforms:js(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function g(p,m){p.getRGB(_a,id(s)),n.buffers.color.setClear(_a.r,_a.g,_a.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,g(o,l)},render:x}}function Dg(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function u(L,O,M,I,z){let N=!1;if(a){let $=g(I,M,O);c!==$&&(c=$,f(c.object)),N=m(L,I,M,z),N&&_(L,I,M,z)}else{let $=O.wireframe===!0;(c.geometry!==I.id||c.program!==M.id||c.wireframe!==$)&&(c.geometry=I.id,c.program=M.id,c.wireframe=$,N=!0)}z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,k(L,O,M,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function x(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function g(L,O,M){let I=M.wireframe===!0,z=o[L.id];z===void 0&&(z={},o[L.id]=z);let N=z[O.id];N===void 0&&(N={},z[O.id]=N);let $=N[I];return $===void 0&&($=p(d()),N[I]=$),$}function p(L){let O=[],M=[],I=[];for(let z=0;z<i;z++)O[z]=0,M[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:M,attributeDivisors:I,object:L,attributes:{},index:null}}function m(L,O,M,I){let z=c.attributes,N=O.attributes,$=0,V=M.getAttributes();for(let Z in V)if(V[Z].location>=0){let Q=z[Z],lt=N[Z];if(lt===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor)),Q===void 0||Q.attribute!==lt||lt&&Q.data!==lt.data)return!0;$++}return c.attributesNum!==$||c.index!==I}function _(L,O,M,I){let z={},N=O.attributes,$=0,V=M.getAttributes();for(let Z in V)if(V[Z].location>=0){let Q=N[Z];Q===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let lt={};lt.attribute=Q,Q&&Q.data&&(lt.data=Q.data),z[Z]=lt,$++}c.attributes=z,c.attributesNum=$,c.index=I}function v(){let L=c.newAttributes;for(let O=0,M=L.length;O<M;O++)L[O]=0}function b(L){C(L,0)}function C(L,O){let M=c.newAttributes,I=c.enabledAttributes,z=c.attributeDivisors;M[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),z[L]!==O&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),z[L]=O)}function T(){let L=c.newAttributes,O=c.enabledAttributes;for(let M=0,I=O.length;M<I;M++)O[M]!==L[M]&&(s.disableVertexAttribArray(M),O[M]=0)}function A(L,O,M,I,z,N,$){$===!0?s.vertexAttribIPointer(L,O,M,z,N):s.vertexAttribPointer(L,O,M,I,z,N)}function k(L,O,M,I){if(n.isWebGL2===!1&&(L.isInstancedMesh||I.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let z=I.attributes,N=M.getAttributes(),$=O.defaultAttributeValues;for(let V in N){let Z=N[V];if(Z.location>=0){let G=z[V];if(G===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let Q=G.normalized,lt=G.itemSize,bt=e.get(G);if(bt===void 0)continue;let gt=bt.buffer,At=bt.type,Nt=bt.bytesPerElement,Dt=n.isWebGL2===!0&&(At===s.INT||At===s.UNSIGNED_INT||G.gpuType===Hu);if(G.isInterleavedBufferAttribute){let ne=G.data,W=ne.stride,sn=G.offset;if(ne.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Z.locationSize;Rt++)C(Z.location+Rt,ne.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)b(Z.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let Rt=0;Rt<Z.locationSize;Rt++)A(Z.location+Rt,lt/Z.locationSize,At,Q,W*Nt,(sn+lt/Z.locationSize*Rt)*Nt,Dt)}else{if(G.isInstancedBufferAttribute){for(let ne=0;ne<Z.locationSize;ne++)C(Z.location+ne,G.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ne=0;ne<Z.locationSize;ne++)b(Z.location+ne);s.bindBuffer(s.ARRAY_BUFFER,gt);for(let ne=0;ne<Z.locationSize;ne++)A(Z.location+ne,lt/Z.locationSize,At,Q,lt*Nt,lt/Z.locationSize*ne*Nt,Dt)}}else if($!==void 0){let Q=$[V];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(Z.location,Q);break;case 3:s.vertexAttrib3fv(Z.location,Q);break;case 4:s.vertexAttrib4fv(Z.location,Q);break;default:s.vertexAttrib1fv(Z.location,Q)}}}}T()}function y(){H();for(let L in o){let O=o[L];for(let M in O){let I=O[M];for(let z in I)x(I[z].object),delete I[z];delete O[M]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let O=o[L.id];for(let M in O){let I=O[M];for(let z in I)x(I[z].object),delete I[z];delete O[M]}delete o[L.id]}function F(L){for(let O in o){let M=o[O];if(M[L.id]===void 0)continue;let I=M[L.id];for(let z in I)x(I[z].object),delete I[z];delete M[L.id]}}function H(){K(),h=!0,c!==l&&(c=l,f(c.object))}function K(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:K,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:T}}function Ug(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,x;if(i)f=s,x="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function kg(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||t.has("OES_texture_float"),C=v&&b,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:C,maxSamples:T}}function Ng(s){let t=this,e=null,n=0,i=!1,r=!1,a=new fi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,v=_*4,b=m.clippingState||null;l.value=b,b=h(x,d,v,f);for(let C=0;C!==v;++C)b[C]=e[C];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=f+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==g;++v,b+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function zg(s){let t=new WeakMap;function e(a,o){return o===kl?a.mapping=Ws:o===Nl&&(a.mapping=Xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kl||o===Nl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Wl(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ks=class extends Ha{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,au=[.125,.215,.35,.446,.526,.582],rs=20,Tl=new Ks,ou=new it,Al=null,Rl=0,Cl=0,is=(1+Math.sqrt(5))/2,ks=1/is,lu=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,is,ks),new D(0,is,-ks),new D(ks,0,is),new D(-ks,0,is),new D(is,ks,0),new D(-is,ks,0)],Ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Rl,Cl),t.scissorTest=!1,ya(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:hn,format:zn,colorSpace:gi,depthBuffer:!1},i=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Og(r,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Tl)}_sceneToCubeUV(t,e,n,i){let o=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ou),h.toneMapping=ki,h.autoClear=!1;let f=new Ie({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),x=new Qt(new _i,f),g=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,g=!0):(f.color.copy(ou),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;ya(i,_*v,m>2?v:0,v,v),h.setRenderTarget(i),g&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ws||t.mapping===Xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ya(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=lu[(i-1)%lu.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):rs;p>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);let m=[],_=0;for(let A=0;A<rs;++A){let k=A/g,y=Math.exp(-k*k/2);m.push(y),A===0?_+=y:A<p&&(_+=2*y)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let b=this._sizeLods[i],C=3*b*(i>v-Os?i-v+Os:0),T=4*(this._cubeSize-b);ya(e,C,T,3*b,2*b),l.setRenderTarget(e),l.render(u,Tl)}};function Fg(s){let t=[],e=[],n=[],i=s,r=s-Os+1+au.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Os?l=au[a-s+Os-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,p=2,m=1,_=new Float32Array(g*x*f),v=new Float32Array(p*x*f),b=new Float32Array(m*x*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,k=T>2?0:-1,y=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];_.set(y,g*x*T),v.set(d,p*x*T);let E=[T,T,T,T,T,T];b.set(E,m*x*T)}let C=new le;C.setAttribute("position",new we(_,g)),C.setAttribute("uv",new we(v,p)),C.setAttribute("faceIndex",new we(b,m)),t.push(C),i>Os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(s,t,e){let n=new qe(s,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ya(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Og(s,t,e){let n=new Float32Array(rs),i=new D(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function hu(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function uu(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function Bg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===kl||l===Nl,h=l===Ws||l===Xs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ga(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ga(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vg(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let p=0,m=g.length;p<m;p++)t.update(g[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,b=_.length;v<b;v+=3){let C=_[v+0],T=_[v+1],A=_[v+2];d.push(C,T,T,A,A,C)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let C=v+0,T=v+1,A=v+2;d.push(C,T,T,A,A,C)}}else return;let p=new(td(d)?Ba:Oa)(d,1);p.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Gg(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,x){s.drawElements(r,x,o,f*l),e.update(x,r,1)}function u(f,x,g){if(g===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,x,o,f*l,g),e.update(x,r,g)}function d(f,x,g){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<g;m++)this.render(f[m]/l,x[m]);else{p.multiDrawElementsWEBGL(r,x,0,o,f,0,g);let m=0;for(let _=0;_<g;_++)m+=x[_];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Wg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xg(s,t){return s[0]-t[0]}function qg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Yg(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new He,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==x){let L=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let _=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],k=0;_===!0&&(k=1),v===!0&&(k=2),b===!0&&(k=3);let y=h.attributes.position.count*k,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let F=new Float32Array(y*E*4*x),H=new Fa(F,y,E,x);H.type=Li,H.needsUpdate=!0;let K=k*4;for(let O=0;O<x;O++){let M=C[O],I=T[O],z=A[O],N=y*E*4*O;for(let $=0;$<M.count;$++){let V=$*K;_===!0&&(a.fromBufferAttribute(M,$),F[N+V+0]=a.x,F[N+V+1]=a.y,F[N+V+2]=a.z,F[N+V+3]=0),v===!0&&(a.fromBufferAttribute(I,$),F[N+V+4]=a.x,F[N+V+5]=a.y,F[N+V+6]=a.z,F[N+V+7]=0),b===!0&&(a.fromBufferAttribute(z,$),F[N+V+8]=a.x,F[N+V+9]=a.y,F[N+V+10]=a.z,F[N+V+11]=z.itemSize===4?a.w:1)}}g={count:x,texture:H,size:new xt(y,E)},r.set(h,g),h.addEventListener("dispose",L)}let p=0;for(let _=0;_<d.length;_++)p+=d[_];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",m),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let v=0;v<f;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<f;v++){let b=x[v];b[0]=v,b[1]=d[v]}x.sort(qg);for(let v=0;v<8;v++)v<f&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Xg);let g=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let b=o[v],C=b[0],T=b[1];C!==Number.MAX_SAFE_INTEGER&&T?(g&&h.getAttribute("morphTarget"+v)!==g[C]&&h.setAttribute("morphTarget"+v,g[C]),p&&h.getAttribute("morphNormal"+v)!==p[C]&&h.setAttribute("morphNormal"+v,p[C]),i[v]=T,m+=T):(g&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function $g(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Wa=class extends yn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:os,h!==os&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===os&&(n=Ii),n===void 0&&h===qs&&(n=as),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rd=new yn,ad=new Wa(1,1);ad.compareFunction=Ju;var od=new Fa,ld=new Vl,cd=new Va,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function ir(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=du[i];if(r===void 0&&(r=new Float32Array(i),du[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function no(s,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Qg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;gu.set(n),s.uniformMatrix2fv(this.addr,!1,gu),Ne(e,n)}}function tx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;mu.set(n),s.uniformMatrix3fv(this.addr,!1,mu),Ne(e,n)}}function ex(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,n))return;pu.set(n),s.uniformMatrix4fv(this.addr,!1,pu),Ne(e,n)}}function nx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function ax(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function hx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ad:rd;e.setTexture2D(t||r,i)}function ux(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ld,i)}function dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||cd,i)}function fx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||od,i)}function px(s){switch(s){case 5126:return jg;case 35664:return Kg;case 35665:return Zg;case 35666:return Jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}function mx(s,t){s.uniform1fv(this.addr,t)}function gx(s,t){let e=ir(t,this.size,2);s.uniform2fv(this.addr,e)}function xx(s,t){let e=ir(t,this.size,3);s.uniform3fv(this.addr,e)}function vx(s,t){let e=ir(t,this.size,4);s.uniform4fv(this.addr,e)}function _x(s,t){let e=ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function yx(s,t){let e=ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function bx(s,t){let e=ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mx(s,t){s.uniform1iv(this.addr,t)}function Sx(s,t){s.uniform2iv(this.addr,t)}function Ex(s,t){s.uniform3iv(this.addr,t)}function wx(s,t){s.uniform4iv(this.addr,t)}function Tx(s,t){s.uniform1uiv(this.addr,t)}function Ax(s,t){s.uniform2uiv(this.addr,t)}function Rx(s,t){s.uniform3uiv(this.addr,t)}function Cx(s,t){s.uniform4uiv(this.addr,t)}function Px(s,t,e){let n=this.cache,i=t.length,r=no(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||rd,r[a])}function Ix(s,t,e){let n=this.cache,i=t.length,r=no(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ld,r[a])}function Lx(s,t,e){let n=this.cache,i=t.length,r=no(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||cd,r[a])}function Dx(s,t,e){let n=this.cache,i=t.length,r=no(e,i);ke(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||od,r[a])}function Ux(s){switch(s){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return _x;case 35675:return yx;case 35676:return bx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=px(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function xu(s,t){s.seq.push(t),s.map[t.id]=t}function kx(s,t,e){let n=s.name,i=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),a=Pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){xu(e,c===void 0?new Xl(o,s,t):new ql(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Yl(o),xu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);kx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function vu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Nx=37297,zx=0;function Fx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ox(s){let t=se.getPrimaries(se.workingColorSpace),e=se.getPrimaries(s),n;switch(t===e?n="":t===Ia&&e===Pa?n="LinearDisplayP3ToLinearSRGB":t===Pa&&e===Ia&&(n="LinearSRGBToLinearDisplayP3"),s){case gi:case eo:return[n,"LinearTransferOETF"];case Ue:case wc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function _u(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Fx(s.getShaderSource(t),a)}else return i}function Bx(s,t){let e=Ox(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Hx(s,t){let e;switch(t){case yc:e="Linear";break;case bc:e="Reinhard";break;case Mc:e="OptimizedCineon";break;case Fr:e="ACESFilmic";break;case Sc:e="AgX";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Vx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bs).join(`
`)}function Gx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Bs).join(`
`)}function Wx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Bs(s){return s!==""}function yu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(s){return s.replace(qx,$x)}var Yx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $x(s,t){let e=Wt[t];if(e===void 0){let n=Yx.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}var jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(s){return s.replace(jx,Kx)}function Kx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Su(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Jx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case to:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Xs&&(t="ENVMAP_MODE_REFRACTION"),t}function tv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ou:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function ev(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zx(e),c=Jx(e),h=Qx(e),u=tv(e),d=ev(e),f=e.isWebGL2?"":Vx(e),x=Gx(e),g=Wx(r),p=i.createProgram(),m,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),_.length>0&&(_+=`
`)):(m=[Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),_=[f,Su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ki?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),a=$l(a),a=yu(a,e),a=bu(a,e),o=$l(o),o=yu(o,e),o=bu(o,e),a=Mu(a),o=Mu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=v+m+a,C=v+_+o,T=vu(i,i.VERTEX_SHADER,b),A=vu(i,i.FRAGMENT_SHADER,C);i.attachShader(p,T),i.attachShader(p,A),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function k(H){if(s.debug.checkShaderErrors){let K=i.getProgramInfoLog(p).trim(),L=i.getShaderInfoLog(T).trim(),O=i.getShaderInfoLog(A).trim(),M=!0,I=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(M=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,T,A);else{let z=_u(i,T,"vertex"),N=_u(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+z+`
`+N)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(L===""||O==="")&&(I=!1);I&&(H.diagnostics={runnable:M,programLog:K,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:_}})}i.deleteShader(T),i.deleteShader(A),y=new Vs(i,p),E=Xx(i,p)}let y;this.getUniforms=function(){return y===void 0&&k(this),y};let E;this.getAttributes=function(){return E===void 0&&k(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(p,Nx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=A,this}var iv=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(s,t,e,n,i,r,a){let o=new Lr,l=new jl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,E,F,H,K){let L=H.fog,O=K.geometry,M=y.isMeshStandardMaterial?H.environment:null,I=(y.isMeshStandardMaterial?e:t).get(y.envMap||M),z=I&&I.mapping===to?I.image.height:null,N=x[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,V=$!==void 0?$.length:0,Z=0;O.morphAttributes.position!==void 0&&(Z=1),O.morphAttributes.normal!==void 0&&(Z=2),O.morphAttributes.color!==void 0&&(Z=3);let G,Q,lt,bt;if(N){let rn=jn[N];G=rn.vertexShader,Q=rn.fragmentShader}else G=y.vertexShader,Q=y.fragmentShader,l.update(y),lt=l.getVertexShaderID(y),bt=l.getFragmentShaderID(y);let gt=s.getRenderTarget(),At=K.isInstancedMesh===!0,Nt=K.isBatchedMesh===!0,Dt=!!y.map,ne=!!y.matcap,W=!!I,sn=!!y.aoMap,Rt=!!y.lightMap,Ft=!!y.bumpMap,St=!!y.normalMap,ye=!!y.displacementMap,Xt=!!y.emissiveMap,P=!!y.metalnessMap,S=!!y.roughnessMap,q=y.anisotropy>0,rt=y.clearcoat>0,st=y.iridescence>0,at=y.sheen>0,Et=y.transmission>0,pt=q&&!!y.anisotropyMap,_t=rt&&!!y.clearcoatMap,Lt=rt&&!!y.clearcoatNormalMap,qt=rt&&!!y.clearcoatRoughnessMap,nt=st&&!!y.iridescenceMap,oe=st&&!!y.iridescenceThicknessMap,Jt=at&&!!y.sheenColorMap,zt=at&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,yt=!!y.specularColorMap,Gt=!!y.specularIntensityMap,ae=Et&&!!y.transmissionMap,Se=Et&&!!y.thicknessMap,jt=!!y.gradientMap,ct=!!y.alphaMap,U=y.alphaTest>0,dt=!!y.alphaHash,ft=!!y.extensions,Ut=!!O.attributes.uv1,Ct=!!O.attributes.uv2,ue=!!O.attributes.uv3,de=ki;return y.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(de=s.toneMapping),{isWebGL2:h,shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:Q,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Nt,instancing:At,instancingColor:At&&K.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:gi,map:Dt,matcap:ne,envMap:W,envMapMode:W&&I.mapping,envMapCubeUVHeight:z,aoMap:sn,lightMap:Rt,bumpMap:Ft,normalMap:St,displacementMap:d&&ye,emissiveMap:Xt,normalMapObjectSpace:St&&y.normalMapType===op,normalMapTangentSpace:St&&y.normalMapType===ju,metalnessMap:P,roughnessMap:S,anisotropy:q,anisotropyMap:pt,clearcoat:rt,clearcoatMap:_t,clearcoatNormalMap:Lt,clearcoatRoughnessMap:qt,iridescence:st,iridescenceMap:nt,iridescenceThicknessMap:oe,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:zt,specularMap:Tt,specularColorMap:yt,specularIntensityMap:Gt,transmission:Et,transmissionMap:ae,thicknessMap:Se,gradientMap:jt,opaque:y.transparent===!1&&y.blending===Ui,alphaMap:ct,alphaTest:U,alphaHash:dt,combine:y.combine,mapUv:Dt&&g(y.map.channel),aoMapUv:sn&&g(y.aoMap.channel),lightMapUv:Rt&&g(y.lightMap.channel),bumpMapUv:Ft&&g(y.bumpMap.channel),normalMapUv:St&&g(y.normalMap.channel),displacementMapUv:ye&&g(y.displacementMap.channel),emissiveMapUv:Xt&&g(y.emissiveMap.channel),metalnessMapUv:P&&g(y.metalnessMap.channel),roughnessMapUv:S&&g(y.roughnessMap.channel),anisotropyMapUv:pt&&g(y.anisotropyMap.channel),clearcoatMapUv:_t&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(y.sheenRoughnessMap.channel),specularMapUv:Tt&&g(y.specularMap.channel),specularColorMapUv:yt&&g(y.specularColorMap.channel),specularIntensityMapUv:Gt&&g(y.specularIntensityMap.channel),transmissionMapUv:ae&&g(y.transmissionMap.channel),thicknessMapUv:Se&&g(y.thicknessMap.channel),alphaMapUv:ct&&g(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ut,vertexUv2s:Ct,vertexUv3s:ue,pointsUvs:K.isPoints===!0&&!!O.attributes.uv&&(Dt||ct),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:K.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Dt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ft&&y.extensions.derivatives===!0,extensionFragDepth:ft&&y.extensions.fragDepth===!0,extensionDrawBuffers:ft&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(_(E,y),v(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){let E=x[y.type],F;if(E){let H=jn[E];F=Oi.clone(H.uniforms)}else F=y.uniforms;return F}function C(y,E){let F;for(let H=0,K=c.length;H<K;H++){let L=c[H];if(L.cacheKey===E){F=L,++F.usedTimes;break}}return F===void 0&&(F=new nv(s,E,y,r),c.push(F)),F}function T(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:k}}function rv(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function av(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,x,g,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=p),t++,m}function o(u,d,f,x,g,p){let m=a(u,d,f,x,g,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,x,g,p){let m=a(u,d,f,x,g,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||av),n.length>1&&n.sort(d||Eu),i.length>1&&i.sort(d||Eu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function ov(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new wu,s.set(n,[a])):i>=r.length?(a=new wu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function lv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new it};break;case"SpotLight":e={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function cv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var hv=0;function uv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dv(s,t){let e=new lv,n=cv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let r=new D,a=new te,o=new te;function l(h,u){let d=0,f=0,x=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let g=0,p=0,m=0,_=0,v=0,b=0,C=0,T=0,A=0,k=0,y=0;h.sort(uv);let E=u===!0?Math.PI:1;for(let H=0,K=h.length;H<K;H++){let L=h[H],O=L.color,M=L.intensity,I=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*M*E,f+=O.g*M*E,x+=O.b*M*E;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],M);y++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let $=L.shadow,V=n.get(L);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=L.shadow.matrix,b++}i.directional[g]=N,g++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(O).multiplyScalar(M*E),N.distance=I,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[m]=N;let $=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,$.updateMatrices(L),L.castShadow&&k++),i.spotLightMatrix[m]=$.matrix,L.castShadow){let V=n.get(L);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,i.spotShadow[m]=V,i.spotShadowMap[m]=z,T++}m++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(O).multiplyScalar(M),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=N,_++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity*E),N.distance=L.distance,N.decay=L.decay,L.castShadow){let $=L.shadow,V=n.get(L);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=L.shadow.matrix,C++}i.point[p]=N,p++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(M*E),N.groundColor.copy(L.groundColor).multiplyScalar(M*E),i.hemi[v]=N,v++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=x;let F=i.hash;(F.directionalLength!==g||F.pointLength!==p||F.spotLength!==m||F.rectAreaLength!==_||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==C||F.numSpotShadows!==T||F.numSpotMaps!==A||F.numLightProbes!==y)&&(i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=T+A-k,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=y,F.directionalLength=g,F.pointLength=p,F.spotLength=m,F.rectAreaLength=_,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=C,F.numSpotShadows=T,F.numSpotMaps=A,F.numLightProbes=y,i.version=hv++)}function c(h,u){let d=0,f=0,x=0,g=0,p=0,m=u.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let b=h[_];if(b.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),d++}else if(b.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let C=i.rectArea[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function Tu(s,t){let e=new dv(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fv(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Tu(s,t),e.set(r,[l])):a>=o.length?(l=new Tu(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var cs=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(s,t,e){let n=new Dr,i=new xt,r=new xt,a=new He,o=new cs({depthPacking:Br}),l=new Zl,c={},h=e.maxTextureSize,u={[Ni]:Je,[Je]:Ni,[Cn]:Cn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new le;x.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let m=this.type;this.render=function(T,A,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Kn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let K=m!==di&&this.type===di,L=m===di&&this.type!==di;for(let O=0,M=T.length;O<M;O++){let I=T[O],z=I.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let N=z.getFrameExtents();if(i.multiply(N),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/N.x),i.x=r.x*N.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/N.y),i.y=r.y*N.y,z.mapSize.y=r.y)),z.map===null||K===!0||L===!0){let V=this.type!==di?{minFilter:We,magFilter:We}:{};z.map!==null&&z.map.dispose(),z.map=new qe(i.x,i.y,V),z.map.texture.name=I.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let $=z.getViewportCount();for(let V=0;V<$;V++){let Z=z.getViewport(V);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),H.viewport(a),z.updateMatrices(I,V),n=z.getFrustum(),b(A,k,z.camera,I,this.type)}z.isPointLightShadow!==!0&&this.type===di&&_(z,k),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(y,E,F)};function _(T,A){let k=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new qe(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(A,null,k,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(A,null,k,f,g,null)}function v(T,A,k,y){let E=null,F=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)E=F;else if(E=k.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=E.uuid,K=A.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let O=L[K];O===void 0&&(O=E.clone(),L[K]=O,A.addEventListener("dispose",C)),E=O}if(E.visible=A.visible,E.wireframe=A.wireframe,y===di?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=s.properties.get(E);H.light=k}return E}function b(T,A,k,y,E){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===di)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);let K=t.update(T),L=T.material;if(Array.isArray(L)){let O=K.groups;for(let M=0,I=O.length;M<I;M++){let z=O[M],N=L[z.materialIndex];if(N&&N.visible){let $=v(T,N,y,E);T.onBeforeShadow(s,T,A,k,K,$,z),s.renderBufferDirect(k,null,K,$,T,z),T.onAfterShadow(s,T,A,k,K,$,z)}}}else if(L.visible){let O=v(T,L,y,E);T.onBeforeShadow(s,T,A,k,K,O,null),s.renderBufferDirect(k,null,K,O,T,null),T.onAfterShadow(s,T,A,k,K,O,null)}}let H=T.children;for(let K=0,L=H.length;K<L;K++)b(H[K],A,k,y,E)}function C(T){T.target.removeEventListener("dispose",C);for(let k in c){let y=c[k],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function xv(s,t,e){let n=e.isWebGL2;function i(){let U=!1,dt=new He,ft=null,Ut=new He(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!U&&(s.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){U=Ct},setClear:function(Ct,ue,de,Fe,rn){rn===!0&&(Ct*=Fe,ue*=Fe,de*=Fe),dt.set(Ct,ue,de,Fe),Ut.equals(dt)===!1&&(s.clearColor(Ct,ue,de,Fe),Ut.copy(dt))},reset:function(){U=!1,ft=null,Ut.set(-1,0,0,0)}}}function r(){let U=!1,dt=null,ft=null,Ut=null;return{setTest:function(Ct){Ct?Nt(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!U&&(s.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(ft!==Ct){switch(Ct){case Gf:s.depthFunc(s.NEVER);break;case Wf:s.depthFunc(s.ALWAYS);break;case Xf:s.depthFunc(s.LESS);break;case Ta:s.depthFunc(s.LEQUAL);break;case qf:s.depthFunc(s.EQUAL);break;case Yf:s.depthFunc(s.GEQUAL);break;case _c:s.depthFunc(s.GREATER);break;case $f:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Ut!==Ct&&(s.clearDepth(Ct),Ut=Ct)},reset:function(){U=!1,dt=null,ft=null,Ut=null}}}function a(){let U=!1,dt=null,ft=null,Ut=null,Ct=null,ue=null,de=null,Fe=null,rn=null;return{setTest:function(fe){U||(fe?Nt(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!U&&(s.stencilMask(fe),dt=fe)},setFunc:function(fe,an,Yn){(ft!==fe||Ut!==an||Ct!==Yn)&&(s.stencilFunc(fe,an,Yn),ft=fe,Ut=an,Ct=Yn)},setOp:function(fe,an,Yn){(ue!==fe||de!==an||Fe!==Yn)&&(s.stencilOp(fe,an,Yn),ue=fe,de=an,Fe=Yn)},setLocked:function(fe){U=fe},setClear:function(fe){rn!==fe&&(s.clearStencil(fe),rn=fe)},reset:function(){U=!1,dt=null,ft=null,Ut=null,Ct=null,ue=null,de=null,Fe=null,rn=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,b=null,C=null,T=null,A=null,k=null,y=new it(0,0,0),E=0,F=!1,H=null,K=null,L=null,O=null,M=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,N=0,$=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec($)[1]),z=N>=1):$.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=N>=2);let V=null,Z={},G=s.getParameter(s.SCISSOR_BOX),Q=s.getParameter(s.VIEWPORT),lt=new He().fromArray(G),bt=new He().fromArray(Q);function gt(U,dt,ft,Ut){let Ct=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<ft;de++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(dt,0,s.RGBA,1,1,Ut,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(dt+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return ue}let At={};At[s.TEXTURE_2D]=gt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(At[s.TEXTURE_2D_ARRAY]=gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Nt(s.DEPTH_TEST),l.setFunc(Ta),Xt(!1),P(oh),Nt(s.CULL_FACE),St(Kn);function Nt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function Dt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function ne(U,dt){return f[U]!==dt?(s.bindFramebuffer(U,dt),f[U]=dt,n&&(U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=dt),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=dt)),!0):!1}function W(U,dt){let ft=g,Ut=!1;if(U)if(ft=x.get(dt),ft===void 0&&(ft=[],x.set(dt,ft)),U.isWebGLMultipleRenderTargets){let Ct=U.texture;if(ft.length!==Ct.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,de=Ct.length;ue<de;ue++)ft[ue]=s.COLOR_ATTACHMENT0+ue;ft.length=Ct.length,Ut=!0}}else ft[0]!==s.COLOR_ATTACHMENT0&&(ft[0]=s.COLOR_ATTACHMENT0,Ut=!0);else ft[0]!==s.BACK&&(ft[0]=s.BACK,Ut=!0);Ut&&(e.isWebGL2?s.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function sn(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let Rt={[ss]:s.FUNC_ADD,[Rf]:s.FUNC_SUBTRACT,[Cf]:s.FUNC_REVERSE_SUBTRACT};if(n)Rt[hh]=s.MIN,Rt[uh]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Rt[hh]=U.MIN_EXT,Rt[uh]=U.MAX_EXT)}let Ft={[Pf]:s.ZERO,[If]:s.ONE,[Lf]:s.SRC_COLOR,[Dl]:s.SRC_ALPHA,[Ff]:s.SRC_ALPHA_SATURATE,[Nf]:s.DST_COLOR,[Uf]:s.DST_ALPHA,[Df]:s.ONE_MINUS_SRC_COLOR,[Ul]:s.ONE_MINUS_SRC_ALPHA,[zf]:s.ONE_MINUS_DST_COLOR,[kf]:s.ONE_MINUS_DST_ALPHA,[Of]:s.CONSTANT_COLOR,[Bf]:s.ONE_MINUS_CONSTANT_COLOR,[Hf]:s.CONSTANT_ALPHA,[Vf]:s.ONE_MINUS_CONSTANT_ALPHA};function St(U,dt,ft,Ut,Ct,ue,de,Fe,rn,fe){if(U===Kn){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(Nt(s.BLEND),m=!0),U!==Af){if(U!==_||fe!==F){if((v!==ss||T!==ss)&&(s.blendEquation(s.FUNC_ADD),v=ss,T=ss),fe)switch(U){case Ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFunc(s.ONE,s.ONE);break;case lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ch:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,C=null,A=null,k=null,y.set(0,0,0),E=0,_=U,F=fe}return}Ct=Ct||dt,ue=ue||ft,de=de||Ut,(dt!==v||Ct!==T)&&(s.blendEquationSeparate(Rt[dt],Rt[Ct]),v=dt,T=Ct),(ft!==b||Ut!==C||ue!==A||de!==k)&&(s.blendFuncSeparate(Ft[ft],Ft[Ut],Ft[ue],Ft[de]),b=ft,C=Ut,A=ue,k=de),(Fe.equals(y)===!1||rn!==E)&&(s.blendColor(Fe.r,Fe.g,Fe.b,rn),y.copy(Fe),E=rn),_=U,F=!1}function ye(U,dt){U.side===Cn?Dt(s.CULL_FACE):Nt(s.CULL_FACE);let ft=U.side===Je;dt&&(ft=!ft),Xt(ft),U.blending===Ui&&U.transparent===!1?St(Kn):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Ut=U.stencilWrite;c.setTest(Ut),Ut&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Nt(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(U){H!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),H=U)}function P(U){U!==wf?(Nt(s.CULL_FACE),U!==K&&(U===oh?s.cullFace(s.BACK):U===Tf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),K=U}function S(U){U!==L&&(z&&s.lineWidth(U),L=U)}function q(U,dt,ft){U?(Nt(s.POLYGON_OFFSET_FILL),(O!==dt||M!==ft)&&(s.polygonOffset(dt,ft),O=dt,M=ft)):Dt(s.POLYGON_OFFSET_FILL)}function rt(U){U?Nt(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function st(U){U===void 0&&(U=s.TEXTURE0+I-1),V!==U&&(s.activeTexture(U),V=U)}function at(U,dt,ft){ft===void 0&&(V===null?ft=s.TEXTURE0+I-1:ft=V);let Ut=Z[ft];Ut===void 0&&(Ut={type:void 0,texture:void 0},Z[ft]=Ut),(Ut.type!==U||Ut.texture!==dt)&&(V!==ft&&(s.activeTexture(ft),V=ft),s.bindTexture(U,dt||At[U]),Ut.type=U,Ut.texture=dt)}function Et(){let U=Z[V];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){lt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function ae(U){bt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),bt.copy(U))}function Se(U,dt){let ft=u.get(dt);ft===void 0&&(ft=new WeakMap,u.set(dt,ft));let Ut=ft.get(U);Ut===void 0&&(Ut=s.getUniformBlockIndex(dt,U.name),ft.set(U,Ut))}function jt(U,dt){let Ut=u.get(dt).get(U);h.get(dt)!==Ut&&(s.uniformBlockBinding(dt,Ut,U.__bindingPointIndex),h.set(dt,Ut))}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},V=null,Z={},f={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,b=null,C=null,T=null,A=null,k=null,y=new it(0,0,0),E=0,F=!1,H=null,K=null,L=null,O=null,M=null,lt.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Nt,disable:Dt,bindFramebuffer:ne,drawBuffers:W,useProgram:sn,setBlending:St,setMaterial:ye,setFlipSided:Xt,setCullFace:P,setLineWidth:S,setPolygonOffset:q,setScissorTest:rt,activeTexture:st,bindTexture:at,unbindTexture:Et,compressedTexImage2D:pt,compressedTexImage3D:_t,texImage2D:Tt,texImage3D:yt,updateUBOMapping:Se,uniformBlockBinding:jt,texStorage2D:Jt,texStorage3D:zt,texSubImage2D:Lt,texSubImage3D:qt,compressedTexSubImage2D:nt,compressedTexSubImage3D:oe,scissor:Gt,viewport:ae,reset:ct}}function vv(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return f?new OffscreenCanvas(P,S):ka("canvas")}function g(P,S,q,rt){let st=1;if((P.width>rt||P.height>rt)&&(st=rt/Math.max(P.width,P.height)),st<1||S===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let at=S?Ua:Math.floor,Et=at(st*P.width),pt=at(st*P.height);u===void 0&&(u=x(Et,pt));let _t=q?x(Et,pt):u;return _t.width=Et,_t.height=pt,_t.getContext("2d").drawImage(P,0,0,Et,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Et+"x"+pt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function p(P){return Bl(P.width)&&Bl(P.height)}function m(P){return o?!1:P.wrapS!==_n||P.wrapT!==_n||P.minFilter!==We&&P.minFilter!==Xe}function _(P,S){return P.generateMipmaps&&S&&P.minFilter!==We&&P.minFilter!==Xe}function v(P){s.generateMipmap(P)}function b(P,S,q,rt,st=!1){if(o===!1)return S;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=S;if(S===s.RED&&(q===s.FLOAT&&(at=s.R32F),q===s.HALF_FLOAT&&(at=s.R16F),q===s.UNSIGNED_BYTE&&(at=s.R8)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(at=s.R8UI),q===s.UNSIGNED_SHORT&&(at=s.R16UI),q===s.UNSIGNED_INT&&(at=s.R32UI),q===s.BYTE&&(at=s.R8I),q===s.SHORT&&(at=s.R16I),q===s.INT&&(at=s.R32I)),S===s.RG&&(q===s.FLOAT&&(at=s.RG32F),q===s.HALF_FLOAT&&(at=s.RG16F),q===s.UNSIGNED_BYTE&&(at=s.RG8)),S===s.RGBA){let Et=st?Ca:se.getTransfer(rt);q===s.FLOAT&&(at=s.RGBA32F),q===s.HALF_FLOAT&&(at=s.RGBA16F),q===s.UNSIGNED_BYTE&&(at=Et===ce?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function C(P,S,q){return _(P,q)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){return P===We||P===dh||P===nl?s.NEAREST:s.LINEAR}function A(P){let S=P.target;S.removeEventListener("dispose",A),y(S),S.isVideoTexture&&h.delete(S)}function k(P){let S=P.target;S.removeEventListener("dispose",k),F(S)}function y(P){let S=n.get(P);if(S.__webglInit===void 0)return;let q=P.source,rt=d.get(q);if(rt){let st=rt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&E(P),Object.keys(rt).length===0&&d.delete(q)}n.remove(P)}function E(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let q=P.source,rt=d.get(q);delete rt[S.__cacheKey],a.memory.textures--}function F(P){let S=P.texture,q=n.get(P),rt=n.get(S);if(rt.__webglTexture!==void 0&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(q.__webglFramebuffer[st]))for(let at=0;at<q.__webglFramebuffer[st].length;at++)s.deleteFramebuffer(q.__webglFramebuffer[st][at]);else s.deleteFramebuffer(q.__webglFramebuffer[st]);q.__webglDepthbuffer&&s.deleteRenderbuffer(q.__webglDepthbuffer[st])}else{if(Array.isArray(q.__webglFramebuffer))for(let st=0;st<q.__webglFramebuffer.length;st++)s.deleteFramebuffer(q.__webglFramebuffer[st]);else s.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&s.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&s.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let st=0;st<q.__webglColorRenderbuffer.length;st++)q.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(q.__webglColorRenderbuffer[st]);q.__webglDepthRenderbuffer&&s.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let st=0,at=S.length;st<at;st++){let Et=n.get(S[st]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(S[st])}n.remove(S),n.remove(P)}let H=0;function K(){H=0}function L(){let P=H;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),H+=1,P}function O(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function M(P,S){let q=n.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,P,S);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function I(P,S){let q=n.get(P);if(P.version>0&&q.__version!==P.version){lt(q,P,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function z(P,S){let q=n.get(P);if(P.version>0&&q.__version!==P.version){lt(q,P,S);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function N(P,S){let q=n.get(P);if(P.version>0&&q.__version!==P.version){bt(q,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let $={[zl]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[Fl]:s.MIRRORED_REPEAT},V={[We]:s.NEAREST,[dh]:s.NEAREST_MIPMAP_NEAREST,[nl]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[Jf]:s.LINEAR_MIPMAP_NEAREST,[Pr]:s.LINEAR_MIPMAP_LINEAR},Z={[lp]:s.NEVER,[pp]:s.ALWAYS,[cp]:s.LESS,[Ju]:s.LEQUAL,[hp]:s.EQUAL,[fp]:s.GEQUAL,[up]:s.GREATER,[dp]:s.NOTEQUAL};function G(P,S,q){if(q?(s.texParameteri(P,s.TEXTURE_WRAP_S,$[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,V[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,V[S.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==_n||S.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,T(S.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,T(S.minFilter)),S.minFilter!==We&&S.minFilter!==Xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===We||S.minFilter!==nl&&S.minFilter!==Pr||S.type===Li&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===hn&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function Q(P,S){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));let rt=S.source,st=d.get(rt);st===void 0&&(st={},d.set(rt,st));let at=O(S);if(at!==P.__cacheKey){st[at]===void 0&&(st[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[at].usedTimes++;let Et=st[P.__cacheKey];Et!==void 0&&(st[P.__cacheKey].usedTimes--,Et.usedTimes===0&&E(S)),P.__cacheKey=at,P.__webglTexture=st[at].texture}return q}function lt(P,S,q){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);let st=Q(P,S),at=S.source;e.bindTexture(rt,P.__webglTexture,s.TEXTURE0+q);let Et=n.get(at);if(at.version!==Et.__version||st===!0){e.activeTexture(s.TEXTURE0+q);let pt=se.getPrimaries(se.workingColorSpace),_t=S.colorSpace===Pn?null:se.getPrimaries(S.colorSpace),Lt=S.colorSpace===Pn||pt===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let qt=m(S)&&p(S.image)===!1,nt=g(S.image,qt,!1,i.maxTextureSize);nt=Xt(S,nt);let oe=p(nt)||o,Jt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),Tt=b(S.internalFormat,Jt,zt,S.colorSpace,S.isVideoTexture);G(rt,S,oe);let yt,Gt=S.mipmaps,ae=o&&S.isVideoTexture!==!0&&Tt!==Yu,Se=Et.__version===void 0||st===!0,jt=C(S,nt,oe);if(S.isDepthTexture)Tt=s.DEPTH_COMPONENT,o?S.type===Li?Tt=s.DEPTH_COMPONENT32F:S.type===Ii?Tt=s.DEPTH_COMPONENT24:S.type===as?Tt=s.DEPTH24_STENCIL8:Tt=s.DEPTH_COMPONENT16:S.type===Li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===os&&Tt===s.DEPTH_COMPONENT&&S.type!==Ec&&S.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ii,zt=r.convert(S.type)),S.format===qs&&Tt===s.DEPTH_COMPONENT&&(Tt=s.DEPTH_STENCIL,S.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=as,zt=r.convert(S.type))),Se&&(ae?e.texStorage2D(s.TEXTURE_2D,1,Tt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,Tt,nt.width,nt.height,0,Jt,zt,null));else if(S.isDataTexture)if(Gt.length>0&&oe){ae&&Se&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let ct=0,U=Gt.length;ct<U;ct++)yt=Gt[ct],ae?e.texSubImage2D(s.TEXTURE_2D,ct,0,0,yt.width,yt.height,Jt,zt,yt.data):e.texImage2D(s.TEXTURE_2D,ct,Tt,yt.width,yt.height,0,Jt,zt,yt.data);S.generateMipmaps=!1}else ae?(Se&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,Jt,zt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,Tt,nt.width,nt.height,0,Jt,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Tt,Gt[0].width,Gt[0].height,nt.depth);for(let ct=0,U=Gt.length;ct<U;ct++)yt=Gt[ct],S.format!==zn?Jt!==null?ae?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,nt.depth,Jt,yt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,Tt,yt.width,yt.height,nt.depth,0,yt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,nt.depth,Jt,zt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,Tt,yt.width,yt.height,nt.depth,0,Jt,zt,yt.data)}else{ae&&Se&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let ct=0,U=Gt.length;ct<U;ct++)yt=Gt[ct],S.format!==zn?Jt!==null?ae?e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,yt.width,yt.height,Jt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,Tt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage2D(s.TEXTURE_2D,ct,0,0,yt.width,yt.height,Jt,zt,yt.data):e.texImage2D(s.TEXTURE_2D,ct,Tt,yt.width,yt.height,0,Jt,zt,yt.data)}else if(S.isDataArrayTexture)ae?(Se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Tt,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isData3DTexture)ae?(Se&&e.texStorage3D(s.TEXTURE_3D,jt,Tt,nt.width,nt.height,nt.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Jt,zt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,nt.width,nt.height,nt.depth,0,Jt,zt,nt.data);else if(S.isFramebufferTexture){if(Se)if(ae)e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height);else{let ct=nt.width,U=nt.height;for(let dt=0;dt<jt;dt++)e.texImage2D(s.TEXTURE_2D,dt,Tt,ct,U,0,Jt,zt,null),ct>>=1,U>>=1}}else if(Gt.length>0&&oe){ae&&Se&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,Gt[0].width,Gt[0].height);for(let ct=0,U=Gt.length;ct<U;ct++)yt=Gt[ct],ae?e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Jt,zt,yt):e.texImage2D(s.TEXTURE_2D,ct,Tt,Jt,zt,yt);S.generateMipmaps=!1}else ae?(Se&&e.texStorage2D(s.TEXTURE_2D,jt,Tt,nt.width,nt.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Jt,zt,nt)):e.texImage2D(s.TEXTURE_2D,0,Tt,Jt,zt,nt);_(S,oe)&&v(rt),Et.__version=at.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function bt(P,S,q){if(S.image.length!==6)return;let rt=Q(P,S),st=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let at=n.get(st);if(st.version!==at.__version||rt===!0){e.activeTexture(s.TEXTURE0+q);let Et=se.getPrimaries(se.workingColorSpace),pt=S.colorSpace===Pn?null:se.getPrimaries(S.colorSpace),_t=S.colorSpace===Pn||Et===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,qt=S.image[0]&&S.image[0].isDataTexture,nt=[];for(let ct=0;ct<6;ct++)!Lt&&!qt?nt[ct]=g(S.image[ct],!1,!0,i.maxCubemapSize):nt[ct]=qt?S.image[ct].image:S.image[ct],nt[ct]=Xt(S,nt[ct]);let oe=nt[0],Jt=p(oe)||o,zt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),yt=b(S.internalFormat,zt,Tt,S.colorSpace),Gt=o&&S.isVideoTexture!==!0,ae=at.__version===void 0||rt===!0,Se=C(S,oe,Jt);G(s.TEXTURE_CUBE_MAP,S,Jt);let jt;if(Lt){Gt&&ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Se,yt,oe.width,oe.height);for(let ct=0;ct<6;ct++){jt=nt[ct].mipmaps;for(let U=0;U<jt.length;U++){let dt=jt[U];S.format!==zn?zt!==null?Gt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U,0,0,dt.width,dt.height,zt,dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U,yt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U,0,0,dt.width,dt.height,zt,Tt,dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U,yt,dt.width,dt.height,0,zt,Tt,dt.data)}}}else{jt=S.mipmaps,Gt&&ae&&(jt.length>0&&Se++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Se,yt,nt[0].width,nt[0].height));for(let ct=0;ct<6;ct++)if(qt){Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,nt[ct].width,nt[ct].height,zt,Tt,nt[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,yt,nt[ct].width,nt[ct].height,0,zt,Tt,nt[ct].data);for(let U=0;U<jt.length;U++){let ft=jt[U].image[ct].image;Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U+1,0,0,ft.width,ft.height,zt,Tt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U+1,yt,ft.width,ft.height,0,zt,Tt,ft.data)}}else{Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,zt,Tt,nt[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,yt,zt,Tt,nt[ct]);for(let U=0;U<jt.length;U++){let dt=jt[U];Gt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U+1,0,0,zt,Tt,dt.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,U+1,yt,zt,Tt,dt.image[ct])}}}_(S,Jt)&&v(s.TEXTURE_CUBE_MAP),at.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function gt(P,S,q,rt,st,at){let Et=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),_t=b(q.internalFormat,Et,pt,q.colorSpace);if(!n.get(S).__hasExternalTextures){let qt=Math.max(1,S.width>>at),nt=Math.max(1,S.height>>at);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,at,_t,qt,nt,S.depth,0,Et,pt,null):e.texImage2D(st,at,_t,qt,nt,0,Et,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),St(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,st,n.get(q).__webglTexture,0,Ft(S)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,st,n.get(q).__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(P,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer&&!S.stencilBuffer){let rt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(q||St(S)){let st=S.depthTexture;st&&st.isDepthTexture&&(st.type===Li?rt=s.DEPTH_COMPONENT32F:st.type===Ii&&(rt=s.DEPTH_COMPONENT24));let at=Ft(S);St(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,rt,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,at,rt,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(S.depthBuffer&&S.stencilBuffer){let rt=Ft(S);q&&St(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):St(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{let rt=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let st=0;st<rt.length;st++){let at=rt[st],Et=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),_t=b(at.internalFormat,Et,pt,at.colorSpace),Lt=Ft(S);q&&St(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,_t,S.width,S.height):St(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,_t,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,_t,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),M(S.depthTexture,0);let rt=n.get(S.depthTexture).__webglTexture,st=Ft(S);if(S.depthTexture.format===os)St(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(S.depthTexture.format===qs)St(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Dt(P){let S=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,P)}else if(q){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]=s.createRenderbuffer(),At(S.__webglDepthbuffer[rt],P,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),At(S.__webglDepthbuffer,P,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,S,q){let rt=n.get(P);S!==void 0&&gt(rt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Dt(P)}function W(P){let S=P.texture,q=n.get(P),rt=n.get(S);P.addEventListener("dispose",k),P.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,a.memory.textures++);let st=P.isWebGLCubeRenderTarget===!0,at=P.isWebGLMultipleRenderTargets===!0,Et=p(P)||o;if(st){q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[pt]=[];for(let _t=0;_t<S.mipmaps.length;_t++)q.__webglFramebuffer[pt][_t]=s.createFramebuffer()}else q.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)q.__webglFramebuffer[pt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(at)if(i.drawBuffers){let pt=P.texture;for(let _t=0,Lt=pt.length;_t<Lt;_t++){let qt=n.get(pt[_t]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&St(P)===!1){let pt=at?S:[S];q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<pt.length;_t++){let Lt=pt[_t];q.__webglColorRenderbuffer[_t]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let qt=r.convert(Lt.format,Lt.colorSpace),nt=r.convert(Lt.type),oe=b(Lt.internalFormat,qt,nt,Lt.colorSpace,P.isXRRenderTarget===!0),Jt=Ft(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,oe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),At(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),G(s.TEXTURE_CUBE_MAP,S,Et);for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)gt(q.__webglFramebuffer[pt][_t],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else gt(q.__webglFramebuffer[pt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(S,Et)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let pt=P.texture;for(let _t=0,Lt=pt.length;_t<Lt;_t++){let qt=pt[_t],nt=n.get(qt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),G(s.TEXTURE_2D,qt,Et),gt(q.__webglFramebuffer,P,qt,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,0),_(qt,Et)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?pt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,rt.__webglTexture),G(pt,S,Et),o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)gt(q.__webglFramebuffer[_t],P,S,s.COLOR_ATTACHMENT0,pt,_t);else gt(q.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,pt,0);_(S,Et)&&v(pt),e.unbindTexture()}P.depthBuffer&&Dt(P)}function sn(P){let S=p(P)||o,q=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let rt=0,st=q.length;rt<st;rt++){let at=q[rt];if(_(at,S)){let Et=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,pt=n.get(at).__webglTexture;e.bindTexture(Et,pt),v(Et),e.unbindTexture()}}}function Rt(P){if(o&&P.samples>0&&St(P)===!1){let S=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],q=P.width,rt=P.height,st=s.COLOR_BUFFER_BIT,at=[],Et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(P),_t=P.isWebGLMultipleRenderTargets===!0;if(_t)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){at.push(s.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&at.push(Et);let qt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(qt===!1&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),_t&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]),qt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Et]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Et])),_t){let nt=n.get(S[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,q,rt,0,0,q,rt,st,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_t)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]);let qt=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function Ft(P){return Math.min(i.maxSamples,P.samples)}function St(P){let S=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Xt(P,S){let q=P.colorSpace,rt=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Ol||q!==gi&&q!==Pn&&(se.getTransfer(q)===ce?o===!1?t.has("EXT_sRGB")===!0&&rt===zn?(P.format=Ol,P.minFilter=Xe,P.generateMipmaps=!1):S=Na.sRGBToLinear(S):(rt!==zn||st!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}this.allocateTextureUnit=L,this.resetTextureUnits=K,this.setTexture2D=M,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=ne,this.setupRenderTarget=W,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=St}function _v(s,t,e){let n=e.isWebGL2;function i(r,a=Pn){let o,l=se.getTransfer(a);if(r===Zn)return s.UNSIGNED_BYTE;if(r===Vu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Gu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Qf)return s.BYTE;if(r===tp)return s.SHORT;if(r===Ec)return s.UNSIGNED_SHORT;if(r===Hu)return s.INT;if(r===Ii)return s.UNSIGNED_INT;if(r===Li)return s.FLOAT;if(r===hn)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ep)return s.ALPHA;if(r===zn)return s.RGBA;if(r===np)return s.LUMINANCE;if(r===ip)return s.LUMINANCE_ALPHA;if(r===os)return s.DEPTH_COMPONENT;if(r===qs)return s.DEPTH_STENCIL;if(r===Ol)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Or)return s.RED;if(r===Wu)return s.RED_INTEGER;if(r===sp)return s.RG;if(r===Xu)return s.RG_INTEGER;if(r===qu)return s.RGBA_INTEGER;if(r===il||r===sl||r===rl||r===al)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===al)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fh||r===ph||r===mh||r===gh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ph)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===gh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===xh||r===vh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===xh)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===vh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_h||r===yh||r===bh||r===Mh||r===Sh||r===Eh||r===wh||r===Th||r===Ah||r===Rh||r===Ch||r===Ph||r===Ih||r===Lh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_h)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Eh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Th)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ah)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Rh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ch)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ph)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ih)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ol||r===Dh||r===Uh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ol)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Uh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rp||r===kh||r===Nh||r===zh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ol)return o.COMPRESSED_RED_RGTC1_EXT;if(r===kh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Jl=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Di=class extends ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},yv={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ql=class extends zi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=e.getContextAttributes(),p=null,m=null,_=[],v=[],b=new xt,C=null,T=new cn;T.layers.enable(1),T.viewport=new He;let A=new cn;A.layers.enable(2),A.viewport=new He;let k=[T,A],y=new Jl;y.layers.enable(1),y.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=_[G];return Q===void 0&&(Q=new Cr,_[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=_[G];return Q===void 0&&(Q=new Cr,_[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=_[G];return Q===void 0&&(Q=new Cr,_[G]=Q),Q.getHandSpace()};function H(G){let Q=v.indexOf(G.inputSource);if(Q===-1)return;let lt=_[Q];lt!==void 0&&(lt.update(G.inputSource,G.frame,c||a),lt.dispatchEvent({type:G.type,data:G.inputSource}))}function K(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",L);for(let G=0;G<_.length;G++){let Q=v[G];Q!==null&&(v[G]=null,_[G].disconnect(Q))}E=null,F=null,t.setRenderTarget(p),f=null,d=null,u=null,i=null,m=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",K),i.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Q={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new qe(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,lt=null,bt=null;g.depth&&(bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=g.stencil?qs:os,lt=g.stencil?as:Ii);let gt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new qe(d.textureWidth,d.textureHeight,{format:zn,type:Zn,depthTexture:new Wa(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let At=t.properties.get(m);At.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(G){for(let Q=0;Q<G.removed.length;Q++){let lt=G.removed[Q],bt=v.indexOf(lt);bt>=0&&(v[bt]=null,_[bt].disconnect(lt))}for(let Q=0;Q<G.added.length;Q++){let lt=G.added[Q],bt=v.indexOf(lt);if(bt===-1){for(let At=0;At<_.length;At++)if(At>=v.length){v.push(lt),bt=At;break}else if(v[At]===null){v[At]=lt,bt=At;break}if(bt===-1)break}let gt=_[bt];gt&&gt.connect(lt)}}let O=new D,M=new D;function I(G,Q,lt){O.setFromMatrixPosition(Q.matrixWorld),M.setFromMatrixPosition(lt.matrixWorld);let bt=O.distanceTo(M),gt=Q.projectionMatrix.elements,At=lt.projectionMatrix.elements,Nt=gt[14]/(gt[10]-1),Dt=gt[14]/(gt[10]+1),ne=(gt[9]+1)/gt[5],W=(gt[9]-1)/gt[5],sn=(gt[8]-1)/gt[0],Rt=(At[8]+1)/At[0],Ft=Nt*sn,St=Nt*Rt,ye=bt/(-sn+Rt),Xt=ye*-sn;Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Xt),G.translateZ(ye),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let P=Nt+ye,S=Dt+ye,q=Ft-Xt,rt=St+(bt-Xt),st=ne*Dt/S*P,at=W*Dt/S*P;G.projectionMatrix.makePerspective(q,rt,st,at,P,S),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function z(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;y.near=A.near=T.near=G.near,y.far=A.far=T.far=G.far,(E!==y.near||F!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,F=y.far);let Q=G.parent,lt=y.cameras;z(y,Q);for(let bt=0;bt<lt.length;bt++)z(lt[bt],Q);lt.length===2?I(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),N(G,y,Q)};function N(G,Q,lt){lt===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(lt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ir*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let $=null;function V(G,Q){if(h=Q.getViewerPose(c||a),x=Q,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let bt=!1;lt.length!==y.cameras.length&&(y.cameras.length=0,bt=!0);for(let gt=0;gt<lt.length;gt++){let At=lt[gt],Nt=null;if(f!==null)Nt=f.getViewport(At);else{let ne=u.getViewSubImage(d,At);Nt=ne.viewport,gt===0&&(t.setRenderTargetTextures(m,ne.colorTexture,d.ignoreDepthValues?void 0:ne.depthStencilTexture),t.setRenderTarget(m))}let Dt=k[gt];Dt===void 0&&(Dt=new cn,Dt.layers.enable(gt),Dt.viewport=new He,k[gt]=Dt),Dt.matrix.fromArray(At.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(At.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),gt===0&&(y.matrix.copy(Dt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),bt===!0&&y.cameras.push(Dt)}}for(let lt=0;lt<_.length;lt++){let bt=v[lt],gt=_[lt];bt!==null&&gt!==void 0&&gt.update(bt,Q,c||a)}$&&$(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let Z=new sd;Z.setAnimationLoop(V),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}};function bv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,id(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mv(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function c(_,v){let b=i[_.id];b===void 0&&(x(_),b=h(_),i[_.id]=b,_.addEventListener("dispose",p));let C=v.program;n.updateUBOMapping(_,C);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){let v=u();_.__bindingPointIndex=v;let b=s.createBuffer(),C=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,C,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],b=_.uniforms,C=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,A=b.length;T<A;T++){let k=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=k.length;y<E;y++){let F=k[y];if(f(F,T,y,C)===!0){let H=F.__offset,K=Array.isArray(F.value)?F.value:[F.value],L=0;for(let O=0;O<K.length;O++){let M=K[O],I=g(M);typeof M=="number"||typeof M=="boolean"?(F.__data[0]=M,s.bufferSubData(s.UNIFORM_BUFFER,H+L,F.__data)):M.isMatrix3?(F.__data[0]=M.elements[0],F.__data[1]=M.elements[1],F.__data[2]=M.elements[2],F.__data[3]=0,F.__data[4]=M.elements[3],F.__data[5]=M.elements[4],F.__data[6]=M.elements[5],F.__data[7]=0,F.__data[8]=M.elements[6],F.__data[9]=M.elements[7],F.__data[10]=M.elements[8],F.__data[11]=0):(M.toArray(F.__data,L),L+=I.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,b,C){let T=_.value,A=v+"_"+b;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{let k=C[A];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return C[A]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function x(_){let v=_.uniforms,b=0,C=16;for(let A=0,k=v.length;A<k;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,F=y.length;E<F;E++){let H=y[E],K=Array.isArray(H.value)?H.value:[H.value];for(let L=0,O=K.length;L<O;L++){let M=K[L],I=g(M),z=b%C;z!==0&&C-z<I.boundary&&(b+=C-z),H.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=I.storage}}}let T=b%C;return T>0&&(b+=C-T),_.__size=b,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Ur=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this._useLegacyLights=!1,this.toneMapping=ki,this.toneMappingExposure=1;let v=this,b=!1,C=0,T=0,A=null,k=-1,y=null,E=new He,F=new He,H=null,K=new it(0),L=0,O=e.width,M=e.height,I=1,z=null,N=null,$=new He(0,0,O,M),V=new He(0,0,O,M),Z=!1,G=new Dr,Q=!1,lt=!1,bt=null,gt=new te,At=new xt,Nt=new D,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return A===null?I:1}let W=n;function sn(w,B){for(let Y=0;Y<w.length;Y++){let j=w[Y],X=e.getContext(j,B);if(X!==null)return X}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",dt,!1),W===null){let B=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&B.shift(),W=sn(B,w),W===null)throw sn(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Rt,Ft,St,ye,Xt,P,S,q,rt,st,at,Et,pt,_t,Lt,qt,nt,oe,Jt,zt,Tt,yt,Gt,ae;function Se(){Rt=new Hg(W),Ft=new kg(W,Rt,t),Rt.init(Ft),yt=new _v(W,Rt,Ft),St=new xv(W,Rt,Ft),ye=new Wg(W),Xt=new rv,P=new vv(W,Rt,St,Xt,Ft,yt,ye),S=new zg(v),q=new Bg(v),rt=new Jp(W,Ft),Gt=new Dg(W,Rt,rt,Ft),st=new Vg(W,rt,ye,Gt),at=new $g(W,st,rt,ye),Jt=new Yg(W,Ft,P),qt=new Ng(Xt),Et=new sv(v,S,q,Rt,Ft,Gt,qt),pt=new bv(v,Xt),_t=new ov,Lt=new fv(Rt,Ft),oe=new Lg(v,S,q,St,at,d,l),nt=new gv(v,at,Ft),ae=new Mv(W,ye,Ft,St),zt=new Ug(W,Rt,ye,Ft),Tt=new Gg(W,Rt,ye,Ft),ye.programs=Et.programs,v.capabilities=Ft,v.extensions=Rt,v.properties=Xt,v.renderLists=_t,v.shadowMap=nt,v.state=St,v.info=ye}Se();let jt=new Ql(v,W);this.xr=jt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=Rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(w){w!==void 0&&(I=w,this.setSize(O,M,!1))},this.getSize=function(w){return w.set(O,M)},this.setSize=function(w,B,Y=!0){if(jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,M=B,e.width=Math.floor(w*I),e.height=Math.floor(B*I),Y===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(O*I,M*I).floor()},this.setDrawingBufferSize=function(w,B,Y){O=w,M=B,I=Y,e.width=Math.floor(w*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy($)},this.setViewport=function(w,B,Y,j){w.isVector4?$.set(w.x,w.y,w.z,w.w):$.set(w,B,Y,j),St.viewport(E.copy($).multiplyScalar(I).floor())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,B,Y,j){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,B,Y,j),St.scissor(F.copy(V).multiplyScalar(I).floor())},this.getScissorTest=function(){return Z},this.setScissorTest=function(w){St.setScissorTest(Z=w)},this.setOpaqueSort=function(w){z=w},this.setTransparentSort=function(w){N=w},this.getClearColor=function(w){return w.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(w=!0,B=!0,Y=!0){let j=0;if(w){let X=!1;if(A!==null){let mt=A.texture.format;X=mt===qu||mt===Xu||mt===Wu}if(X){let mt=A.texture.type,wt=mt===Zn||mt===Ii||mt===Ec||mt===as||mt===Vu||mt===Gu,Pt=oe.getClearColor(),kt=oe.getClearAlpha(),Yt=Pt.r,Ot=Pt.g,Ht=Pt.b;wt?(f[0]=Yt,f[1]=Ot,f[2]=Ht,f[3]=kt,W.clearBufferuiv(W.COLOR,0,f)):(x[0]=Yt,x[1]=Ot,x[2]=Ht,x[3]=kt,W.clearBufferiv(W.COLOR,0,x))}else j|=W.COLOR_BUFFER_BIT}B&&(j|=W.DEPTH_BUFFER_BIT),Y&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),_t.dispose(),Lt.dispose(),Xt.dispose(),S.dispose(),q.dispose(),at.dispose(),Gt.dispose(),ae.dispose(),Et.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",rn),jt.removeEventListener("sessionend",fe),bt&&(bt.dispose(),bt=null),an.stop()};function ct(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=ye.autoReset,B=nt.enabled,Y=nt.autoUpdate,j=nt.needsUpdate,X=nt.type;Se(),ye.autoReset=w,nt.enabled=B,nt.autoUpdate=Y,nt.needsUpdate=j,nt.type=X}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ft(w){let B=w.target;B.removeEventListener("dispose",ft),Ut(B)}function Ut(w){Ct(w),Xt.remove(w)}function Ct(w){let B=Xt.get(w).programs;B!==void 0&&(B.forEach(function(Y){Et.releaseProgram(Y)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Y,j,X,mt){B===null&&(B=Dt);let wt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=bf(w,B,Y,j,X);St.setMaterial(j,wt);let kt=Y.index,Yt=1;if(j.wireframe===!0){if(kt=st.getWireframeAttribute(Y),kt===void 0)return;Yt=2}let Ot=Y.drawRange,Ht=Y.attributes.position,Te=Ot.start*Yt,gn=(Ot.start+Ot.count)*Yt;mt!==null&&(Te=Math.max(Te,mt.start*Yt),gn=Math.min(gn,(mt.start+mt.count)*Yt)),kt!==null?(Te=Math.max(Te,0),gn=Math.min(gn,kt.count)):Ht!=null&&(Te=Math.max(Te,0),gn=Math.min(gn,Ht.count));let Oe=gn-Te;if(Oe<0||Oe===1/0)return;Gt.setup(X,j,Pt,Y,kt);let ai,be=zt;if(kt!==null&&(ai=rt.get(kt),be=Tt,be.setIndex(ai)),X.isMesh)j.wireframe===!0?(St.setLineWidth(j.wireframeLinewidth*ne()),be.setMode(W.LINES)):be.setMode(W.TRIANGLES);else if(X.isLine){let Kt=j.linewidth;Kt===void 0&&(Kt=1),St.setLineWidth(Kt*ne()),X.isLineSegments?be.setMode(W.LINES):X.isLineLoop?be.setMode(W.LINE_LOOP):be.setMode(W.LINE_STRIP)}else X.isPoints?be.setMode(W.POINTS):X.isSprite&&be.setMode(W.TRIANGLES);if(X.isBatchedMesh)be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)be.renderInstances(Te,Oe,X.count);else if(Y.isInstancedBufferGeometry){let Kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Jo=Math.min(Y.instanceCount,Kt);be.renderInstances(Te,Oe,Jo)}else be.render(Te,Oe)};function ue(w,B,Y){w.transparent===!0&&w.side===Cn&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,Jr(w,B,Y),w.side=Ni,w.needsUpdate=!0,Jr(w,B,Y),w.side=Cn):Jr(w,B,Y)}this.compile=function(w,B,Y=null){Y===null&&(Y=w),p=Lt.get(Y),p.init(),_.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights(v._useLegacyLights);let j=new Set;return w.traverse(function(X){let mt=X.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let Pt=mt[wt];ue(Pt,Y,X),j.add(Pt)}else ue(mt,Y,X),j.add(mt)}),_.pop(),p=null,j},this.compileAsync=function(w,B,Y=null){let j=this.compile(w,B,Y);return new Promise(X=>{function mt(){if(j.forEach(function(wt){Xt.get(wt).currentProgram.isReady()&&j.delete(wt)}),j.size===0){X(w);return}setTimeout(mt,10)}Rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let de=null;function Fe(w){de&&de(w)}function rn(){an.stop()}function fe(){an.start()}let an=new sd;an.setAnimationLoop(Fe),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(w){de=w,jt.setAnimationLoop(w),w===null?an.stop():an.start()},jt.addEventListener("sessionstart",rn),jt.addEventListener("sessionend",fe),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(B),B=jt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,A),p=Lt.get(w,_.length),p.init(),_.push(p),gt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G.setFromProjectionMatrix(gt),lt=this.localClippingEnabled,Q=qt.init(this.clippingPlanes,lt),g=_t.get(w,m.length),g.init(),m.push(g),Yn(w,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(z,N),this.info.render.frame++,Q===!0&&qt.beginShadows();let Y=p.state.shadowsArray;if(nt.render(Y,w,B),Q===!0&&qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(g,w),p.setupLights(v._useLegacyLights),B.isArrayCamera){let j=B.cameras;for(let X=0,mt=j.length;X<mt;X++){let wt=j[X];eh(g,w,wt,wt.viewport)}}else eh(g,w,B);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,B),Gt.resetDefaultState(),k=-1,y=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Yn(w,B,Y,j){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){j&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let wt=at.update(w),Pt=w.material;Pt.visible&&g.push(w,wt,Pt,Y,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){let wt=at.update(w),Pt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Nt.copy(wt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Pt)){let kt=wt.groups;for(let Yt=0,Ot=kt.length;Yt<Ot;Yt++){let Ht=kt[Yt],Te=Pt[Ht.materialIndex];Te&&Te.visible&&g.push(w,wt,Te,Y,Nt.z,Ht)}}else Pt.visible&&g.push(w,wt,Pt,Y,Nt.z,null)}}let mt=w.children;for(let wt=0,Pt=mt.length;wt<Pt;wt++)Yn(mt[wt],B,Y,j)}function eh(w,B,Y,j){let X=w.opaque,mt=w.transmissive,wt=w.transparent;p.setupLightsView(Y),Q===!0&&qt.setGlobalState(v.clippingPlanes,Y),mt.length>0&&yf(X,mt,B,Y),j&&St.viewport(E.copy(j)),X.length>0&&Zr(X,B,Y),mt.length>0&&Zr(mt,B,Y),wt.length>0&&Zr(wt,B,Y),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function yf(w,B,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let mt=Ft.isWebGL2;bt===null&&(bt=new qe(1,1,{generateMipmaps:!0,type:Rt.has("EXT_color_buffer_half_float")?hn:Zn,minFilter:Pr,samples:mt?4:0})),v.getDrawingBufferSize(At),mt?bt.setSize(At.x,At.y):bt.setSize(Ua(At.x),Ua(At.y));let wt=v.getRenderTarget();v.setRenderTarget(bt),v.getClearColor(K),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Pt=v.toneMapping;v.toneMapping=ki,Zr(w,Y,j),P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt);let kt=!1;for(let Yt=0,Ot=B.length;Yt<Ot;Yt++){let Ht=B[Yt],Te=Ht.object,gn=Ht.geometry,Oe=Ht.material,ai=Ht.group;if(Oe.side===Cn&&Te.layers.test(j.layers)){let be=Oe.side;Oe.side=Je,Oe.needsUpdate=!0,nh(Te,Y,j,gn,Oe,ai),Oe.side=be,Oe.needsUpdate=!0,kt=!0}}kt===!0&&(P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt)),v.setRenderTarget(wt),v.setClearColor(K,L),v.toneMapping=Pt}function Zr(w,B,Y){let j=B.isScene===!0?B.overrideMaterial:null;for(let X=0,mt=w.length;X<mt;X++){let wt=w[X],Pt=wt.object,kt=wt.geometry,Yt=j===null?wt.material:j,Ot=wt.group;Pt.layers.test(Y.layers)&&nh(Pt,B,Y,kt,Yt,Ot)}}function nh(w,B,Y,j,X,mt){w.onBeforeRender(v,B,Y,j,X,mt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(v,B,Y,j,w,mt),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=Je,X.needsUpdate=!0,v.renderBufferDirect(Y,B,j,X,w,mt),X.side=Ni,X.needsUpdate=!0,v.renderBufferDirect(Y,B,j,X,w,mt),X.side=Cn):v.renderBufferDirect(Y,B,j,X,w,mt),w.onAfterRender(v,B,Y,j,X,mt)}function Jr(w,B,Y){B.isScene!==!0&&(B=Dt);let j=Xt.get(w),X=p.state.lights,mt=p.state.shadowsArray,wt=X.state.version,Pt=Et.getParameters(w,X.state,mt,B,Y),kt=Et.getProgramCacheKey(Pt),Yt=j.programs;j.environment=w.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(w.isMeshStandardMaterial?q:S).get(w.envMap||j.environment),Yt===void 0&&(w.addEventListener("dispose",ft),Yt=new Map,j.programs=Yt);let Ot=Yt.get(kt);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===wt)return sh(w,Pt),Ot}else Pt.uniforms=Et.getUniforms(w),w.onBuild(Y,Pt,v),w.onBeforeCompile(Pt,v),Ot=Et.acquireProgram(Pt,kt),Yt.set(kt,Ot),j.uniforms=Pt.uniforms;let Ht=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ht.clippingPlanes=qt.uniform),sh(w,Pt),j.needsLights=Sf(w),j.lightsStateVersion=wt,j.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ot,j.uniformsList=null,Ot}function ih(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Vs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function sh(w,B){let Y=Xt.get(w);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function bf(w,B,Y,j,X){B.isScene!==!0&&(B=Dt),P.resetTextureUnits();let mt=B.fog,wt=j.isMeshStandardMaterial?B.environment:null,Pt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gi,kt=(j.isMeshStandardMaterial?q:S).get(j.envMap||wt),Yt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ot=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!Y.morphAttributes.position,Te=!!Y.morphAttributes.normal,gn=!!Y.morphAttributes.color,Oe=ki;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=v.toneMapping);let ai=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,be=ai!==void 0?ai.length:0,Kt=Xt.get(j),Jo=p.state.lights;if(Q===!0&&(lt===!0||w!==y)){let An=w===y&&j.id===k;qt.setState(j,w,An)}let Ee=!1;j.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Jo.state.version||Kt.outputColorSpace!==Pt||X.isBatchedMesh&&Kt.batching===!1||!X.isBatchedMesh&&Kt.batching===!0||X.isInstancedMesh&&Kt.instancing===!1||!X.isInstancedMesh&&Kt.instancing===!0||X.isSkinnedMesh&&Kt.skinning===!1||!X.isSkinnedMesh&&Kt.skinning===!0||X.isInstancedMesh&&Kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Kt.instancingColor===!1&&X.instanceColor!==null||Kt.envMap!==kt||j.fog===!0&&Kt.fog!==mt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==qt.numPlanes||Kt.numIntersection!==qt.numIntersection)||Kt.vertexAlphas!==Yt||Kt.vertexTangents!==Ot||Kt.morphTargets!==Ht||Kt.morphNormals!==Te||Kt.morphColors!==gn||Kt.toneMapping!==Oe||Ft.isWebGL2===!0&&Kt.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,Kt.__version=j.version);let Zi=Kt.currentProgram;Ee===!0&&(Zi=Jr(j,B,X));let rh=!1,_r=!1,Qo=!1,$e=Zi.getUniforms(),Ji=Kt.uniforms;if(St.useProgram(Zi.program)&&(rh=!0,_r=!0,Qo=!0),j.id!==k&&(k=j.id,_r=!0),rh||y!==w){$e.setValue(W,"projectionMatrix",w.projectionMatrix),$e.setValue(W,"viewMatrix",w.matrixWorldInverse);let An=$e.map.cameraPosition;An!==void 0&&An.setValue(W,Nt.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&$e.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&$e.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,_r=!0,Qo=!0)}if(X.isSkinnedMesh){$e.setOptional(W,X,"bindMatrix"),$e.setOptional(W,X,"bindMatrixInverse");let An=X.skeleton;An&&(Ft.floatVertexTextures?(An.boneTexture===null&&An.computeBoneTexture(),$e.setValue(W,"boneTexture",An.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}X.isBatchedMesh&&($e.setOptional(W,X,"batchingTexture"),$e.setValue(W,"batchingTexture",X._matricesTexture,P));let tl=Y.morphAttributes;if((tl.position!==void 0||tl.normal!==void 0||tl.color!==void 0&&Ft.isWebGL2===!0)&&Jt.update(X,Y,Zi),(_r||Kt.receiveShadow!==X.receiveShadow)&&(Kt.receiveShadow=X.receiveShadow,$e.setValue(W,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ji.envMap.value=kt,Ji.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),_r&&($e.setValue(W,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&Mf(Ji,Qo),mt&&j.fog===!0&&pt.refreshFogUniforms(Ji,mt),pt.refreshMaterialUniforms(Ji,j,I,M,bt),Vs.upload(W,ih(Kt),Ji,P)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vs.upload(W,ih(Kt),Ji,P),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&$e.setValue(W,"center",X.center),$e.setValue(W,"modelViewMatrix",X.modelViewMatrix),$e.setValue(W,"normalMatrix",X.normalMatrix),$e.setValue(W,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let An=j.uniformsGroups;for(let el=0,Ef=An.length;el<Ef;el++)if(Ft.isWebGL2){let ah=An[el];ae.update(ah,Zi),ae.bind(ah,Zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Zi}function Mf(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Sf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,B,Y){Xt.get(w.texture).__webglTexture=B,Xt.get(w.depthTexture).__webglTexture=Y;let j=Xt.get(w);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||Rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,B){let Y=Xt.get(w);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,Y=0){A=w,C=B,T=Y;let j=!0,X=null,mt=!1,wt=!1;if(w){let kt=Xt.get(w);kt.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(W.FRAMEBUFFER,null),j=!1):kt.__webglFramebuffer===void 0?P.setupRenderTarget(w):kt.__hasExternalTextures&&P.rebindTextures(w,Xt.get(w.texture).__webglTexture,Xt.get(w.depthTexture).__webglTexture);let Yt=w.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(wt=!0);let Ot=Xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[B])?X=Ot[B][Y]:X=Ot[B],mt=!0):Ft.isWebGL2&&w.samples>0&&P.useMultisampledRTT(w)===!1?X=Xt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?X=Ot[Y]:X=Ot,E.copy(w.viewport),F.copy(w.scissor),H=w.scissorTest}else E.copy($).multiplyScalar(I).floor(),F.copy(V).multiplyScalar(I).floor(),H=Z;if(St.bindFramebuffer(W.FRAMEBUFFER,X)&&Ft.drawBuffers&&j&&St.drawBuffers(w,X),St.viewport(E),St.scissor(F),St.setScissorTest(H),mt){let kt=Xt.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+B,kt.__webglTexture,Y)}else if(wt){let kt=Xt.get(w.texture),Yt=B||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,kt.__webglTexture,Y||0,Yt)}k=-1},this.readRenderTargetPixels=function(w,B,Y,j,X,mt,wt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){St.bindFramebuffer(W.FRAMEBUFFER,Pt);try{let kt=w.texture,Yt=kt.format,Ot=kt.type;if(Yt!==zn&&yt.convert(Yt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Ot===hn&&(Rt.has("EXT_color_buffer_half_float")||Ft.isWebGL2&&Rt.has("EXT_color_buffer_float"));if(Ot!==Zn&&yt.convert(Ot)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ot===Li&&(Ft.isWebGL2||Rt.has("OES_texture_float")||Rt.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-j&&Y>=0&&Y<=w.height-X&&W.readPixels(B,Y,j,X,yt.convert(Yt),yt.convert(Ot),mt)}finally{let kt=A!==null?Xt.get(A).__webglFramebuffer:null;St.bindFramebuffer(W.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(w,B,Y=0){let j=Math.pow(2,-Y),X=Math.floor(B.image.width*j),mt=Math.floor(B.image.height*j);P.setTexture2D(B,0),W.copyTexSubImage2D(W.TEXTURE_2D,Y,0,0,w.x,w.y,X,mt),St.unbindTexture()},this.copyTextureToTexture=function(w,B,Y,j=0){let X=B.image.width,mt=B.image.height,wt=yt.convert(Y.format),Pt=yt.convert(Y.type);P.setTexture2D(Y,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment),B.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,j,w.x,w.y,X,mt,wt,Pt,B.image.data):B.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,j,w.x,w.y,B.mipmaps[0].width,B.mipmaps[0].height,wt,B.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,j,w.x,w.y,wt,Pt,B.image),j===0&&Y.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),St.unbindTexture()},this.copyTextureToTexture3D=function(w,B,Y,j,X=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let mt=w.max.x-w.min.x+1,wt=w.max.y-w.min.y+1,Pt=w.max.z-w.min.z+1,kt=yt.convert(j.format),Yt=yt.convert(j.type),Ot;if(j.isData3DTexture)P.setTexture3D(j,0),Ot=W.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)P.setTexture2DArray(j,0),Ot=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,j.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,j.unpackAlignment);let Ht=W.getParameter(W.UNPACK_ROW_LENGTH),Te=W.getParameter(W.UNPACK_IMAGE_HEIGHT),gn=W.getParameter(W.UNPACK_SKIP_PIXELS),Oe=W.getParameter(W.UNPACK_SKIP_ROWS),ai=W.getParameter(W.UNPACK_SKIP_IMAGES),be=Y.isCompressedTexture?Y.mipmaps[X]:Y.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,be.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,be.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,w.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,w.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,w.min.z),Y.isDataTexture||Y.isData3DTexture?W.texSubImage3D(Ot,X,B.x,B.y,B.z,mt,wt,Pt,kt,Yt,be.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Ot,X,B.x,B.y,B.z,mt,wt,Pt,kt,be.data)):W.texSubImage3D(Ot,X,B.x,B.y,B.z,mt,wt,Pt,kt,Yt,be),W.pixelStorei(W.UNPACK_ROW_LENGTH,Ht),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Te),W.pixelStorei(W.UNPACK_SKIP_PIXELS,gn),W.pixelStorei(W.UNPACK_SKIP_ROWS,Oe),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ai),X===0&&j.generateMipmaps&&W.generateMipmap(Ot),St.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),St.unbindTexture()},this.resetState=function(){C=0,T=0,A=null,St.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wc?"display-p3":"srgb",e.unpackColorSpace=se.workingColorSpace===eo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ue?ls:$u}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ls?Ue:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},tc=class extends Ur{};tc.prototype.isWebGL1Renderer=!0;var Xa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qa=class extends ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Zs=class extends yn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=We,h=We,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new te,Au=new te,ba=[],Ru=new xi,Sv=new te,Er=new Qt,wr=new Fn,Ae=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Ru.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),wr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ns),Au.multiplyMatrices(n,Ns),Er.matrixWorld=Au,Er.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){let l=ba[a];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var kr=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cu=new D,Pu=new D,Iu=new te,Il=new Ys,Ma=new Fn,ec=class extends ie{constructor(t=new le,e=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Cu.fromBufferAttribute(e,i-1),Pu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Cu.distanceTo(Pu);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=r,t.ray.intersectsSphere(Ma)===!1)return;Iu.copy(i).invert(),Il.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,u=new D,d=new D,f=this.isLineSegments?2:1,x=n.index,p=n.attributes.position;if(x!==null){let m=Math.max(0,a.start),_=Math.min(x.count,a.start+a.count);for(let v=m,b=_-1;v<b;v+=f){let C=x.getX(v),T=x.getX(v+1);if(c.fromBufferAttribute(p,C),h.fromBufferAttribute(p,T),Il.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let k=t.ray.origin.distanceTo(d);k<t.near||k>t.far||e.push({distance:k,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=m,b=_-1;v<b;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Il.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var Ya=class extends ec{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},nc=class extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lu=new te,ic=new Ys,Sa=new Fn,Ea=new D,$a=class extends ie{constructor(t=new le,e=new nc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(i),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Lu.copy(i).invert(),ic.copy(t.ray).applyMatrix4(Lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,g=f;x<g;x++){let p=c.getX(x);Ea.fromBufferAttribute(u,p),Du(Ea,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)Ea.fromBufferAttribute(u,x),Du(Ea,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Du(s,t,e,n,i,r,a){let o=ic.distanceSqToPoint(s);if(o<e){let l=new D;ic.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var ja=class extends yn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],p=n/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){let b=new D,C=new D,T=0,A=(e-t)/n;for(let k=0;k<=r;k++){let y=[],E=k/r,F=E*(e-t)+t;for(let H=0;H<=i;H++){let K=H/i,L=K*l+o,O=Math.sin(L),M=Math.cos(L);C.x=F*O,C.y=-E*n+p,C.z=F*M,u.push(C.x,C.y,C.z),b.set(O,A,M).normalize(),d.push(b.x,b.y,b.z),f.push(K,1-E),y.push(x++)}g.push(y)}for(let k=0;k<i;k++)for(let y=0;y<r;y++){let E=g[y][k],F=g[y+1][k],H=g[y+1][k+1],K=g[y][k+1];h.push(E,F,K),h.push(F,H,K),T+=6}c.addGroup(m,T,0),m+=T}function v(b){let C=x,T=new xt,A=new D,k=0,y=b===!0?t:e,E=b===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),x++;let F=x;for(let H=0;H<=i;H++){let L=H/i*l+o,O=Math.cos(L),M=Math.sin(L);A.x=y*M,A.y=p*E,A.z=y*O,u.push(A.x,A.y,A.z),d.push(0,E,0),T.x=O*.5+.5,T.y=M*.5*E+.5,f.push(T.x,T.y),x++}for(let H=0;H<i;H++){let K=C+H,L=F+H;b===!0?h.push(L,L+1,K):h.push(L+1,L,K),k+=3}c.addGroup(m,k,b===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sc=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new D,b=new D,C=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],b),f(e[T+2],C),l(v,b,C,_)}function l(_,v,b,C){let T=C+1,A=[];for(let k=0;k<=T;k++){A[k]=[];let y=_.clone().lerp(b,k/T),E=v.clone().lerp(b,k/T),F=T-k;for(let H=0;H<=F;H++)H===0&&k===T?A[k][H]=y:A[k][H]=y.clone().lerp(E,H/F)}for(let k=0;k<T;k++)for(let y=0;y<2*(T-k)-1;y++){let E=Math.floor(y/2);y%2===0?(d(A[k][E+1]),d(A[k+1][E]),d(A[k][E])):(d(A[k][E+1]),d(A[k+1][E+1]),d(A[k+1][E]))}}function c(_){let v=new D;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let b=p(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;a.push(b,1-C)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],b=a[_+2],C=a[_+4],T=Math.max(v,b,C),A=Math.min(v,b,C);T>.9&&A<.1&&(v<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let b=_*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){let _=new D,v=new D,b=new D,C=new D,T=new xt,A=new xt,k=new xt;for(let y=0,E=0;y<r.length;y+=9,E+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),T.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),k.set(a[E+4],a[E+5]),C.copy(_).add(v).add(b).divideScalar(3);let F=p(C);g(T,E+0,_,F),g(A,E+2,v,F),g(k,E+4,b,F)}}function g(_,v,b,C){C<0&&_.x===1&&(a[v]=_.x-1),b.x===0&&b.z===0&&(a[v]=C/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Fi=class s extends sc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var bi=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new D,x=new xt;for(let g=0;g<=i;g++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<i;g++){let p=g*(n+1);for(let m=0;m<n;m++){let _=m+p,v=_,b=_+n+1,C=_+n+2,T=_+1;o.push(v,b,T),o.push(b,C,T)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nr=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],x=[],g=[],p=[];for(let m=0;m<=n;m++){let _=[],v=m/n,b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let T=C/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(T+b,1-v),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],b=h[m][_],C=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&f.push(v,b,T),(m!==n-1||l<Math.PI)&&f.push(b,C,T)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ka=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ju,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ev(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Qs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,o=2*e-n;break;case Bh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:a=t,l=2*n-e;break;case Bh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),g=x*x,p=g*x,m=-d*p+2*d*g-d*x,_=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*p+(1.5+f)*g+.5*x,b=f*p-f*g;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+_*a[c+C]+v*a[l+C]+b*a[u+C];return r}},ac=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},oc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Ev(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ra;var hs=class extends On{};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Aa;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends On{};lc.prototype.ValueTypeName="color";var cc=class extends On{};cc.prototype.ValueTypeName="number";var hc=class extends Qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends On{InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.DefaultInterpolation=Ra;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends On{};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Aa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends On{};uc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},wv=new dc,fc=class{constructor(t){this.manager=t!==void 0?t:wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Za=class extends ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ja=class extends Za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ll=new te,Uu=new D,ku=new D,pc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mc=class extends pc{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.shadow=new mc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Nu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Nu(){return(typeof performance>"u"?Date:performance).now()}var Rc="\\[\\]\\.:\\/",Tv=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",Av="[^"+Rc.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),Iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Lv=new RegExp("^"+Rv+Cv+Pv+Iv+"$"),Dv=["material","materials","bones","map"],gc=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(t){let e=Lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=gc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var er=class{constructor(t,e,n=0,i=1/0){this.ray=new Ys(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(zu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xc(t[i],this,n,e);return n.sort(zu),n}};function zu(s,t){return s.distance-t.distance}function xc(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)xc(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Uv=new Ks(-1,1,1,-1,0,1),Pc=class extends le{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},kv=new Pc,Bi=class{constructor(t){this._mesh=new Qt(kv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Uv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var sr=class extends bn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Oi.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Bi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Hr=class extends bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},so=class extends bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ro=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sr(io),this.copyPass.material.blending=Kn,this.clock=new tr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Hr!==void 0&&(a instanceof Hr?n=!0:a instanceof so&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ao=class extends bn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var hd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rr=class s extends bn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new it(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,a,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qe(r,a,{type:hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new qe(r,a,{type:hn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=hd;this.highPassUniforms=Oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new xt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=io;this.copyUniforms=Oi.clone(h.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new it,this.oldClearAlpha=1,this.basic=new Ie,this.fsQuad=new Bi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new he({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};rr.BlurDirectionX=new xt(1,0);rr.BlurDirectionY=new xt(0,1);var ud={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var oo=class extends bn{constructor(){super();let t=ud;this.uniforms=Oi.clone(t.uniforms),this.material=new Ka({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function fs(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Nv=.5*(Math.sqrt(3)-1),Vr=(3-Math.sqrt(3))/6,Ic=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],ds=class{constructor(t=1){this.perm=new Uint8Array(512);let e=fs(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*Nv,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*Vr,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+Vr,d=l-h+Vr,f=o-1+2*Vr,x=l-1+2*Vr,g=i&255,p=r&255,m=this.perm,_=0,v=.5-o*o-l*l;if(v>0){let b=Ic[m[g+m[p]]&7];v*=v,_+=v*v*(b[0]*o+b[1]*l)}if(v=.5-u*u-d*d,v>0){let b=Ic[m[g+c+m[p+h]]&7];v*=v,_+=v*v*(b[0]*u+b[1]*d)}if(v=.5-f*f-x*x,v>0){let b=Ic[m[g+1+m[p+1]]&7];v*=v,_+=v*v*(b[0]*f+b[1]*x)}return 70*_}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},pn=(s,t,e)=>s<t?t:s>e?e:s,Mn=(s,t,e)=>s+(t-s)*e,me=(s,t,e)=>{let n=pn((e-s)/(t-s),0,1);return n*n*(3-2*n)};var _e=(globalThis.__MAP|0)===1?1:0,Qn=_e?104:80,lo=Qn*2,dd=_e?98:70,Mi=_e?112:95,fd=_e?21e3:14e3;var ei=240,Qe=dd,un=new ds(7),ar=new ds(19),pd=7,md={x:2,z:2};function zv(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*un.n2(s*.03,3.1)}var ps={x:34,z:24,r:9};function vt(s,t){let e=zv(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=me(112,86,i),a=me(6,46,n),o=un.fbm(s*.028+4,t*.028-2,4)*5.2+ar.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(un.n2(s*.02+9,t*.02+1))),3)*6*me(-6,-44,t),c=me(-30,-62,t)*11*(.55+.45*ar.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-md.x,(t-md.z)*1.15),d=1-me(24,46,u);h=Mn(h,2.5+.35*ar.n2(s*.08,t*.08),d);let f=Math.hypot(s-ps.x,t-ps.z);h-=4.2*Math.exp(-(f*f)/(ps.r*ps.r*.75))*(1-me(0,1,0));let x;if(n<0)x=-(.9+pn(-n*.11,0,5.5))+ar.n2(s*.05,t*.05)*.2;else{let g=me(0,9,n);x=Mn(-.9+n*.16,h,g),n<5.5&&(x=Math.max(x,-.9+n*.22))}return Mn(-4.5,x,r)}function In(s,t){let n=vt(s+.6,t)-vt(s-.6,t),i=vt(s,t+.6)-vt(s,t-.6);return Math.hypot(n,i)/(2*.6)}var Fv=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];function Hi(s,t){let e=1e9;for(let i of Fv)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,f=t-o,x=pn((h*d+u*f)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*x),t-(o+u*x)))}let n=ar.n2(s*.5,t*.5)*.35;return 1-me(.9+n,1.9+n,e)}var Bn=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];function ni(s){let t=Bn.find(e=>e.id===s);if(!t)throw new Error(s);return t}function or(s,t,e=0){for(let n of Bn)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}var lr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];function gd(s,t,e=0){for(let n of lr){let i=ni(n.id),r=s-i.x,a=t-i.z;if(n.r){if(Math.hypot(r,a)<n.r+e)return!0;continue}let o=Math.cos(i.rot),l=Math.sin(i.rot),c=r*o-a*l,h=r*l+a*o;if(Math.abs(c)<n.hw+e&&Math.abs(h-n.cz)<n.hd+e)return!0}return!1}function Sn(s,t,e=0){return Math.hypot(s-ps.x,t-ps.z)<ps.r+3+e}function xd(){let s=lo,t=-Qn,e=new Uint8Array(s*s);for(let f=0;f<s;f++)for(let x=0;x<s;x++){let g=t+x+.5,p=t+f+.5;e[f*s+x]=vt(g,p)>=.25&&In(g,p)<=.9&&!Sn(g,p,-1.5)?1:0}let n=new Uint8Array(s*s),i=Math.floor(4-t),a=[Math.floor(12-t)*s+i];n[a[0]]=1;for(let f=0;f<a.length;f++){let x=a[f],g=x%s,p=x/s|0;for(let m=0;m<4;m++){let _=g+[1,-1,0,0][m],v=p+[0,0,1,-1][m];if(_<0||v<0||_>=s||v>=s)continue;let b=v*s+_;n[b]||!e[b]||(n[b]=1,a.push(b))}}let o=null,l=-1e9,c=Qn-18,h=_e?80:44,u=_e?135:90,d=_e?108:62;for(let f=-c;f<=c;f+=3)for(let x=-c;x<=c;x+=3){let g=Math.hypot(x-4,f);if(g<h||g>u)continue;let p=!0,m=0;for(let v=0;v<16&&p;v++)for(let b of[6,12,17]){let C=x+Math.cos(v*.3927)*b,T=f+Math.sin(v*.3927)*b,A=Math.floor(T-t)*s+Math.floor(C-t);if(!e[A]||!n[A]){p=!1;break}m+=In(C,T)}if(!p||vt(x,f)<1.2)continue;let _=Math.min(g,_e?120:70)-m*2-Math.abs(g-d)*.2;_>l&&(l=_,o={x,z:f})}return o}var ti=xd();ti&&Bn.push({id:"enemy",x:ti.x,z:ti.z,rot:0,r:20});function Lc(s){for(let t=0;t<40;t++){let e=s+t*131;un=new ds(e),ar=new ds(19+(e-7)*13),pd=e;let n=Bn.findIndex(i=>i.id==="enemy");if(n>=0&&Bn.splice(n,1),ti=xd(),ti)return Bn.push({id:"enemy",x:ti.x,z:ti.z,rot:0,r:20}),e}return pd}var Ov={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},ee=Ov;var cr=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`;var pe={time:{value:0},sunDir:{value:new D(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new xt(.6,.25)}};function vd(s=360){let t=new Le(ei,ei,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new it(ee.grassLush),dry:new it(ee.grassDry),olive:new it(ee.grassOlive),earth:new it(ee.earth),sand:new it(ee.sand),wet:new it(ee.wetSand),rock:new it(ee.rock),rockD:new it(ee.rockDark),path:new it(ee.path)},a=new it,o=new it;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),f=vt(u,d);e.setY(h,f);let x=In(u,d),g=un.fbm(u*.045+30,d*.045-10,3)*.5+.5,p=un.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,me(.3,.8,p)),a.lerp(r.dry,me(.45,.78,g)*.62),a.lerp(r.earth,me(5.5,10,f)*.5);let m=Math.max(me(.55,1.05,x),me(10,15,f)*.8);o.copy(r.rock).lerp(r.rockD,pn(un.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,m);let _=Hi(u,d);a.lerp(r.path,_*.85*(1-m));let v=(1-me(.55,1.35,f))*me(-.6,0,f);a.lerp(r.sand,v);let b=1-me(-.9,.12,f);a.lerp(r.wet,b*.9),Sn(u,d)&&a.lerp(r.earth,(1-me(-.3,.8,f))*.6);let C=.88+.12*pn(x*-1.2+1,0,1);a.multiplyScalar(C*(.94+.12*un.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new we(i,3)),t.computeVertexNormals();let l=new Re({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTime=pe.time,h.uniforms.uCloud=pe.cloudAmount,h.uniforms.uWind=pe.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${cr}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)};let c=new Qt(t,l);return c.receiveShadow=!0,c}function _d(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*ei,a=(n/(s-1)-.5)*ei;t[n*s+i]=nd.toHalfFloat(vt(r,a))}let e=new Zs(t,s,s,Or,hn);return e.minFilter=e.magFilter=Xe,e.wrapS=e.wrapT=_n,e.needsUpdate=!0,e}var Gr=null;function Dc(){Gr=null}function hr(){if(Gr)return Gr;let s=fs(2025),t=(f,x)=>f+(x-f)*s(),e=f=>f[Math.floor(s()*f.length)],n=[],i=(f,x,g)=>{for(let p of n)if(Math.hypot(p.x-f,p.z-x)<p.r+g)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=fd;for(let f=0;f<h;f++){let x=t(-Mi,Mi),g=t(-Mi,Mi),p=vt(x,g);if(p<.95||p>13||or(x,g,1.4)||Sn(x,g,-1)||Hi(x,g)>.12||In(x,g)>.75)continue;let _=un.fbm(x*.05+3,g*.05+9,3)*.5+.5,v=Math.hypot(x-2,g-2),b=me(.5,.72,_)*me(20,42,v),C=1-me(1,4.5,p),T=s();if(T<b*.7){let A=s(),k=t(.8,1.35);if(p>5.5||A<.5){let y=1.6*k;i(x,g,y)&&(l.push({x,z:g,s:k,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:g,r:y}),r.push({x,z:g,r:2.4*k,a:.4}))}else if(A<.8){let y=1.3*k;i(x,g,y)&&(a.push({x,z:g,s:k,rot:t(0,6.28),tint:s(),type:0}),n.push({x,z:g,r:y}),r.push({x,z:g,r:1.5*k,a:.35}))}else{let y=1.5*k;i(x,g,y)&&(o.push({x,z:g,s:k,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:g,r:y}),r.push({x,z:g,r:2.2*k,a:.35}))}}else if(C>.2&&T<.03+C*.04){let A=t(.9,1.3),k=1.6*A;i(x,g,k)&&(l.push({x,z:g,s:A,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:g,r:k}),r.push({x,z:g,r:2.4*A,a:.4}))}else if(v<40&&T>.985&&p<7){let A=t(.8,1.15),k=1.4*A;i(x,g,k)&&(s()<.5?a.push({x,z:g,s:A,rot:t(0,6.28),tint:s(),type:0}):o.push({x,z:g,s:A,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:g,r:k}),r.push({x,z:g,r:1.8*A,a:.33}))}else if(T>.9&&_>.4){let A=t(.7,1.4),k=.7*A;i(x,g,k)&&(c.push({x,z:g,s:A,rot:t(0,6.28),tint:s(),type:3}),n.push({x,z:g,r:k*.7}))}}let u=[];for(let f=0;f<(_e?13500:9e3)&&u.length<(_e?640:420);f++){let x=t(-Mi-5,Mi+5),g=t(-Mi-5,Mi+5),p=vt(x,g);if(p<-.3||or(x,g,3.2)||Sn(x,g,-3))continue;let m=In(x,g);if(!(m>.5||p>8||p>-.2&&p<1.2&&s()<.05||s()<.01)||Hi(x,g)>.2)continue;let v=(m>.5||p>8)&&s()<.55;u.push({x,z:g,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let f of u)f.s>.8&&r.push({x:f.x,z:f.z,r:f.s*1.5,a:.3});let d=[...a,...o,...l].map(f=>({x:f.x,z:f.z,r:1.2*f.s}));return Gr={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Gr}var uo=[25,120,45,80,300,150,65,70,65,190,60,110,150],yd=[3,8,7,9,14,6,8,9,11,8,6,10,9],Bv={5:32},co=[1.2,1.2,7,1.2,1.4,1.4,1.2,1.2,8.5,1.4,6,1.2,1.2],bd=[20,20,28,16,20,30,16,18,36,22,22,18,18],Wr=[8,9,11,11,10,8,12,8,11,8,12,9,10],Si=[[0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0],[0,5,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0],[0,4,0,0,0,0,0,0,0]];for(let s of Si)for(;s.length<13;)s.push(0);for(;Si.length<13;)Si.push(new Array(13).fill(0));Si[9][6]=6;Si[10][1]=4;Si[11][2]=4;Si[12][5]=5;Si[12][3]=3;var Vi=[1500,250,350,150,800,600,320,380,420],Hv=2,Gi=[{name:"Palatsfolket",short:"A",info:"Bofasta: byggnader n\xE4ra Hj\xE4rtat ger +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. F\xF6rlorar sk\xF6rdebonusen n\xE4r havet st\xE5r h\xF6gt (V\xE5tt).",color:4161488},{name:"St\xE4ppvandrarna",short:"B",info:"Vandrare: L\xE4ger som kan packas, starka Ryttare, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.",color:5941322},{name:"Hamnst\xE4derna",short:"C",info:"Handlare: Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.",color:10115272},{name:"Havsvandrarna",short:"D",info:"Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).",color:14716973}],ho=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}init(t,e){this.hp[t]=uo[e],this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*ot),this.mvz[i]=Math.round(n*ot))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===J.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;if(t.tick%30===0)for(let i of e.buildings){if(i.dead||!i.done||i.kind!==J.tower)continue;let r=-1,a=144;for(let o=0;o<n;o++){if(!this.alive[o]||t.team[o]===i.team)continue;let l=t.x[o]/ot-i.x,c=t.z[o]/ot-i.z,h=l*l+c*c;h<a&&(a=h,r=o)}r>=0&&(this.hp[r]-=9,e.events.push({kind:"shot",unit:-1,node:r,bld:i.id,text:"r"}),this.hp[r]<=0&&(this.kill(r,-1),this.kills[i.team]++))}if(t.tick%20===0)for(let i=0;i<n;i++)this.alive[i]&&t.type[i]===7&&t.tick-t.born[i]>6e3&&this.kill(i,-1);for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/ot,c=t.z[i]/ot;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Wr[r]*Wr[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let f=t.x[d]/ot-l,x=t.z[d]/ot-c,g=f*f+x*x;g<u&&(u=g,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===J.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===3){let d=this.mvx[i]/ot,f=this.mvz[i]/ot;Math.hypot(d-l,f-c)>3.5?t.orderMove([i],d,f):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/ot-l,f=u/ot-c,x=Math.sqrt(d*d+f*f);if(this.face[i]=Math.round(Math.atan2(d,f)*1e3),x<=co[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=bd[r];let g=yd[r]+Si[r][t.type[a]];this.hp[a]-=g,e.events.push({kind:"shot",unit:i,node:a,text:co[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&x>Wr[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=co[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=bd[r],this.hurtBuilding(o,Bv[r]??Math.max(1,yd[r]/Hv|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:co[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*ot),t.tz[i]=Math.round(d.z*ot))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}};var Hn=["Mat","Virke","Malm"],dn=0,dr=1,Wi=2,tn=3,Vv=[14,16,18,20],Gv=10,fo=5,J={hearth:0,house:1,store:2,field:3,barracks:4,tower:5,camp:6,market:7,beacon:8},go=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn","L\xE4ger","Marknad","Fyr"],qr={5:0,6:1,7:2,8:3},Ln=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,100,60],[0,110,0],[0,120,0],[0,100,40]],po=[0,500,600,400,1e3,700,600,700,600],ur=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9],[3.6,3.2],[3.8,3],[2.4,2.4]],Wv=8,Xv=20,qv=150,en=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150],[0,100,60],[100,40,60],[0,0,30],[50,30,45],[70,20,30],[90,30,60],[0,0,70],[40,50,30]],Xr=[300,400,400,440,800,700,480,200,520,560,500,420,480],xo=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding","Murbrytare","Ryttare","Hyrling","Stormb\xE4rare","Pansarvakt","Pilryttare","Livvakt","V\xE5gbrytare"],vo=[[0],[],[],[],[1,2,3],[],[0,1,2],[]],Yv=[[[4,5],[4,9]],[[4,6],[6,6],[6,10]],[[7,7],[7,11]],[[4,8],[4,12]]],Jy=1200*5,$v=[0,10,17,23,28,32,36,40],mo=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.enemy=null;this.jbld=new Int32Array(1200);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}setupWorld(t,e){let n=hr(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(x,g)=>(x.x-g.x)**2+(x.z-g.z)**2,o=x=>r?Math.min(a(x,i),a(x,r)):a(x,i),l=(x,g)=>x.forEach((p,m)=>{o(p)<(_e?68:55)**2&&this.nodes.push({x:p.x,z:p.z,type:dr,kind:g,idx:m,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((x,g)=>{o(x)<(_e?46:38)**2&&this.nodes.push({x:x.x,z:x.z,type:dn,kind:"bus",idx:g,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((x,g)=>({r:x,idx:g})).filter(x=>x.r.s>1.2),h=x=>c.filter(g=>a(g.r,x)<4900).sort((g,p)=>a(g.r,x)-a(p.r,x)||g.idx-p.idx).slice(0,_e?10:8),u=new Map;for(let x of h(i))u.set(x.idx,x);if(r)for(let x of h(r))u.set(x.idx,x);let d=[...u.values()].sort((x,g)=>x.idx-g.idx);for(let x of d)this.nodes.push({x:x.r.x,z:x.r.z,type:Wi,kind:"ore",idx:x.idx,amt:400,alive:!0,reach:x.r.s*.85+2.2,bld:-1});let f=x=>Bn.find(g=>g.id===x);for(let x of lr){let g=f(x.id),p=x.id==="hearth"?0:x.id.startsWith("house")?1:x.id==="store"?2:x.id==="barracks"?4:5,m=x.r??x.hw,_=x.r??x.hd;this.buildings.push({id:this.buildings.length,kind:p,team:0,x:g.x,z:g.z,c:t(g.rot),s:e(g.rot),hw:m,hd:_,cz:x.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:g.x,rz:g.z+8,rnode:-1,hp:Vi[p]})}for(let x of["field1","field2"]){let g=f(x);this.addField(g.x,g.z,!0)}r&&this.buildEnemyBase(r);for(let x=0;x<2;x++)this.res[x*3]=250,this.res[x*3+1]=250,this.res[x*3+2]=60}findEnemySite(){return ti}buildEnemyBase(t){for(let n=0;n<14&&!this.buildings.some(i=>i.team===1&&i.kind===0);n+=2)for(let i=0;i<(n?6.3:.1)&&!this.buildings.some(r=>r.team===1&&r.kind===0);i+=.6)this.placeBuilding(0,1,Math.round((t.x+Math.cos(i)*n)*2)/2,Math.round((t.z+Math.sin(i)*n)*2)/2);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=ur[J.field],o={id:this.buildings.length,kind:J.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:po[J.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:Vi[J.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:tn,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=Xv;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===J.house?e+=Wv:n.team===t&&n.done&&!n.dead&&n.kind===J.camp&&(e+=4);return Math.min(qv,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=ur[t],o=this.sim,l=o.grid;for(let f of this.buildings){if(f.dead||f.kind===J.field&&t!==J.field)continue;let x=Math.abs(e-f.x)-(r+f.hw),g=Math.abs(n-f.z)-(a+f.hd);if(f.c===1&&x<.2&&g<.2||f.c!==1&&Math.hypot(e-f.x,n-f.z)<f.hw+f.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let f=u;f<=d;f++)for(let x=c;x<=h;x++)if(x<0||f<0||x>=l.n||f>=l.n||l.blocked[f*l.n+x])return"Marken g\xE5r inte att bygga p\xE5";for(let f=0;f<o.count;f++){if(!o.combat.alive[f])continue;let x=o.x[f]/ot,g=o.z[f]/ot;if(Math.abs(x-e)<r+.5&&Math.abs(g-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz);for(let o=r;o<=a;o++)for(let l=n;l<=i;l++)e.blocked[o*e.n+l]=1;this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e){let n=this.nodes[e];if(!n||!n.alive)return;let i=this.sim;for(let r of this.workers(t)){if(n.type===tn&&this.fieldCount(e,r)>=fo){this.msg("\xC5kern \xE4r full",i.team[r]);continue}this.ctype[r]!==n.type&&(this.carry[r]=0),this.ctype[r]=n.type,this.job[r]=1,this.jnode[r]=e,this.jtry[r]=0,this.orderTo(r,n.x,n.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>8||e===3&&!1)return;if(qr[e]!==void 0&&qr[e]!==this.sim.folk[a]){this.msg("Inte ditt folks byggnad",a);return}let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,Ln[e]);if(l>=0){this.msg("F\xF6r lite "+Hn[l],a);return}this.pay(a,Ln[e],1);let c;if(e===J.field)c=this.addField(n,i,!1,a);else{let[h,u]=ur[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:po[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:Vi[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/ot,this.sim.z[i]/ot);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!this.trainable(n).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,en[e]);if(i>=0){this.msg("F\xF6r lite "+Hn[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,en[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Xr[e])}trainable(t){let e=(vo[t.kind]??[]).slice();for(let[n,i]of Yv[this.sim.folk[t.team]]??[])n===t.kind&&!e.includes(i)&&e.push(i);return e}trade(t,e){if(this.sim.folk[t]!==2)return;let n=Math.floor(e/3),i=e%3;if(!(n===i||n>2||i>2)){if(!this.buildings.some(r=>r.team===t&&r.kind===J.market&&r.done&&!r.dead)){this.msg("Du beh\xF6ver en Marknad",t);return}if(this.res[t*3+n]<100){this.msg("F\xF6r lite "+Hn[n],t);return}this.res[t*3+n]-=100,this.res[t*3+i]+=75}}pack(t,e){let n=this.buildings[t];!n||n.dead||n.team!==e||n.kind!==J.camp||!n.done||(this.destroy(t),this.res[e*3+1]+=50,this.msg("L\xE4gret packat, 50 Virke tillbaka",e))}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,en[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Xr[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===tn&&this.fieldCount(l,r)>=fo)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==J.hearth&&a.kind!==J.store&&a.kind!==J.camp)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/ot,a=t.z[n]/ot;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*this.gatherPct(n)>=Vv[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===tn?dn:o.type,o.type!==tn&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=Gv&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===tn?0:this.ctype[n];this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0;let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=$v[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.kind===J.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue.shift(),r=this.spawnAt(n,i);n.queue.length&&(n.timer=Xr[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}gatherPct(t){let e=this.sim,n=e.team[t];if(e.folk[n]===2)return 114;if(e.folk[n]===3)return 116;if(e.folk[n]!==0||e.skifte.sea>.4)return 100;let i=this.buildings.find(o=>o.team===n&&o.kind===J.hearth&&!o.dead);if(!i)return 100;let r=e.x[t]/ot-i.x,a=e.z[t]/ot-i.z;return r*r+a*a<400?120:100}toDrop(t){let e=this.sim,n=e.x[t]/ot,i=e.z[t]/ot,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===J.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==J.field){let i=Math.max(e.hw,e.hd)+1.2,r=Math.floor(e.x-i-n.ox),a=Math.floor(e.x+i-n.ox),o=Math.floor(e.z-i-n.oz),l=Math.floor(e.z+i-n.oz);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){if(h<0||c<0||h>=n.n||c>=n.n)continue;let u=n.ox+h+.5,d=n.oz+c+.5;this.distToBld(e,u,d)<.35&&(n.blocked[c*n.n+h]=0)}this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=ur[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:Vi[t]};return t===J.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:tn,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===J.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(dr,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}};var _o=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let f=0;f<d.length;f+=2){let x=h+d[f],g=u+d[f+1];x<0||g<0||x>=e||g>=e||(c[g*e+x]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/ot,t.z[r]/ot,Wr[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==J.field&&i(r.team,r.x,r.z,r.kind===J.hearth?14:r.kind===J.tower?13:r.kind===J.beacon?24:8);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}};var Md=60,jv=3,Kv=1200*5,Zv=50,Jv=["Sandviken","R\xF6dhamn","Korpholmen","Gr\xE4svall","Bryggebo"],yo=class{constructor(t){this.sim=t;this.list=[];this.on=!1;this.timer=[0,0]}setup(){let t=this.sim,e=t.eco,n=t.grid;if(this.list.length)return;let i=e.buildings.find(C=>C.team===0&&C.kind===J.hearth),r=e.buildings.find(C=>C.team===1&&C.kind===J.hearth)??i,a=n.n,o=new Uint8Array(a*a),l=[],c=t.cellOf(i.x,i.z-7),h=t.freeCell(c.i,c.j);o[h]=1,l.push(h);for(let C=0;C<l.length;C++){let T=l[C],A=T%a,k=T/a|0;for(let[y,E]of[[1,0],[-1,0],[0,1],[0,-1]]){let F=A+y,H=k+E;if(F<0||H<0||F>=a||H>=a)continue;let K=H*a+F;!o[K]&&!n.blocked[K]&&(o[K]=1,l.push(K))}}let u=(i.x+r.x)/2,d=(i.z+r.z)/2,f=r.x-i.x,x=r.z-i.z,g=Math.hypot(f,x)||1,p=-x/g,m=f/g,_=[[0,0],[1,-.28],[1,.3],[-1,-.2],[-1,.25]],v=_e?1.45:1,b=[[0,0],[24*v,-.24],[-24*v,.24],[24*v,.24],[-24*v,-.24]];for(let C=0;C<5;C++){let T=!1;for(let A=0;A<64&&!T;A+=2)for(let k=0;k<6.3&&!T;k+=.8){let y=Math.round(u+p*b[C][0]+f*b[C][1]+Math.cos(k)*A)+.5,E=Math.round(d+m*b[C][0]+x*b[C][1]+Math.sin(k)*A)+.5,F=t.cellOf(y,E);if(F.i<3||F.j<3||F.i>=a-3||F.j>=a-3)continue;let H=!0;for(let K=F.j-2;K<=F.j+2&&H;K++)for(let L=F.i-2;L<=F.i+2;L++)if(n.blocked[K*a+L]||!o[K*a+L]){H=!1;break}H&&(this.list.some(K=>Math.hypot(K.x-y,K.z-E)<14)||e.buildings.some(K=>!K.dead&&Math.hypot(K.x-y,K.z-E)<13)||(this.list.push({x:y,z:E,owner:-1,trust:0,name:Jv[C]}),T=!0))}}}feed(t,e){let n=this.list[e];if(!n||!this.on)return;let i=this.sim.eco;if(n.owner===t){n.owner=-1,n.trust=Math.min(n.trust,30),i.msg("Du sl\xE4ppte "+n.name,t);return}if(n.owner>=0&&n.trust>40){i.msg(n.name+" \xE4r redan bunden",t);return}if(i.res[t*3]<Md){i.msg("F\xF6r lite Mat (60 beh\xF6vs)",t);return}i.res[t*3]-=Md,n.owner=t,n.trust=25,i.msg(n.name+" f\xF6rs\xF6rjs nu av dig",t)}held(t){let e=0;for(let n of this.list)n.owner===t&&n.trust>=Zv&&e++;return e}step(){if(!this.on||!this.list.length)return;let t=this.sim,e=t.eco;if(t.tick%60===0)for(let n of this.list){n.owner>=0&&(e.res[n.owner*3]>=1?(e.res[n.owner*3]-=1,n.trust=Math.min(100,n.trust+2)):n.trust-=3);let i=0;for(let r=0;r<t.count;r++)!t.combat.alive[r]||t.type[r]===0||n.owner>=0&&t.team[r]===n.owner||Math.abs(t.x[r]/ot-n.x)<7&&Math.abs(t.z[r]/ot-n.z)<7&&i++;i&&(n.trust-=Math.min(10,3+i)),n.trust<=0&&(n.trust=0,n.owner>=0&&(e.msg(n.name+" f\xF6ll ifr\xE5n",n.owner),n.owner=-1))}for(let n=0;n<2;n++)this.timer[n]=this.held(n)>=jv?this.timer[n]+1:0}winner(){for(let t=0;t<2;t++)if(this.timer[t]>=Kv)return t;return-1}hash(t){for(let e of this.list)t(e.owner+1),t(e.trust);t(this.timer[0]),t(this.timer[1])}};function bo(s,t,e){return vt(s,t)<e+.25||Sn(s,t,-1.5+5*e)}function Mo(s=!0){let t=lo,e=-Qn,n=-Qn,i=new Uint8Array(t*t);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=e+l+.5,h=n+o+.5,u=s&&bo(c,h,0)||In(c,h)>.9;!u&&gd(c,h,.1)&&(u=!0),i[o*t+l]=u?1:0}let r=hr(),a=(o,l,c)=>{let h=Math.floor(o-c-e),u=Math.floor(o+c-e),d=Math.floor(l-c-n),f=Math.floor(l+c-n);for(let x=d;x<=f;x++)for(let g=h;g<=u;g++){if(g<0||x<0||g>=t||x>=t)continue;let p=e+g+.5,m=n+x+.5;Math.hypot(p-o,m-l)<=c+.5&&(i[x*t+g]=1)}};for(let o of r.trees)a(o.x,o.z,.45);for(let o of r.rocks)o.s>.7&&a(o.x,o.z,o.s*.85);return{n:t,ox:e,oz:n,blocked:i}}var Sd=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],ms=4,Uc=["I","II","III","IV"],Ed=1200,Qv=1e3,t_=1800,kc=["V\xE5tt","Torrt","Storm"],e_=[1.5,-1.2,0],So=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=Mo(!1).blocked,this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=bo(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice()}cost(t){let e=this.cost0(t);return e&&this.sim.folk[t]===3?e.map(n=>Math.floor(n*3/5)):e}cost0(t){let e=this.level[t];if(e>=ms)return null;if(e===this.stage)return this.pending||this.stage>=ms?null:Sd[this.stage];let n=Sd[e];return this.sim.tick-this.lastDone<=t_?n.map(r=>r>>1):n}script(t){this.pending||this.stage>=ms||(this.pending={team:0,variant:t,at:this.sim.tick+Ed,all:!0},this.sim.eco.events.push({kind:"shift",text:"warn",node:t,bld:this.stage}))}isLeader(t){return this.level[t]===this.stage&&this.stage<ms&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===2&&this.sim.folk[t]===3?2:e===1?1:0,at:this.sim.tick+Ed},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+Qv}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,e.all?this.level[0]=this.level[1]=this.stage:this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base;if(t===2){this.storm();return}let l=Math.max(-2.6,Math.min(3.2,this.sea+e_[t])),c=new Uint8Array(i*i);for(let g=0;g<i;g++)for(let p=0;p<i;p++)c[g*i+p]=bo(n.ox+p+.5,n.oz+g+.5,l)?1:0;let h=(g,p)=>{for(let m of r.buildings)if(!(m.dead||m.kind===J.field)&&r.distToBld(m,g,p)<.6)return!0;return!1},u=[],d=[];for(let g=0;g<i*i;g++){if(a[g]===c[g])continue;let p=n.ox+g%i+.5,m=n.oz+(g/i|0)+.5;c[g]?(n.blocked[g]=1,u.push(g)):!o[g]&&!h(p,m)&&(n.blocked[g]=0,d.push(g))}this.diff||(this.diff=new Int8Array(i*i));for(let g=0;g<i*i;g++)this.diff[g]=c[g]===this.initWater[g]?0:c[g]?1:-1;this.changed=[...u,...d].map(g=>({x:n.ox+g%i+.5,z:n.oz+(g/i|0)+.5})),this.water=c,this.sea=l,e.invalidateFlows();for(let g of r.buildings){if(g.dead)continue;let p=e.cellOf(g.x,g.z);p.i>=0&&p.j>=0&&p.i<i&&p.j<i&&c[p.j*i+p.i]&&a[p.j*i+p.i]===0&&r.destroy(g.id)}for(let g=0;g<e.count;g++)if(e.combat.alive[g]&&e.blockedFx(e.x[g],e.z[g])){let p=e.cellOf(e.x[g]/ot,e.z[g]/ot),m=e.freeCell(p.i,p.j);e.x[g]=e.px[g]=(n.ox+m%i+.5)*ot|0,e.z[g]=e.pz[g]=(n.oz+(m/i|0)+.5)*ot|0,e.ord[g]=0,r.clear(g)}r.nodes.forEach((g,p)=>{if(!g.alive||g.kind==="field")return;let m=e.cellOf(g.x,g.z);(m.i>=0&&m.j>=0&&c[m.j*i+m.i]&&!a[m.j*i+m.i]||t===1&&g.kind==="bus"&&g.idx%5<3||t===0&&g.kind==="ore"&&vt(g.x,g.z)<l+.9)&&(g.alive=!1,r.events.push({kind:"depleted",node:p}))});let f=(g,p,m,_,v)=>{let b=[];for(let C of g){if(b.length>=m)break;if(!v(C))continue;let T=n.ox+C%i+.5,A=n.oz+(C/i|0)+.5;if(b.some(y=>Math.hypot(y.x-T,y.z-A)<_))continue;b.push({x:T,z:A});let k=p(T,A);r.nodes.push(k),r.events.push({kind:"node",node:r.nodes.length-1})}},x=g=>{let p=0;for(let m of[1,-1,i,-i]){let _=g+m;_>=0&&_<i*i&&!n.blocked[_]&&p++}return p};t===1?f(d,(g,p)=>({x:g,z:p,type:Wi,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,g=>x(g)>=3):f(u,(g,p)=>({x:g,z:p,type:dn,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,g=>x(g)>=1)}storm(){this.init();let t=this.sim,e=t.grid,n=e.n,i=t.eco;this.changed=[],i.nodes.forEach((l,c)=>{l.alive&&(l.kind==="cyp"||l.kind==="oli"||l.kind==="pin")&&(l.idx*7+c)%5<2&&(l.alive=!1,this.changed.push({x:l.x,z:l.z}),i.events.push({kind:"depleted",node:c}))});let r=i.buildings[0],a=i.buildings.find(l=>l.team===1&&!l.dead)??r,o=0;for(let l=10;l<60&&o<10;l+=5)for(let c=0;c<6.3&&o<10;c+=.7){let h=o%2?a:r,u=Math.round(h.x+Math.cos(c+l)*l)+.5,d=Math.round(h.z+Math.sin(c+l)*l)+.5,f=t.cellOf(u,d);f.i<1||f.j<1||f.i>=n-1||f.j>=n-1||e.blocked[f.j*n+f.i]||i.canPlace(2,u,d,0)||i.nodes.some(x=>x.alive&&Math.hypot(x.x-u,x.z-d)<6)||(i.nodes.push({x:u,z:d,type:1,kind:"sapl",idx:-1,amt:60,alive:!0,reach:2.2,bld:-1}),i.events.push({kind:"node",node:i.nodes.length-1}),this.changed.push({x:u,z:d}),o++)}t.invalidateFlows()}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}};var n_=[{name:"L\xE4rling",workers:9,wave0:6,waveGrow:2,grace:1200*8,period:40,barracks:1,armyCap:7},{name:"Ges\xE4ll",workers:20,wave0:16,waveGrow:3,grace:1200*5.5,period:14,barracks:2,armyCap:24},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3},{name:"Veteran",workers:44,wave0:26,waveGrow:6,grace:1200*4.5,period:4,barracks:5}];function qi(s,t){let e=n_[s];return t===2?{...e,name:e.name+" (Skuggan)",wave0:Math.max(7,e.wave0-5),grace:e.grace-600}:t===3?{...e,name:e.name+" (F\xF6rbundaren)",wave0:e.wave0+3}:{...e,name:e.name+(t===0?" (Vargen)":" (Bonden)")}}var Xi=class{constructor(t,e,n,i=0){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.phase=0;this.stageT=0;this.stuck=new Map;this.saveCost=[0,0,0];this.saving=!1;this.saveStart=-1;this.saveCool=0;this.oreLack=!1;this.thr=n.wave0+i%4-1,i&&(this.cfg={...n,workers:n.workers+i%3*2-2,grace:n.grace+(i*7%5-2)*400})}persona(){let t=this.cfg.name;return t.includes("Bonden")?1:t.includes("Skuggan")?2:t.includes("F\xF6rbundaren")?3:0}save(t){let e=this.sim,n=this.team;if(this.saveStart<0&&(this.saveStart=e.tick),e.tick-this.saveStart>1200*6){this.saveStart=-1,this.saveCool=e.tick+1200*3;return}this.saving=!0,this.saveCost=t,this.oreLack=e.eco.res[n*3+2]<t[2]+40}skifte(){if(this.saving=!1,this.oreLack=!1,this.sim.tick<this.saveCool)return;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0)return;let r=t.eco,a=[0,1,2].every(l=>r.res[n*3+l]>=i[l]+40);if(e.level[n]<e.stage){a?this.cmd({type:"shift",ids:[],kind:0}):this.save(i);return}let o=1200*[4.5,9,14,19][e.stage];if(!(t.tick<o)){if(!a){this.save(i);return}this.saveStart=-1,this.cmd({type:"shift",ids:[],kind:t.folk[n]===3&&e.stage===2?2:e.stage===0?1:1-(e.variants[e.stage-1]??0)%2})}}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;this.skifte();let r=e.buildings.find(M=>M.team===n&&M.kind===J.hearth&&M.done&&!M.dead),a=M=>e.res[n*3+M],o=M=>a(0)>=M[0]&&a(1)>=M[1]&&a(2)>=M[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0,0,0,0,0,0,0,0,0],d=t.folk[n];for(let M=0;M<t.count;M++)if(!(t.team[M]!==n||!t.combat.alive[M]))if(u[t.type[M]]++,t.type[M]===0){l.push(M);let I=e.job[M];I>=1&&I<=3&&e.jnode[M]>=0&&h[e.nodes[e.jnode[M]].type]++}else c.push(M);let f=l.filter(M=>e.job[M]===0&&t.ord[M]===0),x=e.buildings.filter(M=>M.team===n&&M.kind===J.barracks&&!M.dead),g=r??x[0],p=g?g.x:0,m=g?g.z:0;for(let M of e.buildings){if(M.team!==n||M.done||M.dead||M.kind===J.field)continue;let I=this.stuck.get(M.id);if(!I||I.p!==M.prog){this.stuck.set(M.id,{p:M.prog,t:t.tick});continue}if(t.tick-I.t>600&&t.tick%100===0&&l.length){let z=l.slice().sort((N,$)=>Math.hypot(t.x[N]/ot-M.x,t.z[N]/ot-M.z)-Math.hypot(t.x[$]/ot-M.x,t.z[$]/ot-M.z)).slice(0,3);this.cmd({type:"assist",ids:z,bld:M.id})}}let _=e.buildings.some(M=>M.team===n&&!M.done&&!M.dead&&M.kind!==J.field&&!(this.stuck.has(M.id)&&t.tick-this.stuck.get(M.id).t>1800));r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&!(this.saving&&l.length>=14)&&o(en[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let v=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,b=()=>f[0]??l.find(M=>e.job[M]===1||e.job[M]===2);if(!_&&g&&l.length&&!(this.saving&&!v)){if(v&&a(1)>=Ln[J.house][1]){let M=this.spot(J.house,p,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:l.filter(z=>z===I||e.job[z]===2&&Math.hypot(t.x[z]/ot-M.x,t.z[z]/ot-M.z)<20).slice(0,3),kind:J.house,x:M.x,z:M.z})}else if(x.length<i.barracks&&a(1)>=Ln[J.barracks][1]+20&&l.length>=8){let M=this.spot(J.barracks,p,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I,l[l.length-1]],kind:J.barracks,x:M.x,z:M.z})}}let C=e.buildings.filter(M=>M.team===n&&M.kind===J.field&&!M.dead).length;if(!_&&!this.saving&&g&&a(1)>=60&&h[dn]+h[tn]>C*fo-1&&l.length>=8){let M=this.spot(J.field,p,m),I=b();M&&I!==void 0&&C<6&&this.cmd({type:"build",ids:[I],kind:J.field,x:M.x,z:M.z})}let T=e.buildings.filter(M=>M.team===n&&M.kind===J.store&&!M.dead).length;if(!_&&!this.saving&&a(1)>=60&&T<4&&l.length>=8){let M=-1,I=15;for(let z of l){let N=e.job[z];if(N<1||N>3)continue;let $=e.nodes[e.jnode[z]];if(!$||$.type===Wi)continue;let V=1e9;for(let Z of e.buildings)Z.team===n&&!Z.dead&&Z.done&&(Z.kind===J.hearth||Z.kind===J.store)&&(V=Math.min(V,e.distToBld(Z,$.x,$.z)));V>I&&(I=V,M=e.jnode[z])}if(M>=0){let z=e.nodes[M],N=!1;for(let $=4;$<11&&!N;$+=1.5)for(let V=0;V<6.3&&!N;V+=.5){let Z=Math.round((z.x+Math.cos(V)*$)*2)/2,G=Math.round((z.z+Math.sin(V)*$)*2)/2;if(!e.canPlace(d===1?J.camp:J.store,Z,G,n)){let Q=l.filter(lt=>(e.job[lt]===1||e.job[lt]===2)&&Math.hypot(t.x[lt]/ot-z.x,t.z[lt]/ot-z.z)<14).slice(0,2);Q.length&&(this.cmd({type:"build",ids:Q,kind:d===1?J.camp:J.store,x:Z,z:G}),N=!0)}}}}let A=Math.max(1,l.length);if(l.length>=10){for(let M=0;M<3;M++)if(a(M)>250){let I=-1,z=120;for(let N=0;N<3;N++)N!==M&&a(N)<z&&!(N===2&&x.length===0)&&(z=a(N),I=N);if(I>=0){let N=l.filter(V=>{let Z=e.job[V];return(Z===1||Z===2)&&e.jnode[V]>=0&&(e.nodes[e.jnode[V]].type===M||M===0&&e.nodes[e.jnode[V]].type===tn)}).slice(0,2),$=I===0?tn:I===1?dr:Wi;for(let V of N){let Z=e.nearestNode($,p,m,70,V);Z>=0&&this.cmd({type:"gather",ids:[V],node:Z})}}}}let k=this.saving?this.oreLack?[.4,.3,.3]:[.4,.5,.1]:[.6,.28,.12];for(let M of f){let I=dn,z=-9;for(let V of[dn,dr,Wi]){if(V===Wi&&x.length===0)continue;let Z=k[V]*A-(h[V]+(V===dn?h[tn]:0));Z>z&&(z=Z,I=V)}let N=I===dn?e.nearestNode(tn,p,m,40,M):-1,$=I===dn?e.nearestNode(dn,p,m,45,M):-1;I===dn&&$>=0&&(N<0||h[tn]>h[dn])&&(N=$),I!==dn&&(N=e.nearestNode(I,p,m,70,M)),N<0&&(N=e.nearestNode(dr,p,m,80,M)),N>=0&&(this.cmd({type:"gather",ids:[M],node:N}),h[e.nodes[N].type]++)}let y=t.villages;if(y.on&&g&&t.tick%(i.period*(this.persona()===3?3:5))===n*7%(i.period*(this.persona()===3?3:5))&&y.list.filter(I=>I.owner===n).length<(this.persona()===3?5:4)&&a(0)>=200){let I=-1,z=1e9;y.list.forEach((N,$)=>{if(N.owner===n||N.owner>=0&&N.trust>40)return;let V=Math.hypot(N.x-p,N.z-m);V<z&&(z=V,I=$)}),I>=0&&this.cmd({type:"feed",ids:[],kind:I})}if(g&&!_&&!this.saving){if(d===0&&e.buildings.filter(M=>M.team===n&&M.kind===J.tower&&!M.dead).length<Math.min(1,Math.floor(t.tick/(1200*3)))&&a(1)>=100&&a(2)>=60){let M=this.spot(J.tower,p,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.tower,x:M.x,z:M.z})}if(d===2&&!e.buildings.some(M=>M.team===n&&M.kind===J.market&&!M.dead)&&a(1)>=140&&l.length>=10){let M=this.spot(J.market,p,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.market,x:M.x,z:M.z})}}if(d===2&&t.tick%400===n*60%400&&e.buildings.some(M=>M.team===n&&M.kind===J.market&&M.done&&!M.dead)){let M=0,I=0;for(let N=1;N<3;N++)a(N)>a(M)&&(M=N),a(N)<a(I)&&(I=N);a(M)>=450&&a(I)<130&&M!==I&&this.cmd({type:"trade",ids:[],kind:M*3+I});let z=e.buildings.find(N=>N.team===n&&N.kind===J.market&&N.done&&!N.dead);z&&z.queue.length<2&&u[11]<4&&c.length>=8&&o(en[11])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.cmd({type:"train",ids:[],bld:z.id,utype:11}),z&&z.queue.length<2&&u[7]<6&&c.length>=this.thr-8&&o(en[7])&&e.pop(n)<e.popCap(n)&&t.tick>=i.grace-1200&&this.cmd({type:"train",ids:[],bld:z.id,utype:7})}if(d===1){let M=e.buildings.find(I=>I.team===n&&I.kind===J.camp&&I.done&&!I.dead);M&&M.queue.length<2&&u[10]<4&&c.length>=8&&o(en[10])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&t.tick%100===n*20%100&&this.cmd({type:"train",ids:[],bld:M.id,utype:10})}if(d===3&&g&&!_&&!this.saving&&t.tick>1200*4&&!e.buildings.some(M=>M.team===n&&M.kind===J.beacon&&!M.dead)&&a(1)>=130&&a(2)>=50){let M=this.spot(J.beacon,p,m),I=b();M&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.beacon,x:M.x,z:M.z})}let E=M=>o(M)&&(!this.saving||[0,1,2].every(I=>M[I]===0||a(I)>=this.saveCost[I]+40));for(let M of x){if(!M.done||M.queue.length>=2||c.length>=(i.armyCap??999))continue;let I=d===0?9:d===3?12:-1;if(I>=0&&u[I]<4&&c.length>=8&&E(en[I])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4){this.cmd({type:"train",ids:[],bld:M.id,utype:I}),u[I]++;continue}let z=d===0?5:d===1?6:d===3?8:-1,N=z===5?1:z===6?7:5;if(z>=0&&u[z]<N&&c.length>=5&&E(en[z])&&e.pop(n)<e.popCap(n)&&t.tick>1200*3){this.cmd({type:"train",ids:[],bld:M.id,utype:z}),u[z]++;continue}let $=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];(this.persona()===0||this.persona()===2)&&u[3]<(u[1]+u[2])*.7?$.splice(0,0,...$.splice($.indexOf(3),1)):u[3]*5>(u[1]+u[2]+3)*1.5&&$.splice($.indexOf(3),1);for(let V of $)if(E(en[V])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:M.id,utype:V}),u[V]++;break}}let F=this.sim.eco.buildings.filter(M=>M.team!==n&&!M.dead&&M.kind!==J.field),H=-1,K=e.buildings.filter(M=>M.team===n&&!M.dead&&M.kind!==J.field);if(K.length){for(let M=0;M<t.count&&H<0;M++)if(!(t.team[M]===n||!t.combat.alive[M])){for(let I of K)if(Math.hypot(t.x[M]/ot-I.x,t.z[M]/ot-I.z)<18){H=M;break}}}let L=c.filter(M=>t.combat.tgt[M]<0&&t.combat.tgtB[M]<0&&t.ord[M]!==2);if(H>=0){let M=L.filter(I=>!t.combat.amove[I]||t.ord[I]===0);M.length&&this.cmd({type:"move",ids:M,x:t.x[H]/ot,z:t.z[H]/ot,amove:!0});return}let O=t.tick>1200*3.5||F.some(M=>t.fog.at(n,M.x,M.z)>0);if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&O&&F.length&&(this.waving=!0,this.phase=0,this.stageT=t.tick,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!F.length){this.waving=!1,g&&this.cmd({type:"move",ids:c,x:p+4,z:m+4});return}let M=0,I=0;for(let V of c)M+=t.x[V]/ot,I+=t.z[V]/ot;M/=c.length,I/=c.length;let z=F[0],N=1e18;if(t.villages.on){let V=t.villages.list.filter(Z=>Z.owner>=0&&Z.owner!==n&&Z.trust>=30).sort((Z,G)=>Math.hypot(Z.x-M,Z.z-I)-Math.hypot(G.x-M,G.z-I))[0];if(V&&(this.persona()===2||t.tick%2400<1500)){let Z=L.filter(G=>t.ord[G]===0||!t.combat.amove[G]);Z.length&&this.cmd({type:"move",ids:Z,x:V.x,z:V.z,amove:!0});return}}for(let V of F){let G=(V.x-M)**2+(V.z-I)**2-(V.kind===J.hearth?400:0)-0;G<N&&(N=G,z=V)}if(this.phase===0&&g){let V=p-z.x,Z=m-z.z,G=Math.hypot(V,Z)||1,Q=z.x+V/G*24,lt=z.z+Z/G*24,bt=0;for(let gt of c)Math.hypot(t.x[gt]/ot-Q,t.z[gt]/ot-lt)<11&&bt++;if(bt>=c.length*.8||t.tick-this.stageT>1e3)this.phase=1;else{let gt=c.filter(At=>t.combat.tgt[At]<0&&t.combat.tgtB[At]<0&&Math.hypot(t.x[At]/ot-Q,t.z[At]/ot-lt)>9);gt.length&&(t.tick-this.stageT)%(i.period*6)<i.period&&this.cmd({type:"move",ids:gt,x:Q,z:lt,amove:!0});return}}let $=L.filter(V=>t.ord[V]===0||!t.combat.amove[V]);$.length&&this.cmd({type:"move",ids:$,x:z.x,z:z.z,amove:!0})}}};var Dn=[{name:"F\xF6rsta h\xF6sten",seed:7,level:0,persona:1,folk:0,opp:1,goal:"tutorial",passive:!0,intro:["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.","Havsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.","Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],goalText:"Bygg ett Hus och ett Lager och v\xE4xa till 24 folk.",tip:"Handledningen i h\xF6rnet visar n\xE4sta steg."},{name:"Sv\xE4lten",seed:21,level:0,persona:1,folk:0,opp:2,goal:"conquer",nodeScale:.6,startRes:[120,120,0],intro:["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.","Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.","Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",tip:"Bygg \xE5krar tidigt, de tar aldrig slut."},{name:"Vadst\xE4llet",seed:33,level:1,persona:0,folk:0,opp:1,goal:"survive",minutes:12,shifts:[{at:5,variant:0}],intro:["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.","\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.","H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],goalText:"\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",tip:"Bygg inte f\xF6r n\xE4ra stranden. V\xE5gen tar husen."},{name:"Torkans pris",seed:58,level:1,persona:1,folk:3,opp:2,goal:"conquer",shifts:[{at:3,variant:1}],intro:["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.","Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Bergsfolket i norr kommer snart.","Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",tip:"Efter torkan finns ny malm i den torra botten."},{name:"Byarna",seed:91,level:1,persona:1,folk:2,opp:1,goal:"league",league:!0,intro:["Mellan er och St\xE4ppvandrarna ligger fyra byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.","Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.","Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],goalText:"F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",tip:"Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."},{name:"H\xF6vdingens fall",seed:117,level:1,persona:0,folk:1,opp:0,goal:"chief",towers:3,intro:["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.","St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.","N\xE4r h\xF6vdingen faller, faller riket."],goalText:"F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",tip:"Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."},{name:"Sista Skiftet",seed:140,level:2,persona:1,folk:0,opp:3,goal:"conquer",shifts:[{at:3,variant:0},{at:7,variant:1},{at:11,variant:2}],intro:["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.","Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.","Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",tip:"Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."}];function wd(s,t){let e=Dn[t];s.folk=[e.folk,e.opp],s.scn={idx:t,shifts:(e.shifts??[]).map(r=>({tick:Math.round(r.at*1200),variant:r.variant,done:!1})),baseHouses:0,baseStores:0};let n=s.eco;if(e.nodeScale)for(let r of n.nodes)r.type!==3&&(r.amt=Math.max(8,Math.round(r.amt*e.nodeScale)));if(e.startRes)for(let r=0;r<3;r++)n.res[r]=e.startRes[r];if(e.towers){let r=n.buildings.find(o=>o.team===1&&o.kind===J.hearth),a=0;for(let o=11;o<24&&a<e.towers;o+=1.5)for(let l=.3;l<6.3&&a<e.towers;l+=1.1){let c=Math.round(r.x+Math.cos(l)*o)+.5,h=Math.round(r.z+Math.sin(l)*o)+.5;n.placeBuilding(J.tower,1,c,h)&&a++}}e.league&&(s.villages.on=!0,s.villages.setup()),s.scn.baseHouses=n.buildings.filter(r=>r.team===0&&r.kind===J.house&&!r.dead).length,s.scn.baseStores=n.buildings.filter(r=>r.team===0&&r.kind===J.store&&!r.dead).length;let i=qi(e.level,e.persona);return e.passive?{...i,grace:1200*90,waveGrow:0}:i}function Td(s){let t=s.scn;if(!t)return null;let e=Dn[t.idx],n=s.eco;for(let i of t.shifts)!i.done&&s.tick>=i.tick-1200&&!s.skifte.pending&&(i.done=!0,s.skifte.script(i.variant));if(e.goal==="survive"&&s.tick>=(e.minutes??10)*1200)return[0,"\xF6verlevde"];if(e.goal==="chief"){let i=!1;for(let r=0;r<s.count;r++)if(s.team[r]===1&&s.type[r]===4&&s.combat.alive[r]){i=!0;break}if(!i)return[0,"h\xF6vding"]}if(e.goal==="tutorial"){let i=n.buildings.filter(a=>a.team===0&&a.kind===J.house&&a.done&&!a.dead).length,r=n.buildings.filter(a=>a.team===0&&a.kind===J.store&&a.done&&!a.dead).length;if(i>t.baseHouses&&r>t.baseStores&&n.pop(0,!1)>=24)return[0,"handledning"]}return null}function Ad(s){let t=s.scn,e=s.villages;if(!t)return e.on?`F\xF6rbund: du ${e.held(0)}/3 byar, datorn ${e.held(1)}/3`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:""):"";let n=Dn[t.idx],i=s.eco;if(n.goal==="survive"){let a=Math.max(0,(n.minutes??10)*60-Math.floor(s.tick/20));return`\xD6verlev: ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} kvar`}if(n.goal==="league")return`F\xF6rbund: du ${e.held(0)}/3 byar`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:", datorn "+e.held(1)+"/3");if(n.goal==="chief")return"F\xE4ll fiendens h\xF6vding";if(n.goal==="tutorial"){let a=i.buildings.filter(l=>l.team===0&&l.kind===J.house&&l.done&&!l.dead).length-t.baseHouses,o=i.buildings.filter(l=>l.team===0&&l.kind===J.store&&l.done&&!l.dead).length-t.baseStores;return`Hus ${Math.min(1,a)}/1 \xB7 Lager ${Math.min(1,o)}/1 \xB7 Folk ${Math.min(24,i.pop(0,!1))}/24`}let r=t.shifts.find(a=>!a.done);return"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern"+(r?` \xB7 Skifte om ${Math.max(0,Math.ceil((r.tick-s.tick)/1200))} min`:"")}var Yr=20,Eo=1/Yr,ot=256,Fc=[1.4,1.7,1.9,2.8,1.9,1.3,3.3,2.5,1.8,1.5,3.2,2.2,1.9];var Nc=[1,1,0,-1,-1,-1,0,1],zc=[0,1,1,1,0,-1,-1,-1],i_=[10,14,10,14,10,14,10,14],s_=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],r_=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678],wo=class{constructor(t,e=1200){this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.scn=null;this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new mo(this),this.combat=new ho(this),this.fog=new _o(this),this.skifte=new So(this),this.villages=new yo(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.born=new Int32Array(e),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++)if(!n.blocked[a*i+o])for(let l=0;l<8;l++){let c=o+Nc[l],h=a+zc[l];if(c<0||h<0||c>=i||h>=i||n.blocked[h*i+c]){this.near[a*i+o]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1)}setupVillage(){this.eco.setupWorld(Rd,Cd)}spawn(t,e,n,i){if(this.count>=this.cap)return-1;let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*ot),this.z[r]=this.pz[r]=Math.round(i*ot),this.type[r]=t,this.team[r]=e,this.born[r]=this.tick,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/ot}wz(t){return this.z[t]/ot}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=x=>{let g=c++;for(l[g]=x;g>0;){let p=g-1>>1;if(l[p]<=l[g])break;let m=l[p];l[p]=l[g],l[g]=m,g=p}},u=()=>{let x=l[0];l[0]=l[--c];let g=0;for(;;){let p=2*g+1,m=p+1,_=g;if(p<c&&l[p]<l[_]&&(_=p),m<c&&l[m]<l[_]&&(_=m),_===g)break;let v=l[_];l[_]=l[g],l[g]=v,g=_}return x};for(o[t]=0,h(t);c>0;){let x=u(),g=x&65535,p=x>>>16;if(p>o[g])continue;let m=g%i,_=g/i|0;for(let v=0;v<8;v++){let b=m+Nc[v],C=_+zc[v];if(b<0||C<0||b>=i||C>=i)continue;let T=C*i+b;if(n.blocked[T]||v&1&&(n.blocked[_*i+b]||n.blocked[C*i+m]))continue;let A=p+i_[v]+(this.near[T]?5:0);A<o[T]&&(o[T]=A,h(A<<16|T))}}let d=new Uint8Array(r).fill(255);for(let x=0;x<r;x++){if(o[x]>=a||x===t)continue;let g=x%i,p=x/i|0,m=a,_=255;for(let v=0;v<8;v++){let b=g+Nc[v],C=p+zc[v];if(b<0||C<0||b>=i||C>=i)continue;let T=C*i+b;o[T]>=a||n.blocked[T]||v&1&&(n.blocked[p*i+b]||n.blocked[C*i+g])||o[T]<m&&(m=o[T],_=v)}d[x]=_}let f={dir:d,cost:o,key:t};if(this.flows.set(t,f),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let x=this.flowOrder.shift();this.activeFlow(x)?this.flowOrder.push(x):this.flows.delete(x)}return f}chaseFlow(t){let e=this.cellOf(this.tx[t]/ot,this.tz[t]/ot),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}applyCmd(t){let e=this.eco;if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="feed"){this.villages.feed(t.team??0,t.kind??0);return}if(t.type==="trade"){e.trade(t.team??0,t.kind??0);return}if(t.type==="pack"){e.pack(t.tbld??-1,t.team??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n){let i={ids:t,x:e,z:n};{let r=i.ids.filter(_=>_>=0&&_<this.count).sort((_,v)=>_-v);if(!r.length)return;let a=this.grid,o=this.cellOf(i.x,i.z),l=this.nearestFree(o.i,o.j),c=l%a.n,h=l/a.n|0,u=a.ox+c+.5,d=a.oz+h+.5,f=this.flowFor(l),x=r.length,g=[],p=2.399963229728653;for(let _=0,v=0;g.length<x&&v<x*14;v++,_++){let b=.95*Math.sqrt(_+.5)*.9,C=_*p,T=i.x+0+b*Rd(C),A=i.z+0+b*Cd(C);if(this.isBlocked(T,A))continue;let k=this.cellOf(T,A),y=k.j*a.n+k.i;k.i<0||k.j<0||k.i>=a.n||k.j>=a.n||f.cost[y]>Math.round(b*15+40)||g.push([T,A])}for(;g.length<x;)g.push([u,d]);r.map(_=>({id:_,d:(this.x[_]/ot-u)**2+(this.z[_]/ot-d)**2})).sort((_,v)=>_.d-v.d||_.id-v.id).forEach((_,v)=>{let b=_.id;this.tx[b]=Math.round(g[v][0]*ot),this.tz[b]=Math.round(g[v][1]*ot),this.ord[b]=1,this.flowId[b]=f.key,this.stall[b]=0,this.lx[b]=this.x[b],this.lz[b]=this.z[b]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.applyCmd(a);this.queue.length=0}if(this.eco.step(),this.combat.step(),this.skifte.step(),this.villages.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/ot,l=this.z[a]/ot,c=Fc[this.type[a]]*(this.folk[this.team[a]]===1,1),h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,f=(this.z[a]>>8)-e.oz>>1;for(let C=-1;C<=1;C++)for(let T=-1;T<=1;T++){let A=d+T,k=f+C;if(!(A<0||k<0||A>=this.hn||k>=this.hn))for(let y=this.head[k*this.hn+A];y!==-1;y=this.next[y]){if(y===a)continue;let E=o-this.x[y]/ot,F=l-this.z[y]/ot,H=E*E+F*F;if(H>=r)continue;let K=Math.sqrt(H),L,O;if(K<.001){let I=a*2654435761>>>0&3;L=I&1?1:-1,O=I&2?1:-1,K=.001}else L=E/K,O=F/K;let M=(i-K)/i*(this.ord[y]?.7:1)*(this.team[y]===this.team[a]?1:1.2);h+=L*M,u+=O*M}}let x=0,g=0;if(this.ord[a]){let C=this.tx[a]/ot,T=this.tz[a]/ot,A=C-o,k=T-l,y=Math.sqrt(A*A+k*k);if((this.tick+a)%10===0){let F=Math.abs(this.x[a]-this.lx[a])/ot+Math.abs(this.z[a]-this.lz[a])/ot;this.lx[a]=this.x[a],this.lz[a]=this.z[a],F<c*.5*10*Eo?this.stall[a]+=10:this.stall[a]=0}let E=this.ord[a]===2;if(!E&&(y<.22||y<3.2&&this.stall[a]>=30||this.stall[a]>=120)||E&&this.stall[a]>=120)this.ord[a]=0,this.stall[a]=0,E&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,C,T)?1:0);let F=A/y,H=k/y;if(!this.los[a]){let L=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(L){let O=o-e.ox-.5,M=l-e.oz-.5,I=Math.floor(O),z=Math.floor(M),N=O-I,$=M-z,V=0,Z=0,G=0;for(let Q=0;Q<2;Q++)for(let lt=0;lt<2;lt++){let bt=I+lt,gt=z+Q;if(bt<0||gt<0||bt>=t||gt>=t)continue;let At=L.dir[gt*t+bt];if(At===255)continue;let Nt=(lt?N:1-N)*(Q?$:1-$)+.001;V+=s_[At]*Nt,Z+=r_[At]*Nt,G+=Nt}if(G>0){let Q=Math.sqrt(V*V+Z*Z);Q>.001&&(F=V/Q,H=Z/Q)}}}let K=Math.min(c,y/Eo);x=F*K,g=H*K}}let p=this.ord[a]?2.2:1.6;x+=h*p,g+=u*p;let m=Math.sqrt(x*x+g*g),_=c*1.25;m>_&&(x=x/m*_,g=g/m*_),!this.ord[a]&&m<.12&&(x=0,g=0);let v=Math.round((o+x*Eo)*ot),b=Math.round((l+g*Eo)*ot);this.blockedFx(v,b)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],b)?(v=this.x[a],b=this.z[a]):v=this.x[a]:b=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=v,this.z[a]=b}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(a,o)=>{this.winner=a,this.endTick=this.tick,this.reason=o},i=Td(this);if(i){n(i[0],i[1]);return}let r=this.villages.on?this.villages.winner():-1;r>=0?n(r,"f\xF6rbund"):e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e),this.villages.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/ot,this.z[e]/ot)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},fr=1024,Pd=new Float64Array(fr),Id=new Float64Array(fr);(()=>{let s=6.283185307179586;for(let t=0;t<fr;t++){let e=t/fr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));Id[t]=n,Pd[t]=i}})();function Ld(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*fr)&fr-1}function Rd(s){return Pd[Ld(s)]}function Cd(s){return Id[Ld(s)]}var Oc=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null;this.musicOn=!0;this.mood=0;this.mTimer=null;this.mStep=0;this.mGain=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}setMusic(t){this.musicOn=t,this.mGain&&(this.mGain.gain.value=t?.55:0)}setMood(t){this.mood=t}startMusic(){if(!this.ctx||this.mTimer!==null)return;let t=this.ctx;this.mGain=t.createGain(),this.mGain.gain.value=this.musicOn?.55:0,this.mGain.connect(this.master);let e=[0,3,5,7,10,12,7,5],n=[0,1,5,6,7,3,1,0],i=[0,-2,3,1,-5,0,-2,-5],r=(o,l,c,h,u=0)=>{let d=t.currentTime+u,f=t.createOscillator(),x=t.createGain();f.type=c,f.frequency.value=o,this.env(x,d,.35,l,h),f.connect(x),x.connect(this.mGain),f.start(d),f.stop(d+l+.5)},a=()=>{if(!this.ctx||!this.musicOn||this.muted)return;let o=this.mood,l=o===2?i:o===1?n:e,c=o===2?98:o===1?110:123.47,h=this.mStep++,u=l[(h*3+(h>>2))%l.length],d=c*Math.pow(2,(u+(o===0&&h%8===7,12))/12);r(d,o===1?1.4:2.6,o===2?"sawtooth":"triangle",o===2?.05:.08),h%4===0&&(r(c/2,7,"sine",.16),r(c*.75,7,"sine",.07,.1)),o===1&&h%2===0&&this.tone(c,c*.9,.18,"square",.03)};a(),this.mTimer=window.setInterval(a,1900)}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},ze=new Oc;var Vn={uTime:pe.time,uSun:pe.sunDir,uShallow:{value:new it(ee.waterShallow)},uDeep:{value:new it(ee.waterDeep)},uFoam:{value:new it(ee.foam)},uSkyH:{value:new it(12572904)},uSkyZ:{value:new it(4884168)},uSunCol:{value:new it(16773328)},uFogCol:{value:new it(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:ei},uLight:{value:1},uSea:{value:0}};function Dd(s){Vn.uHeight.value=s;let t=new Le(ei*1.6,ei*1.6,1,1);t.rotateX(-Math.PI/2);let e=new he({uniforms:Vn,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${cr}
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
      }`});e.toneMapped=!0;let n=new Qt(t,e);return n.position.y=0,n.renderOrder=2,n}var ii=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),To=[ii(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),ii(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),ii(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),ii(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),ii(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),ii(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),ii(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),ii(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),ii(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),ii(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],J1=new it,a_=new it,pr=(s,t,e,n)=>s.setHex(t).lerp(a_.setHex(e),n),Ao=class{constructor(t){this.sun=new Qa(16777215,3);this.hemi=new Ja(16777215,5592388,1);this.fog=new Xa(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new D;this.exposure=1.05;this.uni={uZen:{value:new it},uHor:{value:new it},uSunDir:pe.sunDir,uSunCol:{value:new it},uTime:pe.time,uCloud:pe.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new Nr(900,48,24),n=new he({uniforms:this.uni,side:Je,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${cr}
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
        }`});this.sky=new Qt(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<To.length-2&&e>To[n+1].h;)n++;let i=To[n],r=To[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let x=(e-5.5)/14;o=4+Math.sin(x*Math.PI)*56,l=Mn(-100,100,x)}else{let g=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(g*Math.PI)*40,l=Mn(80,-80,g)}let c=Ve.degToRad(o),h=Ve.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),pe.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;pr(this.sun.color,i.sun,r.sun,a),this.sun.intensity=Mn(i.sunI,r.sunI,a),pr(this.hemi.color,i.sky,r.sky,a),pr(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=Mn(i.hemiI,r.hemiI,a)*.95,pr(this.uni.uZen.value,i.zen,r.zen,a),pr(this.uni.uHor.value,i.hor,r.hor,a),pr(this.fog.color,i.fog,r.fog,a),this.fog.density=Mn(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=Mn(i.expo,r.expo,a),pe.cloudAmount.value=Mn(i.cloud,r.cloud,a);let d=u?0:1,f=e<12?1-Ve.smoothstep(e,5.6,7.4):Ve.smoothstep(e,18.2,20.2);this.glow=Math.max(d,f),this.uni.uNight.value=this.glow,Vn.uSkyH.value.copy(this.uni.uHor.value),Vn.uSkyZ.value.copy(this.uni.uZen.value),Vn.uSunCol.value.copy(this.sun.color),Vn.uFogCol.value.copy(this.fog.color),Vn.uFogDen.value=this.fog.density,Vn.uLight.value=Ve.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}};var Vt=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new te;this.v=new D;this.c=new it}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=g=>{var m;let p=(m=this.ex)[g]??(m[g]=[]);for(;p.length<o;)p.push(0);return p},[c,h,u,d]=i.grad??[0,1,1,1],f=i.jitter??0;for(let g=0;g<a.count;g++){if(this.v.fromBufferAttribute(a,g),f){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,C=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*f,this.v.y+=(b-Math.floor(b)-.5)*f,this.v.z+=(C-Math.floor(C)-.5)*f}let p=Ve.clamp((this.v.y-c)/(h-c||1),0,1),m=(u+(d-u)*p)*(i.shade??1),_=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),_)for(let v in _)l(v).push(_[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*m,this.c.g*m,this.c.b*m),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let x=this.pos.length/3;for(let g in this.ex)for(;this.ex[g].length<x;)this.ex[g].push(0);r.dispose()}build(){let t=new le;t.setAttribute("position",new $t(this.pos,3)),t.setAttribute("color",new $t(this.col,3));for(let e in this.ex)t.setAttribute(e,new $t(this.ex[e],1));return t.computeVertexNormals(),t}},eb=new te,Ud=new Jn,kd=new $s,Nd=new D,zd=new D;function R(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return kd.set(a,o,l),Ud.setFromEuler(kd),Nd.set(s,t,e),zd.set(n,i,r),new te().compose(Nd,Ud,zd)}var tt=(s,t,e)=>{let n=new _i(s,t,e);return n.translate(0,t/2,0),n},et=(s,t,e,n=8)=>{let i=new Js(s,t,e,n);return i.translate(0,e/2,0),i},ge=(s,t,e=8)=>et(.001,s,t,e),Bt=(s=1,t=1)=>new Fi(s,t);function Yi(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=pe.time,i.uniforms.uWind=pe.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function Fd(s,t){let e=new cs({depthPacking:Br});return Yi(e,s,t),e}var Ro=fs(77),mn=(s,t)=>s+(t-s)*Ro(),Od=s=>s[Math.floor(Ro()*s.length)];function o_(){let s=new Vt;s.add(et(.12,.2,.9,6),R(),5913894,{grad:[0,.9,.6,1]});let n=ee.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(Bt(1,1),R(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(ge(.2,.9,6),R(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function l_(){let s=new Vt,t=7231032;return s.add(et(.2,.3,1.2,6),R(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(et(.12,.2,1.4,6),R(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(et(.1,.17,1.1,5),R(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(Bt(1,1),R(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function c_(){let s=new Vt,t=6965806;return s.add(et(.18,.3,3.6,7),R(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(et(.1,.15,1.3,5),R(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(Bt(1,1),R(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function h_(){let s=new Vt;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(Bt(1,1),R(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function u_(s){let t=new Vt,e=fs(s),n=Bt(1,1);return t.add(n,R(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function d_(){let s=new Vt;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new le,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new we(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,R(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function Bd(s,t,e,n,i={}){let r=new Re({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Yi(r,e,n);let a=new Ae(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=Fd(e,n)),a.frustumCulled=!1,a}var f_=[];function Hd(s,t){let e=new Di;e.name="props";let n=new ie,i=new it,r=hr(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(O,M,I,z,N,$=0)=>{let V=Bd(O,M.length,z,N);return M.forEach((Z,G)=>{let Q=vt(Z.x,Z.z)+$-.05;n.position.set(Z.x,Q,Z.z),n.rotation.set(0,Z.rot,0),n.scale.set(Z.s*(.9+Z.tint*.2),Z.s*(.9+(1-Z.tint)*.25),Z.s*(.9+Z.tint*.2)),n.updateMatrix(),V.setMatrixAt(G,n.matrix),i.setHex(Od(I)).multiplyScalar(.86+Z.tint*.3),V.setColorAt(G,i),f_.push({x:Z.x,z:Z.z,r:1.2*Z.s})}),V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),e.add(V),V},f=d(o_(),a,[16777215],5.3,.22),x=d(l_(),o,ee.treeOlive,3.6,.16),g=d(c_(),l,ee.treePine,6.2,.2),p=d(h_(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),m={cyp:f,oli:x,pin:g,bus:p},_=new te().makeScale(0,0,0),v=(O,M)=>{let I=m[O];I&&(I.setMatrixAt(M,_),I.instanceMatrix.needsUpdate=!0)},b=[ee.rock,ee.rockDark,11708820,9077880];for(let O=0;O<3;O++){let M=h.filter((z,N)=>N%3===O),I=Bd(u_(11+O*7),M.length,1,0,{roughness:.96});M.forEach((z,N)=>{n.position.set(z.x,vt(z.x,z.z)-z.s*.12,z.z),n.rotation.set(mn(-.1,.1),z.rot,mn(-.1,.1)),n.scale.set(z.s,z.s*mn(.7,1.1),z.s*mn(.85,1.2)),n.updateMatrix(),I.setMatrixAt(N,n.matrix),i.setHex(Od(b)).multiplyScalar(mn(.85,1.12)),I.setColorAt(N,i)}),I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),e.add(I)}let C=d_(),T=new Re({vertexColors:!0,roughness:1});Yi(T,1,.5);let A=new Ae(C,T,t);A.receiveShadow=!1,A.castShadow=!1,A.frustumCulled=!1;let k=0;for(let O=0;O<t*5&&k<t;O++){let M=mn(-72,72),I=mn(-72,72),z=vt(M,I);if(z<1.05||or(M,I,0)||Sn(M,I,0)||In(M,I)>.7||Hi(M,I)>.3&&Ro()<.9)continue;let N=un.fbm(M*.09+2,I*.09-5,2)*.5+.5;if(Ro()>N*1.3)continue;let $=mn(.32,.7)*(.7+N*.6);n.position.set(M,z-.02,I),n.rotation.set(0,mn(0,6.28),0),n.scale.set($*1.3,$,$*1.3),n.updateMatrix(),A.setMatrixAt(k,n.matrix);let V=me(.42,.72,un.fbm(M*.045+30,I*.045-10,3)*.5+.5);i.setHex(ee.grassLush).lerp(new it(ee.grassDry),V).multiplyScalar(mn(.85,1.25)),A.setColorAt(k,i),k++}A.count=k,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),e.add(A);let y=new Vt;y.add(new Fi(.07,0),R(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),y.add(et(.012,.012,.28,3),R(),5799994);let E=new Re({vertexColors:!0,roughness:.7});Yi(E,.36,.5);let F=1800,H=new Ae(y.build(),E,F);H.frustumCulled=!1;let K=[15979322,16249832,11561680,15231578,15769648],L=0;for(let O=0;O<F*6&&L<F;O++){let M=mn(-Qe,Qe),I=mn(-Qe,Qe),z=vt(M,I);if(z<1.2||z>7||or(M,I,0)||Sn(M,I)||Hi(M,I)>.2||In(M,I)>.6)continue;let N=un.fbm(M*.15+5,I*.15-8,2);if(N<.12)continue;n.position.set(M,z-.02,I),n.rotation.set(0,mn(0,6),0);let $=mn(.8,1.5);n.scale.set($,$,$),n.updateMatrix(),H.setMatrixAt(L,n.matrix),i.setHex(K[Math.floor(N*40)%K.length]),H.setColorAt(L,i),L++}return H.count=L,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),e.add(H),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function Vd(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new ja(t),r=new Le(2,2);r.rotateX(-Math.PI/2);let a=new Ie({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Ae(r,a,s.length),l=new ie;return s.forEach((c,h)=>{l.position.set(c.x,vt(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var Vc={uNight:{value:0}},Bc={A:new it(ee.teamA),B:new it(ee.teamB)};function Wd(s,t){Bc.A.setHex(s),Bc.B.setHex(t)}function Gn(s){let t=new Re({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=pe.time,e.uniforms.uTeam={value:Bc[s]},e.uniforms.uNight=Vc.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}var ut=ee,p_=new it(ut.wall),m_=s=>p_.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),Ei={extra:{aTeam:1}},Po={extra:{aGlow:1}};function $i(s,t,e,n,i,r,a=0){s.add(tt(i+.3,r+.18,.16),R(t,e,n,1,1,1,0,a,0),ut.timberDark),s.add(tt(i,r,.2),R(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function si(s,t,e,n,i,r,a=0){s.add(tt(i+.14,r+.14,.1),R(t,e-.07,n,1,1,1,0,a,0),ut.timberDark),s.add(tt(i,r,.14),R(t,e,n+.01,1,1,1,0,a,0),14263882,Po)}function gs(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(et(.09,.09,a,6),R(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),ut.timber,{grad:[0,a,.6,1]})}}function Hc(s,t,e,n,i,r=.35){s.add(tt(t+.3,r,.28),R(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(tt(t+.3,r,.28),R(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(tt(.28,r,e),R(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(tt(.28,r,e),R(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function Gd(s,t,e,n,i){s.add(tt(.9*i,.25*i,.4*i),R(t,e,n),ut.stone,{grad:[0,.25*i,.8,1.1]}),s.add(ge(.16*i,1*i,6),R(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),ut.stone,{grad:[0,1*i,.85,1.2]}),s.add(ge(.16*i,1*i,6),R(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),ut.stone,{grad:[0,1*i,.85,1.2]})}function g_(s,t,e,n,i){s.add(et(.34,.34,.2,8),R(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(et(.42,.28,i,10),R(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(et(.5,.42,.28,10),R(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(tt(1.1,.22,1.1),R(t,e+.48+i,n),ut.stone,{grad:[0,.22,.85,1.1]})}function $r(s,t,e,n,i,r,a=0){s.add(et(.07,.09,i,6),R(t,e,n,1,1,1,0,a,0),ut.timberDark,{grad:[0,i,.6,1]}),s.add(Bt(.16,0),R(t,e+i+.1,n),ut.bronze);let o=new Le(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function Io(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let f=u*(r/2)*(1-d/l),x=u*(r/2)*(1-(d+1)/l),g=h(f),p=h(x),m=new le,_=u>0?[-i/2,g,f,i/2,g,f,i/2,p,x,-i/2,g,f,i/2,p,x,-i/2,p,x]:[-i/2,g,f,i/2,p,x,i/2,g,f,-i/2,g,f,-i/2,p,x,i/2,p,x];m.setAttribute("position",new $t(_,3)),s.add(m,R(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new le,f=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new $t(f,3)),s.add(d,R(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function x_(s){let t=new Vt,e=ut.wall;t.add(tt(13,.7,10),R(0,-.5,0),ut.stone,{grad:[-.5,.2,.7,1.05]}),t.add(tt(12,.4,9),R(0,.2,0),ut.stone,{grad:[.2,.6,.85,1.1]}),t.add(tt(5.2,.2,1.1),R(0,0,5.4),ut.stone,{grad:[0,.2,.8,1]}),t.add(tt(5,.2,.8),R(0,.2,4.95),ut.stone,{grad:[0,.2,.9,1.1]}),t.add(tt(8.4,.5,6.2),R(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(tt(8,3,5.8),R(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(tt(8.1,.45,5.9),R(0,3.15,-.4),8947848,{...Ei}),gs(t,8,3.55,2.55,14,0,.7),gs(t,8,3.55,-3.35,14,0,.7),t.add(tt(8.6,.25,6.4),R(0,4,-.4),ut.timber,{grad:[4,4.25,.7,1]}),Hc(t,8.4,6.2,4.25,e,.5),t.add(tt(4.6,2.1,3.8),R(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(tt(4.7,.3,3.9),R(.3,6.35,-1.2,1,1,1),ut.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;Io(t,a,l,o,n,i,r,ut.roofClay,8),t.add(et(.12,.12,n+.8,6),R(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),ut.timber),Gd(t,a-2.7,l+r-.1,o,1.1),Gd(t,a+2.7,l+r-.1,o,1.1),t.add(et(.45,.55,.8,8),R(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(tt(7.4,.2,2.6),R(0,.6,3.25),ut.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])g_(t,c,.8,3.7,2.35);t.add(tt(7.6,.35,2.4),R(0,4.1,3.2),ut.timber,{grad:[4.1,4.45,.7,1]}),t.add(tt(7.7,.5,.3),R(0,4.4,4.45),8947848,{...Ei}),t.add(tt(7.6,.18,2.5),R(0,4.45,3.2),ut.roofClay,{grad:[4.45,4.65,.8,1.1]}),$i(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])si(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])si(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(tt(3.2,2.3,4.4),R(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(tt(3.4,.22,4.6),R(c*5.6,2.9,-.8),ut.timber,{grad:[2.9,3.12,.7,1]}),Hc(t,3.2,4.4,3.12,e,.38),gs(t,3.2,2.7,1.45,5,0,.5),si(t,c*5.6,1.6,1.42,.5,.7);$r(t,-5.9,.5,4.6,6.2,2.2),$r(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(et(.22,.36,.7,8),R(c,.2,5.9),ut.bronze,{grad:[0,.7,.7,1.2]}),t.add(Bt(.2,0),R(c,1,5.9),16747050,{...Po});return t.build()}function jr(s,t){let e=new Vt,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=m_(n(4)),l=(s-1)%5;if(e.add(tt(i+.3,.55,r+.3),R(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(et(c,c+.08,a+.3,12),R(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(ge(c+.55,2.1,12),R(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(et(.1,.1,.5,5),R(0,.3+a+2,0),ut.timberDark),$i(e,0,.3,c+.02,.85,1.55),si(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(tt(c,u,h),R(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(tt(c+.2,.2,h+.2),R(0,.3+u,0),ut.timber,{grad:[0,.2,.7,1]}),Hc(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(tt(c+.25,.14,h+.25),R(0,.3+u,0),ut.timber),Io(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(tt(.4,1.2,.4),R(c*.28,.3+u+.6,-h*.15),ut.stone)}gs(e,c,u-.05,h/2,5,0,.45),gs(e,c,u-.05,-h/2,5,0,.45),$i(e,-c*.18,.3,h/2+.02,.85,1.55),si(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&si(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&si(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(tt(.5,.2,.5),R(-c*.18,.3,h/2+.55),ut.stone),l===0&&(n(6)>.5?(e.add(tt(c*.55,1.4,h*.6),R(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(tt(c*.62,.18,h*.68),R(-c*.12,2.1+u,-h*.1),ut.timber),si(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(et(.3,.38,.6,8),R(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(et(.12,.3,.2,8),R(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(tt(.6,.38*(c+1),.5),R(i/2+.35,.3,-r*.35+c*.5),ut.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(et(.05,.06,1.7,5),R(-i/2-.9,.2,r*.35),ut.timberDark),e.add(et(.05,.06,1.7,5),R(-i/2-.9,.2,-r*.1),ut.timberDark),e.add(et(.04,.04,r*.5,5),R(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),ut.timber);let c=new Le(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,R(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new Le(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,R(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),ut.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(et(.2,.3,.55,8),R(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(et(.16,.22,.4,8),R(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function Gc(){let s=new Vt;s.add(tt(8.6,.3,6.4),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(et(.2,.24,3,7),R(r,.2,a),ut.timber,{grad:[.2,3.2,.65,1.05]});s.add(tt(8.8,.22,.4),R(0,3.15,2.8),ut.timberDark),s.add(tt(8.8,.22,.4),R(0,3.15,-2.8),ut.timberDark);let t=9.6,e=7,n=2.3;Io(s,0,3.2,0,t,e,n,13214810,12),s.add(tt(9.8,.2,.5),R(0,3.2+n-.05,0),6965802),s.add(tt(9.7,.4,.2),R(0,2.7,3.2),8947848,{...Ei});let i=(r,a,o,l)=>{s.add(et(.2*o,.35*o,.45*o,8),R(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(Bt(1,1),R(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(et(.12*o,.17*o,.35*o,8),R(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(Bt(1,1),R(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(tt(.9,.7,.9),R(1.6+r*1,.2,1.4),ut.timber,{grad:[.2,.9,.7,1.05]});return s.add(tt(1.1,.7,1.1),R(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(tt(1.8,.2,1.1),R(-1.2,.55,1.4),ut.timber),s.add(et(.45,.45,.12,12),R(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),ut.timberDark),s.add(et(.45,.45,.12,12),R(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),ut.timberDark),s.build()}function Co(s){let t=new Vt,e=9,n=7;t.add(tt(e+.8,.14,n+.8),R(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(tt(e,.22,n/i*.55),R(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(ge(.1,h,4),R(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(et(.07,.09,.8,5),R(a,0,o),ut.timber);t.add(et(.05,.07,1.9,5),R(e/2-1.3,0,.5),ut.timber),t.add(et(.04,.04,1.2,5),R(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),ut.timber),t.add(Bt(.22,1),R(e/2-1.3,2,.5),14272928),t.add(ge(.34,.3,6),R(e/2-1.3,2.15,.5),6965802);let r=new Le(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,R(e/2-1.3,1.45,.5),ut.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function Wc(s){let t=new Vt;t.add(tt(12.4,.5,6.6),R(0,-.2,0),ut.stone,{grad:[-.2,.3,.7,1.05]}),t.add(tt(11.4,2.5,4.4),R(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(tt(11.5,.4,4.5),R(0,2.2,-.8),8947848,{...Ei}),gs(t,11.4,2.7,1.43,16,0,.6),gs(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;Io(t,0,2.8,-.8,e,n,i,ut.roofClay,8),t.add(et(.1,.1,e+.6,6),R((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),ut.timber),$i(t,0,.3,1.43,1.9,2),$i(t,-4,.3,1.43,1.4,1.8),$i(t,4,.3,1.43,1.4,1.8),si(t,-2,1.5,1.45,.45,.6),si(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(tt(.12,1.1,.12),R(a,.2,2.5),ut.timberDark),t.add(tt(1,.1,.1),R(a+.5,.9,2.5),ut.timberDark),t.add(et(.025,.025,2.4,4),R(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(ge(.06,.22,4),R(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(et(.5,.5,.1,14),R(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...Ei}),t.add(Bt(.14,0),R(-3.6+r*2.4,1.3,1.62),ut.bronze);t.add(et(3.2,3.2,.1,24),R(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(et(.12,.14,1.9,6),R(r,0,6.4),ut.timber),t.add(tt(.9,.12,.12),R(r,1.3,6.4),ut.timber),t.add(Bt(.2,0),R(r,1.85,6.4),13087364);return $r(t,5.6,0,3.1,5.2,1.8),t.build()}function Xc(s){let t=new Vt;t.add(et(2.6,2.9,.6,10),R(0,-.3,0),ut.stone,{grad:[0,.6,.7,1.1]}),t.add(et(1.7,2.2,6.4,10),R(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(et(1.75,1.75,.5,10),R(0,3.7,0),8947848,{...Ei}),t.add(et(2.35,1.75,.6,10),R(0,6.5,0),ut.timber,{grad:[6.5,7.1,.7,1]}),t.add(et(2.4,2.4,.22,10),R(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(tt(.7,.8,.5),R(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}$i(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(tt(.2,.7,.35),R(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...Po});return t.add(et(.07,.09,4,6),R(0,7,0),ut.timberDark),$r(t,0,7,0,4.2,2),t.build()}function v_(){let s=new Vt,t=15;s.add(tt(t,.22,1.9),R(-t/2+1,.55,0),ut.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(tt(.02,.01,1.92),R(-t+1+e*(t/28),.77,0),ut.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(et(.13,.15,2.6,6),R(-t+1.3+e*2.2,-1.6,n),ut.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(et(.2,.2,.5,8),R(-t+3+e*4,.77,1.2),6965802);return s.add(tt(1,.6,.8),R(-3.8,.77,-.6),ut.timber),s.add(tt(.9,.5,.7),R(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(et(.18,.28,.55,8),R(-6.1,.77,-.5),10834735),s.add(et(.18,.28,.55,8),R(-6.5,.77,.3),9652266),s.build()}function Xd(s){let t=new Vt,e=9,n=14,i=new le,r=[],a=[],o=[],l=v=>{let b=v/n,C=(b-.5)*e,T=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),A=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),k=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:C,beam:T,sheer:A,keel:k}},c=(v,b,C)=>[v,b,C],h=(v,b,C,T,A)=>{r.push(...v,...b,...C);for(let k=0;k<3;k++)a.push(T.r,T.g,T.b),o.push(A)},u=new it(9067058),d=new it(5913122),f=new it(8947848);for(let v=0;v<n;v++){let b=l(v),C=l(v+1);for(let T of[-1,1]){let A=c(b.x,b.keel,0),k=c(C.x,C.keel,0),y=c(b.x,(b.keel+b.sheer)*.4,T*b.beam),E=c(C.x,(C.keel+C.sheer)*.4,T*C.beam),F=c(b.x,b.sheer,T*b.beam*.92),H=c(C.x,C.sheer,T*C.beam*.92),K=c(b.x,b.sheer-.34,T*b.beam*.97),L=c(C.x,C.sheer-.34,T*C.beam*.97);T>0?(h(A,k,E,d,0),h(A,E,y,d,0),h(y,E,L,u,0),h(y,L,K,u,0),h(K,L,H,f,1),h(K,H,F,f,1)):(h(A,E,k,d,0),h(A,y,E,d,0),h(y,L,E,u,0),h(y,K,L,u,0),h(K,H,L,f,1),h(K,F,H,f,1))}}i.setAttribute("position",new $t(r,3)),i.setAttribute("color",new $t(a,3)),i.setAttribute("aTeam",new $t(o,1));let x=i.attributes.position;for(let v=0;v<x.count;v+=3);i.computeVertexNormals(),t.add(tt(e*.78,.12,1.9),R(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(tt(.12,.2,2.5),R(-3+v*1.5,.82,0),ut.timber);let g=v=>{t.add(et(.11,.17,2.2,6),R(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),ut.timber),t.add(Bt(.3,0),R(v*(e/2+.7),3,0),ut.bronze)};g(1),g(-1),t.add(et(.12,.17,6.6,7),R(.4,.6,0),ut.timberDark,{grad:[.6,7.2,.7,1]}),t.add(et(.07,.07,4.6,6),R(2.7,6,0,1,1,1,0,0,Math.PI/2),ut.timber),t.add(et(.07,.07,4.6,6),R(2.7,2.8,0,1,1,1,0,0,Math.PI/2),ut.timber);let p=new Le(4.3,3.1,10,6);p.translate(0,1.55,0),t.add(p,R(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,b)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let b of[-1,1])t.add(et(.035,.035,2.3,4),R(-2.2+v*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(et(.2,.3,.55,8),R(-1.8+v*.5,.64,.4),10834735);let m=t.build();return __([i,m])}function __(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new le,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new we(a,r))}return e}function qd(s){let t=Gn("A"),e=Gn("B"),n={},i=(a,o,l,c,h,u,d)=>{let f=new Qt(o,l);return f.castShadow=!0,f.receiveShadow=!0,f.position.set(c,d??vt(c,h),h),f.rotation.y=u,s.add(f),n[a]=f,f},r=a=>ni(a);return i("hearth",x_("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,jr(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",Gc(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",Co(1),(()=>{let a=Gn("A");return Yi(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",Co(2),(()=>{let a=Gn("A");return Yi(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",Wc("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",Xc("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",v_(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}function Yd(){let s=new Vt;s.add(et(3,3.1,.2,14),R(0,-.1,0),10718054,{grad:[-.1,.1,.8,1]}),s.add(et(2.6,2.7,1.5,14),R(0,.1,0),14733992,{grad:[.1,1.6,.75,1.1]}),s.add(ge(2.9,2.2,14),R(0,1.6,0),13811600,{grad:[1.6,3.8,.7,1.15]}),s.add(et(2.72,2.72,.3,14),R(0,1,0),8947848,{...Ei}),s.add(et(.05,.07,1.6,5),R(0,3.7,0),ut.timberDark),$r(s,0,3.8,0,1.4,1.2),$i(s,0,.1,2.62,1.1,1.2);for(let t=0;t<3;t++)s.add(tt(.7,.5,.6),R(2.2+t*.1,.1+t*.45,-1.8,1,1,1,0,.3*t,0),ut.timber);for(let t=0;t<6;t++){let e=t*1.05;s.add(et(.05,.05,1.2,4),R(Math.cos(e)*3.3,0,Math.sin(e)*3.3,1,1,1,0,0,0),ut.timberDark)}return s.build()}function $d(){let s=new Vt;s.add(tt(7.4,.3,6.2),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[t,e]of[[-3.2,2.5],[3.2,2.5],[-3.2,-2.5],[3.2,-2.5]])s.add(et(.16,.2,3.2,6),R(t,.2,e),ut.timber,{grad:[.2,3.4,.65,1.05]});for(let t=0;t<8;t++)s.add(tt(.92,.1,6.4),R(-3.2+t*.92,3.3+t%2*.02,0,1,1,1,0,0,(t%2,0)),t%2?15260864:8010394,{grad:[3.3,3.45,.9,1.1]});s.add(tt(7.5,.4,.2),R(0,3,3.1),8947848,{...Ei}),s.add(tt(5.6,.9,1),R(0,.2,-1.9),ut.timber,{grad:[.2,1.1,.7,1.05]});for(let t=0;t<5;t++)s.add(et(.2,.34,.45,8),R(-2.4+t*1.1,1.1,-1.9),t%2?11557167:10243626,{grad:[1.1,1.55,.7,1.2]});s.add(et(.04,.04,1.5,4),R(2.4,.2,1.3),ut.timberDark),s.add(tt(1.2,.05,.05),R(2.4,1.7,1.3),ut.bronze),s.add(et(.25,.25,.04,10),R(1.85,1.35,1.3),ut.bronze),s.add(et(.25,.25,.04,10),R(2.95,1.35,1.3),ut.bronze);for(let t=0;t<3;t++)s.add(et(.3,.3,1,8),R(-2.8+t*.7,.2,1.5,1,1,1,Math.PI/2,.2*t,0),[6965898,14263882,4885114][t],{grad:[.2,1.2,.8,1.15]});return s.build()}function jd(){let s=new Vt;s.add(et(1.3,1.5,.5,8),R(0,-.1,0),9407104,{grad:[-.1,.4,.8,1]}),s.add(et(.7,1,4.2,8),R(0,.4,0),14736587,{grad:[.4,4.6,.7,1.1]});for(let t of[1.4,2.6])s.add(et(.74,.74,.3,8),R(0,t,0),3828354,{grad:[t,t+.3,.9,1]});return s.add(et(1,.8,.3,8),R(0,4.6,0),6969928),s.add(et(.9,.5,.5,8),R(0,4.9,0),8947848,{...Ei}),s.add(Bt(.55,1),R(0,5.5,0),16756800,{...Po}),s.build()}var Kd=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],xe=ee;var y_=`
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
`;function qc(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=pe.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${y_}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function En(s,t,e,n=.16,i=0){s.add(Bt(n,1),R(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(Bt(.035,0),R(0,t-.01,i+n*.95),3810328)}function Wn(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(et(i*.8,i,.6,6),R(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(et(i*.95,i*1.15,.3,6),R(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(tt(.12,.06,.24),R(r*.11,0,.05),4862752,{extra:{aPart:a}})}function Xn(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(et(.045,.06,.5,6),R(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(Bt(.06,0),R(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(et(.065,.075,.2,6),R(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}var De={aTeam:1};function qn(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(et(e*.85,e*.7,n-.62,8),R(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(et(e*.74,e*.74,.07,8),R(0,.78,0,1,1,.7),r),i&&s.add(et(e*.72,e*1.05,i,9),R(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function b_(){let s=new Vt,t=13209443;return Wn(s,13281146,0,!0),qn(s,14930856,.28,1.1,.22),Xn(s,t,14008977),En(s,1.27,t),s.add(et(.3,.3,.025,12),R(0,1.4,0),14730090),s.add(ge(.16,.14,8),R(0,1.4,0),13676629),s.add(Bt(.2,1),R(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(tt(.5,.06,.34),R(0,1.05,-.12),8947848,{extra:De}),s.add(et(.02,.025,.95,5),R(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(tt(.3,.06,.1),R(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function M_(){let s=new Vt,t=12156244;return Wn(s,12556906,xe.bronze,!0,.085),qn(s,15326659,.34,1.14,.2),s.add(tt(.66,.1,.38),R(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),s.add(et(.3,.26,.38,8),R(0,.78,0,1,1,.72),xe.bronze,{grad:[.78,1.16,.75,1.3]}),Xn(s,t,15326659),En(s,1.3,t,.15),s.add(Bt(.2,1),R(0,1.34,0,1,.85,1),xe.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(tt(.05,.2,.42),R(0,1.5,-.02),8947848,{extra:De}),s.add(tt(.05,.16,.12),R(.17,1.22,.06),xe.bronze),s.add(tt(.05,.16,.12),R(-.17,1.22,.06),xe.bronze),s.add(et(.44,.44,.07,16),R(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(et(.46,.46,.05,16),R(.4,.64,.1,1,1,1,Math.PI/2,0,0),xe.bronze,{extra:{aPart:3}}),s.add(Bt(.1,1),R(.4,1.06,.2,1,1,.5),xe.bronze,{extra:{aPart:3}}),s.add(et(.022,.026,2.3,5),R(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.065,.3,5),R(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function S_(){let s=new Vt,t=14726284;return Wn(s,13217920,0,!0,.065),qn(s,13809798,.25,1.08,.17),s.add(tt(.5,.07,.34),R(0,.62,0),8947848,{extra:De,grad:[.62,.7,1,1]}),Xn(s,t,13809798),En(s,1.24,t,.145),s.add(et(.155,.155,.05,10),R(0,1.27,0),8947848,{extra:De}),s.add(Bt(.16,1),R(0,1.33,-.02,1,.5,1),3810328),s.add(Bt(.12,1),R(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(Bt(.04,0),R(.2,.84,.1),10131088),s.add(et(.012,.012,.8,4),R(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.045,0),R(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(tt(.07,.1,.05),R(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function E_(){let s=new Vt,t=14263418;Wn(s,10123858,0,!0,.07),qn(s,9402966,.25,1.08,.12,4862752),s.add(tt(.5,.07,.32),R(0,.9,0),8947848,{extra:De,grad:[.9,.97,1,1]}),Xn(s,t,9402966),En(s,1.24,t,.145),s.add(Bt(.165,1),R(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(tt(.04,.22,.04),R(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:De}),s.add(et(.27,.27,.05,12),R(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(Bt(.07,1),R(.36,1.05,.18,1,1,.5),xe.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(et(.016,.018,1.5,4),R(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(ge(.045,.2,4),R(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function w_(){let s=new Vt,t=12156244;Wn(s,12556906,xe.bronze,!0,.09),qn(s,15326659,.36,1.16,.24),s.add(et(.36,.3,.42,8),R(0,.78,0,1,1,.74),xe.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(tt(.7,.1,.4),R(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),Xn(s,t,xe.bronze),En(s,1.32,t,.155),s.add(Bt(.21,1),R(0,1.36,0,1,.9,1),xe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(tt(.08,.32,.5),R(0,1.5,-.02),8947848,{extra:De}),s.add(tt(.06,.12,.62),R(0,1.8,-.04),8947848,{extra:De});let e=new Le(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:De});let n=e.clone();return n.rotateY(Math.PI),s.add(n,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:De}),s.add(et(.38,.38,.06,16),R(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(et(.4,.4,.045,16),R(.42,.7,.1,1,1,1,Math.PI/2,0,0),xe.bronze,{extra:{aPart:3}}),s.add(tt(.07,1,.025),R(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(tt(.2,.04,.05),R(-.3,.07,.24),xe.bronze,{extra:{aPart:4}}),s.build()}function T_(){let s=new Vt,t=12156244;return Wn(s,9075292,xe.bronze,!0,.1),qn(s,12166266,.4,1.12,.12),s.add(tt(.8,.12,.45),R(0,.66,0),8947848,{extra:De,grad:[.62,.78,1,1]}),Xn(s,t,9075292),En(s,1.3,t,.16),s.add(Bt(.2,1),R(0,1.34,0,1,.75,1),6965802,{grad:[1.2,1.5,.8,1.2]}),s.add(et(.14,.16,2.1,7),R(0,1.05,0,1,1,1,Math.PI/2,0,0),8018486,{extra:{aPart:0}}),s.add(ge(.2,.35,6),R(0,1.05,1.2,1,1,1,Math.PI/2,0,0),xe.bronze),s.add(et(.2,.2,.06,8),R(0,1.05,.5,1,1,1,Math.PI/2,0,0),xe.bronze),s.build()}function A_(){let s=new Vt,t=14263418;s.add(tt(.5,.5,1.5),R(0,.55,0),8016432,{grad:[.55,1.05,.8,1.1],jitter:.02}),s.add(tt(.4,.55,.4),R(0,.95,.75,1,1,1,-.5,0,0),8016432),s.add(tt(.26,.3,.5),R(0,1.2,1.05,1,1,1,-.3,0,0),6964262),s.add(tt(.54,.06,.8),R(0,1.05,-.05),8947848,{extra:De});for(let[e,n,i]of[[.18,.55,1],[-.18,.55,2],[.18,-.55,2],[-.18,-.55,1]])s.add(et(.06,.08,.65,5),R(e,0,n),5913120,{extra:{aPart:i}});return s.add(tt(.08,.5,.1),R(0,.85,-.78,1,1,1,.5,0,0),2759184),s.add(et(.13,.12,.5,6),R(0,1,-.05),13217920),En(s,1.62,t,.13,-.05),s.add(et(.015,.015,1.5,4),R(.28,.9,0,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.04,.2,4),R(.28,2.35,.1),13813671,{extra:{aPart:4}}),s.build()}function R_(){let s=new Vt,t=13209443;return Wn(s,5917290,0,!0,.07),qn(s,6965898,.28,1.1,.2,14263882),s.add(tt(.55,.07,.34),R(0,.9,0),8947848,{extra:De}),Xn(s,t,6965898),En(s,1.25,t,.145),s.add(Bt(.16,1),R(0,1.3,0,1,.7,1),14263882,{grad:[1.2,1.45,.8,1.2]}),s.add(Bt(.1,1),R(-.2,.7,.1),14271594,{jitter:.02}),s.add(tt(.06,.7,.03),R(-.3,.1,.12,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(tt(.2,.04,.05),R(-.3,.75,.12),xe.bronze,{extra:{aPart:4}}),s.build()}function C_(){let s=new Vt,t=14726284;return Wn(s,3824234,0,!0,.065),qn(s,4881034,.27,1.12,.3),s.add(tt(.5,.06,.32),R(0,.92,0),8947848,{extra:De}),Xn(s,t,4881034),En(s,1.27,t,.145),s.add(ge(.2,.45,7),R(0,1.35,-.02),2771546),s.add(et(.02,.025,2.3,5),R(-.3,-.3,.1,1,1,1,.04,0,0),6965802,{extra:{aPart:4}}),s.add(Bt(.12,1),R(-.3,2,.2),8376575,{extra:{aPart:4,aTeam:0}}),s.add(tt(.5,.7,.04),R(0,.55,-.2,1,1,1,.1,0,0),5933722),s.build()}function P_(){let s=new Vt,t=12156244;return Wn(s,10127978,xe.bronze,!0,.095),qn(s,14273706,.38,1.14,.22),s.add(et(.38,.32,.46,8),R(0,.78,0,1,1,.76),xe.bronze,{grad:[.78,1.24,.75,1.35]}),s.add(tt(.72,.1,.42),R(0,.62,0),8947848,{extra:De,grad:[.62,.72,1,1]}),Xn(s,t,xe.bronze),En(s,1.32,t,.155),s.add(Bt(.22,1),R(0,1.37,0,1,.95,1),xe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(tt(.62,.95,.07),R(.38,.35,.16),16777215,{extra:{aPart:3,aTeam:1}}),s.add(tt(.66,.99,.05),R(.38,.33,.12),xe.bronze,{extra:{aPart:3}}),s.add(et(.02,.025,2,5),R(-.3,-.1,.1,1,1,1,.06,0,0),9071162,{extra:{aPart:4}}),s.add(ge(.05,.28,4),R(-.3,1.9,.22),13813671,{extra:{aPart:4}}),s.build()}function I_(){let s=new Vt,t=14263418;s.add(tt(.46,.46,1.4),R(0,.55,0),12096614,{grad:[.55,1,.8,1.1],jitter:.02}),s.add(tt(.38,.52,.38),R(0,.95,.7,1,1,1,-.5,0,0),12096614),s.add(tt(.24,.28,.46),R(0,1.18,.98,1,1,1,-.3,0,0),10518354),s.add(tt(.5,.06,.74),R(0,1.02,-.05),8947848,{extra:De});for(let[e,n,i]of[[.17,.5,1],[-.17,.5,2],[.17,-.5,2],[-.17,-.5,1]])s.add(et(.055,.075,.62,5),R(e,0,n),6965802,{extra:{aPart:i}});return s.add(et(.12,.11,.46,6),R(0,.98,-.05),5933642),En(s,1.58,t,.125,-.05),s.add(ge(.1,.35,5),R(0,1.72,-.05),15788752),s.add(et(.015,.02,1.2,4),R(-.3,.9,.15,1,1,1,0,0,0),6961690,{extra:{aPart:4}}),s.add(tt(.04,.9,.04),R(.28,1,0,1,1,1,.1,0,.3),9071162,{extra:{aPart:4}}),s.build()}function L_(){let s=new Vt,t=13209443;return Wn(s,3811914,xe.bronze,!0,.09),qn(s,4860522,.36,1.14,.2,14263882),s.add(tt(.7,.1,.4),R(0,.9,0),8947848,{extra:De}),s.add(et(.36,.3,.4,8),R(0,.8,0,1,1,.74),14263882,{grad:[.8,1.2,.75,1.3]}),Xn(s,t,4860522),En(s,1.3,t,.15),s.add(Bt(.18,1),R(0,1.35,0,1,.8,1),2759226,{grad:[1.2,1.5,.8,1.2]}),s.add(Bt(.07,0),R(0,1.52,0),14263882),s.add(tt(.1,1.15,.03),R(-.3,0,.2,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(tt(.28,.05,.06),R(-.3,.12,.2),14263882,{extra:{aPart:4}}),s.build()}function D_(){let s=new Vt,t=14726284;return Wn(s,3824234,xe.bronze,!0,.09),qn(s,4881034,.36,1.14,.26),s.add(tt(.7,.1,.4),R(0,.62,0),8947848,{extra:De}),s.add(et(.35,.3,.42,8),R(0,.8,0,1,1,.74),6982292,{grad:[.8,1.2,.75,1.3]}),Xn(s,t,4881034),En(s,1.3,t,.15),s.add(ge(.2,.4,7),R(0,1.36,-.02),2771546),s.add(Bt(.3,1),R(.4,.75,.15,.4,1.4,1),16777215,{extra:{aPart:3,aTeam:1}}),s.add(et(.035,.04,1.3,5),R(-.3,-.05,.1,1,1,1,.1,0,0),5913120,{extra:{aPart:4}}),s.add(Bt(.16,1),R(-.3,1.25,.2),8030868,{extra:{aPart:4}}),s.build()}var U_={worker:b_,holder:M_,slinger:S_,runner:E_,chief:w_,breaker:T_,rider:A_,hireling:R_,stormer:C_,guard:P_,archer:I_,bodyguard:L_,wavebreaker:D_},k_={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28,breaker:1.2,rider:1.1,hireling:.98,stormer:1,guard:1.1,archer:1.1,bodyguard:1.08,wavebreaker:1.08},Yc=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=U_[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new $t(new Float32Array(r),1));let a=new Re({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:La,stencilZPass:Ku});qc(a,!0,!0),this.mesh=new Ae(i,a,e),this.anim=new yi(new Float32Array(e*4),4),this.anim.setUsage(Qu),this.tcol=new yi(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new cs({depthPacking:Br});qc(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Ae(i,N_(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};function N_(){let s=new Ie({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:_c,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:Zu,stencilFail:$n,stencilZFail:$n,stencilZPass:$n});qc(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}var Lo={A:new it(ee.teamA),B:new it(ee.teamB)};function Jd(s,t,e){if(Lo.A.setHex(s),Lo.B.setHex(t),e)for(let n of e.agents){let i=e.meshes[n.type],r=Lo[n.team];i.tcol.setXYZ(n.slot,r.r,r.g,r.b),i.tcol.needsUpdate=!0}}var Zd={idle:0,walk:1,work:2,fight:3},mr=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new ie;this.meshes={};for(let n of Kd)this.meshes[n]=new Yc(n,n==="chief"?40:n==="worker"||n==="holder"||n==="slinger"||n==="runner"?e:160,t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:k_[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,Zd[n.mode],1,Math.random());let i=Lo[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=vt(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,Zd[e.mode],r,n.anim.getW(e.slot))}for(let e of Kd){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}};var gr={uNight:{value:0},uPx:{value:1}};function Do(s){let t=new le,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new we(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new we(e,4)),t.boundingSphere=new Fn(s.origin.clone(),200);let n=new he({transparent:!0,depthWrite:!1,blending:s.additive?Gs:Ui,uniforms:{uTime:pe.time,uWind:pe.wind,uNight:gr.uNight,uPx:gr.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new it(s.color0)},uC1:{value:new it(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new $a(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function Qd(s){let t=ni("hearth"),e=(r,a,o)=>new D(r,a,o),n=[],i=(r,a,o,l=1)=>Do({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=ni(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(Do({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(Do({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(Do({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var Uo=class{constructor(t){this.el=t;this.target=new D(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new D(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.rpend=null;this.wasDrag=!1;this.lx=0;this.ly=0;this.mouse=new xt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new er;this.cam=new cn(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===2&&(this.rpend={x:e.clientX,y:e.clientY},this.wasDrag=!1),e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag&&(this.el.style.cursor=""),this.drag=!1,this.rpend=null}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.rpend&&!this.drag&&Math.hypot(e.clientX-this.rpend.x,e.clientY-this.rpend.y)>7&&(this.drag=!0,this.wasDrag=!0,this.lx=e.clientX,this.ly=e.clientY,this.introOn=!1,this.el.style.cursor="grabbing"),this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=pn(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new D;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(vt(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=pn(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=pn(this.tDist*(1+t*1.2),14,120)),this.tT.x=pn(this.tT.x,-Qe,Qe),this.tT.z=pn(this.tT.z,-Qe,Qe);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),f=d*d*(3-2*d),x=new D(-58,22,30),g=new D(this.tT.x,0,this.tT.z);this.target.set(Ve.lerp(-28,this.tT.x,f),2.5,Ve.lerp(14,this.tT.z,f)),this.yaw=Ve.lerp(-.7,this.tYaw,f),this.dist=Ve.lerp(28,this.tDist,f),this.pitch=Ve.lerp(.5,.92,f),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=vt(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}};var ko=class{constructor(t,e){this.v=t;this.scene=e;this.flags=[];this.rings=[];this.built=!1;this.mat=Gn("A");this.ray=new D}build(){if(this.built)return;let t=this.v.sim.villages;t.list.length&&(this.built=!0,t.list.forEach((e,n)=>{for(let o=0;o<3;o++){let l=o*2.1+n,c=3.2+o%2*.8,h=new Qt(jr(n+o,"A"),this.mat);h.scale.setScalar(.62),h.position.set(e.x+Math.cos(l)*c,vt(e.x+Math.cos(l)*c,e.z+Math.sin(l)*c)-.05,e.z+Math.sin(l)*c),h.rotation.y=-l+1.2,h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let i=new Qt(new Js(.07,.09,4.6,6),new Re({color:4862752}));i.position.set(e.x,vt(e.x,e.z)+2.3,e.z),i.castShadow=!0,this.scene.add(i);let r=new Qt(new _i(1.6,.9,.06),new Re({color:8947848,emissive:2236962}));r.position.set(e.x+.85,vt(e.x,e.z)+4,e.z),this.scene.add(r),this.flags.push(r);let a=new Qt(new bi(4.6,5,40,1,0,.01),new Ie({color:16777215,transparent:!0,opacity:.8,side:Cn,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e.x,vt(e.x,e.z)+.15,e.z),a.renderOrder=3,this.scene.add(a),this.rings.push(a)}))}update(){if(!this.built)return;let t=this.v.sim.villages,e=this.v.folks;t.list.forEach((n,i)=>{let r=n.owner<0?8947848:new it(Gi[e[n.owner]].color).multiplyScalar(n.owner===1&&e[0]===e[1]?.55:1).getHex(),a=this.flags[i].material;a.color.setHex(r),a.emissive.setHex(r).multiplyScalar(.25);let o=Math.max(.02,n.trust/100),l=this.rings[i].geometry,c=Math.round(o*40);(this.rings[i].userData.key??-1)!==c&&(this.rings[i].userData.key=c,l.dispose(),this.rings[i].geometry=new bi(4.6,5,40,1,0,Math.PI*2*o)),this.rings[i].material.color.setHex(r),this.rings[i].visible=n.owner>=0&&this.v.sim.fog.at(0,n.x,n.z)>0})}pick(t,e){if(!this.built)return-1;let n=-1,i=46;return this.v.sim.villages.list.forEach((r,a)=>{if(this.ray.set(r.x,vt(r.x,r.z)+2,r.z).project(this.v.rc.cam),this.ray.z>1)return;let o=Math.hypot((this.ray.x*.5+.5)*innerWidth-t,(-this.ray.y*.5+.5)*innerHeight-e);o<i&&(i=o,n=a)}),n}};var tf=xo,Ye=s=>document.getElementById(s),ef=s=>s.map((t,e)=>t?`${t} ${Hn[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",nf={KeyH:J.house,KeyL:J.store,KeyG:J.field,KeyK:J.barracks,KeyY:J.tower,KeyB:J.camp,KeyV:J.market,KeyN:J.beacon},No=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.selVillage=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=Gn("A");this.matB=Gn("B");this.ray=new er;this.houseN=3;this.groveIdx=new Map;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this.growing=new Map;this.solTap={t:0,idle:!1};this._rb="";let r=t.sim.eco;this.nStatic=lr.length+2,this.statics=lr.map(p=>n[p.id]),this.meshes=this.statics.slice();let a=new Vt;for(let p=0;p<6;p++){let m=p*1.05;a.add(Bt(.1,1),R(Math.cos(m)*.36,.55+p%2*.22,Math.sin(m)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(p=>p.kind==="bus").length,c=r.nodes.filter(p=>p.kind==="ore").length;this.berries=new Ae(o,new Re({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new Vt;for(let p=0;p<5;p++){let m=p*1.3;h.add(ge(.34,1.3+p%3*.35,5),R(Math.cos(m)*.7,.2,Math.sin(m)*.7,1,1,1,.15*p,m,.2),16777215,{})}this.ores=new Ae(h.build(),new Re({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+10);let u=new Vt;for(let p=0;p<7;p++){let m=p*.9;u.add(ge(.07,1.5+p%3*.4,4),R(Math.cos(m)*.4,.7,Math.sin(m)*.4,1,1,1,.12*(p%3-1),m,.1),16777215,{})}this.reeds=new Ae(u.build(),new Re({color:9224282,roughness:.8,flatShading:!0}),20),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new Vt;for(let p=0;p<4;p++){let m=p*1.6;d.add(ge(.9,2.6-p%2*.5,7),R(Math.cos(m)*.9,.2,Math.sin(m)*.9),16777215,{})}this.groves=new Ae(d.build(),new Re({color:4161338,roughness:.9,flatShading:!0}),30),this.groves.count=0,this.groves.frustumCulled=!1,this.groves.castShadow=!0,e.add(this.groves);let f=new ie,x=0,g=0;r.nodes.forEach((p,m)=>{p.kind==="bus"?(f.position.set(p.x,vt(p.x,p.z),p.z),f.scale.setScalar(1.15),f.rotation.set(0,m,0),f.updateMatrix(),this.berries.setMatrixAt(x,f.matrix),this.berryIdx.set(m,x++)):p.kind==="ore"&&(f.position.set(p.x,vt(p.x,p.z)+.1,p.z),f.scale.setScalar(Math.max(.8,p.reach*.3)),f.rotation.set(0,m*2,0),f.updateMatrix(),this.ores.setMatrixAt(g,f.matrix),this.oreIdx.set(m,g++))}),this.oreN=g,this.berries.count=x,this.ores.count=g;for(let p of[this.berries,this.ores])p.frustumCulled=!1,p.castShadow=!0,p.instanceMatrix.needsUpdate=!0,e.add(p);this.outline=new Ya(new le().setAttribute("position",new $t(new Float32Array(12),3)),new kr({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===J.house?jr(e,"A"):t===J.store?Gc():t===J.field?Co(e):t===J.tower?Xc("A"):t===J.camp?Yd():t===J.market?$d():t===J.beacon?jd():Wc("A")}groundH(t,e,n,i){return Math.max(vt(t,e),vt(t-n,e-i),vt(t+n,e-i),vt(t-n,e+i),vt(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new Qt(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===J.field?.02:.1),i.z),i.kind===J.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==J.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(go[r.kind]+" klar"),ze.build())}this.growGroves(t),this.toastT-=t,this.toastT<0&&(Ye("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,vt(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}nodeGone(t,e){if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new te().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new te().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else if(e.kind==="sapl"){let n=this.groveIdx.get(t);n!==void 0&&(this.groves.setMatrixAt(n,new te().makeScale(0,0,0)),this.groves.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&e.kind!=="reed"&&e.idx>=0&&this.hideProp(e.kind,e.idx)}growGroves(t){if(!this.growing.size)return;let e=new ie;for(let[n,i]of this.growing){let r=this.v.sim.eco.nodes[n],a=Math.min(1,i+t/6);e.position.set(r.x,vt(r.x,r.z),r.z),e.rotation.set(0,n,0),e.scale.setScalar(.1+a*1.05),e.updateMatrix(),this.groves.setMatrixAt(this.groveIdx.get(n),e.matrix),a>=1?this.growing.delete(n):this.growing.set(n,a)}this.groves.instanceMatrix.needsUpdate=!0}addNode(t){let e=this.v.sim.eco.nodes[t],n=new ie;if(n.position.set(e.x,e.kind==="ore"?vt(e.x,e.z)+.1:vt(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="sapl"){n.scale.setScalar(.1),n.position.y=vt(e.x,e.z),n.updateMatrix();let i=this.groves.count++;this.groves.setMatrixAt(i,n.matrix),this.groveIdx.set(t,i),this.growing.set(t,0)}else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=kc[t.node??0];t.text==="warn"&&ze.horn(),t.text==="done"&&(ze.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"?this.toast(`Skifte ${Uc[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=Ye("skbtn"),r=Ye("skban"),a=Ye("skpop"),o=e.cost(0),l=d=>["Mat","Virke","Malm"].map((f,x)=>d[x]?`${d[x]} ${f}`:"").filter(Boolean).join(" + "),c=e.level[0]===e.stage&&!e.pending&&e.stage<ms,h=e.level[0]<e.stage&&e.follow[0]<0,u=e.pending&&t.folk[0]!==1&&e.pending.team!==0&&e.pending.at-t.tick>600;if(e.pending&&u)r.style.display="block",r.innerHTML="<b>N\xE5got r\xF6r sig i v\xE4rlden</b><br><small>St\xE4ppvandrarna hade sett det komma. Du f\xE5r veta mer om en stund.</small>";else if(e.pending){let d=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${kc[e.pending.variant]}</b> om ${d} s<br><small>${e.pending.variant===2?"Storm: skogen rycks upp och nya lundar v\xE4xer.":e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=ms||!c&&!h&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",c)i.textContent=`Skifte ${Uc[e.stage]}`,i.title=o?l(o):"",i.classList.add("go");else if(h){let d=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=d>0?`Eftersken: halv kostnad ${d} s`:"L\xE4r Skiftet",i.title=o?l(o):"",i.classList.toggle("go",d>0)}else i.style.display="none";!c&&!h&&(a.style.display="none")}bindSkifte(){let t=this.v.sim,e=Ye("skpop");Ye("skbtn").addEventListener("click",()=>{let n=t.skifte;if(n.level[0]<n.stage){t.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0),r=[0,1,2].every(l=>t.eco.res[l]>=i[l]),a=(l,c,h)=>`<button data-v="${l}" class="${r?"":"no"}"><b>${c}</b>${h}<br><small>${["Mat","Virke","Malm"].map((u,d)=>i[d]?i[d]+" "+u:"").filter(Boolean).join(" + ")}</small></button>`,o=t.folk[0]===3?a(2,"Storm","Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar v\xE4xer p\xE5 \xF6ppna platser. Havet st\xE5r still."):"";e.innerHTML=a(0,"V\xE5tt","Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar.")+o,e.style.display=e.style.display==="flex"?"none":"flex",e.querySelectorAll("button").forEach(l=>l.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}t.command({type:"shift",ids:[],kind:parseInt(l.dataset.v,10),team:0}),e.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&ze.err();let e=Ye("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new D,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,vt(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new xt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===J.field&&!1||a.kind===J.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.selVillage=-1,this.refresh(!0)}selectVillage(t){this.selVillage=t,this.selBld=-1,this.refresh(!0)}startPlace(t){if(this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new Qt(this.geoFor(t,1),new Ie({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===J.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new xt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=ur[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast("H\xE4r g\xE5r det inte att bygga"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i){let r=this.v,a=r.sim,o=[...r.selected];if(this.placing)return this.cancelPlace(),!0;if(!o.length&&this.selBld>=0){let u=a.eco.buildings[this.selBld];if(!u||!vo[u.kind]?.length)return!0;let d=this.nodeAt(t,e);return a.command({type:"rally",ids:[],bld:u.id,x:n,z:i,node:d}),r.flash(d>=0?a.eco.nodes[d].x:n,d>=0?a.eco.nodes[d].z:i),!0}let l=o.filter(u=>a.type[u]===0);if(!l.length)return!1;let c=this.buildingAt(t,e);if(c>=0){let u=a.eco.buildings[c];if(u.team===0&&!u.done){a.command({type:"assist",ids:l,bld:c});let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}}let h=this.nodeAt(t,e);if(h>=0){a.command({type:"gather",ids:l,node:h});let u=a.eco.nodes[h];r.flash(u.x,u.z);let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=Ye("tip");if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="sapl"?"Ny lund":r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${Hn[Math.min(2,r.type)]} kvar`,this.v.canvas.style.cursor=[...this.v.selected].some(o=>this.v.sim.type[o]===0)?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"){if(t.code==="Escape"&&this.cancelPlace(),t.code in nf&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)){let e=nf[t.code];qr[e]!==void 0&&qr[e]!==this.v.sim.folk[0]?this.toast("Det \xE4r inte ditt folks byggnad"):this.startPlace(e)}if(t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=vo[e.kind]?.[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),t.code==="Comma"&&this.selectSoldiers(!0),(t.code==="Slash"||t.code==="Minus"||t.code==="NumpadSubtract")&&this.selectSoldiers(!1),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),Ye("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="feed"?this.v.sim.command({type:"feed",ids:[],kind:i}):n==="trade"?this.v.sim.command({type:"trade",ids:[],kind:i}):n==="pack"?this.v.sim.command({type:"pack",ids:[],tbld:this.selBld}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),Ye("idle").addEventListener("click",()=>this.selectIdle()),Ye("idlesol").addEventListener("click",()=>this.selectSoldiers(!0)),Ye("allsol").addEventListener("click",()=>this.selectSoldiers(!1))}soldiers(t){let e=this.v.sim,n=e.combat,i=[];for(let r=0;r<e.count;r++)e.team[r]===0&&n.alive[r]&&e.type[r]!==0&&(!t||e.ord[r]===0&&n.tgt[r]<0&&n.tgtB[r]<0)&&i.push(r);return i}selectSoldiers(t){let e=this.soldiers(t);if(!e.length){this.toast(t?"Inga lediga soldater":"Inga soldater");return}this.v.setSelection(e),this.selBld=-1;let n=performance.now();if(t||this.solTap.idle===t&&n-this.solTap.t<450){let i=this.v.centre(e);i&&this.v.rc.moveTo(i.x,i.z)}this.solTap={t:n,idle:t},this.toast(`${e.length} ${t?"lediga soldater":"soldater"} valda. H\xF6gerklicka d\xE4r de ska g\xE5.`)}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${Hn[0]} <b>${e.res[0]}</b></span><span class="r r1">${Hn[1]} <b>${e.res[1]}</b></span><span class="r r2">${Hn[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(Ye("resvals").innerHTML=o,this._rb=o),this.skHud();let l=Ye("idle");l.innerHTML=`Lediga arbetare ${i} <kbd>.</kbd>`,l.classList.toggle("on",i>0);let c=this.soldiers(!0).length,h=this.soldiers(!1).length,u=Ye("idlesol");u.innerHTML=`Lediga soldater ${c} <kbd>,</kbd>`,u.classList.toggle("on",c>0),Ye("allsol").innerHTML=`Alla soldater ${h} <kbd>-</kbd>`,this.v.selected.size&&this.selBld>=0&&(this.selBld=-1);let d=this.selBld>=0?e.buildings[this.selBld]:null,f=[...this.v.selected].some(_=>n.type[_]===0),x=n.villages,g=this.selVillage>=0?x.list[this.selVillage]:null,p=JSON.stringify([g?[g.owner,g.trust>>2,e.res[0]>=60]:0,x.on?x.held(0)*3+x.held(1):0,this.v.selSig(),this.selBld,d?[d.prog*20/Math.max(1,d.total)|0,d.queue,d.timer/20|0,d.done]:0,f?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(_=>_>=0?1:0),this.afford(d)]);if(!t&&p===this.sig)return;this.sig=p;let m=Ye("selpanel");if(g&&!d){let _=g.owner===0,v=g.owner===1;m.innerHTML=`<div class="tot">${g.name} (by)</div><div class="bar"><i style="width:${g.trust|0}%"></i></div><div class="sub">Trohet ${g.trust|0} %. ${_?"Du f\xF6rs\xF6rjer byn: 20 Mat per minut.":v?"Datorn f\xF6rs\xF6rjer byn. Plundra den med soldater f\xF6r att skaka trohet.":"Ingen f\xF6rs\xF6rjer byn."} F\xF6rbundsseger: h\xE5ll tre byar \xF6ver 50 % i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${_||e.res[0]>=60?"":'class="no"'}>${_?"Sl\xE4pp byn":"F\xF6rs\xF6rj byn <small>60 Mat + 20 Mat/min</small>"}</button></div>`;return}if(d){let _=`<div class="tot">${go[d.kind]}${d.team?" (fiende)":""}</div>`;if(!d.done)_+=`<div class="bar"><i style="width:${100*d.prog/d.total|0}%"></i></div><div class="sub">Byggs ${100*d.prog/d.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let v=this.v.sim.eco.trainable(d);if(v.length){_+='<div class="btns">';for(let b of v){let C=this.canAfford(en[b]);_+=`<button data-a="train" data-n="${b}" ${C?"":'class="no"'}>${tf[b]}<small>${ef(en[b])} \xB7 ${Xr[b]/20} s</small></button>`}_+="</div>",d.queue.length&&(_+='<div class="chips">',d.queue.forEach((b,C)=>{_+=`<span class="chip" data-a="cancel" data-n="${C}" title="Avbryt">${tf[b]}${C===0?" "+Math.ceil(d.timer/20)+" s":""} \u2715</span>`}),_+="</div>"),_+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else d.kind===J.house?_+='<div class="sub">Ger +8 i folkgr\xE4ns.</div>':d.kind===J.store?_+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':d.kind===J.field?_+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>':d.kind===J.tower&&(_+='<div class="sub">Skjuter mot fiender inom 12 meter.</div>')}d.done&&(_+=this.folkExtra(d)),m.innerHTML=_;return}this.v.renderUnitPanel(m,f?this.buildMenu():"")}folkExtra(t){let e="";if(t.kind===J.camp&&t.team===0&&(e+='<div class="btns"><button data-a="pack">Packa l\xE4gret <small>50 Virke tillbaka</small></button></div><div class="sub">+6 i folkgr\xE4ns, arbetare l\xE4mnar h\xE4r. Packa och bygg om d\xE4r du beh\xF6ver.</div>'),t.kind===J.market&&t.team===0){e+='<div class="sub">V\xE4xla 100 mot 75 (25 % f\xF6rlust). Hyrlingar kostar Malm och f\xF6rsvinner efter 5 min.</div><div class="btns">';for(let n=0;n<3;n++)for(let i=0;i<3;i++)n!==i&&(e+=`<button data-a="trade" data-n="${n*3+i}" ${this.v.sim.eco.res[n]>=100?"":'class="no"'}>100 ${Hn[n]} \u2192 75 ${Hn[i]}</button>`);e+="</div>"}return e}afford(t){return[this.canAfford(Ln[1]),this.canAfford(Ln[2]),this.canAfford(Ln[3]),this.canAfford(Ln[4]),t?en.map((e,n)=>this.canAfford(en[n])?1:0):0,[0,1,2].map(e=>this.v.sim.eco.res[e]>=100?1:0)]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){let t=[[J.house,"H"],[J.store,"L"],[J.field,"G"],[J.barracks,"K"]],e=this.v.sim.folk[0];return t.push(e===0?[J.tower,"Y"]:e===1?[J.camp,"B"]:e===2?[J.market,"V"]:[J.beacon,"N"]),'<div class="btns build">'+t.map(([n,i])=>`<button data-a="build" data-n="${n}" ${this.canAfford(Ln[n])?"":'class="no"'}>${go[n]} <kbd>${i}</kbd><small>${ef(Ln[n])} \xB7 ${po[n]/20} s</small></button>`).join("")+"</div>"}};var zo=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new Zs(this.data,i,i,Or,Zn),this.tex.minFilter=Xe,this.tex.magFilter=Xe,this.tex.needsUpdate=!0,this.mat=new he({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new te},uCamW:{value:new te},uCam:{value:new D},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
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
        }`}),this.mesh=new Qt(new Le(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},Fo=class{constructor(t,e){this.v=t;this.tr=[];this.d=new ie;let n=new Le(1,1),i=900;this.fill=new yi(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new he({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Ae(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new Fi(.1,0),o=new Ie({color:14209208});for(let l=0;l<40;l++){let c=new Qt(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new D,b:new D,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,f)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(f,.13*Math.max(1,f/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=uo[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,f=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,f)!==2||l(d,vt(d,f)+(h===4?2.5:1.85)*e,f,u/uo[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=Vi[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,vt(c.x,c.z)+5,c.z,c.hp/Vi[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}};var z_=xo,F_=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],Ce=s=>document.getElementById(s),xs=class s{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=Ce("selbox");this.down=null;this.boxing=!1;this.mini=Ce("mini");this.miniDrag=!1;this.tmp=new D;this.d=new ie;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.replay=null;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.league=!1;this.goalT=0;this.altKeep=!1;this.rdown=null;this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.sim=new wo(Mo(),1200),this.sim.setupMatch(),this.crowd=new mr(t,500);let a=[new it(ee.teamA),new it(ee.teamB)],o=new bi(.34,.54,20);o.rotateX(-Math.PI/2);let l=new Ie({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Ae(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new bi(.58,.72,24);c.rotateX(-Math.PI/2);let h=new Ie({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Ae(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new bi(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new Qt(u,new Ie({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new No(this,t,i,r),this.vv=new ko(this,t),this.fogV=new zo(this,t,e.cam),this.cv=new Fo(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:F_[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:Fc[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[f,x]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),g=this.addUnit(d,u,f,x);g>=0&&o.push(g)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new D(e.wx(t),vt(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new D(e.x,vt(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(){try{localStorage.setItem("skiftet.save",JSON.stringify({v:4,map:_e,camp:this.camp,league:this.league,folks:this.folks,seed:window.__seed,level:this.level,persona:this.persona,tick:this.sim.tick,log:this.sim.log.filter(t=>!t.ai)}))}catch{}}static hasSave(){try{return!!localStorage.getItem("skiftet.save")}catch{return!1}}load(){let t=localStorage.getItem("skiftet.save");if(!t)return;let e=JSON.parse(t);if((e.map|0)!==_e&&e.camp<0){location.href=location.pathname+"?seed="+e.seed+(e.map?"&map=1":"")+"&load=1";return}if(e.camp>=0&&e.seed&&e.seed===window.__seed){this.startMission(e.camp,!1),this.replay={tick:e.tick,cmds:e.log,i:0},Ce("menu").style.display="none",this.ecoV.toast("Laddar sparat uppdrag \u2026");return}if(e.seed&&e.seed!==window.__seed){location.href=location.pathname+"?seed="+e.seed+"&load=1";return}this.level=e.level,this.persona=e.persona??0,this.folks=e.folks??[0,1],this.sim.folk=this.folks.slice(),this.applyColors(),e.league&&this.enableLeague(),this.sim.ais.push(new Xi(this.sim,1,qi(e.level,this.persona))),this.replay={tick:e.tick,cmds:e.log,i:0},this.started=!0,Ce("menu").style.display="none",this.ecoV.toast("Laddar sparat parti \u2026")}stepReplay(){let t=this.replay,e=performance.now()+18;for(;this.sim.tick<t.tick&&performance.now()<e;){for(;t.i<t.cmds.length&&t.cmds[t.i].tick===this.sim.tick;){let{tick:n,...i}=t.cmds[t.i++];this.sim.command(i)}this.sim.step()}this.sim.tick>=t.tick&&(this.replay=null,this.ecoV.toast("Partiet laddat"))}tips(){let t=this.sim.eco,e=this.sim,n=Ce("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0],h=f=>()=>e.log.some(x=>!x.ai&&(x.team??0)===0&&f(x)),u=[["Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker.",h(f=>f.type==="gather")],["Klicka p\xE5 Hj\xE4rtat och tr\xE4na en arbetare (T). Fler arbetare ger mer Mat och Virke.",h(f=>f.type==="train"&&f.utype===0)],["Bygg ett Hus: markera arbetare, tryck H och klicka p\xE5 marken. Huset h\xF6jer folkgr\xE4nsen.",h(f=>f.type==="build"&&f.kind===1)],["Bygg en Kasern med K. Den beh\xF6ver Virke.",h(f=>f.type==="build"&&f.kind===4)],["Klicka p\xE5 Kasernen och tr\xE4na soldater: H\xE5llare, Kastare och L\xF6pare (L\xF6pare kr\xE4ver Skifte).",h(f=>f.type==="train"&&f.utype!==0)],["Markera soldater, tryck C och klicka mot datorns bas l\xE5ngt bort: anfallsmarsch.",h(f=>f.type==="move"&&f.amove)],["Skifte: \xE4ndra kartan med Skifte-knappen uppe i mitten. V\xE5tt eller Torrt, du har en minuts f\xF6rvarning.",h(f=>f.type==="shift")]];for(;this.tutIdx<u.length&&u[this.tutIdx][1]();)this.tutIdx++;if(this.tutIdx<u.length&&e.tick<1200*25){n.style.display="block",Ce("tip2txt").textContent=`Steg ${this.tutIdx+1} av ${u.length}: ${u[this.tutIdx][0]}`;return}let d="";if(e.tick<1800&&!this.sim.log.some(f=>f.type==="gather"&&!f.ai&&f.tick>5)?d="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?d=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga arbetare uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:e.log.some(f=>f.type==="train"&&!f.ai)?i+3>=r?d="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?d="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?d="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(d="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):d="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!d||c.dead){n.style.display="none";return}n.style.display="block",Ce("tip2txt").textContent=d}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}enableLeague(){this.league=!0,this.sim.villages.on=!0,this.sim.villages.setup(),this.vv.build()}applyColors(){let t=Gi[this.folks[0]].color,e=Gi[this.folks[1]].color;this.folks[0]===this.folks[1]&&(e=new it(e).multiplyScalar(.55).getHex()),Jd(t,e,this.crowd),Wd(t,e)}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice(),this.applyColors();try{localStorage.removeItem("skiftet.save")}catch{}this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new Xi(this.sim,1,qi(t,e))),Ce("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+Gi[this.folks[0]].name+", datorn \xE4r "+qi(t,e).name+" ("+Gi[this.folks[1]].name+")")}startMission(t,e=!0){this.camp=t;let n=Dn[t],i=wd(this.sim,t);this.level=n.level,this.persona=n.persona,this.folks=this.sim.folk.slice(),n.league&&(this.league=!0,this.vv.build()),this.applyColors(),this.sim.ais.push(new Xi(this.sim,1,i)),this.started=!0,Ce("menu").style.display="none",e&&(Ce("brieftitle").textContent=`Uppdrag ${t+1} av ${Dn.length}: ${n.name}`,Ce("briefbody").innerHTML=n.intro.map(r=>`<p>${r}</p>`).join("")+`<p class="goal">M\xE5l: ${n.goalText}</p><p class="sub">${n.tip}</p>`,Ce("brief").style.display="flex",this.paused=!0,Ce("briefgo").onclick=()=>{Ce("brief").style.display="none",this.paused=!1})}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0)try{localStorage.setItem("skiftet.camp",String(Math.max(s.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?ze.win():ze.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);Ce("overtitle").textContent=t?"Seger":"Nederlag",Ce("overtitle").className=t?"win":"lose";let r=this.sim.reason,a=r==="f\xF6rbund"?t?"Byarna skrev under f\xF6rbundet":"Datorn samlade byarna i ett f\xF6rbund":r==="\xF6verlevde"?"Du h\xF6ll ut och Skiftet gick \xF6ver":r==="h\xF6vding"?"H\xF6vdingen f\xF6ll och riket f\xF6ll med honom":r==="handledning"?"Byn klarar vintern":t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll";Ce("overtxt").textContent=`${a} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let o=Ce("nextm");o.style.display=t&&this.camp>=0&&this.camp+1<Dn.length?"inline-block":"none",Ce("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused)&&(t=0),this.replay?(this.stepReplay(),t=0,this.acc=0):this.started&&(this.saveT+=t,this.tipsT+=t,this.saveT>20&&(this.saveT=0,this.sim.winner<0&&this.save()),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25);let n=0,i=1/Yr;for(;this.acc>=i&&n<6;)this.sim.step(),this.acc-=i,n++;n===6&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=Ve.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?ze.shot():ze.hit())}if(l.kind==="destroyed"&&ze.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&ze.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1,u=(a.px[l]+(a.x[l]-a.px[l])*r)/ot,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/ot,f=a.team[l]===0||a.fog.at(0,u,d)===2,x=h&&f?1:0;c.vis=c.vis??1,c.vis+=(x-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5;let g=a.x[l]-a.px[l],p=a.z[l]-a.pz[l],m=g*g+p*p>4,_=h&&!m&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?m?"walk":_?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(g,p)/ot*Yr),m?c.targetYaw=Math.atan2(g,p):_&&(c.targetYaw=a.combat.face[l]/1e3)}if(this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.goalT-=t,this.goalT<=0){this.goalT=.5;let l=Ad(this.sim),c=Ce("goal");c.textContent=l,c.style.display=l&&this.started?"block":"none"}this.vv.update(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*Yr;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/ot,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/ot,h=vt(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),vt(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1),this.ecoV.selVillage=-1;for(let n of t)this.sim.team[n]===0&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let f=0;f<this.sim.count;f++)this.sim.team[f]!==0||!this.visible(f)||this.screenOf(f,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(f);let d=u.filter(f=>this.sim.type[f]!==0);this.setSelection(d.length&&!this.altKeep?d:u,r)}command(t,e){if(!this.selected.size&&this.ecoV.selBld<0)return;let n=this.rc.groundAt(new xt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!n)return;let i=[...this.selected].filter(r=>this.sim.type[r]!==0&&this.sim.combat.alive[r]);if(i.length){let r=this.pick(t,e);if(r>=0&&this.sim.team[r]!==0){this.sim.command({type:"attack",ids:i,target:r}),this.flash(this.sim.wx(r),this.sim.wz(r));return}let a=this.ecoV.buildingAt(t,e),o=a>=0?this.sim.eco.buildings[a]:null;if(o&&o.team!==0&&!o.dead&&this.sim.fog.at(0,o.x,o.z)>0){this.sim.command({type:"attack",ids:i,tbld:a}),this.flash(o.x,o.z);return}}this.ecoV.context(t,e,n.x,n.z)||this.moveTo(n.x,n.z)}flash(t,e){this.marker.position.set(t,vt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e){this.selected.size&&(this.sim.command({type:"move",ids:[...this.selected].sort((n,i)=>n-i),x:t,z:e}),this.marker.position.set(t,vt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new xt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&(this.rdown={x:n.clientX,y:n.clientY})}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===2&&this.rdown){let i=this.rdown;this.rdown=null,!this.rc.wasDrag&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=7&&this.command(n.clientX,n.clientY);return}if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.altKeep=n.altKey,this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.vv.pick(n.clientX,n.clientY);if(o>=0){this.setSelection([]),this.ecoV.selectVillage(o),this.lastTap={t:a,id:r};return}let l=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);l>=0&&this.sim.eco.buildings[l].team===0?(this.setSelection([]),this.ecoV.selectBld(l)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>l<this.sim.count);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="Escape"&&(this.amoveMode=!1,this.canvas.style.cursor=""),n.code==="KeyP"&&(this.paused=!this.paused,window.__setPause?.(this.paused)),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*Qe*1.15,z:(a-.5)*2*Qe*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=[0,0,0,0,0];for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga. En ruta \xF6ver b\xE5de arbetare och soldater v\xE4ljer bara soldaterna (h\xE5ll Alt f\xF6r alla).<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 , lediga soldater \xB7 . lediga arbetare \xB7 - alla soldater \xB7 Ctrl+1..9 grupper \xB7 h\xE5ll h\xF6ger och dra f\xF6r att flytta kartan \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<9;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${z_[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,t.querySelectorAll(".cmd button").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=Qe*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=vt(l,c),u,d,f;if(h<.15){let g=Math.min(1,-h/3);u=34-14*g,d=96-30*g,f=120-25*g}else if(Sn(l,c,-3.5))u=40,d=100,f=118;else{let g=Math.min(1,(h-.5)/12);u=128+70*g,d=140+20*g-30*g*g,f=78+90*g;let p=(vt(l-1.5,c-1.5)-vt(l+1.5,c+1.5))*10;u+=p,d+=p,f+=p}let x=(a*180+o)*4;i.data[x]=u,i.data[x+1]=d,i.data[x+2]=f,i.data[x+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=ni(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-Qn+n)*r:0,(-Qn+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){let e=this.sim.skifte;this.shiftPulse=10;let n=Ce("skflash");if(n.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",n.style.opacity="1",setTimeout(()=>{n.style.opacity="0"},2600),e.changed.length){let i=e.changed[0],r=1e9,a=this.sim.eco.buildings[0].x,o=this.sim.eco.buildings[0].z;for(let l of e.changed){let c=Math.hypot(l.x-a,l.z-o);c<r&&(r=c,i=l)}this.rc.moveTo(i.x,i.z),this.rc.dist=Math.max(this.rc.dist,60),this.rc.tDist=Math.max(this.rc.tDist,60)}}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=Qe*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.kind===J.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===J.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);for(let o of this.sim.villages.on?this.sim.villages.list:[])t.beginPath(),t.arc(i(o.x),i(o.z),4,0,6.3),t.fillStyle=o.owner<0?"#999":"#"+Gi[this.folks[o.owner]].color.toString(16).padStart(6,"0"),t.fill(),t.strokeStyle="#fff",t.lineWidth=1,t.stroke();this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new xt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}};var Ge=new URLSearchParams(location.search),xr=parseInt(Ge.get("camp")??"-1",10),O_=xr>=0&&Dn[xr]?Dn[xr].seed:parseInt(Ge.get("seed")??"",10)||7,Ki=Lc(O_);Dc();window.__seed=Ki;var Zc=document.getElementById("c"),Me=new Ur({canvas:Zc,antialias:!0,stencil:!0,powerPreference:"high-performance"});Me.outputColorSpace=Ue;Me.toneMapping=Fr;Me.shadowMap.enabled=!0;Me.shadowMap.type=vc;var Tn=new qa,re=new Uo(Zc),nn=new Ao(Tn),Jc=parseFloat(Ge.get("t")??"16.4");nn.update(Jc);var B_=performance.now(),H_=vd(360);Tn.add(H_);var of=Dd(_d(512));Tn.add(of);var Qc=Hd(Tn,16e3),V_=qd(Tn),lf=[...Qc.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=ni(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;lf.push({x:t.x,z:t.z,r:e,a:.5})}Tn.add(Vd(lf));var UM=Qd(Tn),G_={update(s){}},W_=Gn("A"),X_=Xd("A"),cf=()=>{let s=new Qt(X_,W_);return s.castShadow=!0,s.receiveShadow=!0,Tn.add(s),s},Vo=cf();Vo.position.set(-45.5,.3,13.2);var $c=cf(),Xo=new mr(Tn,120),It=new xs(Tn,re,Zc,V_.objects,Qc.hide),_s=null,ri="high",wi=!0,sf=new rr(new xt(512,512),.34,.65,1),hf=new sr({uniforms:{tDiffuse:{value:null},uRes:{value:new xt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),wn=null;function q_(){let s=Me.getDrawingBufferSize(new xt),t=new qe(s.x,s.y,{type:hn,samples:4,stencilBuffer:!0});wn=new ro(Me,t),wn.addPass(new ao(Tn,re.cam)),wn.addPass(sf),wn.addPass(hf),wn.addPass(new oo),wn.setSize(innerWidth,innerHeight),wn.setPixelRatio(Me.getPixelRatio()),sf.resolution.set(s.x/2,s.y/2)}function ys(s){ri=s;let t=devicePixelRatio||1;Me.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;Me.shadowMap.enabled=e>0,nn.sun.castShadow=e>0,e>0&&(nn.sun.shadow.mapSize.set(e,e),nn.sun.shadow.map?.dispose(),nn.sun.shadow.map=null,nn.sun.shadow.bias=-4e-4,nn.sun.shadow.normalBias=.05,nn.sun.shadow.radius=s==="high"?3:2),Tn.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),Qc.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(wn||q_(),wn.setPixelRatio(Me.getPixelRatio()),wn.setSize(innerWidth,innerHeight)),gr.uPx.value=Me.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(wi?"auto":s)))}function uf(){Me.setSize(innerWidth,innerHeight,!1),re.resize(innerWidth,innerHeight),wn?.setSize(innerWidth,innerHeight),hf.uniforms.uRes.value.set(innerWidth*Me.getPixelRatio(),innerHeight*Me.getPixelRatio()),gr.uPx.value=Me.getPixelRatio()*innerHeight/1e3}addEventListener("resize",uf);var Mt=s=>document.getElementById(s),Y_=Mt("fps"),qo=Mt("panel"),Go=!1,ji=Jc;Mt("gear").onclick=()=>{qo.style.display=qo.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{s.code==="Escape"&&It.started&&It.sim.winner<0&&(qo.style.display==="block"?qo.style.display="none":Zo(!It.paused)),s.code==="F3"&&(Mt("fps").style.display=Mt("fps").style.display==="none"?"block":"none")});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(wi=!0,Wo=0,ys("med")):(wi=!1,ys(t))});Mt("hour").oninput=s=>{ji=parseFloat(s.target.value),vr(ji)};function vr(s){ji=(s%24+24)%24,nn.update(ji),Mt("hour").value=String(ji);let t=Math.floor(ji),e=Math.floor((ji-t)*60);Mt("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),Me.toneMappingExposure=nn.exposure}Mt("play").onclick=()=>{Go=!Go,Mt("play").classList.toggle("on",Go)};Mt("goldn").onclick=()=>vr(17.6);Mt("night").onclick=()=>vr(22.5);Mt("edge").onclick=()=>{re.edge=!re.edge,Mt("edge").classList.toggle("on",re.edge)};Mt("intro").onclick=()=>{re.intro=0,re.introOn=!0};Mt("stress").onclick=()=>{_s||(_s=It.stress(400),re.introOn=!1)};var vs=[],$o=0,df=0;function jo(){vs.length=0,$o=1,df=performance.now(),ff("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function ff(s,t=!0){Mt("card").style.display="block",Mt("cardtxt").textContent=s,Mt("cardcopy").textContent="Kopiera",Mt("cardcopy").style.display=t?"inline-block":"none",Mt("cardclose").style.display=t?"inline-block":"none";let e=Mt("res");e.style.display="block",e.textContent=s}Mt("bench").onclick=jo;Mt("benchbtn").onclick=jo;Mt("cardclose").onclick=()=>{Mt("card").style.display="none"};Mt("cardcopy").onclick=()=>{navigator.clipboard?.writeText(Mt("cardtxt").textContent??"").then(()=>{Mt("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!$o&&jo()});function $_(){$o=0;let s=[...vs].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=vs.reduce((o,l)=>o+l,0)/vs.length,n=Me.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet M0 m\xE4tning
GPU: ${r}
Kvalitet: ${wi?"auto ("+ri+")":ri}
Uppl\xF6sning: ${Me.domElement.width}x${Me.domElement.height}
Enheter: ${Xo.count+It.sim.count}
Bildrutor: ${vs.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;ff(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:vs.length,quality:ri,units:Xo.count+It.sim.count,w:Me.domElement.width,h:Me.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}var rf=!1,j_=new tr,Kr=0,Oo=0,Wo=0,jc=0,Kc=0,af=0,kM=new D,Bo=0;function pf(){let s=j_.getDelta(),t=Math.min(s,.1);pe.time.value+=t,Go&&vr(ji+t*.35),gr.uNight.value=nn.glow,Vc.uNight.value=nn.glow,Bo+=(It.sim.skifte.sea-Bo)*(window.__seaSnap?1:Math.min(1,t*.35)),of.position.y=Bo,Vn.uSea.value=Bo,re.update(t,pe.time.value),Xo.update(t),It.update(t,re.dist);let e=pe.time.value;G_.update(e),Vo.position.y=.3+Math.sin(e*1.1)*.06,Vo.rotation.z=Math.sin(e*.9)*.025,Vo.rotation.x=Math.sin(e*.7+1)*.02;let n=e*.012,i=-66+Math.cos(n)*12,r=Math.sin(n)*44;$c.position.set(i,.3+Math.sin(e*1.3)*.07,r),$c.rotation.set(Math.sin(e*.8)*.02,Math.atan2(-Math.cos(n)*44,- -Math.sin(n)*12*-1),Math.sin(e*1)*.045),$c.rotation.y=-Math.atan2(Math.cos(n)*44,-Math.sin(n)*12)+0;let a=Ve.clamp(re.dist*.95+16,34,100),o=nn.sun.shadow.camera;if(o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=10,o.far=340,o.updateProjectionMatrix(),nn.follow(re.target,2*a/Math.max(512,nn.sun.shadow.mapSize.x)),Me.toneMappingExposure=nn.exposure,wn&&ri==="high"?wn.render(t):Me.render(Tn,re.cam),Kr+=s,Oo++,Kr>.5&&(Y_.textContent=`${(Oo/Kr).toFixed(0)} fps \xB7 ${(Kr/Oo*1e3).toFixed(1)} ms \xB7 ${ri}${wi?" (auto)":""}`,Kr=0,Oo=0),$o&&(vs.push(s*1e3),performance.now()-df>1e4&&$_()),wi&&!re.introOn&&(Wo+=s,Kc+=s,jc++,Wo>3)){let l=Kc/jc*1e3;Wo=0,Kc=0,jc=0,l>30&&ri!=="low"?(rf=!0,ys(ri==="high"?"med":"low")):l<9&&ri!=="high"&&!rf&&ys(ri==="low"?"med":"high")}af+=s,af>22&&(Mt("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(pf)}var Ho=Ge.get("q");Ho==="low"||Ho==="med"||Ho==="high"?(wi=!1,ys(Ho)):(wi=!0,ys("med"));vr(Jc);uf();re.introOn=Ge.get("intro")!=="0";Ge.get("start")&&xr>=0&&Dn[xr]?It.startMission(xr,!Ge.get("nobrief")):Ge.get("start")&&(Ge.get("league")&&It.enableLeague(),It.start(parseInt(Ge.get("ai")??"1",10),parseInt(Ge.get("p")??"0",10),parseInt(Ge.get("f")??"0",10),parseInt(Ge.get("of")??"-1",10)));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>{Mt("leaguechk").checked&&It.enableLeague(),It.start(parseInt(s.dataset.lv,10),parseInt(Mt("persona").value,10),parseInt(Mt("folk").value,10))});var Ko=_e?"&map=1":"";Mt("mapsize").value=String(_e);Mt("mapsize").onchange=()=>{location.href=location.pathname+"?seed="+Ki+(Mt("mapsize").value==="1"?"&map=1":"")};Mt("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s+Ko};Mt("seedtxt").textContent="Karta "+Ki;var K_=Mt("savebtn");K_.onclick=()=>{It.save(),It.ecoV.toast("Partiet sparat")};Mt("loadbtn").onclick=()=>{xs.hasSave()&&(location.href=location.pathname+"?seed="+Ki+Ko+"&load=1")};Ge.get("load")&&It.load();if(xs.hasSave()){let s=Mt("contbtn");s.style.display="inline-block",s.onclick=()=>It.load()}Mt("tipx").onclick=()=>{It.tipOff=!0,Mt("tip2").style.display="none"};Mt("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+It.level+"&p="+It.persona+"&f="+It.folks[0]+"&of="+It.folks[1]+"&seed="+Ki+Ko+(It.camp>=0?"&camp="+It.camp:"")+(It.league&&It.camp<0?"&league=1":"")};Ge.get("stress")&&(_s=It.stress(parseInt(Ge.get("stress"),10)));if(Ge.get("cam")){let[s,t,e,n]=Ge.get("cam").split(",").map(Number);re.target.set(s,2.5,t),re.tT.set(s,2.5,t),re.dist=re.tDist=e,n!==void 0&&(re.yaw=re.tYaw=n),re.introOn=!1}setTimeout(()=>{Mt("loading").style.opacity="0",setTimeout(()=>Mt("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-B_;window.__setHour=vr;window.__runBench=jo;window.__setQ=s=>{wi=!1,ys(s)};window.__crowd=Xo;window.__cam=(s,t,e,n)=>{re.target.set(s,2.5,t),re.tT.set(s,2.5,t),re.dist=re.tDist=e,re.yaw=re.tYaw=n,re.introOn=!1};window.__stressPos=()=>_s;window.__stress=s=>(_s||(_s=It.stress(s)),_s);window.__view=It;window.__bot=(s,t)=>{It.sim.ais.push(new Xi(It.sim,0,qi(s,t)))};pf();addEventListener("pointerdown",()=>{ze.init(),ze.startMusic(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&ze.click()},!0);var Yo=Mt("vol"),mf=Mt("mute"),th=()=>{let s=localStorage.getItem("skiftet.mute")==="1";ze.set(parseFloat(Yo.value),s),mf.textContent=s?"Ljud av":"Ljud p\xE5"};try{Yo.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}Yo.oninput=()=>{try{localStorage.setItem("skiftet.vol",Yo.value)}catch{}th()};mf.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}th()};th();var Z_=Mt("pausemenu");function Zo(s){It.paused=s,Z_.style.display=s?"flex":"none"}window.__setPause=Zo;var gf=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+It.level+"&p="+It.persona+"&f="+It.folks[0]+"&of="+It.folks[1]+"&seed="+Ki+Ko+(It.camp>=0?"&camp="+It.camp:"")+(It.league&&It.camp<0?"&league=1":""))},xf=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+Ki)};Mt("pm-resume").onclick=()=>Zo(!1);Mt("pm-restart").onclick=gf;Mt("pm-new").onclick=xf;Mt("pm-save").onclick=()=>{It.save(),It.ecoV.toast("Partiet sparat")};Mt("restartbtn").onclick=gf;Mt("newbtn").onclick=xf;addEventListener("keydown",s=>{s.code==="KeyP"&&It.started&&It.sim.winner<0&&Zo(It.paused)});Mt("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+Ki};{let s=xs.campDone(),t=Mt("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+Dn.map((e,n)=>`<button data-c="${n}" ${n>s?'disabled style="opacity:.4"':""} style="margin:2px">${n+1}. ${e.name}</button>`).join(""),t.querySelectorAll("button").forEach(e=>e.onclick=()=>{let n=parseInt(e.dataset.c,10);n>s||(location.href=location.pathname+`?start=1&camp=${n}`)}),Mt("nextm").onclick=()=>{location.href=location.pathname+`?start=1&camp=${It.camp+1}`}}var vf=Mt("music"),_f=()=>{let s=localStorage.getItem("skiftet.music")!=="0";ze.setMusic(s),vf.textContent=s?"Musik p\xE5":"Musik av"};vf.onclick=()=>{try{localStorage.setItem("skiftet.music",localStorage.getItem("skiftet.music")==="0"?"1":"0")}catch{}_f()};_f();setInterval(()=>{if(!It.started)return;let s=It.sim,t=0;if(s.skifte.pending)t=2;else for(let e of s.eco.buildings)if(!(e.team!==0||e.dead||e.kind===3)){for(let n=0;n<s.count&&t===0;n++)s.team[n]===1&&s.combat.alive[n]&&s.type[n]!==0&&Math.abs(s.x[n]/256-e.x)<24&&Math.abs(s.z[n]/256-e.z)<24&&(t=1);if(t)break}ze.setMood(t)},1e3);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
