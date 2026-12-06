"use strict";(()=>{var Kd=0,Yc=1,jd=2;var Eu=1,sc=2,si=3,Ei=0,Xe=1,Hn=2;var Vn=0,Mi=1,Ps=2,$c=3,Zc=4,Jd=5,Hi=100,Qd=101,tf=102,Kc=103,jc=104,ef=200,nf=201,sf=202,rf=203,_l=204,yl=205,af=206,of=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,mf=0,gf=1,xf=2,va=3,vf=4,_f=5,rc=6,yf=7,wu=0,bf=1,Mf=2,Si=0,ac=1,oc=2,lc=3,Tr=4,Sf=5,cc=6;var Tu=300,Is=301,Ls=302,bl=303,Ml=304,Ya=306,Sl=1e3,dn=1001,El=1002,Fe=1003,Jc=1004;var Vo=1005;var Oe=1006,Ef=1007;var vr=1008;var Gn=1009,wf=1010,Tf=1011,hc=1012,Au=1013,_i=1014,yi=1015,tn=1016,Ru=1017,Cu=1018,Gi=1020,Af=1021,Ln=1023,Rf=1024,Cf=1025,Wi=1026,Ds=1027,Ar=1028,Pu=1029,Pf=1030,Iu=1031,Lu=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Qc=35840,th=35841,eh=35842,nh=35843,Du=36196,ih=37492,sh=37496,rh=37808,ah=37809,oh=37810,lh=37811,ch=37812,hh=37813,uh=37814,dh=37815,fh=37816,ph=37817,mh=37818,gh=37819,xh=37820,vh=37821,Yo=36492,_h=36494,yh=36495,If=36283,bh=36284,Mh=36285,Sh=36286;var _a=2300,ya=2301,$o=2302,Eh=2400,wh=2401,Th=2402;var Uu=3e3,Xi=3001,Lf=3200,Rr=3201,Nu=0,Df=1,En="",Ae="srgb",li="srgb-linear",uc="display-p3",$a="display-p3-linear",ba="linear",ce="srgb",Ma="rec709",Sa="p3";var kn=7680,Fu=7681;var Ou=517;var Ea=519,Uf=512,Nf=513,Ff=514,zu=515,Of=516,zf=517,kf=518,Bf=519,Ah=35044,ku=35048;var Rh="300 es",wl=1035,oi=2e3,wa=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=1234567,pr=Math.PI/180,_r=180/Math.PI;function Gs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function We(s,t,e){return Math.max(t,Math.min(e,s))}function dc(s,t){return(s%t+t)%t}function Hf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Vf(s,t,e){return s!==t?(e-s)/(t-s):0}function mr(s,t,e){return(1-e)*s+e*t}function Gf(s,t,e,n){return mr(s,t,1-Math.exp(-e*n))}function Wf(s,t=1){return t-Math.abs(dc(s,t*2)-t)}function Xf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function qf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Yf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $f(s,t){return s+Math.random()*(t-s)}function Zf(s){return s*(.5-Math.random())}function Kf(s){s!==void 0&&(Ch=s);let t=Ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jf(s){return s*pr}function Jf(s){return s*_r}function Tl(s){return(s&s-1)===0&&s!==0}function Qf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ta(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Es(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ne={DEG2RAD:pr,RAD2DEG:_r,generateUUID:Gs,clamp:We,euclideanModulo:dc,mapLinear:Hf,inverseLerp:Vf,lerp:mr,damp:Gf,pingpong:Wf,smoothstep:Xf,smootherstep:qf,randInt:Yf,randFloat:$f,randFloatSpread:Zf,seededRandom:Kf,degToRad:jf,radToDeg:Jf,isPowerOfTwo:Tl,ceilPowerOfTwo:Qf,floorPowerOfTwo:Ta,setQuaternionFromProperEuler:tp,normalize:je,denormalize:Es},gt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],p=i[0],m=i[3],g=i[6],_=i[1],v=i[4],b=i[7],R=i[2],w=i[5],T=i[8];return r[0]=a*p+o*_+l*R,r[3]=a*m+o*v+l*w,r[6]=a*g+o*b+l*T,r[1]=c*p+h*_+u*R,r[4]=c*m+h*v+u*w,r[7]=c*g+h*b+u*T,r[2]=d*p+f*_+x*R,r[5]=d*m+f*v+x*w,r[8]=d*g+f*b+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=u*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new Zt;function Bu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ep(){let s=Aa("canvas");return s.style.display="block",s}var Ph={};function gr(s){s in Ph||(Ph[s]=!0,console.warn(s))}var Ih=new Zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lh=new Zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xr={[li]:{transfer:ba,primaries:Ma,toReference:s=>s,fromReference:s=>s},[Ae]:{transfer:ce,primaries:Ma,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[$a]:{transfer:ba,primaries:Sa,toReference:s=>s.applyMatrix3(Lh),fromReference:s=>s.applyMatrix3(Ih)},[uc]:{transfer:ce,primaries:Sa,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Lh),fromReference:s=>s.applyMatrix3(Ih).convertLinearToSRGB()}},np=new Set([li,$a]),ne={enabled:!0,_workingColorSpace:li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!np.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Xr[t].toReference,i=Xr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Xr[s].primaries},getTransfer:function(s){return s===En?ba:Xr[s].transfer}};function Rs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ko(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ls,Ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=Aa("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rs(e[n]/255)*255):e[n]=Rs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,Ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Gs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(jo(i[a].image)):r.push(jo(i[a]))}else r=jo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,fn=class s extends wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=dn,i=dn,r=Oe,a=vr,o=Ln,l=Gn,c=s.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Gs(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Xi?Ae:En),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sl:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sl:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ae?Xi:Uu}set encoding(t){gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Xi?Ae:En}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Tu;fn.DEFAULT_ANISOTROPY=1;var De=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(f+1)/2,R=(g+1)/2,w=(h+d)/4,T=(u+p)/4,U=(x+m)/4;return v>b&&v>R?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=T/n):b>R?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=w/i,r=U/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=T/r,i=U/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(u-p)*(u-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-p)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Xi?Ae:En),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rl=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=p;return}if(u!==p||l!==d||c!==f||h!==x){let m=1-o,g=l*d+c*f+h*x+u*p,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let R=Math.sqrt(v),w=Math.atan2(R,g*_);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let b=o*_;if(l=l*m+d*b,c=c*m+f*b,h=h*m+x*b,u=u*m+p*b,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(We(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(We(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new D,Dh=new Wn,ci=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),Yr.subVectors(this.max,lr),cs.subVectors(t.a,lr),hs.subVectors(t.b,lr),us.subVectors(t.c,lr),pi.subVectors(hs,cs),mi.subVectors(us,hs),Fi.subVectors(cs,us);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Fi.z,Fi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Fi.z,0,-Fi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Fi.y,Fi.x,0];return!Qo(e,cs,hs,us,Yr)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,cs,hs,us,Yr))?!1:($r.crossVectors(pi,mi),e=[$r.x,$r.y,$r.z],Qo(e,cs,hs,us,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,qr=new ci,cs=new D,hs=new D,us=new D,pi=new D,mi=new D,Fi=new D,lr=new D,Yr=new D,$r=new D,Oi=new D;function Qo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Oi.fromArray(s,r);let o=i.x*Math.abs(Oi.x)+i.y*Math.abs(Oi.y)+i.z*Math.abs(Oi.z),l=t.dot(Oi),c=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rp=new ci,cr=new D,tl=new D,Dn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(tl)),this.expandByPoint(cr.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new D,el=new D,Zr=new D,gi=new D,nl=new D,Kr=new D,il=new D,Us=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){el.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=gi.dot(this.direction),l=-gi.dot(Zr),c=gi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let p=1/h;u*=p,d*=p,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(el).addScaledVector(Zr,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){nl.subVectors(e,t),Kr.subVectors(n,t),il.crossVectors(nl,Kr);let a=this.direction.dot(il),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gi.subVectors(this.origin,t);let l=o*this.direction.dot(Kr.crossVectors(gi,Kr));if(l<0)return null;let c=o*this.direction.dot(nl.cross(gi));if(c<0||l+c>a)return null;let h=-o*gi.dot(il);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d+p*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=p+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,p=c*u;e[0]=d-p*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=p-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,p=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+p,e[1]=l*u,e[5]=p*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=p-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-p*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+p,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=p*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,op)}lookAt(t,e,n){let i=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),jr.crossVectors(hn,xi),i[0]=xi.x,i[4]=jr.x,i[8]=hn.x,i[1]=xi.y,i[5]=jr.y,i[9]=hn.y,i[2]=xi.z,i[6]=jr.z,i[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],p=n[6],m=n[10],g=n[14],_=n[3],v=n[7],b=n[11],R=n[15],w=i[0],T=i[4],U=i[8],y=i[12],E=i[1],z=i[5],W=i[9],P=i[13],C=i[2],N=i[6],F=i[10],B=i[14],k=i[3],H=i[7],Z=i[11],j=i[15];return r[0]=a*w+o*E+l*C+c*k,r[4]=a*T+o*z+l*N+c*H,r[8]=a*U+o*W+l*F+c*Z,r[12]=a*y+o*P+l*B+c*j,r[1]=h*w+u*E+d*C+f*k,r[5]=h*T+u*z+d*N+f*H,r[9]=h*U+u*W+d*F+f*Z,r[13]=h*y+u*P+d*B+f*j,r[2]=x*w+p*E+m*C+g*k,r[6]=x*T+p*z+m*N+g*H,r[10]=x*U+p*W+m*F+g*Z,r[14]=x*y+p*P+m*B+g*j,r[3]=_*w+v*E+b*C+R*k,r[7]=_*T+v*z+b*N+R*H,r[11]=_*U+v*W+b*F+R*Z,r[15]=_*y+v*P+b*B+R*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],p=t[7],m=t[11],g=t[15];return x*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+p*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],p=t[13],m=t[14],g=t[15],_=u*m*c-p*d*c+p*l*f-o*m*f-u*l*g+o*d*g,v=x*d*c-h*m*c-x*l*f+a*m*f+h*l*g-a*d*g,b=h*p*c-x*u*c+x*o*f-a*p*f-h*o*g+a*u*g,R=x*u*l-h*p*l-x*o*d+a*p*d+h*o*m-a*u*m,w=e*_+n*v+i*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=_*T,t[1]=(p*d*r-u*m*r-p*i*f+n*m*f+u*i*g-n*d*g)*T,t[2]=(o*m*r-p*l*r+p*i*c-n*m*c-o*i*g+n*l*g)*T,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*T,t[4]=v*T,t[5]=(h*m*r-x*d*r+x*i*f-e*m*f-h*i*g+e*d*g)*T,t[6]=(x*l*r-a*m*r-x*i*c+e*m*c+a*i*g-e*l*g)*T,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*T,t[8]=b*T,t[9]=(x*u*r-h*p*r-x*n*f+e*p*f+h*n*g-e*u*g)*T,t[10]=(a*p*r-x*o*r+x*n*c-e*p*c-a*n*g+e*o*g)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=R*T,t[13]=(h*p*i-x*u*i+x*n*d-e*p*d-h*n*m+e*u*m)*T,t[14]=(x*o*i-a*p*i-x*n*l+e*p*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,p=a*h,m=a*u,g=o*u,_=l*c,v=l*h,b=l*u,R=n.x,w=n.y,T=n.z;return i[0]=(1-(p+g))*R,i[1]=(f+b)*R,i[2]=(x-v)*R,i[3]=0,i[4]=(f-b)*w,i[5]=(1-(d+g))*w,i[6]=(m+_)*w,i[7]=0,i[8]=(x+v)*T,i[9]=(m-_)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ds.set(i[0],i[1],i[2]).length(),a=ds.set(i[4],i[5],i[6]).length(),o=ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);let c=1/r,h=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=oi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,x;if(o===oi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===wa)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=oi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,x,p;if(o===oi)x=(a+r)*u,p=-2*u;else if(o===wa)x=r*u,p=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=p,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new D,Pn=new jt,ap=new D(0,0,0),op=new D(1,1,1),xi=new D,jr=new D,hn=new D,Uh=new jt,Nh=new Wn,Ns=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ns.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lp=0,Fh=new D,fs=new Wn,ei=new jt,Jr=new D,hr=new D,cp=new D,hp=new Wn,Oh=new D(1,0,0),zh=new D(0,1,0),kh=new D(0,0,1),up={type:"added"},dp={type:"removed"},ie=class s extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Ns,n=new Wn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new Zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(zh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(zh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,Jr,this.up):ei.lookAt(Jr,hr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(ei),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(up)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ie.DEFAULT_UP=new D(0,1,0);ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new D,ni=new D,sl=new D,ii=new D,ps=new D,ms=new D,Bh=new D,rl=new D,al=new D,ol=new D,Qr=!1,ws=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),In.subVectors(t,e),i.cross(In);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){In.subVectors(i,e),ni.subVectors(n,e),sl.subVectors(t,e);let a=In.dot(In),o=In.dot(ni),l=In.dot(sl),c=ni.dot(ni),h=ni.dot(sl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(t,e,n,i,r,a,o,l){return Qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qr=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static isFrontFacing(t,e,n,i){return In.subVectors(n,e),ni.subVectors(t,e),In.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qr=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ps.subVectors(i,n),ms.subVectors(r,n),rl.subVectors(t,n);let l=ps.dot(rl),c=ms.dot(rl);if(l<=0&&c<=0)return e.copy(n);al.subVectors(t,i);let h=ps.dot(al),u=ms.dot(al);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ps,a);ol.subVectors(t,r);let f=ps.dot(ol),x=ms.dot(ol);if(x>=0&&f<=x)return e.copy(r);let p=f*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ms,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Bh.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(Bh,o);let g=1/(m+p+d);return a=p*g,o=d*g,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ta={h:0,s:0,l:0};function ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=dc(t,1),e=We(e,0,1),n=We(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return ne.fromWorkingColorSpace(Ge.copy(this),t),Math.round(We(Ge.r*255,0,255))*65536+Math.round(We(Ge.g*255,0,255))*256+Math.round(We(Ge.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,i=Ge.g,r=Ge.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ae){ne.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,i=Ge.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ta);let n=mr(vi.h,ta.h,e),i=mr(vi.s,ta.s,e),r=mr(vi.l,ta.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new et;et.NAMES=Hu;var fp=0,hi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Mi,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kn,this.stencilZFail=kn,this.stencilZPass=kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ue=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ai=pp();function pp(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function mp(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=We(s,-65504,65504),ai.floatView[0]=s;let t=ai.uint32View[0],e=t>>23&511;return ai.baseTable[e]+((t&8388607)>>ai.shiftTable[e])}function gp(s){let t=s>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[t]+(s&1023)]+ai.exponentTable[t],ai.floatView[0]}var Vu={toHalfFloat:mp,fromHalfFloat:gp},Ee=new D,ea=new gt,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Es(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ah&&(t.usage=this.usage),t}};var Ia=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}};var xp=0,Sn=new jt,cl=new ie,gs=new D,un=new ci,ur=new ci,Le=new D,le=class s extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?La:Ia)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(un.min,ur.min),un.expandByPoint(Le),Le.addVectors(un.max,ur.max),un.expandByPoint(Le)):(un.expandByPoint(ur.min),un.expandByPoint(ur.max))}un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Le.add(gs)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new D,h[E]=new D;let u=new D,d=new D,f=new D,x=new gt,p=new gt,m=new gt,g=new D,_=new D;function v(E,z,W){u.fromArray(i,E*3),d.fromArray(i,z*3),f.fromArray(i,W*3),x.fromArray(a,E*2),p.fromArray(a,z*2),m.fromArray(a,W*2),d.sub(u),f.sub(u),p.sub(x),m.sub(x);let P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(P),_.copy(f).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(P),c[E].add(g),c[z].add(g),c[W].add(g),h[E].add(_),h[z].add(_),h[W].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,z=b.length;E<z;++E){let W=b[E],P=W.start,C=W.count;for(let N=P,F=P+C;N<F;N+=3)v(n[N+0],n[N+1],n[N+2])}let R=new D,w=new D,T=new D,U=new D;function y(E){T.fromArray(r,E*3),U.copy(T);let z=c[E];R.copy(z),R.sub(T.multiplyScalar(T.dot(z))).normalize(),w.crossVectors(U,z);let P=w.dot(h[E])<0?-1:1;l[E*4]=R.x,l[E*4+1]=R.y,l[E*4+2]=R.z,l[E*4+3]=P}for(let E=0,z=b.length;E<z;++E){let W=b[E],P=W.start,C=W.count;for(let N=P,F=P+C;N<F;N+=3)y(n[N+0]),y(n[N+1]),y(n[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),p=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new Me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new jt,zi=new Us,na=new Dn,Vh=new D,xs=new D,vs=new D,_s=new D,hl=new D,ia=new D,sa=new gt,ra=new gt,aa=new gt,Gh=new D,Wh=new D,Xh=new D,oa=new D,la=new D,te=class extends ie{constructor(t=new le,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(hl.fromBufferAttribute(u,t),a?ia.addScaledVector(hl,h):ia.addScaledVector(hl.sub(e),h))}e.add(ia)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(na.containsPoint(zi.origin)===!1&&(zi.intersectSphere(na,Vh)===null||zi.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,R=v;b<R;b+=3){let w=o.getX(b),T=o.getX(b+1),U=o.getX(b+2);i=ca(this,g,t,n,c,h,u,w,T,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let _=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=ca(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,p=d.length;x<p;x++){let m=d[x],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,R=v;b<R;b+=3){let w=b,T=b+1,U=b+2;i=ca(this,g,t,n,c,h,u,w,T,U),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=x,g=p;m<g;m+=3){let _=m,v=m+1,b=m+2;i=ca(this,a,t,n,c,h,u,_,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function vp(s,t,e,n,i,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ei,o),l===null)return null;la.copy(o),la.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:s}}function ca(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,xs),s.getVertexPosition(l,vs),s.getVertexPosition(c,_s);let h=vp(s,t,e,n,xs,vs,_s,oa);if(h){i&&(sa.fromBufferAttribute(i,o),ra.fromBufferAttribute(i,l),aa.fromBufferAttribute(i,c),h.uv=ws.getInterpolation(oa,xs,vs,_s,sa,ra,aa,new gt)),r&&(sa.fromBufferAttribute(r,o),ra.fromBufferAttribute(r,l),aa.fromBufferAttribute(r,c),h.uv1=ws.getInterpolation(oa,xs,vs,_s,sa,ra,aa,new gt),h.uv2=h.uv1),a&&(Gh.fromBufferAttribute(a,o),Wh.fromBufferAttribute(a,l),Xh.fromBufferAttribute(a,c),h.normal=ws.getInterpolation(oa,xs,vs,_s,Gh,Wh,Xh,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};ws.getNormal(xs,vs,_s,u.normal),h.face=u}return h}var qi=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function x(p,m,g,_,v,b,R,w,T,U,y){let E=b/T,z=R/U,W=b/2,P=R/2,C=w/2,N=T+1,F=U+1,B=0,k=0,H=new D;for(let Z=0;Z<F;Z++){let j=Z*z-P;for(let tt=0;tt<N;tt++){let $=tt*E-W;H[p]=$*_,H[m]=j*v,H[g]=C,c.push(H.x,H.y,H.z),H[p]=0,H[m]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(tt/T),u.push(1-Z/U),B+=1}}for(let Z=0;Z<U;Z++)for(let j=0;j<T;j++){let tt=d+j+N*Z,$=d+j+N*(Z+1),K=d+(j+1)+N*(Z+1),lt=d+(j+1)+N*Z;l.push(tt,$,lt),l.push($,K,lt),k+=6}o.addGroup(f,k,y),f+=k,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function _p(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gu(s){return s.getRenderTarget()===null?s.outputColorSpace:ne.workingColorSpace}var Ai={clone:Fs,merge:Je},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Da=class extends ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qe=class extends Da{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ys=-90,bs=1,Cl=class extends ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(ys,bs,t,e);i.layers=this.layers,this.add(i);let r=new Qe(ys,bs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(ys,bs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(ys,bs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(ys,bs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(ys,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ua=class extends fn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Xi?Ae:En),this.texture=new Ua(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Vn});r.uniforms.tEquirect.value=e;let a=new te(i,r),o=e.minFilter;return e.minFilter===vr&&(e.minFilter=Oe),new Cl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ul=new D,Mp=new D,Sp=new Zt,ri=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ul.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sp.getNormalMatrix(t),i=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Dn,ha=new D,br=class{constructor(t=new ri,e=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],x=i[9],p=i[10],m=i[11],g=i[12],_=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,m-f,b-g).normalize(),n[1].setComponents(l+r,d+c,m+f,b+g).normalize(),n[2].setComponents(l+a,d+h,m+x,b+_).normalize(),n[3].setComponents(l-a,d-h,m-x,b-_).normalize(),n[4].setComponents(l-o,d-u,m-p,b-v).normalize(),e===oi)n[5].setComponents(l+o,d+u,m+p,b+v).normalize();else if(e===wa)n[5].setComponents(o,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ha.x=i.normal.x>0?t.max.x:t.min.x,ha.y=i.normal.y>0?t.max.y:t.min.y,ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ep(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,x=s.createBuffer();s.bindBuffer(h,x),s.bufferData(h,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)p=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&x.length===0&&s.bufferSubData(u,0,d),x.length!==0){for(let p=0,m=x.length;p<m;p++){let g=x[p];e?s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var we=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],p=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let b=v*u-r;x.push(b,-_,0),p.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,b=_+c*(g+1),R=_+1+c*(g+1),w=_+1+c*g;f.push(v,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tp=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`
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
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sm=`PhysicalMaterial material;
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
#endif`,Em=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nm=`#if defined( USE_POINTS_UV )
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
#endif`,Fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,j0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:wp,alphahash_pars_fragment:Tp,alphamap_fragment:Ap,alphamap_pars_fragment:Rp,alphatest_fragment:Cp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:zp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:Hp,clipping_planes_pars_vertex:Vp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:$p,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Kp,displacementmap_pars_vertex:jp,displacementmap_vertex:Jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:tm,colorspace_fragment:em,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:am,envmap_physical_pars_fragment:vm,envmap_vertex:om,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_fragment:fm,lightmap_pars_fragment:pm,lights_lambert_fragment:mm,lights_lambert_pars_fragment:gm,lights_pars_begin:xm,lights_toon_fragment:_m,lights_toon_pars_fragment:ym,lights_phong_fragment:bm,lights_phong_pars_fragment:Mm,lights_physical_fragment:Sm,lights_physical_pars_fragment:Em,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Rm,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Im,map_fragment:Lm,map_pars_fragment:Dm,map_particle_fragment:Um,map_particle_pars_fragment:Nm,metalnessmap_fragment:Fm,metalnessmap_pars_fragment:Om,morphcolor_vertex:zm,morphnormal_vertex:km,morphtarget_pars_vertex:Bm,morphtarget_vertex:Hm,normal_fragment_begin:Vm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:jm,opaque_fragment:Jm,packing:Qm,premultiplied_alpha_fragment:t0,project_vertex:e0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:_0,uv_pars_fragment:y0,uv_pars_vertex:b0,uv_vertex:M0,worldpos_vertex:S0,background_vert:E0,background_frag:w0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:P0,depth_frag:I0,distanceRGBA_vert:L0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:B0,meshlambert_frag:H0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:$0,meshphysical_frag:Z0,meshtoon_vert:K0,meshtoon_frag:j0,points_vert:J0,points_frag:Q0,shadow_vert:tg,shadow_frag:eg,sprite_vert:ng,sprite_frag:ig},rt={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Bn={basic:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new et(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Je([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Je([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Je([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new et(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Je([rt.points,rt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Je([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Je([rt.common,rt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Je([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Je([rt.sprite,rt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Je([rt.common,rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Je([rt.lights,rt.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Bn.physical={uniforms:Je([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ua={r:0,b:0,g:0};function sg(s,t,e,n,i,r,a){let o=new et(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(m,g){let _=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?p(o,l):v&&v.isColor&&(p(v,1),_=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ya)?(h===void 0&&(h=new te(new qi(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Fs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=ne.getTransfer(v.colorSpace)!==ce,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new te(new we(2,2),new he({name:"BackgroundMaterial",uniforms:Fs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,g){m.getRGB(ua,Gu(s)),n.buffers.color.setClear(ua.r,ua.g,ua.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(o,l)},render:x}}function rg(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(C,N,F,B,k){let H=!1;if(a){let Z=p(B,F,N);c!==Z&&(c=Z,f(c.object)),H=g(C,B,F,k),H&&_(C,B,F,k)}else{let Z=N.wireframe===!0;(c.geometry!==B.id||c.program!==F.id||c.wireframe!==Z)&&(c.geometry=B.id,c.program=F.id,c.wireframe=Z,H=!0)}k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,U(C,N,F,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(C){return n.isWebGL2?s.bindVertexArray(C):r.bindVertexArrayOES(C)}function x(C){return n.isWebGL2?s.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function p(C,N,F){let B=F.wireframe===!0,k=o[C.id];k===void 0&&(k={},o[C.id]=k);let H=k[N.id];H===void 0&&(H={},k[N.id]=H);let Z=H[B];return Z===void 0&&(Z=m(d()),H[B]=Z),Z}function m(C){let N=[],F=[],B=[];for(let k=0;k<i;k++)N[k]=0,F[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:B,object:C,attributes:{},index:null}}function g(C,N,F,B){let k=c.attributes,H=N.attributes,Z=0,j=F.getAttributes();for(let tt in j)if(j[tt].location>=0){let K=k[tt],lt=H[tt];if(lt===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(lt=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(lt=C.instanceColor)),K===void 0||K.attribute!==lt||lt&&K.data!==lt.data)return!0;Z++}return c.attributesNum!==Z||c.index!==B}function _(C,N,F,B){let k={},H=N.attributes,Z=0,j=F.getAttributes();for(let tt in j)if(j[tt].location>=0){let K=H[tt];K===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let lt={};lt.attribute=K,K&&K.data&&(lt.data=K.data),k[tt]=lt,Z++}c.attributes=k,c.attributesNum=Z,c.index=B}function v(){let C=c.newAttributes;for(let N=0,F=C.length;N<F;N++)C[N]=0}function b(C){R(C,0)}function R(C,N){let F=c.newAttributes,B=c.enabledAttributes,k=c.attributeDivisors;F[C]=1,B[C]===0&&(s.enableVertexAttribArray(C),B[C]=1),k[C]!==N&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,N),k[C]=N)}function w(){let C=c.newAttributes,N=c.enabledAttributes;for(let F=0,B=N.length;F<B;F++)N[F]!==C[F]&&(s.disableVertexAttribArray(F),N[F]=0)}function T(C,N,F,B,k,H,Z){Z===!0?s.vertexAttribIPointer(C,N,F,k,H):s.vertexAttribPointer(C,N,F,B,k,H)}function U(C,N,F,B){if(n.isWebGL2===!1&&(C.isInstancedMesh||B.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let k=B.attributes,H=F.getAttributes(),Z=N.defaultAttributeValues;for(let j in H){let tt=H[j];if(tt.location>=0){let $=k[j];if($===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let K=$.normalized,lt=$.itemSize,yt=e.get($);if(yt===void 0)continue;let _t=yt.buffer,Dt=yt.type,Nt=yt.bytesPerElement,It=n.isWebGL2===!0&&(Dt===s.INT||Dt===s.UNSIGNED_INT||$.gpuType===Au);if($.isInterleavedBufferAttribute){let Qt=$.data,V=Qt.stride,$e=$.offset;if(Qt.isInstancedInterleavedBuffer){for(let At=0;At<tt.locationSize;At++)R(tt.location+At,Qt.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Qt.meshPerAttribute*Qt.count)}else for(let At=0;At<tt.locationSize;At++)b(tt.location+At);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let At=0;At<tt.locationSize;At++)T(tt.location+At,lt/tt.locationSize,Dt,K,V*Nt,($e+lt/tt.locationSize*At)*Nt,It)}else{if($.isInstancedBufferAttribute){for(let Qt=0;Qt<tt.locationSize;Qt++)R(tt.location+Qt,$.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Qt=0;Qt<tt.locationSize;Qt++)b(tt.location+Qt);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let Qt=0;Qt<tt.locationSize;Qt++)T(tt.location+Qt,lt/tt.locationSize,Dt,K,lt*Nt,lt/tt.locationSize*Qt*Nt,It)}}else if(Z!==void 0){let K=Z[j];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(tt.location,K);break;case 3:s.vertexAttrib3fv(tt.location,K);break;case 4:s.vertexAttrib4fv(tt.location,K);break;default:s.vertexAttrib1fv(tt.location,K)}}}}w()}function y(){W();for(let C in o){let N=o[C];for(let F in N){let B=N[F];for(let k in B)x(B[k].object),delete B[k];delete N[F]}delete o[C]}}function E(C){if(o[C.id]===void 0)return;let N=o[C.id];for(let F in N){let B=N[F];for(let k in B)x(B[k].object),delete B[k];delete N[F]}delete o[C.id]}function z(C){for(let N in o){let F=o[N];if(F[C.id]===void 0)continue;let B=F[C.id];for(let k in B)x(B[k].object),delete B[k];delete F[C.id]}}function W(){P(),h=!0,c!==l&&(c=l,f(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:W,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function ag(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,x;if(i)f=s,x="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function og(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||t.has("OES_texture_float"),R=v&&b,w=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function lg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ri,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,p=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,v=_*4,b=g.clippingState||null;l.value=b,b=h(x,d,v,f);for(let R=0;R!==v;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let p=u!==null?u.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let g=f+p*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=f;v!==p;++v,b+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function cg(s){let t=new WeakMap;function e(a,o){return o===bl?a.mapping=Is:o===Ml&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===bl||o===Ml)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pl(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends Da{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,qh=[.125,.215,.35,.446,.526,.582],Vi=20,dl=new Os,Yh=new et,fl=null,pl=0,ml=0,Bi=(1+Math.sqrt(5))/2,Ms=1/Bi,$h=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Bi,Ms),new D(0,Bi,-Ms),new D(Ms,0,Bi),new D(-Ms,0,Bi),new D(Bi,Ms,0),new D(-Bi,Ms,0)],Na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,pl,ml),t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:tn,format:Ln,colorSpace:li,depthBuffer:!1},i=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,t,e)}return i}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,n,i){let o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Yh),h.toneMapping=Si,h.autoClear=!1;let f=new Ue({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),x=new te(new qi,f),p=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,p=!0):(f.color.copy(Yh),p=!0);for(let g=0;g<6;g++){let _=g%3;_===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):_===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;da(i,_*v,g>2?v:0,v,v),h.setRenderTarget(i),p&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Is||t.mapping===Ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,dl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=$h[(i-1)%$h.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new te(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),p=r/x,m=isFinite(r)?1+Math.floor(h*p):Vi;m>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);let g=[],_=0;for(let T=0;T<Vi;++T){let U=T/p,y=Math.exp(-U*U/2);g.push(y),T===0?_+=y:T<m&&(_+=2*y)}for(let T=0;T<g.length;T++)g[T]=g[T]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let b=this._sizeLods[i],R=3*b*(i>v-Ts?i-v+Ts:0),w=4*(this._cubeSize-b);da(e,R,w,3*b,2*b),l.setRenderTarget(e),l.render(u,dl)}};function hg(s){let t=[],e=[],n=[],i=s,r=s-Ts+1+qh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ts?l=qh[a-s+Ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,p=3,m=2,g=1,_=new Float32Array(p*x*f),v=new Float32Array(m*x*f),b=new Float32Array(g*x*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,U=w>2?0:-1,y=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];_.set(y,p*x*w),v.set(d,m*x*w);let E=[w,w,w,w,w,w];b.set(E,g*x*w)}let R=new le;R.setAttribute("position",new Me(_,p)),R.setAttribute("uv",new Me(v,m)),R.setAttribute("faceIndex",new Me(b,g)),t.push(R),i>Ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zh(s,t,e){let n=new ze(s,t,e);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ug(s,t,e){let n=new Float32Array(Vi),i=new D(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Kh(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function jh(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function fc(){return`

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
	`}function dg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===bl||l===Ml,h=l===Is||l===Ls;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Na(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Na(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function pg(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let p=d.morphAttributes[x];for(let m=0,g=p.length;m<g;m++)t.remove(p[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let p=f[x];for(let m=0,g=p.length;m<g;m++)t.update(p[m],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,p=0;if(f!==null){let _=f.array;p=f.version;for(let v=0,b=_.length;v<b;v+=3){let R=_[v+0],w=_[v+1],T=_[v+2];d.push(R,w,w,T,T,R)}}else if(x!==void 0){let _=x.array;p=x.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let R=v+0,w=v+1,T=v+2;d.push(R,w,w,T,T,R)}}else return;let m=new(Bu(d)?La:Ia)(d,1);m.version=p;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function mg(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,x){s.drawElements(r,x,o,f*l),e.update(x,r,1)}function u(f,x,p){if(p===0)return;let m,g;if(i)m=s,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,x,o,f*l,p),e.update(x,r,p)}function d(f,x,p){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(f[g]/l,x[g]);else{m.multiDrawElementsWEBGL(r,x,0,o,f,0,p);let g=0;for(let _=0;_<p;_++)g+=x[_];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function gg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xg(s,t){return s[0]-t[0]}function vg(s,t){return Math.abs(t[1])-Math.abs(s[1])}function _g(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new De,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,p=r.get(h);if(p===void 0||p.count!==x){let C=function(){W.dispose(),r.delete(h),h.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let _=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],U=0;_===!0&&(U=1),v===!0&&(U=2),b===!0&&(U=3);let y=h.attributes.position.count*U,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let z=new Float32Array(y*E*4*x),W=new Pa(z,y,E,x);W.type=yi,W.needsUpdate=!0;let P=U*4;for(let N=0;N<x;N++){let F=R[N],B=w[N],k=T[N],H=y*E*4*N;for(let Z=0;Z<F.count;Z++){let j=Z*P;_===!0&&(a.fromBufferAttribute(F,Z),z[H+j+0]=a.x,z[H+j+1]=a.y,z[H+j+2]=a.z,z[H+j+3]=0),v===!0&&(a.fromBufferAttribute(B,Z),z[H+j+4]=a.x,z[H+j+5]=a.y,z[H+j+6]=a.z,z[H+j+7]=0),b===!0&&(a.fromBufferAttribute(k,Z),z[H+j+8]=a.x,z[H+j+9]=a.y,z[H+j+10]=a.z,z[H+j+11]=k.itemSize===4?a.w:1)}}p={count:x,texture:W,size:new gt(y,E)},r.set(h,p),h.addEventListener("dispose",C)}let m=0;for(let _=0;_<d.length;_++)m+=d[_];let g=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{let f=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let v=0;v<f;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<f;v++){let b=x[v];b[0]=v,b[1]=d[v]}x.sort(vg);for(let v=0;v<8;v++)v<f&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(xg);let p=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let b=o[v],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(p&&h.getAttribute("morphTarget"+v)!==p[R]&&h.setAttribute("morphTarget"+v,p[R]),m&&h.getAttribute("morphNormal"+v)!==m[R]&&h.setAttribute("morphNormal"+v,m[R]),i[v]=w,g+=w):(p&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let _=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function yg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Fa=class extends fn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Wi,h!==Wi&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=_i),n===void 0&&h===Ds&&(n=Gi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new fn,qu=new Fa(1,1);qu.compareFunction=zu;var Yu=new Pa,$u=new Rl,Zu=new Ua,Jh=[],Qh=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function Ws(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Jh[i];if(r===void 0&&(r=new Float32Array(i),Jh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Za(s,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;nu.set(n),s.uniformMatrix2fv(this.addr,!1,nu),Ce(e,n)}}function Tg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;eu.set(n),s.uniformMatrix3fv(this.addr,!1,eu),Ce(e,n)}}function Ag(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;tu.set(n),s.uniformMatrix4fv(this.addr,!1,tu),Ce(e,n)}}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function Lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?qu:Xu;e.setTexture2D(t||r,i)}function Og(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||$u,i)}function zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Zu,i)}function kg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yu,i)}function Bg(s){switch(s){case 5126:return bg;case 35664:return Mg;case 35665:return Sg;case 35666:return Eg;case 35674:return wg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Hg(s,t){s.uniform1fv(this.addr,t)}function Vg(s,t){let e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function Gg(s,t){let e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function Wg(s,t){let e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function Xg(s,t){let e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function qg(s,t){let e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Yg(s,t){let e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $g(s,t){s.uniform1iv(this.addr,t)}function Zg(s,t){s.uniform2iv(this.addr,t)}function Kg(s,t){s.uniform3iv(this.addr,t)}function jg(s,t){s.uniform4iv(this.addr,t)}function Jg(s,t){s.uniform1uiv(this.addr,t)}function Qg(s,t){s.uniform2uiv(this.addr,t)}function tx(s,t){s.uniform3uiv(this.addr,t)}function ex(s,t){s.uniform4uiv(this.addr,t)}function nx(s,t,e){let n=this.cache,i=t.length,r=Za(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Xu,r[a])}function ix(s,t,e){let n=this.cache,i=t.length,r=Za(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||$u,r[a])}function sx(s,t,e){let n=this.cache,i=t.length,r=Za(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Zu,r[a])}function rx(s,t,e){let n=this.cache,i=t.length,r=Za(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function ax(s){switch(s){case 5126:return Hg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Jg;case 36294:return Qg;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}},Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function iu(s,t){s.seq.push(t),s.map[t.id]=t}function ox(s,t,e){let n=s.name,i=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),a=gl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){iu(e,c===void 0?new Il(o,s,t):new Ll(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Dl(o),iu(e,u)),e=u}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);ox(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function su(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var lx=37297,cx=0;function hx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ux(s){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(s),n;switch(t===e?n="":t===Sa&&e===Ma?n="LinearDisplayP3ToLinearSRGB":t===Ma&&e===Sa&&(n="LinearSRGBToLinearDisplayP3"),s){case li:case $a:return[n,"LinearTransferOETF"];case Ae:case uc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function ru(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+hx(s.getShaderSource(t),a)}else return i}function dx(s,t){let e=ux(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fx(s,t){let e;switch(t){case ac:e="Linear";break;case oc:e="Reinhard";break;case lc:e="OptimizedCineon";break;case Tr:e="ACESFilmic";break;case cc:e="AgX";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function px(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(As).join(`
`)}function mx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(As).join(`
`)}function gx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function As(s){return s!==""}function au(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(s){return s.replace(vx,yx)}var _x=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function yx(s,t){let e=Vt[t];if(e===void 0){let n=_x.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(s){return s.replace(bx,Mx)}function Mx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cu(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ls:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ls&&(t="ENVMAP_MODE_REFRACTION"),t}function Tx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case wu:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sx(e),c=Ex(e),h=wx(e),u=Tx(e),d=Ax(e),f=e.isWebGL2?"":px(e),x=mx(e),p=gx(r),m=i.createProgram(),g,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(As).join(`
`),g.length>0&&(g+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(As).join(`
`),_.length>0&&(_+=`
`)):(g=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),_=[f,cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Si?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=Ul(a),a=au(a,e),a=ou(a,e),o=Ul(o),o=au(o,e),o=ou(o,e),a=lu(a),o=lu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=v+g+a,R=v+_+o,w=su(i,i.VERTEX_SHADER,b),T=su(i,i.FRAGMENT_SHADER,R);i.attachShader(m,w),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function U(W){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(m).trim(),C=i.getShaderInfoLog(w).trim(),N=i.getShaderInfoLog(T).trim(),F=!0,B=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,T);else{let k=ru(i,w,"vertex"),H=ru(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+P+`
`+k+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(C===""||N==="")&&(B=!1);B&&(W.diagnostics={runnable:F,programLog:P,vertexShader:{log:C,prefix:g},fragmentShader:{log:N,prefix:_}})}i.deleteShader(w),i.deleteShader(T),y=new Cs(i,m),E=xx(i,m)}let y;this.getUniforms=function(){return y===void 0&&U(this),y};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,lx)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=T,this}var Cx=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fl(t),e.set(t,n)),n}},Fl=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Px(s,t,e,n,i,r,a){let o=new yr,l=new Nl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return y===0?"uv":`uv${y}`}function m(y,E,z,W,P){let C=W.fog,N=P.geometry,F=y.isMeshStandardMaterial?W.environment:null,B=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),k=B&&B.mapping===Ya?B.image.height:null,H=x[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=Z!==void 0?Z.length:0,tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let $,K,lt,yt;if(H){let Ze=Bn[H];$=Ze.vertexShader,K=Ze.fragmentShader}else $=y.vertexShader,K=y.fragmentShader,l.update(y),lt=l.getVertexShaderID(y),yt=l.getFragmentShaderID(y);let _t=s.getRenderTarget(),Dt=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,It=!!y.map,Qt=!!y.matcap,V=!!B,$e=!!y.aoMap,At=!!y.lightMap,Ot=!!y.bumpMap,bt=!!y.normalMap,xe=!!y.displacementMap,Gt=!!y.emissiveMap,A=!!y.metalnessMap,M=!!y.roughnessMap,X=y.anisotropy>0,nt=y.clearcoat>0,Q=y.iridescence>0,it=y.sheen>0,Mt=y.transmission>0,ut=X&&!!y.anisotropyMap,xt=nt&&!!y.clearcoatMap,Pt=nt&&!!y.clearcoatNormalMap,Wt=nt&&!!y.clearcoatRoughnessMap,J=Q&&!!y.iridescenceMap,oe=Q&&!!y.iridescenceThicknessMap,Kt=it&&!!y.sheenColorMap,Ft=it&&!!y.sheenRoughnessMap,Tt=!!y.specularMap,vt=!!y.specularColorMap,Ht=!!y.specularIntensityMap,re=Mt&&!!y.transmissionMap,ye=Mt&&!!y.thicknessMap,Yt=!!y.gradientMap,st=!!y.alphaMap,L=y.alphaTest>0,ct=!!y.alphaHash,ht=!!y.extensions,Lt=!!N.attributes.uv1,Rt=!!N.attributes.uv2,ue=!!N.attributes.uv3,de=Si;return y.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(de=s.toneMapping),{isWebGL2:h,shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:K,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:yt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Nt,instancing:Dt,instancingColor:Dt&&P.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:li,map:It,matcap:Qt,envMap:V,envMapMode:V&&B.mapping,envMapCubeUVHeight:k,aoMap:$e,lightMap:At,bumpMap:Ot,normalMap:bt,displacementMap:d&&xe,emissiveMap:Gt,normalMapObjectSpace:bt&&y.normalMapType===Df,normalMapTangentSpace:bt&&y.normalMapType===Nu,metalnessMap:A,roughnessMap:M,anisotropy:X,anisotropyMap:ut,clearcoat:nt,clearcoatMap:xt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Wt,iridescence:Q,iridescenceMap:J,iridescenceThicknessMap:oe,sheen:it,sheenColorMap:Kt,sheenRoughnessMap:Ft,specularMap:Tt,specularColorMap:vt,specularIntensityMap:Ht,transmission:Mt,transmissionMap:re,thicknessMap:ye,gradientMap:Yt,opaque:y.transparent===!1&&y.blending===Mi,alphaMap:st,alphaTest:L,alphaHash:ct,combine:y.combine,mapUv:It&&p(y.map.channel),aoMapUv:$e&&p(y.aoMap.channel),lightMapUv:At&&p(y.lightMap.channel),bumpMapUv:Ot&&p(y.bumpMap.channel),normalMapUv:bt&&p(y.normalMap.channel),displacementMapUv:xe&&p(y.displacementMap.channel),emissiveMapUv:Gt&&p(y.emissiveMap.channel),metalnessMapUv:A&&p(y.metalnessMap.channel),roughnessMapUv:M&&p(y.roughnessMap.channel),anisotropyMapUv:ut&&p(y.anisotropyMap.channel),clearcoatMapUv:xt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&p(y.sheenRoughnessMap.channel),specularMapUv:Tt&&p(y.specularMap.channel),specularColorMapUv:vt&&p(y.specularColorMap.channel),specularIntensityMapUv:Ht&&p(y.specularIntensityMap.channel),transmissionMapUv:re&&p(y.transmissionMap.channel),thicknessMapUv:ye&&p(y.thicknessMap.channel),alphaMapUv:st&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(bt||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Lt,vertexUv2s:Rt,vertexUv3s:ue,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(It||st),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:tt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,useLegacyLights:s._useLegacyLights,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Hn,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ht&&y.extensions.derivatives===!0,extensionFragDepth:ht&&y.extensions.fragDepth===!0,extensionDrawBuffers:ht&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function g(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)E.push(z),E.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(_(E,y),v(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function v(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){let E=x[y.type],z;if(E){let W=Bn[E];z=Ai.clone(W.uniforms)}else z=y.uniforms;return z}function R(y,E){let z;for(let W=0,P=c.length;W<P;W++){let C=c[W];if(C.cacheKey===E){z=C,++z.usedTimes;break}}return z===void 0&&(z=new Rx(s,E,y,r),c.push(z)),z}function w(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function T(y){l.remove(y)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:c,dispose:U}}function Ix(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function hu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function uu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,x,p,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=x,g.renderOrder=u.renderOrder,g.z=p,g.group=m),t++,g}function o(u,d,f,x,p,m){let g=a(u,d,f,x,p,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,d,f,x,p,m){let g=a(u,d,f,x,p,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(d||hu),i.length>1&&i.sort(d||hu)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Dx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new uu,s.set(n,[a])):i>=r.length?(a=new uu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new et};break;case"SpotLight":e={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Nx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Fx=0;function Ox(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zx(s,t){let e=new Ux,n=Nx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let r=new D,a=new jt,o=new jt;function l(h,u){let d=0,f=0,x=0;for(let W=0;W<9;W++)i.probe[W].set(0,0,0);let p=0,m=0,g=0,_=0,v=0,b=0,R=0,w=0,T=0,U=0,y=0;h.sort(Ox);let E=u===!0?Math.PI:1;for(let W=0,P=h.length;W<P;W++){let C=h[W],N=C.color,F=C.intensity,B=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=N.r*F*E,f+=N.g*F*E,x+=N.b*F*E;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],F);y++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){let Z=C.shadow,j=n.get(C);j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=C.shadow.matrix,b++}i.directional[p]=H,p++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(N).multiplyScalar(F*E),H.distance=B,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[g]=H;let Z=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&U++),i.spotLightMatrix[g]=Z.matrix,C.castShadow){let j=n.get(C);j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=k,w++}g++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=H,_++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity*E),H.distance=C.distance,H.decay=C.decay,C.castShadow){let Z=C.shadow,j=n.get(C);j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=C.shadow.matrix,R++}i.point[m]=H,m++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(F*E),H.groundColor.copy(C.groundColor).multiplyScalar(F*E),i.hemi[v]=H,v++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=x;let z=i.hash;(z.directionalLength!==p||z.pointLength!==m||z.spotLength!==g||z.rectAreaLength!==_||z.hemiLength!==v||z.numDirectionalShadows!==b||z.numPointShadows!==R||z.numSpotShadows!==w||z.numSpotMaps!==T||z.numLightProbes!==y)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=_,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=w+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=y,z.directionalLength=p,z.pointLength=m,z.spotLength=g,z.rectAreaLength=_,z.hemiLength=v,z.numDirectionalShadows=b,z.numPointShadows=R,z.numSpotShadows=w,z.numSpotMaps=T,z.numLightProbes=y,i.version=Fx++)}function c(h,u){let d=0,f=0,x=0,p=0,m=0,g=u.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let b=h[_];if(b.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),d++}else if(b.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let R=i.rectArea[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:i}}function du(s,t){let e=new zx(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kx(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new du(s,t),e.set(r,[l])):a>=o.length?(l=new du(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var Yi=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ol=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Vx(s,t,e){let n=new br,i=new gt,r=new gt,a=new De,o=new Yi({depthPacking:Rr}),l=new Ol,c={},h=e.maxTextureSize,u={[Ei]:Xe,[Xe]:Ei,[Hn]:Hn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Bx,fragmentShader:Hx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new le;x.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new te(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let g=this.type;this.render=function(w,T,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=s.getRenderTarget(),E=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),W=s.state;W.setBlending(Vn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let P=g!==si&&this.type===si,C=g===si&&this.type!==si;for(let N=0,F=w.length;N<F;N++){let B=w[N],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let H=k.getFrameExtents();if(i.multiply(H),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,k.mapSize.y=r.y)),k.map===null||P===!0||C===!0){let j=this.type!==si?{minFilter:Fe,magFilter:Fe}:{};k.map!==null&&k.map.dispose(),k.map=new ze(i.x,i.y,j),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let Z=k.getViewportCount();for(let j=0;j<Z;j++){let tt=k.getViewport(j);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(a),k.updateMatrices(B,j),n=k.getFrustum(),b(T,U,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===si&&_(k,U),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(y,E,z)};function _(w,T){let U=t.update(p);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ze(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(T,null,U,d,p,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(T,null,U,f,p,null)}function v(w,T,U,y){let E=null,z=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)E=z;else if(E=U.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let W=E.uuid,P=T.uuid,C=c[W];C===void 0&&(C={},c[W]=C);let N=C[P];N===void 0&&(N=E.clone(),C[P]=N,T.addEventListener("dispose",R)),E=N}if(E.visible=T.visible,E.wireframe=T.wireframe,y===si?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let W=s.properties.get(E);W.light=U}return E}function b(w,T,U,y,E){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===si)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let P=t.update(w),C=w.material;if(Array.isArray(C)){let N=P.groups;for(let F=0,B=N.length;F<B;F++){let k=N[F],H=C[k.materialIndex];if(H&&H.visible){let Z=v(w,H,y,E);w.onBeforeShadow(s,w,T,U,P,Z,k),s.renderBufferDirect(U,null,P,Z,w,k),w.onAfterShadow(s,w,T,U,P,Z,k)}}}else if(C.visible){let N=v(w,C,y,E);w.onBeforeShadow(s,w,T,U,P,N,null),s.renderBufferDirect(U,null,P,N,w,null),w.onAfterShadow(s,w,T,U,P,N,null)}}let W=w.children;for(let P=0,C=W.length;P<C;P++)b(W[P],T,U,y,E)}function R(w){w.target.removeEventListener("dispose",R);for(let U in c){let y=c[U],E=w.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function Gx(s,t,e){let n=e.isWebGL2;function i(){let L=!1,ct=new De,ht=null,Lt=new De(0,0,0,0);return{setMask:function(Rt){ht!==Rt&&!L&&(s.colorMask(Rt,Rt,Rt,Rt),ht=Rt)},setLocked:function(Rt){L=Rt},setClear:function(Rt,ue,de,Pe,Ze){Ze===!0&&(Rt*=Pe,ue*=Pe,de*=Pe),ct.set(Rt,ue,de,Pe),Lt.equals(ct)===!1&&(s.clearColor(Rt,ue,de,Pe),Lt.copy(ct))},reset:function(){L=!1,ht=null,Lt.set(-1,0,0,0)}}}function r(){let L=!1,ct=null,ht=null,Lt=null;return{setTest:function(Rt){Rt?Nt(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(Rt){ct!==Rt&&!L&&(s.depthMask(Rt),ct=Rt)},setFunc:function(Rt){if(ht!==Rt){switch(Rt){case mf:s.depthFunc(s.NEVER);break;case gf:s.depthFunc(s.ALWAYS);break;case xf:s.depthFunc(s.LESS);break;case va:s.depthFunc(s.LEQUAL);break;case vf:s.depthFunc(s.EQUAL);break;case _f:s.depthFunc(s.GEQUAL);break;case rc:s.depthFunc(s.GREATER);break;case yf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=Rt}},setLocked:function(Rt){L=Rt},setClear:function(Rt){Lt!==Rt&&(s.clearDepth(Rt),Lt=Rt)},reset:function(){L=!1,ct=null,ht=null,Lt=null}}}function a(){let L=!1,ct=null,ht=null,Lt=null,Rt=null,ue=null,de=null,Pe=null,Ze=null;return{setTest:function(fe){L||(fe?Nt(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(fe){ct!==fe&&!L&&(s.stencilMask(fe),ct=fe)},setFunc:function(fe,Ke,zn){(ht!==fe||Lt!==Ke||Rt!==zn)&&(s.stencilFunc(fe,Ke,zn),ht=fe,Lt=Ke,Rt=zn)},setOp:function(fe,Ke,zn){(ue!==fe||de!==Ke||Pe!==zn)&&(s.stencilOp(fe,Ke,zn),ue=fe,de=Ke,Pe=zn)},setLocked:function(fe){L=fe},setClear:function(fe){Ze!==fe&&(s.clearStencil(fe),Ze=fe)},reset:function(){L=!1,ct=null,ht=null,Lt=null,Rt=null,ue=null,de=null,Pe=null,Ze=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,p=[],m=null,g=!1,_=null,v=null,b=null,R=null,w=null,T=null,U=null,y=new et(0,0,0),E=0,z=!1,W=null,P=null,C=null,N=null,F=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=H>=1):Z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=H>=2);let j=null,tt={},$=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),lt=new De().fromArray($),yt=new De().fromArray(K);function _t(L,ct,ht,Lt){let Rt=new Uint8Array(4),ue=s.createTexture();s.bindTexture(L,ue),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<ht;de++)n&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(ct,0,s.RGBA,1,1,Lt,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(ct+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return ue}let Dt={};Dt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Dt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Nt(s.DEPTH_TEST),l.setFunc(va),Gt(!1),A(Yc),Nt(s.CULL_FACE),bt(Vn);function Nt(L){d[L]!==!0&&(s.enable(L),d[L]=!0)}function It(L){d[L]!==!1&&(s.disable(L),d[L]=!1)}function Qt(L,ct){return f[L]!==ct?(s.bindFramebuffer(L,ct),f[L]=ct,n&&(L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ct),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ct)),!0):!1}function V(L,ct){let ht=p,Lt=!1;if(L)if(ht=x.get(ct),ht===void 0&&(ht=[],x.set(ct,ht)),L.isWebGLMultipleRenderTargets){let Rt=L.texture;if(ht.length!==Rt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,de=Rt.length;ue<de;ue++)ht[ue]=s.COLOR_ATTACHMENT0+ue;ht.length=Rt.length,Lt=!0}}else ht[0]!==s.COLOR_ATTACHMENT0&&(ht[0]=s.COLOR_ATTACHMENT0,Lt=!0);else ht[0]!==s.BACK&&(ht[0]=s.BACK,Lt=!0);Lt&&(e.isWebGL2?s.drawBuffers(ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ht))}function $e(L){return m!==L?(s.useProgram(L),m=L,!0):!1}let At={[Hi]:s.FUNC_ADD,[Qd]:s.FUNC_SUBTRACT,[tf]:s.FUNC_REVERSE_SUBTRACT};if(n)At[Kc]=s.MIN,At[jc]=s.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(At[Kc]=L.MIN_EXT,At[jc]=L.MAX_EXT)}let Ot={[ef]:s.ZERO,[nf]:s.ONE,[sf]:s.SRC_COLOR,[_l]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[lf]:s.DST_COLOR,[af]:s.DST_ALPHA,[rf]:s.ONE_MINUS_SRC_COLOR,[yl]:s.ONE_MINUS_SRC_ALPHA,[cf]:s.ONE_MINUS_DST_COLOR,[of]:s.ONE_MINUS_DST_ALPHA,[uf]:s.CONSTANT_COLOR,[df]:s.ONE_MINUS_CONSTANT_COLOR,[ff]:s.CONSTANT_ALPHA,[pf]:s.ONE_MINUS_CONSTANT_ALPHA};function bt(L,ct,ht,Lt,Rt,ue,de,Pe,Ze,fe){if(L===Vn){g===!0&&(It(s.BLEND),g=!1);return}if(g===!1&&(Nt(s.BLEND),g=!0),L!==Jd){if(L!==_||fe!==z){if((v!==Hi||w!==Hi)&&(s.blendEquation(s.FUNC_ADD),v=Hi,w=Hi),fe)switch(L){case Mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,R=null,T=null,U=null,y.set(0,0,0),E=0,_=L,z=fe}return}Rt=Rt||ct,ue=ue||ht,de=de||Lt,(ct!==v||Rt!==w)&&(s.blendEquationSeparate(At[ct],At[Rt]),v=ct,w=Rt),(ht!==b||Lt!==R||ue!==T||de!==U)&&(s.blendFuncSeparate(Ot[ht],Ot[Lt],Ot[ue],Ot[de]),b=ht,R=Lt,T=ue,U=de),(Pe.equals(y)===!1||Ze!==E)&&(s.blendColor(Pe.r,Pe.g,Pe.b,Ze),y.copy(Pe),E=Ze),_=L,z=!1}function xe(L,ct){L.side===Hn?It(s.CULL_FACE):Nt(s.CULL_FACE);let ht=L.side===Xe;ct&&(ht=!ht),Gt(ht),L.blending===Mi&&L.transparent===!1?bt(Vn):bt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let Lt=L.stencilWrite;c.setTest(Lt),Lt&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),X(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Nt(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){W!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),W=L)}function A(L){L!==Kd?(Nt(s.CULL_FACE),L!==P&&(L===Yc?s.cullFace(s.BACK):L===jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),P=L}function M(L){L!==C&&(k&&s.lineWidth(L),C=L)}function X(L,ct,ht){L?(Nt(s.POLYGON_OFFSET_FILL),(N!==ct||F!==ht)&&(s.polygonOffset(ct,ht),N=ct,F=ht)):It(s.POLYGON_OFFSET_FILL)}function nt(L){L?Nt(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function Q(L){L===void 0&&(L=s.TEXTURE0+B-1),j!==L&&(s.activeTexture(L),j=L)}function it(L,ct,ht){ht===void 0&&(j===null?ht=s.TEXTURE0+B-1:ht=j);let Lt=tt[ht];Lt===void 0&&(Lt={type:void 0,texture:void 0},tt[ht]=Lt),(Lt.type!==L||Lt.texture!==ct)&&(j!==ht&&(s.activeTexture(ht),j=ht),s.bindTexture(L,ct||Dt[L]),Lt.type=L,Lt.texture=ct)}function Mt(){let L=tt[j];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Wt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ht(L){lt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),lt.copy(L))}function re(L){yt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function ye(L,ct){let ht=u.get(ct);ht===void 0&&(ht=new WeakMap,u.set(ct,ht));let Lt=ht.get(L);Lt===void 0&&(Lt=s.getUniformBlockIndex(ct,L.name),ht.set(L,Lt))}function Yt(L,ct){let Lt=u.get(ct).get(L);h.get(ct)!==Lt&&(s.uniformBlockBinding(ct,Lt,L.__bindingPointIndex),h.set(ct,Lt))}function st(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},j=null,tt={},f={},x=new WeakMap,p=[],m=null,g=!1,_=null,v=null,b=null,R=null,w=null,T=null,U=null,y=new et(0,0,0),E=0,z=!1,W=null,P=null,C=null,N=null,F=null,lt.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Nt,disable:It,bindFramebuffer:Qt,drawBuffers:V,useProgram:$e,setBlending:bt,setMaterial:xe,setFlipSided:Gt,setCullFace:A,setLineWidth:M,setPolygonOffset:X,setScissorTest:nt,activeTexture:Q,bindTexture:it,unbindTexture:Mt,compressedTexImage2D:ut,compressedTexImage3D:xt,texImage2D:Tt,texImage3D:vt,updateUBOMapping:ye,uniformBlockBinding:Yt,texStorage2D:Kt,texStorage3D:Ft,texSubImage2D:Pt,texSubImage3D:Wt,compressedTexSubImage2D:J,compressedTexSubImage3D:oe,scissor:Ht,viewport:re,reset:st}}function Wx(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,M){return f?new OffscreenCanvas(A,M):Aa("canvas")}function p(A,M,X,nt){let Q=1;if((A.width>nt||A.height>nt)&&(Q=nt/Math.max(A.width,A.height)),Q<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let it=M?Ta:Math.floor,Mt=it(Q*A.width),ut=it(Q*A.height);u===void 0&&(u=x(Mt,ut));let xt=X?x(Mt,ut):u;return xt.width=Mt,xt.height=ut,xt.getContext("2d").drawImage(A,0,0,Mt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Mt+"x"+ut+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Tl(A.width)&&Tl(A.height)}function g(A){return o?!1:A.wrapS!==dn||A.wrapT!==dn||A.minFilter!==Fe&&A.minFilter!==Oe}function _(A,M){return A.generateMipmaps&&M&&A.minFilter!==Fe&&A.minFilter!==Oe}function v(A){s.generateMipmap(A)}function b(A,M,X,nt,Q=!1){if(o===!1)return M;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=M;if(M===s.RED&&(X===s.FLOAT&&(it=s.R32F),X===s.HALF_FLOAT&&(it=s.R16F),X===s.UNSIGNED_BYTE&&(it=s.R8)),M===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(it=s.R8UI),X===s.UNSIGNED_SHORT&&(it=s.R16UI),X===s.UNSIGNED_INT&&(it=s.R32UI),X===s.BYTE&&(it=s.R8I),X===s.SHORT&&(it=s.R16I),X===s.INT&&(it=s.R32I)),M===s.RG&&(X===s.FLOAT&&(it=s.RG32F),X===s.HALF_FLOAT&&(it=s.RG16F),X===s.UNSIGNED_BYTE&&(it=s.RG8)),M===s.RGBA){let Mt=Q?ba:ne.getTransfer(nt);X===s.FLOAT&&(it=s.RGBA32F),X===s.HALF_FLOAT&&(it=s.RGBA16F),X===s.UNSIGNED_BYTE&&(it=Mt===ce?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function R(A,M,X){return _(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==Oe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){return A===Fe||A===Jc||A===Vo?s.NEAREST:s.LINEAR}function T(A){let M=A.target;M.removeEventListener("dispose",T),y(M),M.isVideoTexture&&h.delete(M)}function U(A){let M=A.target;M.removeEventListener("dispose",U),z(M)}function y(A){let M=n.get(A);if(M.__webglInit===void 0)return;let X=A.source,nt=d.get(X);if(nt){let Q=nt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(A),Object.keys(nt).length===0&&d.delete(X)}n.remove(A)}function E(A){let M=n.get(A);s.deleteTexture(M.__webglTexture);let X=A.source,nt=d.get(X);delete nt[M.__cacheKey],a.memory.textures--}function z(A){let M=A.texture,X=n.get(A),nt=n.get(M);if(nt.__webglTexture!==void 0&&(s.deleteTexture(nt.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(X.__webglFramebuffer[Q]))for(let it=0;it<X.__webglFramebuffer[Q].length;it++)s.deleteFramebuffer(X.__webglFramebuffer[Q][it]);else s.deleteFramebuffer(X.__webglFramebuffer[Q]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[Q])}else{if(Array.isArray(X.__webglFramebuffer))for(let Q=0;Q<X.__webglFramebuffer.length;Q++)s.deleteFramebuffer(X.__webglFramebuffer[Q]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let Q=0;Q<X.__webglColorRenderbuffer.length;Q++)X.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[Q]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let Q=0,it=M.length;Q<it;Q++){let Mt=n.get(M[Q]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(M[Q])}n.remove(M),n.remove(A)}let W=0;function P(){W=0}function C(){let A=W;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),W+=1,A}function N(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function F(A,M){let X=n.get(A);if(A.isVideoTexture&&xe(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let nt=A.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,A,M);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+M)}function B(A,M){let X=n.get(A);if(A.version>0&&X.__version!==A.version){lt(X,A,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+M)}function k(A,M){let X=n.get(A);if(A.version>0&&X.__version!==A.version){lt(X,A,M);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+M)}function H(A,M){let X=n.get(A);if(A.version>0&&X.__version!==A.version){yt(X,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+M)}let Z={[Sl]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[El]:s.MIRRORED_REPEAT},j={[Fe]:s.NEAREST,[Jc]:s.NEAREST_MIPMAP_NEAREST,[Vo]:s.NEAREST_MIPMAP_LINEAR,[Oe]:s.LINEAR,[Ef]:s.LINEAR_MIPMAP_NEAREST,[vr]:s.LINEAR_MIPMAP_LINEAR},tt={[Uf]:s.NEVER,[Bf]:s.ALWAYS,[Nf]:s.LESS,[zu]:s.LEQUAL,[Ff]:s.EQUAL,[kf]:s.GEQUAL,[Of]:s.GREATER,[zf]:s.NOTEQUAL};function $(A,M,X){if(X?(s.texParameteri(A,s.TEXTURE_WRAP_S,Z[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Z[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Z[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,j[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,j[M.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(M.wrapS!==dn||M.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,w(M.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==Fe&&M.minFilter!==Oe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Fe||M.minFilter!==Vo&&M.minFilter!==vr||M.type===yi&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===tn&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(s.texParameterf(A,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function K(A,M){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));let nt=M.source,Q=d.get(nt);Q===void 0&&(Q={},d.set(nt,Q));let it=N(M);if(it!==A.__cacheKey){Q[it]===void 0&&(Q[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),Q[it].usedTimes++;let Mt=Q[A.__cacheKey];Mt!==void 0&&(Q[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(M)),A.__cacheKey=it,A.__webglTexture=Q[it].texture}return X}function lt(A,M,X){let nt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=s.TEXTURE_3D);let Q=K(A,M),it=M.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+X);let Mt=n.get(it);if(it.version!==Mt.__version||Q===!0){e.activeTexture(s.TEXTURE0+X);let ut=ne.getPrimaries(ne.workingColorSpace),xt=M.colorSpace===En?null:ne.getPrimaries(M.colorSpace),Pt=M.colorSpace===En||ut===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Wt=g(M)&&m(M.image)===!1,J=p(M.image,Wt,!1,i.maxTextureSize);J=Gt(M,J);let oe=m(J)||o,Kt=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),Tt=b(M.internalFormat,Kt,Ft,M.colorSpace,M.isVideoTexture);$(nt,M,oe);let vt,Ht=M.mipmaps,re=o&&M.isVideoTexture!==!0&&Tt!==Du,ye=Mt.__version===void 0||Q===!0,Yt=R(M,J,oe);if(M.isDepthTexture)Tt=s.DEPTH_COMPONENT,o?M.type===yi?Tt=s.DEPTH_COMPONENT32F:M.type===_i?Tt=s.DEPTH_COMPONENT24:M.type===Gi?Tt=s.DEPTH24_STENCIL8:Tt=s.DEPTH_COMPONENT16:M.type===yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Wi&&Tt===s.DEPTH_COMPONENT&&M.type!==hc&&M.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=_i,Ft=r.convert(M.type)),M.format===Ds&&Tt===s.DEPTH_COMPONENT&&(Tt=s.DEPTH_STENCIL,M.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Gi,Ft=r.convert(M.type))),ye&&(re?e.texStorage2D(s.TEXTURE_2D,1,Tt,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Tt,J.width,J.height,0,Kt,Ft,null));else if(M.isDataTexture)if(Ht.length>0&&oe){re&&ye&&e.texStorage2D(s.TEXTURE_2D,Yt,Tt,Ht[0].width,Ht[0].height);for(let st=0,L=Ht.length;st<L;st++)vt=Ht[st],re?e.texSubImage2D(s.TEXTURE_2D,st,0,0,vt.width,vt.height,Kt,Ft,vt.data):e.texImage2D(s.TEXTURE_2D,st,Tt,vt.width,vt.height,0,Kt,Ft,vt.data);M.generateMipmaps=!1}else re?(ye&&e.texStorage2D(s.TEXTURE_2D,Yt,Tt,J.width,J.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,Kt,Ft,J.data)):e.texImage2D(s.TEXTURE_2D,0,Tt,J.width,J.height,0,Kt,Ft,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){re&&ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Tt,Ht[0].width,Ht[0].height,J.depth);for(let st=0,L=Ht.length;st<L;st++)vt=Ht[st],M.format!==Ln?Kt!==null?re?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,J.depth,Kt,vt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,J.depth,0,vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,vt.width,vt.height,J.depth,Kt,Ft,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Tt,vt.width,vt.height,J.depth,0,Kt,Ft,vt.data)}else{re&&ye&&e.texStorage2D(s.TEXTURE_2D,Yt,Tt,Ht[0].width,Ht[0].height);for(let st=0,L=Ht.length;st<L;st++)vt=Ht[st],M.format!==Ln?Kt!==null?re?e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,vt.width,vt.height,Kt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Tt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(s.TEXTURE_2D,st,0,0,vt.width,vt.height,Kt,Ft,vt.data):e.texImage2D(s.TEXTURE_2D,st,Tt,vt.width,vt.height,0,Kt,Ft,vt.data)}else if(M.isDataArrayTexture)re?(ye&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Tt,J.width,J.height,J.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Kt,Ft,J.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Tt,J.width,J.height,J.depth,0,Kt,Ft,J.data);else if(M.isData3DTexture)re?(ye&&e.texStorage3D(s.TEXTURE_3D,Yt,Tt,J.width,J.height,J.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Kt,Ft,J.data)):e.texImage3D(s.TEXTURE_3D,0,Tt,J.width,J.height,J.depth,0,Kt,Ft,J.data);else if(M.isFramebufferTexture){if(ye)if(re)e.texStorage2D(s.TEXTURE_2D,Yt,Tt,J.width,J.height);else{let st=J.width,L=J.height;for(let ct=0;ct<Yt;ct++)e.texImage2D(s.TEXTURE_2D,ct,Tt,st,L,0,Kt,Ft,null),st>>=1,L>>=1}}else if(Ht.length>0&&oe){re&&ye&&e.texStorage2D(s.TEXTURE_2D,Yt,Tt,Ht[0].width,Ht[0].height);for(let st=0,L=Ht.length;st<L;st++)vt=Ht[st],re?e.texSubImage2D(s.TEXTURE_2D,st,0,0,Kt,Ft,vt):e.texImage2D(s.TEXTURE_2D,st,Tt,Kt,Ft,vt);M.generateMipmaps=!1}else re?(ye&&e.texStorage2D(s.TEXTURE_2D,Yt,Tt,J.width,J.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,Kt,Ft,J)):e.texImage2D(s.TEXTURE_2D,0,Tt,Kt,Ft,J);_(M,oe)&&v(nt),Mt.__version=it.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function yt(A,M,X){if(M.image.length!==6)return;let nt=K(A,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+X);let it=n.get(Q);if(Q.version!==it.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);let Mt=ne.getPrimaries(ne.workingColorSpace),ut=M.colorSpace===En?null:ne.getPrimaries(M.colorSpace),xt=M.colorSpace===En||Mt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Wt=M.image[0]&&M.image[0].isDataTexture,J=[];for(let st=0;st<6;st++)!Pt&&!Wt?J[st]=p(M.image[st],!1,!0,i.maxCubemapSize):J[st]=Wt?M.image[st].image:M.image[st],J[st]=Gt(M,J[st]);let oe=J[0],Kt=m(oe)||o,Ft=r.convert(M.format,M.colorSpace),Tt=r.convert(M.type),vt=b(M.internalFormat,Ft,Tt,M.colorSpace),Ht=o&&M.isVideoTexture!==!0,re=it.__version===void 0||nt===!0,ye=R(M,oe,Kt);$(s.TEXTURE_CUBE_MAP,M,Kt);let Yt;if(Pt){Ht&&re&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ye,vt,oe.width,oe.height);for(let st=0;st<6;st++){Yt=J[st].mipmaps;for(let L=0;L<Yt.length;L++){let ct=Yt[L];M.format!==Ln?Ft!==null?Ht?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,0,0,ct.width,ct.height,Ft,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,vt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,0,0,ct.width,ct.height,Ft,Tt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,vt,ct.width,ct.height,0,Ft,Tt,ct.data)}}}else{Yt=M.mipmaps,Ht&&re&&(Yt.length>0&&ye++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ye,vt,J[0].width,J[0].height));for(let st=0;st<6;st++)if(Wt){Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,J[st].width,J[st].height,Ft,Tt,J[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,vt,J[st].width,J[st].height,0,Ft,Tt,J[st].data);for(let L=0;L<Yt.length;L++){let ht=Yt[L].image[st].image;Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,0,0,ht.width,ht.height,Ft,Tt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,vt,ht.width,ht.height,0,Ft,Tt,ht.data)}}else{Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ft,Tt,J[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,vt,Ft,Tt,J[st]);for(let L=0;L<Yt.length;L++){let ct=Yt[L];Ht?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,0,0,Ft,Tt,ct.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,vt,Ft,Tt,ct.image[st])}}}_(M,Kt)&&v(s.TEXTURE_CUBE_MAP),it.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function _t(A,M,X,nt,Q,it){let Mt=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),xt=b(X.internalFormat,Mt,ut,X.colorSpace);if(!n.get(M).__hasExternalTextures){let Wt=Math.max(1,M.width>>it),J=Math.max(1,M.height>>it);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,it,xt,Wt,J,M.depth,0,Mt,ut,null):e.texImage2D(Q,it,xt,Wt,J,0,Mt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),bt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,Q,n.get(X).__webglTexture,0,Ot(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,Q,n.get(X).__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(A,M,X){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let nt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||bt(M)){let Q=M.depthTexture;Q&&Q.isDepthTexture&&(Q.type===yi?nt=s.DEPTH_COMPONENT32F:Q.type===_i&&(nt=s.DEPTH_COMPONENT24));let it=Ot(M);bt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,nt,M.width,M.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,it,nt,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,nt,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let nt=Ot(M);X&&bt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,s.DEPTH24_STENCIL8,M.width,M.height):bt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,s.DEPTH24_STENCIL8,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{let nt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Q=0;Q<nt.length;Q++){let it=nt[Q],Mt=r.convert(it.format,it.colorSpace),ut=r.convert(it.type),xt=b(it.internalFormat,Mt,ut,it.colorSpace),Pt=Ot(M);X&&bt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,xt,M.width,M.height):bt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt,xt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,xt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);let nt=n.get(M.depthTexture).__webglTexture,Q=Ot(M);if(M.depthTexture.format===Wi)bt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Ds)bt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(A){let M=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Nt(M.__webglFramebuffer,A)}else if(X){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]=s.createRenderbuffer(),Dt(M.__webglDepthbuffer[nt],A,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),Dt(M.__webglDepthbuffer,A,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(A,M,X){let nt=n.get(A);M!==void 0&&_t(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&It(A)}function V(A){let M=A.texture,X=n.get(A),nt=n.get(M);A.addEventListener("dispose",U),A.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=M.version,a.memory.textures++);let Q=A.isWebGLCubeRenderTarget===!0,it=A.isWebGLMultipleRenderTargets===!0,Mt=m(A)||o;if(Q){X.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[ut]=[];for(let xt=0;xt<M.mipmaps.length;xt++)X.__webglFramebuffer[ut][xt]=s.createFramebuffer()}else X.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)X.__webglFramebuffer[ut]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(it)if(i.drawBuffers){let ut=A.texture;for(let xt=0,Pt=ut.length;xt<Pt;xt++){let Wt=n.get(ut[xt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&bt(A)===!1){let ut=it?M:[M];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){let Pt=ut[xt];X.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);let Wt=r.convert(Pt.format,Pt.colorSpace),J=r.convert(Pt.type),oe=b(Pt.internalFormat,Wt,J,Pt.colorSpace,A.isXRRenderTarget===!0),Kt=Ot(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,oe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),$(s.TEXTURE_CUBE_MAP,M,Mt);for(let ut=0;ut<6;ut++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)_t(X.__webglFramebuffer[ut][xt],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else _t(X.__webglFramebuffer[ut],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);_(M,Mt)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){let ut=A.texture;for(let xt=0,Pt=ut.length;xt<Pt;xt++){let Wt=ut[xt],J=n.get(Wt);e.bindTexture(s.TEXTURE_2D,J.__webglTexture),$(s.TEXTURE_2D,Wt,Mt),_t(X.__webglFramebuffer,A,Wt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),_(Wt,Mt)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?ut=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,nt.__webglTexture),$(ut,M,Mt),o&&M.mipmaps&&M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)_t(X.__webglFramebuffer[xt],A,M,s.COLOR_ATTACHMENT0,ut,xt);else _t(X.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,ut,0);_(M,Mt)&&v(ut),e.unbindTexture()}A.depthBuffer&&It(A)}function $e(A){let M=m(A)||o,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let nt=0,Q=X.length;nt<Q;nt++){let it=X[nt];if(_(it,M)){let Mt=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ut=n.get(it).__webglTexture;e.bindTexture(Mt,ut),v(Mt),e.unbindTexture()}}}function At(A){if(o&&A.samples>0&&bt(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,nt=A.height,Q=s.COLOR_BUFFER_BIT,it=[],Mt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=n.get(A),xt=A.isWebGLMultipleRenderTargets===!0;if(xt)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){it.push(s.COLOR_ATTACHMENT0+Pt),A.depthBuffer&&it.push(Mt);let Wt=ut.__ignoreDepthValues!==void 0?ut.__ignoreDepthValues:!1;if(Wt===!1&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),xt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[Pt]),Wt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Mt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Mt])),xt){let J=n.get(M[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,J,0)}s.blitFramebuffer(0,0,X,nt,0,0,X,nt,Q,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[Pt]);let Wt=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}}function Ot(A){return Math.min(i.maxSamples,A.samples)}function bt(A){let M=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xe(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Gt(A,M){let X=A.colorSpace,nt=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===wl||X!==li&&X!==En&&(ne.getTransfer(X)===ce?o===!1?t.has("EXT_sRGB")===!0&&nt===Ln?(A.format=wl,A.minFilter=Oe,A.generateMipmaps=!1):M=Ra.sRGBToLinear(M):(nt!==Ln||Q!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=H,this.rebindTextures=Qt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt}function Xx(s,t,e){let n=e.isWebGL2;function i(r,a=En){let o,l=ne.getTransfer(a);if(r===Gn)return s.UNSIGNED_BYTE;if(r===Ru)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Cu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===wf)return s.BYTE;if(r===Tf)return s.SHORT;if(r===hc)return s.UNSIGNED_SHORT;if(r===Au)return s.INT;if(r===_i)return s.UNSIGNED_INT;if(r===yi)return s.FLOAT;if(r===tn)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Af)return s.ALPHA;if(r===Ln)return s.RGBA;if(r===Rf)return s.LUMINANCE;if(r===Cf)return s.LUMINANCE_ALPHA;if(r===Wi)return s.DEPTH_COMPONENT;if(r===Ds)return s.DEPTH_STENCIL;if(r===wl)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ar)return s.RED;if(r===Pu)return s.RED_INTEGER;if(r===Pf)return s.RG;if(r===Iu)return s.RG_INTEGER;if(r===Lu)return s.RGBA_INTEGER;if(r===Go||r===Wo||r===Xo||r===qo)if(l===ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Go)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Go)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Wo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Xo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qc||r===th||r===eh||r===nh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Qc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===th)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===eh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Du)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ih||r===sh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ih)return l===ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===sh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rh||r===ah||r===oh||r===lh||r===ch||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh||r===gh||r===xh||r===vh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===rh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ah)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ch)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ph)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vh)return l===ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Yo||r===_h||r===yh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Yo)return l===ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_h)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===If||r===bh||r===Mh||r===Sh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Yo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===bh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gi?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var zl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},bi=class extends ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},qx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),g=this._getHandJoint(c,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kl=class extends wi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,p=e.getContextAttributes(),m=null,g=null,_=[],v=[],b=new gt,R=null,w=new Qe;w.layers.enable(1),w.viewport=new De;let T=new Qe;T.layers.enable(2),T.viewport=new De;let U=[w,T],y=new zl;y.layers.enable(1),y.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=_[$];return K===void 0&&(K=new xr,_[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=_[$];return K===void 0&&(K=new xr,_[$]=K),K.getGripSpace()},this.getHand=function($){let K=_[$];return K===void 0&&(K=new xr,_[$]=K),K.getHandSpace()};function W($){let K=v.indexOf($.inputSource);if(K===-1)return;let lt=_[K];lt!==void 0&&(lt.update($.inputSource,$.frame,c||a),lt.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",C);for(let $=0;$<_.length;$++){let K=v[$];K!==null&&(v[$]=null,_[$].disconnect(K))}E=null,z=null,t.setRenderTarget(m),f=null,d=null,u=null,i=null,g=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",P),i.addEventListener("inputsourceschange",C),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,K),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new ze(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,lt=null,yt=null;p.depth&&(yt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?Ds:Wi,lt=p.stencil?Gi:_i);let _t={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(_t),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new ze(d.textureWidth,d.textureHeight,{format:Ln,type:Gn,depthTexture:new Fa(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let Dt=t.properties.get(g);Dt.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function C($){for(let K=0;K<$.removed.length;K++){let lt=$.removed[K],yt=v.indexOf(lt);yt>=0&&(v[yt]=null,_[yt].disconnect(lt))}for(let K=0;K<$.added.length;K++){let lt=$.added[K],yt=v.indexOf(lt);if(yt===-1){for(let Dt=0;Dt<_.length;Dt++)if(Dt>=v.length){v.push(lt),yt=Dt;break}else if(v[Dt]===null){v[Dt]=lt,yt=Dt;break}if(yt===-1)break}let _t=_[yt];_t&&_t.connect(lt)}}let N=new D,F=new D;function B($,K,lt){N.setFromMatrixPosition(K.matrixWorld),F.setFromMatrixPosition(lt.matrixWorld);let yt=N.distanceTo(F),_t=K.projectionMatrix.elements,Dt=lt.projectionMatrix.elements,Nt=_t[14]/(_t[10]-1),It=_t[14]/(_t[10]+1),Qt=(_t[9]+1)/_t[5],V=(_t[9]-1)/_t[5],$e=(_t[8]-1)/_t[0],At=(Dt[8]+1)/Dt[0],Ot=Nt*$e,bt=Nt*At,xe=yt/(-$e+At),Gt=xe*-$e;K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let A=Nt+xe,M=It+xe,X=Ot-Gt,nt=bt+(yt-Gt),Q=Qt*It/M*A,it=V*It/M*A;$.projectionMatrix.makePerspective(X,nt,Q,it,A,M),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function k($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;y.near=T.near=w.near=$.near,y.far=T.far=w.far=$.far,(E!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,z=y.far);let K=$.parent,lt=y.cameras;k(y,K);for(let yt=0;yt<lt.length;yt++)k(lt[yt],K);lt.length===2?B(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),H($,y,K)};function H($,K,lt){lt===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_r*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)};let Z=null;function j($,K){if(h=K.getViewerPose(c||a),x=K,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(g,f.framebuffer),t.setRenderTarget(g));let yt=!1;lt.length!==y.cameras.length&&(y.cameras.length=0,yt=!0);for(let _t=0;_t<lt.length;_t++){let Dt=lt[_t],Nt=null;if(f!==null)Nt=f.getViewport(Dt);else{let Qt=u.getViewSubImage(d,Dt);Nt=Qt.viewport,_t===0&&(t.setRenderTargetTextures(g,Qt.colorTexture,d.ignoreDepthValues?void 0:Qt.depthStencilTexture),t.setRenderTarget(g))}let It=U[_t];It===void 0&&(It=new Qe,It.layers.enable(_t),It.viewport=new De,U[_t]=It),It.matrix.fromArray(Dt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Dt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),_t===0&&(y.matrix.copy(It.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),yt===!0&&y.cameras.push(It)}}for(let lt=0;lt<_.length;lt++){let yt=v[lt],_t=_[lt];yt!==null&&_t!==void 0&&_t.update(yt,K,c||a)}Z&&Z($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let tt=new Wu;tt.setAnimationLoop(j),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}};function Yx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,v,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*v,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $x(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function c(_,v){let b=i[_.id];b===void 0&&(x(_),b=h(_),i[_.id]=b,_.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(_,R);let w=t.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let v=u();_.__bindingPointIndex=v;let b=s.createBuffer(),R=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=i[_.id],b=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,T=b.length;w<T;w++){let U=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,E=U.length;y<E;y++){let z=U[y];if(f(z,w,y,R)===!0){let W=z.__offset,P=Array.isArray(z.value)?z.value:[z.value],C=0;for(let N=0;N<P.length;N++){let F=P[N],B=p(F);typeof F=="number"||typeof F=="boolean"?(z.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,W+C,z.__data)):F.isMatrix3?(z.__data[0]=F.elements[0],z.__data[1]=F.elements[1],z.__data[2]=F.elements[2],z.__data[3]=0,z.__data[4]=F.elements[3],z.__data[5]=F.elements[4],z.__data[6]=F.elements[5],z.__data[7]=0,z.__data[8]=F.elements[6],z.__data[9]=F.elements[7],z.__data[10]=F.elements[8],z.__data[11]=0):(F.toArray(z.__data,C),C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,W,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,b,R){let w=_.value,T=v+"_"+b;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{let U=R[T];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return R[T]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function x(_){let v=_.uniforms,b=0,R=16;for(let T=0,U=v.length;T<U;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,z=y.length;E<z;E++){let W=y[E],P=Array.isArray(W.value)?W.value:[W.value];for(let C=0,N=P.length;C<N;C++){let F=P[C],B=p(F),k=b%R;k!==0&&R-k<B.boundary&&(b+=R-k),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=B.storage}}}let w=b%R;return w>0&&(b+=R-w),_.__size=b,_.__cache={},this}function p(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){let v=_.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Mr=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,g=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let v=this,b=!1,R=0,w=0,T=null,U=-1,y=null,E=new De,z=new De,W=null,P=new et(0),C=0,N=e.width,F=e.height,B=1,k=null,H=null,Z=new De(0,0,N,F),j=new De(0,0,N,F),tt=!1,$=new br,K=!1,lt=!1,yt=null,_t=new jt,Dt=new gt,Nt=new D,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qt(){return T===null?B:1}let V=n;function $e(S,O){for(let q=0;q<S.length;q++){let Y=S[q],G=e.getContext(Y,O);if(G!==null)return G}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",ct,!1),V===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),V=$e(O,S),V===null)throw $e(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let At,Ot,bt,xe,Gt,A,M,X,nt,Q,it,Mt,ut,xt,Pt,Wt,J,oe,Kt,Ft,Tt,vt,Ht,re;function ye(){At=new fg(V),Ot=new og(V,At,t),At.init(Ot),vt=new Xx(V,At,Ot),bt=new Gx(V,At,Ot),xe=new gg(V),Gt=new Ix,A=new Wx(V,At,bt,Gt,Ot,vt,xe),M=new cg(v),X=new dg(v),nt=new Ep(V,Ot),Ht=new rg(V,At,nt,Ot),Q=new pg(V,nt,xe,Ht),it=new yg(V,Q,nt,xe),Kt=new _g(V,Ot,A),Wt=new lg(Gt),Mt=new Px(v,M,X,At,Ot,Ht,Wt),ut=new Yx(v,Gt),xt=new Dx,Pt=new kx(At,Ot),oe=new sg(v,M,X,bt,it,d,l),J=new Vx(v,it,Ot),re=new $x(V,xe,Ot,bt),Ft=new ag(V,At,xe,Ot),Tt=new mg(V,At,xe,Ot),xe.programs=Mt.programs,v.capabilities=Ot,v.extensions=At,v.properties=Gt,v.renderLists=xt,v.shadowMap=J,v.state=bt,v.info=xe}ye();let Yt=new kl(v,V);this.xr=Yt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=At.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=At.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(N,F,!1))},this.getSize=function(S){return S.set(N,F)},this.setSize=function(S,O,q=!0){if(Yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,F=O,e.width=Math.floor(S*B),e.height=Math.floor(O*B),q===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(N*B,F*B).floor()},this.setDrawingBufferSize=function(S,O,q){N=S,F=O,B=q,e.width=Math.floor(S*q),e.height=Math.floor(O*q),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,O,q,Y){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,O,q,Y),bt.viewport(E.copy(Z).multiplyScalar(B).floor())},this.getScissor=function(S){return S.copy(j)},this.setScissor=function(S,O,q,Y){S.isVector4?j.set(S.x,S.y,S.z,S.w):j.set(S,O,q,Y),bt.scissor(z.copy(j).multiplyScalar(B).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(S){bt.setScissorTest(tt=S)},this.setOpaqueSort=function(S){k=S},this.setTransparentSort=function(S){H=S},this.getClearColor=function(S){return S.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(S=!0,O=!0,q=!0){let Y=0;if(S){let G=!1;if(T!==null){let pt=T.texture.format;G=pt===Lu||pt===Iu||pt===Pu}if(G){let pt=T.texture.type,St=pt===Gn||pt===_i||pt===hc||pt===Gi||pt===Ru||pt===Cu,Ct=oe.getClearColor(),Ut=oe.getClearAlpha(),Xt=Ct.r,zt=Ct.g,Bt=Ct.b;St?(f[0]=Xt,f[1]=zt,f[2]=Bt,f[3]=Ut,V.clearBufferuiv(V.COLOR,0,f)):(x[0]=Xt,x[1]=zt,x[2]=Bt,x[3]=Ut,V.clearBufferiv(V.COLOR,0,x))}else Y|=V.COLOR_BUFFER_BIT}O&&(Y|=V.DEPTH_BUFFER_BIT),q&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),xt.dispose(),Pt.dispose(),Gt.dispose(),M.dispose(),X.dispose(),it.dispose(),Ht.dispose(),re.dispose(),Mt.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",Ze),Yt.removeEventListener("sessionend",fe),yt&&(yt.dispose(),yt=null),Ke.stop()};function st(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=xe.autoReset,O=J.enabled,q=J.autoUpdate,Y=J.needsUpdate,G=J.type;ye(),xe.autoReset=S,J.enabled=O,J.autoUpdate=q,J.needsUpdate=Y,J.type=G}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ht(S){let O=S.target;O.removeEventListener("dispose",ht),Lt(O)}function Lt(S){Rt(S),Gt.remove(S)}function Rt(S){let O=Gt.get(S).programs;O!==void 0&&(O.forEach(function(q){Mt.releaseProgram(q)}),S.isShaderMaterial&&Mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,q,Y,G,pt){O===null&&(O=It);let St=G.isMesh&&G.matrixWorld.determinant()<0,Ct=qd(S,O,q,Y,G);bt.setMaterial(Y,St);let Ut=q.index,Xt=1;if(Y.wireframe===!0){if(Ut=Q.getWireframeAttribute(q),Ut===void 0)return;Xt=2}let zt=q.drawRange,Bt=q.attributes.position,Se=zt.start*Xt,cn=(zt.start+zt.count)*Xt;pt!==null&&(Se=Math.max(Se,pt.start*Xt),cn=Math.min(cn,(pt.start+pt.count)*Xt)),Ut!==null?(Se=Math.max(Se,0),cn=Math.min(cn,Ut.count)):Bt!=null&&(Se=Math.max(Se,0),cn=Math.min(cn,Bt.count));let Ie=cn-Se;if(Ie<0||Ie===1/0)return;Ht.setup(G,Y,Ct,q,Ut);let Jn,ve=Ft;if(Ut!==null&&(Jn=nt.get(Ut),ve=Tt,ve.setIndex(Jn)),G.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*Qt()),ve.setMode(V.LINES)):ve.setMode(V.TRIANGLES);else if(G.isLine){let $t=Y.linewidth;$t===void 0&&($t=1),bt.setLineWidth($t*Qt()),G.isLineSegments?ve.setMode(V.LINES):G.isLineLoop?ve.setMode(V.LINE_LOOP):ve.setMode(V.LINE_STRIP)}else G.isPoints?ve.setMode(V.POINTS):G.isSprite&&ve.setMode(V.TRIANGLES);if(G.isBatchedMesh)ve.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ve.renderInstances(Se,Ie,G.count);else if(q.isInstancedBufferGeometry){let $t=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zo=Math.min(q.instanceCount,$t);ve.renderInstances(Se,Ie,zo)}else ve.render(Se,Ie)};function ue(S,O,q){S.transparent===!0&&S.side===Hn&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,Wr(S,O,q),S.side=Ei,S.needsUpdate=!0,Wr(S,O,q),S.side=Hn):Wr(S,O,q)}this.compile=function(S,O,q=null){q===null&&(q=S),m=Pt.get(q),m.init(),_.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),S!==q&&S.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights(v._useLegacyLights);let Y=new Set;return S.traverse(function(G){let pt=G.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let Ct=pt[St];ue(Ct,q,G),Y.add(Ct)}else ue(pt,q,G),Y.add(pt)}),_.pop(),m=null,Y},this.compileAsync=function(S,O,q=null){let Y=this.compile(S,O,q);return new Promise(G=>{function pt(){if(Y.forEach(function(St){Gt.get(St).currentProgram.isReady()&&Y.delete(St)}),Y.size===0){G(S);return}setTimeout(pt,10)}At.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let de=null;function Pe(S){de&&de(S)}function Ze(){Ke.stop()}function fe(){Ke.start()}let Ke=new Wu;Ke.setAnimationLoop(Pe),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(S){de=S,Yt.setAnimationLoop(S),S===null?Ke.stop():Ke.start()},Yt.addEventListener("sessionstart",Ze),Yt.addEventListener("sessionend",fe),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera(O),O=Yt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,T),m=Pt.get(S,_.length),m.init(),_.push(m),_t.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(_t),lt=this.localClippingEnabled,K=Wt.init(this.clippingPlanes,lt),p=xt.get(S,g.length),p.init(),g.push(p),zn(S,O,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(k,H),this.info.render.frame++,K===!0&&Wt.beginShadows();let q=m.state.shadowsArray;if(J.render(q,S,O),K===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(p,S),m.setupLights(v._useLegacyLights),O.isArrayCamera){let Y=O.cameras;for(let G=0,pt=Y.length;G<pt;G++){let St=Y[G];Hc(p,S,St,St.viewport)}}else Hc(p,S,O);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),S.isScene===!0&&S.onAfterRender(v,S,O),Ht.resetDefaultState(),U=-1,y=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function zn(S,O,q,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){Y&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let St=it.update(S),Ct=S.material;Ct.visible&&p.push(S,St,Ct,q,Nt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let St=it.update(S),Ct=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Nt.copy(St.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Ct)){let Ut=St.groups;for(let Xt=0,zt=Ut.length;Xt<zt;Xt++){let Bt=Ut[Xt],Se=Ct[Bt.materialIndex];Se&&Se.visible&&p.push(S,St,Se,q,Nt.z,Bt)}}else Ct.visible&&p.push(S,St,Ct,q,Nt.z,null)}}let pt=S.children;for(let St=0,Ct=pt.length;St<Ct;St++)zn(pt[St],O,q,Y)}function Hc(S,O,q,Y){let G=S.opaque,pt=S.transmissive,St=S.transparent;m.setupLightsView(q),K===!0&&Wt.setGlobalState(v.clippingPlanes,q),pt.length>0&&Xd(G,pt,O,q),Y&&bt.viewport(E.copy(Y)),G.length>0&&Gr(G,O,q),pt.length>0&&Gr(pt,O,q),St.length>0&&Gr(St,O,q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Xd(S,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let pt=Ot.isWebGL2;yt===null&&(yt=new ze(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?tn:Gn,minFilter:vr,samples:pt?4:0})),v.getDrawingBufferSize(Dt),pt?yt.setSize(Dt.x,Dt.y):yt.setSize(Ta(Dt.x),Ta(Dt.y));let St=v.getRenderTarget();v.setRenderTarget(yt),v.getClearColor(P),C=v.getClearAlpha(),C<1&&v.setClearColor(16777215,.5),v.clear();let Ct=v.toneMapping;v.toneMapping=Si,Gr(S,q,Y),A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt);let Ut=!1;for(let Xt=0,zt=O.length;Xt<zt;Xt++){let Bt=O[Xt],Se=Bt.object,cn=Bt.geometry,Ie=Bt.material,Jn=Bt.group;if(Ie.side===Hn&&Se.layers.test(Y.layers)){let ve=Ie.side;Ie.side=Xe,Ie.needsUpdate=!0,Vc(Se,q,Y,cn,Ie,Jn),Ie.side=ve,Ie.needsUpdate=!0,Ut=!0}}Ut===!0&&(A.updateMultisampleRenderTarget(yt),A.updateRenderTargetMipmap(yt)),v.setRenderTarget(St),v.setClearColor(P,C),v.toneMapping=Ct}function Gr(S,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let G=0,pt=S.length;G<pt;G++){let St=S[G],Ct=St.object,Ut=St.geometry,Xt=Y===null?St.material:Y,zt=St.group;Ct.layers.test(q.layers)&&Vc(Ct,O,q,Ut,Xt,zt)}}function Vc(S,O,q,Y,G,pt){S.onBeforeRender(v,O,q,Y,G,pt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(v,O,q,Y,S,pt),G.transparent===!0&&G.side===Hn&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,v.renderBufferDirect(q,O,Y,G,S,pt),G.side=Ei,G.needsUpdate=!0,v.renderBufferDirect(q,O,Y,G,S,pt),G.side=Hn):v.renderBufferDirect(q,O,Y,G,S,pt),S.onAfterRender(v,O,q,Y,G,pt)}function Wr(S,O,q){O.isScene!==!0&&(O=It);let Y=Gt.get(S),G=m.state.lights,pt=m.state.shadowsArray,St=G.state.version,Ct=Mt.getParameters(S,G.state,pt,O,q),Ut=Mt.getProgramCacheKey(Ct),Xt=Y.programs;Y.environment=S.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(S.isMeshStandardMaterial?X:M).get(S.envMap||Y.environment),Xt===void 0&&(S.addEventListener("dispose",ht),Xt=new Map,Y.programs=Xt);let zt=Xt.get(Ut);if(zt!==void 0){if(Y.currentProgram===zt&&Y.lightsStateVersion===St)return Wc(S,Ct),zt}else Ct.uniforms=Mt.getUniforms(S),S.onBuild(q,Ct,v),S.onBeforeCompile(Ct,v),zt=Mt.acquireProgram(Ct,Ut),Xt.set(Ut,zt),Y.uniforms=Ct.uniforms;let Bt=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=Wt.uniform),Wc(S,Ct),Y.needsLights=$d(S),Y.lightsStateVersion=St,Y.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=zt,Y.uniformsList=null,zt}function Gc(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Wc(S,O){let q=Gt.get(S);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function qd(S,O,q,Y,G){O.isScene!==!0&&(O=It),A.resetTextureUnits();let pt=O.fog,St=Y.isMeshStandardMaterial?O.environment:null,Ct=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:li,Ut=(Y.isMeshStandardMaterial?X:M).get(Y.envMap||St),Xt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!q.morphAttributes.position,Se=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color,Ie=Si;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ie=v.toneMapping);let Jn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=Jn!==void 0?Jn.length:0,$t=Gt.get(Y),zo=m.state.lights;if(K===!0&&(lt===!0||S!==y)){let Mn=S===y&&Y.id===U;Wt.setState(Y,S,Mn)}let be=!1;Y.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==zo.state.version||$t.outputColorSpace!==Ct||G.isBatchedMesh&&$t.batching===!1||!G.isBatchedMesh&&$t.batching===!0||G.isInstancedMesh&&$t.instancing===!1||!G.isInstancedMesh&&$t.instancing===!0||G.isSkinnedMesh&&$t.skinning===!1||!G.isSkinnedMesh&&$t.skinning===!0||G.isInstancedMesh&&$t.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&$t.instancingColor===!1&&G.instanceColor!==null||$t.envMap!==Ut||Y.fog===!0&&$t.fog!==pt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Wt.numPlanes||$t.numIntersection!==Wt.numIntersection)||$t.vertexAlphas!==Xt||$t.vertexTangents!==zt||$t.morphTargets!==Bt||$t.morphNormals!==Se||$t.morphColors!==cn||$t.toneMapping!==Ie||Ot.isWebGL2===!0&&$t.morphTargetsCount!==ve)&&(be=!0):(be=!0,$t.__version=Y.version);let Ui=$t.currentProgram;be===!0&&(Ui=Wr(Y,O,G));let Xc=!1,or=!1,ko=!1,He=Ui.getUniforms(),Ni=$t.uniforms;if(bt.useProgram(Ui.program)&&(Xc=!0,or=!0,ko=!0),Y.id!==U&&(U=Y.id,or=!0),Xc||y!==S){He.setValue(V,"projectionMatrix",S.projectionMatrix),He.setValue(V,"viewMatrix",S.matrixWorldInverse);let Mn=He.map.cameraPosition;Mn!==void 0&&Mn.setValue(V,Nt.setFromMatrixPosition(S.matrixWorld)),Ot.logarithmicDepthBuffer&&He.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&He.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,or=!0,ko=!0)}if(G.isSkinnedMesh){He.setOptional(V,G,"bindMatrix"),He.setOptional(V,G,"bindMatrixInverse");let Mn=G.skeleton;Mn&&(Ot.floatVertexTextures?(Mn.boneTexture===null&&Mn.computeBoneTexture(),He.setValue(V,"boneTexture",Mn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(He.setOptional(V,G,"batchingTexture"),He.setValue(V,"batchingTexture",G._matricesTexture,A));let Bo=q.morphAttributes;if((Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0&&Ot.isWebGL2===!0)&&Kt.update(G,q,Ui),(or||$t.receiveShadow!==G.receiveShadow)&&($t.receiveShadow=G.receiveShadow,He.setValue(V,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Ni.envMap.value=Ut,Ni.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),or&&(He.setValue(V,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&Yd(Ni,ko),pt&&Y.fog===!0&&ut.refreshFogUniforms(Ni,pt),ut.refreshMaterialUniforms(Ni,Y,B,F,yt),Cs.upload(V,Gc($t),Ni,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Cs.upload(V,Gc($t),Ni,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&He.setValue(V,"center",G.center),He.setValue(V,"modelViewMatrix",G.modelViewMatrix),He.setValue(V,"normalMatrix",G.normalMatrix),He.setValue(V,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Mn=Y.uniformsGroups;for(let Ho=0,Zd=Mn.length;Ho<Zd;Ho++)if(Ot.isWebGL2){let qc=Mn[Ho];re.update(qc,Ui),re.bind(qc,Ui)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ui}function Yd(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function $d(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(S,O,q){Gt.get(S.texture).__webglTexture=O,Gt.get(S.depthTexture).__webglTexture=q;let Y=Gt.get(S);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){let q=Gt.get(S);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,q=0){T=S,R=O,w=q;let Y=!0,G=null,pt=!1,St=!1;if(S){let Ut=Gt.get(S);Ut.__useDefaultFramebuffer!==void 0?(bt.bindFramebuffer(V.FRAMEBUFFER,null),Y=!1):Ut.__webglFramebuffer===void 0?A.setupRenderTarget(S):Ut.__hasExternalTextures&&A.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);let Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(St=!0);let zt=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?G=zt[O][q]:G=zt[O],pt=!0):Ot.isWebGL2&&S.samples>0&&A.useMultisampledRTT(S)===!1?G=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?G=zt[q]:G=zt,E.copy(S.viewport),z.copy(S.scissor),W=S.scissorTest}else E.copy(Z).multiplyScalar(B).floor(),z.copy(j).multiplyScalar(B).floor(),W=tt;if(bt.bindFramebuffer(V.FRAMEBUFFER,G)&&Ot.drawBuffers&&Y&&bt.drawBuffers(S,G),bt.viewport(E),bt.scissor(z),bt.setScissorTest(W),pt){let Ut=Gt.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,q)}else if(St){let Ut=Gt.get(S.texture),Xt=O||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.__webglTexture,q||0,Xt)}U=-1},this.readRenderTargetPixels=function(S,O,q,Y,G,pt,St){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){bt.bindFramebuffer(V.FRAMEBUFFER,Ct);try{let Ut=S.texture,Xt=Ut.format,zt=Ut.type;if(Xt!==Ln&&vt.convert(Xt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Bt=zt===tn&&(At.has("EXT_color_buffer_half_float")||Ot.isWebGL2&&At.has("EXT_color_buffer_float"));if(zt!==Gn&&vt.convert(zt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(zt===yi&&(Ot.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Bt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&q>=0&&q<=S.height-G&&V.readPixels(O,q,Y,G,vt.convert(Xt),vt.convert(zt),pt)}finally{let Ut=T!==null?Gt.get(T).__webglFramebuffer:null;bt.bindFramebuffer(V.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(S,O,q=0){let Y=Math.pow(2,-q),G=Math.floor(O.image.width*Y),pt=Math.floor(O.image.height*Y);A.setTexture2D(O,0),V.copyTexSubImage2D(V.TEXTURE_2D,q,0,0,S.x,S.y,G,pt),bt.unbindTexture()},this.copyTextureToTexture=function(S,O,q,Y=0){let G=O.image.width,pt=O.image.height,St=vt.convert(q.format),Ct=vt.convert(q.type);A.setTexture2D(q,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment),O.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Y,S.x,S.y,G,pt,St,Ct,O.image.data):O.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Y,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,St,O.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,Y,S.x,S.y,St,Ct,O.image),Y===0&&q.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,q,Y,G=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let pt=S.max.x-S.min.x+1,St=S.max.y-S.min.y+1,Ct=S.max.z-S.min.z+1,Ut=vt.convert(Y.format),Xt=vt.convert(Y.type),zt;if(Y.isData3DTexture)A.setTexture3D(Y,0),zt=V.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)A.setTexture2DArray(Y,0),zt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);let Bt=V.getParameter(V.UNPACK_ROW_LENGTH),Se=V.getParameter(V.UNPACK_IMAGE_HEIGHT),cn=V.getParameter(V.UNPACK_SKIP_PIXELS),Ie=V.getParameter(V.UNPACK_SKIP_ROWS),Jn=V.getParameter(V.UNPACK_SKIP_IMAGES),ve=q.isCompressedTexture?q.mipmaps[G]:q.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,S.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,S.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,S.min.z),q.isDataTexture||q.isData3DTexture?V.texSubImage3D(zt,G,O.x,O.y,O.z,pt,St,Ct,Ut,Xt,ve.data):q.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(zt,G,O.x,O.y,O.z,pt,St,Ct,Ut,ve.data)):V.texSubImage3D(zt,G,O.x,O.y,O.z,pt,St,Ct,Ut,Xt,ve),V.pixelStorei(V.UNPACK_ROW_LENGTH,Bt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Se),V.pixelStorei(V.UNPACK_SKIP_PIXELS,cn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Jn),G===0&&Y.generateMipmaps&&V.generateMipmap(zt),bt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),bt.unbindTexture()},this.resetState=function(){R=0,w=0,T=null,bt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===uc?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===$a?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ae?Xi:Uu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Xi?Ae:li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Bl=class extends Mr{};Bl.prototype.isWebGL1Renderer=!0;var Oa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var za=class extends ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var zs=class extends fn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,h=Fe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends Me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new jt,fu=new jt,fa=[],pu=new ci,Zx=new jt,dr=new te,fr=new Dn,Te=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),pu.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),fr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),fu.multiplyMatrices(n,Ss),dr.matrixWorld=fu,dr.raycast(t,fa);for(let a=0,o=fa.length;a<o;a++){let l=fa[a];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Sr=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mu=new D,gu=new D,xu=new jt,xl=new Us,pa=new Dn,Hl=class extends ie{constructor(t=new le,e=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)mu.fromBufferAttribute(e,i-1),gu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=mu.distanceTo(gu);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;xu.copy(i).invert(),xl.copy(t.ray).applyMatrix4(xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,u=new D,d=new D,f=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){let g=Math.max(0,a.start),_=Math.min(x.count,a.start+a.count);for(let v=g,b=_-1;v<b;v+=f){let R=x.getX(v),w=x.getX(v+1);if(c.fromBufferAttribute(m,R),h.fromBufferAttribute(m,w),xl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(d);U<t.near||U>t.far||e.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let v=g,b=_-1;v<b;v+=f){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),xl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(d);w<t.near||w>t.far||e.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var ka=class extends Hl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Vl=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new jt,Gl=new Us,ma=new Dn,ga=new D,Ba=class extends ie{constructor(t=new le,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(i),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;vu.copy(i).invert(),Gl.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,p=f;x<p;x++){let m=c.getX(x);ga.fromBufferAttribute(u,m),_u(ga,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,p=f;x<p;x++)ga.fromBufferAttribute(u,x),_u(ga,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _u(s,t,e,n,i,r,a){let o=Gl.distanceSqToPoint(s);if(o<e){let l=new D;Gl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Ha=class extends fn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Va=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,p=[],m=n/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function _(){let b=new D,R=new D,w=0,T=(e-t)/n;for(let U=0;U<=r;U++){let y=[],E=U/r,z=E*(e-t)+t;for(let W=0;W<=i;W++){let P=W/i,C=P*l+o,N=Math.sin(C),F=Math.cos(C);R.x=z*N,R.y=-E*n+m,R.z=z*F,u.push(R.x,R.y,R.z),b.set(N,T,F).normalize(),d.push(b.x,b.y,b.z),f.push(P,1-E),y.push(x++)}p.push(y)}for(let U=0;U<i;U++)for(let y=0;y<r;y++){let E=p[y][U],z=p[y+1][U],W=p[y+1][U+1],P=p[y][U+1];h.push(E,z,P),h.push(z,W,P),w+=6}c.addGroup(g,w,0),g+=w}function v(b){let R=x,w=new gt,T=new D,U=0,y=b===!0?t:e,E=b===!0?1:-1;for(let W=1;W<=i;W++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),x++;let z=x;for(let W=0;W<=i;W++){let C=W/i*l+o,N=Math.cos(C),F=Math.sin(C);T.x=y*F,T.y=m*E,T.z=y*N,u.push(T.x,T.y,T.z),d.push(0,E,0),w.x=N*.5+.5,w.y=F*.5*E+.5,f.push(w.x,w.y),x++}for(let W=0;W<i;W++){let P=R+W,C=z+W;b===!0?h.push(C,C+1,P):h.push(C+1,C,P),U+=3}c.addGroup(g,U,b===!0?1:2),g+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Wl=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new D,b=new D,R=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],b),f(e[w+2],R),l(v,b,R,_)}function l(_,v,b,R){let w=R+1,T=[];for(let U=0;U<=w;U++){T[U]=[];let y=_.clone().lerp(b,U/w),E=v.clone().lerp(b,U/w),z=w-U;for(let W=0;W<=z;W++)W===0&&U===w?T[U][W]=y:T[U][W]=y.clone().lerp(E,W/z)}for(let U=0;U<w;U++)for(let y=0;y<2*(w-U)-1;y++){let E=Math.floor(y/2);y%2===0?(d(T[U][E+1]),d(T[U+1][E]),d(T[U][E])):(d(T[U][E+1]),d(T[U+1][E+1]),d(T[U+1][E]))}}function c(_){let v=new D;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let b=m(_)/2/Math.PI+.5,R=g(_)/Math.PI+.5;a.push(b,1-R)}x(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],b=a[_+2],R=a[_+4],w=Math.max(v,b,R),T=Math.min(v,b,R);w>.9&&T<.1&&(v<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let b=_*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){let _=new D,v=new D,b=new D,R=new D,w=new gt,T=new gt,U=new gt;for(let y=0,E=0;y<r.length;y+=9,E+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),w.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),U.set(a[E+4],a[E+5]),R.copy(_).add(v).add(b).divideScalar(3);let z=m(R);p(w,E+0,_,z),p(T,E+2,v,z),p(U,E+4,b,z)}}function p(_,v,b,R){R<0&&_.x===1&&(a[v]=_.x-1),b.x===0&&b.z===0&&(a[v]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Ti=class s extends Wl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ks=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new D,x=new gt;for(let p=0;p<=i;p++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let p=0;p<i;p++){let m=p*(n+1);for(let g=0;g<n;g++){let _=g+m,v=_,b=_+n+1,R=_+n+2,w=_+1;o.push(v,b,w),o.push(b,R,w)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Er=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],x=[],p=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,b=0;g===0&&a===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let w=R/e;u.x=-t*Math.cos(i+w*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+w*r)*Math.sin(a+v*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),p.push(d.x,d.y,d.z),m.push(w+b,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],b=h[g][_],R=h[g+1][_],w=h[g+1][_+1];(g!==0||a>0)&&f.push(v,b,w),(g!==n-1||l<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ga=class extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Kx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Bs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Bs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eh,endingEnd:Eh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case wh:r=t,o=2*e-n;break;case Th:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:a=t,l=2*n-e;break;case Th:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),p=x*x,m=p*x,g=-d*m+2*d*p-d*x,_=(1+d)*m+(-1.5-2*d)*p+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*p+.5*x,b=f*m-f*p;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+_*a[c+R]+v*a[l+R]+b*a[u+R];return r}},ql=class extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Yl=class extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Kx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let p=e[u+x];if(p!==e[d+x]||p!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ya;var $i=class extends Un{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=_a;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Un{};$l.prototype.ValueTypeName="color";var Zl=class extends Un{};Zl.prototype.ValueTypeName="number";var Kl=class extends Bs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},wr=class extends Un{InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.DefaultInterpolation=ya;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Un{};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=_a;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Un{};jl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},jx=new Jl,Ql=class{constructor(t){this.manager=t!==void 0?t:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Xa=class extends Wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vl=new jt,yu=new D,bu=new D,tc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ec=class extends tc{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ie.DEFAULT_UP),this.updateMatrix(),this.target=new ie,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Mu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Mu(){return(typeof performance>"u"?Date:performance).now()}var pc="\\[\\]\\.:\\/",Jx=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Qx="[^"+pc.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",mc),ev=/(WCOD+)?/.source.replace("WCOD",Qx),nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),sv=new RegExp("^"+tv+ev+nv+iv+"$"),rv=["material","materials","bones","map"],nc=class{constructor(t,e,n){let i=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(t){let e=sv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=nc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);var Vs=class{constructor(t,e,n=0,i=1/0){this.ray=new Us(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ic(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ic(t[i],this,n,e);return n.sort(Su),n}};function Su(s,t){return s.distance-t.distance}function ic(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)ic(i[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},av=new Os(-1,1,1,-1,0,1),gc=class extends le{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},ov=new gc,Ri=class{constructor(t){this._mesh=new te(ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,av)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xs=class extends mn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof he?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ai.clone(t.uniforms),this.material=new he({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ri(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Cr=class extends mn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},ja=class extends mn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ja=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xs(Ka),this.copyPass.material.blending=Vn,this.clock=new Hs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cr!==void 0&&(a instanceof Cr?n=!0:a instanceof ja&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Qa=class extends mn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var Ku={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qs=class s extends mn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ze(r,a,{type:tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ze(r,a,{type:tn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new ze(r,a,{type:tn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Ku;this.highPassUniforms=Ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new he({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ka;this.copyUniforms=Ai.clone(h.uniforms),this.blendMaterial=new he({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ps,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new et,this.oldClearAlpha=1,this.basic=new Ue,this.fsQuad=new Ri(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new he({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}};qs.BlurDirectionX=new gt(1,0);qs.BlurDirectionY=new gt(0,1);var ju={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var to=class extends mn{constructor(){super();let t=ju;this.uniforms=Ai.clone(t.uniforms),this.material=new Ga({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ac?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ji(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var lv=.5*(Math.sqrt(3)-1),Pr=(3-Math.sqrt(3))/6,xc=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],Ki=class{constructor(t=1){this.perm=new Uint8Array(512);let e=ji(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*lv,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*Pr,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+Pr,d=l-h+Pr,f=o-1+2*Pr,x=l-1+2*Pr,p=i&255,m=r&255,g=this.perm,_=0,v=.5-o*o-l*l;if(v>0){let b=xc[g[p+g[m]]&7];v*=v,_+=v*v*(b[0]*o+b[1]*l)}if(v=.5-u*u-d*d,v>0){let b=xc[g[p+c+g[m+h]]&7];v*=v,_+=v*v*(b[0]*u+b[1]*d)}if(v=.5-f*f-x*x,v>0){let b=xc[g[p+1+g[m+1]]&7];v*=v,_+=v*v*(b[0]*f+b[1]*x)}return 70*_}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},an=(s,t,e)=>s<t?t:s>e?e:s,gn=(s,t,e)=>s+(t-s)*e,me=(s,t,e)=>{let n=an((e-s)/(t-s),0,1);return n*n*(3-2*n)};var qn=240,Fn=70,en=new Ki(7),Ys=new Ki(19),Ju=7,Qu={x:2,z:2};function cv(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*en.n2(s*.03,3.1)}var Ji={x:34,z:24,r:9};function Et(s,t){let e=cv(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=me(112,86,i),a=me(6,46,n),o=en.fbm(s*.028+4,t*.028-2,4)*5.2+Ys.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(en.n2(s*.02+9,t*.02+1))),3)*6*me(-6,-44,t),c=me(-30,-62,t)*11*(.55+.45*Ys.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-Qu.x,(t-Qu.z)*1.15),d=1-me(24,46,u);h=gn(h,2.5+.35*Ys.n2(s*.08,t*.08),d);let f=Math.hypot(s-Ji.x,t-Ji.z);h-=4.2*Math.exp(-(f*f)/(Ji.r*Ji.r*.75))*(1-me(0,1,0));let x;if(n<0)x=-(.9+an(-n*.11,0,5.5))+Ys.n2(s*.05,t*.05)*.2;else{let p=me(0,9,n);x=gn(-.9+n*.16,h,p),n<5.5&&(x=Math.max(x,-.9+n*.22))}return gn(-4.5,x,r)}function wn(s,t){let n=Et(s+.6,t)-Et(s-.6,t),i=Et(s,t+.6)-Et(s,t-.6);return Math.hypot(n,i)/(2*.6)}var hv=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];function Ci(s,t){let e=1e9;for(let i of hv)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,f=t-o,x=an((h*d+u*f)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*x),t-(o+u*x)))}let n=Ys.n2(s*.5,t*.5)*.35;return 1-me(.9+n,1.9+n,e)}var Nn=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];function Yn(s){let t=Nn.find(e=>e.id===s);if(!t)throw new Error(s);return t}function $s(s,t,e=0){for(let n of Nn)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}var Zs=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];function td(s,t,e=0){for(let n of Zs){let i=Yn(n.id),r=s-i.x,a=t-i.z;if(n.r){if(Math.hypot(r,a)<n.r+e)return!0;continue}let o=Math.cos(i.rot),l=Math.sin(i.rot),c=r*o-a*l,h=r*l+a*o;if(Math.abs(c)<n.hw+e&&Math.abs(h-n.cz)<n.hd+e)return!0}return!1}function xn(s,t,e=0){return Math.hypot(s-Ji.x,t-Ji.z)<Ji.r+3+e}function ed(){let e=new Uint8Array(25600);for(let c=0;c<160;c++)for(let h=0;h<160;h++){let u=-80+h+.5,d=-80+c+.5;e[c*160+h]=Et(u,d)>=.25&&wn(u,d)<=.9&&!xn(u,d,-1.5)?1:0}let n=new Uint8Array(25600),i=Math.floor(84),a=[Math.floor(92)*160+i];n[a[0]]=1;for(let c=0;c<a.length;c++){let h=a[c],u=h%160,d=h/160|0;for(let f=0;f<4;f++){let x=u+[1,-1,0,0][f],p=d+[0,0,1,-1][f];if(x<0||p<0||x>=160||p>=160)continue;let m=p*160+x;n[m]||!e[m]||(n[m]=1,a.push(m))}}let o=null,l=-1e9;for(let c=-62;c<=62;c+=3)for(let h=-62;h<=62;h+=3){let u=Math.hypot(h-4,c);if(u<44||u>90)continue;let d=!0,f=0;for(let p=0;p<16&&d;p++)for(let m of[6,12,17]){let g=h+Math.cos(p*.3927)*m,_=c+Math.sin(p*.3927)*m,v=Math.floor(_- -80)*160+Math.floor(g- -80);if(!e[v]||!n[v]){d=!1;break}f+=wn(g,_)}if(!d||Et(h,c)<1.2)continue;let x=Math.min(u,70)-f*2-Math.abs(u-62)*.2;x>l&&(l=x,o={x:h,z:c})}return o}var Xn=ed();Xn&&Nn.push({id:"enemy",x:Xn.x,z:Xn.z,rot:0,r:20});function vc(s){for(let t=0;t<40;t++){let e=s+t*131;en=new Ki(e),Ys=new Ki(19+(e-7)*13),Ju=e;let n=Nn.findIndex(i=>i.id==="enemy");if(n>=0&&Nn.splice(n,1),Xn=ed(),Xn)return Nn.push({id:"enemy",x:Xn.x,z:Xn.z,rot:0,r:20}),e}return Ju}var uv={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},Jt=uv;var Ks=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`;var pe={time:{value:0},sunDir:{value:new D(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new gt(.6,.25)}};function nd(s=360){let t=new we(qn,qn,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new et(Jt.grassLush),dry:new et(Jt.grassDry),olive:new et(Jt.grassOlive),earth:new et(Jt.earth),sand:new et(Jt.sand),wet:new et(Jt.wetSand),rock:new et(Jt.rock),rockD:new et(Jt.rockDark),path:new et(Jt.path)},a=new et,o=new et;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),f=Et(u,d);e.setY(h,f);let x=wn(u,d),p=en.fbm(u*.045+30,d*.045-10,3)*.5+.5,m=en.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,me(.3,.8,m)),a.lerp(r.dry,me(.45,.78,p)*.62),a.lerp(r.earth,me(5.5,10,f)*.5);let g=Math.max(me(.55,1.05,x),me(10,15,f)*.8);o.copy(r.rock).lerp(r.rockD,an(en.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,g);let _=Ci(u,d);a.lerp(r.path,_*.85*(1-g));let v=(1-me(.55,1.35,f))*me(-.6,0,f);a.lerp(r.sand,v);let b=1-me(-.9,.12,f);a.lerp(r.wet,b*.9),xn(u,d)&&a.lerp(r.earth,(1-me(-.3,.8,f))*.6);let R=.88+.12*an(x*-1.2+1,0,1);a.multiplyScalar(R*(.94+.12*en.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new Me(i,3)),t.computeVertexNormals();let l=new ke({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTime=pe.time,h.uniforms.uCloud=pe.cloudAmount,h.uniforms.uWind=pe.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${Ks}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)};let c=new te(t,l);return c.receiveShadow=!0,c}function id(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*qn,a=(n/(s-1)-.5)*qn;t[n*s+i]=Vu.toHalfFloat(Et(r,a))}let e=new zs(t,s,s,Ar,tn);return e.minFilter=e.magFilter=Oe,e.wrapS=e.wrapT=dn,e.needsUpdate=!0,e}var Ir=null;function _c(){Ir=null}function js(){if(Ir)return Ir;let s=ji(2025),t=(f,x)=>f+(x-f)*s(),e=f=>f[Math.floor(s()*f.length)],n=[],i=(f,x,p)=>{for(let m of n)if(Math.hypot(m.x-f,m.z-x)<m.r+p)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=14e3;for(let f=0;f<h;f++){let x=t(-95,95),p=t(-95,95),m=Et(x,p);if(m<.95||m>13||$s(x,p,1.4)||xn(x,p,-1)||Ci(x,p)>.12||wn(x,p)>.75)continue;let _=en.fbm(x*.05+3,p*.05+9,3)*.5+.5,v=Math.hypot(x-2,p-2),b=me(.5,.72,_)*me(20,42,v),R=1-me(1,4.5,m),w=s();if(w<b*.7){let T=s(),U=t(.8,1.35);if(m>5.5||T<.5){let y=1.6*U;i(x,p,y)&&(l.push({x,z:p,s:U,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:p,r:y}),r.push({x,z:p,r:2.4*U,a:.4}))}else if(T<.8){let y=1.3*U;i(x,p,y)&&(a.push({x,z:p,s:U,rot:t(0,6.28),tint:s(),type:0}),n.push({x,z:p,r:y}),r.push({x,z:p,r:1.5*U,a:.35}))}else{let y=1.5*U;i(x,p,y)&&(o.push({x,z:p,s:U,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:p,r:y}),r.push({x,z:p,r:2.2*U,a:.35}))}}else if(R>.2&&w<.03+R*.04){let T=t(.9,1.3),U=1.6*T;i(x,p,U)&&(l.push({x,z:p,s:T,rot:t(0,6.28),tint:s(),type:2}),n.push({x,z:p,r:U}),r.push({x,z:p,r:2.4*T,a:.4}))}else if(v<40&&w>.985&&m<7){let T=t(.8,1.15),U=1.4*T;i(x,p,U)&&(s()<.5?a.push({x,z:p,s:T,rot:t(0,6.28),tint:s(),type:0}):o.push({x,z:p,s:T,rot:t(0,6.28),tint:s(),type:1}),n.push({x,z:p,r:U}),r.push({x,z:p,r:1.8*T,a:.33}))}else if(w>.9&&_>.4){let T=t(.7,1.4),U=.7*T;i(x,p,U)&&(c.push({x,z:p,s:T,rot:t(0,6.28),tint:s(),type:3}),n.push({x,z:p,r:U*.7}))}}let u=[];for(let f=0;f<9e3&&u.length<420;f++){let x=t(-100,100),p=t(-100,100),m=Et(x,p);if(m<-.3||$s(x,p,3.2)||xn(x,p,-3))continue;let g=wn(x,p);if(!(g>.5||m>8||m>-.2&&m<1.2&&s()<.05||s()<.01)||Ci(x,p)>.2)continue;let v=(g>.5||m>8)&&s()<.55;u.push({x,z:p,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let f of u)f.s>.8&&r.push({x:f.x,z:f.z,r:f.s*1.5,a:.3});let d=[...a,...o,...l].map(f=>({x:f.x,z:f.z,r:1.2*f.s}));return Ir={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Ir}var io=[25,120,45,80,300],sd=[3,8,7,9,14],eo=[1.2,1.2,7,1.2,1.4],rd=[20,20,28,16,20],Lr=[8,9,11,11,10],dv=[[0,0,0,0,0],[0,0,0,6,0],[0,5,0,0,0],[0,0,4,0,0],[0,0,0,0,0]],Pi=[1500,250,350,150,800,600],fv=2,Qi=[{name:"Havsfolket",info:"J\xE4mnt och f\xF6rl\xE5tande.",hp:[100,100,100,100,100],dmg:[100,100,100,100,100],gather:[100,100,100]},{name:"Skogsfolket",info:"Virke 25 % snabbare, kastare 20 % mer skada.",hp:[100,100,100,100,100],dmg:[100,100,120,100,100],gather:[100,125,100]},{name:"Bergsfolket",info:"Malm 25 % snabbare, h\xE5llare 25 % t\xE5ligare.",hp:[100,125,100,100,110],dmg:[100,100,100,100,100],gather:[100,100,125]},{name:"Strandfolket",info:"Mat 25 % snabbare, l\xF6pare 20 % t\xE5ligare och mer skada.",hp:[100,100,100,120,100],dmg:[100,100,100,120,100],gather:[125,100,100]}],no=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}init(t,e){this.hp[t]=Math.round(io[e]*Qi[this.sim.folk[this.sim.team[t]]??0].hp[e]/100),this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*dt),this.mvz[i]=Math.round(n*dt))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===ft.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/dt,c=t.z[i]/dt;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Lr[r]*Lr[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let f=t.x[d]/dt-l,x=t.z[d]/dt-c,p=f*f+x*x;p<u&&(u=p,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===ft.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===3){let d=this.mvx[i]/dt,f=this.mvz[i]/dt;Math.hypot(d-l,f-c)>3.5?t.orderMove([i],d,f):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/dt-l,f=u/dt-c,x=Math.sqrt(d*d+f*f);if(this.face[i]=Math.round(Math.atan2(d,f)*1e3),x<=eo[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=rd[r];let p=Math.round(sd[r]*Qi[t.folk[t.team[i]]].dmg[r]/100)+dv[r][t.type[a]];this.hp[a]-=p,e.events.push({kind:"shot",unit:i,node:a,text:eo[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&x>Lr[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=eo[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=rd[r],this.hurtBuilding(o,Math.max(1,sd[r]/fv|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:eo[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*dt),t.tz[i]=Math.round(d.z*dt))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}};var Ii=["Mat","Virke","Malm"],sn=0,Ur=1,ts=2,nn=3,pv=[14,16,18,20],mv=10,so=5,ft={hearth:0,house:1,store:2,field:3,barracks:4,tower:5},oo=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn"],Tn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,0,0]],ro=[0,500,600,400,1e3,0],Js=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9]],gv=8,xv=20,vv=150,$n=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150]],Dr=[300,400,400,440,800],Nr=[[0],[],[],[],[1,2,3]],_v=[0,10,17,23,28,32,36,40],ao=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.enemy=null;this.jbld=new Int32Array(1200);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}setupWorld(t,e){let n=js(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(x,p)=>(x.x-p.x)**2+(x.z-p.z)**2,o=x=>r?Math.min(a(x,i),a(x,r)):a(x,i),l=(x,p)=>x.forEach((m,g)=>{o(m)<3025&&this.nodes.push({x:m.x,z:m.z,type:Ur,kind:p,idx:g,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((x,p)=>{o(x)<1444&&this.nodes.push({x:x.x,z:x.z,type:sn,kind:"bus",idx:p,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((x,p)=>({r:x,idx:p})).filter(x=>x.r.s>1.2),h=x=>c.filter(p=>a(p.r,x)<4900).sort((p,m)=>a(p.r,x)-a(m.r,x)||p.idx-m.idx).slice(0,8),u=new Map;for(let x of h(i))u.set(x.idx,x);if(r)for(let x of h(r))u.set(x.idx,x);let d=[...u.values()].sort((x,p)=>x.idx-p.idx);for(let x of d)this.nodes.push({x:x.r.x,z:x.r.z,type:ts,kind:"ore",idx:x.idx,amt:400,alive:!0,reach:x.r.s*.85+2.2,bld:-1});let f=x=>Nn.find(p=>p.id===x);for(let x of Zs){let p=f(x.id),m=x.id==="hearth"?0:x.id.startsWith("house")?1:x.id==="store"?2:x.id==="barracks"?4:5,g=x.r??x.hw,_=x.r??x.hd;this.buildings.push({id:this.buildings.length,kind:m,team:0,x:p.x,z:p.z,c:t(p.rot),s:e(p.rot),hw:g,hd:_,cz:x.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:p.x,rz:p.z+8,rnode:-1,hp:Pi[m]})}for(let x of["field1","field2"]){let p=f(x);this.addField(p.x,p.z,!0)}r&&this.buildEnemyBase(r);for(let x=0;x<2;x++)this.res[x*3]=250,this.res[x*3+1]=250,this.res[x*3+2]=60}findEnemySite(){return Xn}buildEnemyBase(t){this.placeBuilding(0,1,t.x,t.z);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=Js[ft.field],o={id:this.buildings.length,kind:ft.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:ro[ft.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:Pi[ft.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:nn,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=xv;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===ft.house&&(e+=gv);return Math.min(vv,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=Js[t],o=this.sim,l=o.grid;for(let f of this.buildings){if(f.dead||f.kind===ft.field&&t!==ft.field)continue;let x=Math.abs(e-f.x)-(r+f.hw),p=Math.abs(n-f.z)-(a+f.hd);if(f.c===1&&x<.2&&p<.2||f.c!==1&&Math.hypot(e-f.x,n-f.z)<f.hw+f.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let f=u;f<=d;f++)for(let x=c;x<=h;x++)if(x<0||f<0||x>=l.n||f>=l.n||l.blocked[f*l.n+x])return"Marken g\xE5r inte att bygga p\xE5";for(let f=0;f<o.count;f++){if(!o.combat.alive[f])continue;let x=o.x[f]/dt,p=o.z[f]/dt;if(Math.abs(x-e)<r+.5&&Math.abs(p-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz);for(let o=r;o<=a;o++)for(let l=n;l<=i;l++)e.blocked[o*e.n+l]=1;this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e){let n=this.nodes[e];if(!n||!n.alive)return;let i=this.sim;for(let r of this.workers(t)){if(n.type===nn&&this.fieldCount(e,r)>=so){this.msg("\xC5kern \xE4r full",i.team[r]);continue}this.ctype[r]!==n.type&&(this.carry[r]=0),this.ctype[r]=n.type,this.job[r]=1,this.jnode[r]=e,this.jtry[r]=0,this.orderTo(r,n.x,n.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>4)return;let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,Tn[e]);if(l>=0){this.msg("F\xF6r lite "+Ii[l],a);return}this.pay(a,Tn[e],1);let c;if(e===ft.field)c=this.addField(n,i,!1,a);else{let[h,u]=Js[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:ro[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:Pi[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/dt,this.sim.z[i]/dt);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!(Nr[n.kind]??[]).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,$n[e]);if(i>=0){this.msg("F\xF6r lite "+Ii[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,$n[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Dr[e])}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,$n[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Dr[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===nn&&this.fieldCount(l,r)>=so)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==ft.hearth&&a.kind!==ft.store)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/dt,a=t.z[n]/dt;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*Qi[this.sim.folk[this.sim.team[n]]].gather[o.type===nn?0:o.type]>=pv[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===nn?sn:o.type,o.type!==nn&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=mv&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===nn?0:this.ctype[n];this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0;let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=_v[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.kind===ft.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue.shift(),r=this.spawnAt(n,i);n.queue.length&&(n.timer=Dr[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}toDrop(t){let e=this.sim,n=e.x[t]/dt,i=e.z[t]/dt,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===ft.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==ft.field){let i=Math.max(e.hw,e.hd)+1.2,r=Math.floor(e.x-i-n.ox),a=Math.floor(e.x+i-n.ox),o=Math.floor(e.z-i-n.oz),l=Math.floor(e.z+i-n.oz);for(let c=o;c<=l;c++)for(let h=r;h<=a;h++){if(h<0||c<0||h>=n.n||c>=n.n)continue;let u=n.ox+h+.5,d=n.oz+c+.5;this.distToBld(e,u,d)<.35&&(n.blocked[c*n.n+h]=0)}this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=Js[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:Pi[t]};return t===ft.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:nn,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===ft.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(Ur,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}};var lo=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let f=0;f<d.length;f+=2){let x=h+d[f],p=u+d[f+1];x<0||p<0||x>=e||p>=e||(c[p*e+x]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/dt,t.z[r]/dt,Lr[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==ft.field&&i(r.team,r.x,r.z,r.kind===ft.hearth?14:r.kind===ft.tower?13:8);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}};var yv=160;function co(s,t,e){return Et(s,t)<e+.25||xn(s,t,-1.5+5*e)}function ho(s=!0){let t=yv,e=-80,n=-80,i=new Uint8Array(t*t);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=e+l+.5,h=n+o+.5,u=s&&co(c,h,0)||wn(c,h)>.9;!u&&td(c,h,.1)&&(u=!0),i[o*t+l]=u?1:0}let r=js(),a=(o,l,c)=>{let h=Math.floor(o-c-e),u=Math.floor(o+c-e),d=Math.floor(l-c-n),f=Math.floor(l+c-n);for(let x=d;x<=f;x++)for(let p=h;p<=u;p++){if(p<0||x<0||p>=t||x>=t)continue;let m=e+p+.5,g=n+x+.5;Math.hypot(m-o,g-l)<=c+.5&&(i[x*t+p]=1)}};for(let o of r.trees)a(o.x,o.z,.45);for(let o of r.rocks)o.s>.7&&a(o.x,o.z,o.s*.85);return{n:t,ox:e,oz:n,blocked:i}}var ad=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],Qs=4,yc=["I","II","III","IV"],bv=1200,Mv=1e3,Sv=1800,bc=["V\xE5tt","Torrt"],Ev=[1.5,-1.2],uo=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=ho(!1).blocked,this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=co(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice()}cost(t){let e=this.level[t];if(e>=Qs)return null;if(e===this.stage)return this.pending||this.stage>=Qs?null:ad[this.stage];let n=ad[e];return this.sim.tick-this.lastDone<=Sv?n.map(r=>r>>1):n}isLeader(t){return this.level[t]===this.stage&&this.stage<Qs&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===1?1:0,at:this.sim.tick+bv},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+Mv}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base,l=Math.max(-2.6,Math.min(3.2,this.sea+Ev[t])),c=new Uint8Array(i*i);for(let p=0;p<i;p++)for(let m=0;m<i;m++)c[p*i+m]=co(n.ox+m+.5,n.oz+p+.5,l)?1:0;let h=(p,m)=>{for(let g of r.buildings)if(!(g.dead||g.kind===ft.field)&&r.distToBld(g,p,m)<.6)return!0;return!1},u=[],d=[];for(let p=0;p<i*i;p++){if(a[p]===c[p])continue;let m=n.ox+p%i+.5,g=n.oz+(p/i|0)+.5;c[p]?(n.blocked[p]=1,u.push(p)):!o[p]&&!h(m,g)&&(n.blocked[p]=0,d.push(p))}this.diff||(this.diff=new Int8Array(i*i));for(let p=0;p<i*i;p++)this.diff[p]=c[p]===this.initWater[p]?0:c[p]?1:-1;this.changed=[...u,...d].map(p=>({x:n.ox+p%i+.5,z:n.oz+(p/i|0)+.5})),this.water=c,this.sea=l,e.invalidateFlows();for(let p of r.buildings){if(p.dead)continue;let m=e.cellOf(p.x,p.z);m.i>=0&&m.j>=0&&m.i<i&&m.j<i&&c[m.j*i+m.i]&&a[m.j*i+m.i]===0&&r.destroy(p.id)}for(let p=0;p<e.count;p++)if(e.combat.alive[p]&&e.blockedFx(e.x[p],e.z[p])){let m=e.cellOf(e.x[p]/dt,e.z[p]/dt),g=e.freeCell(m.i,m.j);e.x[p]=e.px[p]=(n.ox+g%i+.5)*dt|0,e.z[p]=e.pz[p]=(n.oz+(g/i|0)+.5)*dt|0,e.ord[p]=0,r.clear(p)}r.nodes.forEach((p,m)=>{if(!p.alive||p.kind==="field")return;let g=e.cellOf(p.x,p.z);(g.i>=0&&g.j>=0&&c[g.j*i+g.i]&&!a[g.j*i+g.i]||t===1&&p.kind==="bus"&&p.idx%5<3||t===0&&p.kind==="ore"&&Et(p.x,p.z)<l+.9)&&(p.alive=!1,r.events.push({kind:"depleted",node:m}))});let f=(p,m,g,_,v)=>{let b=[];for(let R of p){if(b.length>=g)break;if(!v(R))continue;let w=n.ox+R%i+.5,T=n.oz+(R/i|0)+.5;if(b.some(y=>Math.hypot(y.x-w,y.z-T)<_))continue;b.push({x:w,z:T});let U=m(w,T);r.nodes.push(U),r.events.push({kind:"node",node:r.nodes.length-1})}},x=p=>{let m=0;for(let g of[1,-1,i,-i]){let _=p+g;_>=0&&_<i*i&&!n.blocked[_]&&m++}return m};t===1?f(d,(p,m)=>({x:p,z:m,type:ts,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,p=>x(p)>=3):f(u,(p,m)=>({x:p,z:m,type:sn,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,p=>x(p)>=1)}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}};var Fr=20,fo=1/Fr,dt=256,Ec=[1.4,1.7,1.9,2.8,1.9];var Mc=[1,1,0,-1,-1,-1,0,1],Sc=[0,1,1,1,0,-1,-1,-1],wv=[10,14,10,14,10,14,10,14],Tv=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],Av=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678],po=class{constructor(t,e=1200){this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new ao(this),this.combat=new no(this),this.fog=new lo(this),this.skifte=new uo(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++)if(!n.blocked[a*i+o])for(let l=0;l<8;l++){let c=o+Mc[l],h=a+Sc[l];if(c<0||h<0||c>=i||h>=i||n.blocked[h*i+c]){this.near[a*i+o]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1)}setupVillage(){this.eco.setupWorld(od,ld)}spawn(t,e,n,i){if(this.count>=this.cap)return-1;let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*dt),this.z[r]=this.pz[r]=Math.round(i*dt),this.type[r]=t,this.team[r]=e,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/dt}wz(t){return this.z[t]/dt}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=x=>{let p=c++;for(l[p]=x;p>0;){let m=p-1>>1;if(l[m]<=l[p])break;let g=l[m];l[m]=l[p],l[p]=g,p=m}},u=()=>{let x=l[0];l[0]=l[--c];let p=0;for(;;){let m=2*p+1,g=m+1,_=p;if(m<c&&l[m]<l[_]&&(_=m),g<c&&l[g]<l[_]&&(_=g),_===p)break;let v=l[_];l[_]=l[p],l[p]=v,p=_}return x};for(o[t]=0,h(t);c>0;){let x=u(),p=x&65535,m=x>>>16;if(m>o[p])continue;let g=p%i,_=p/i|0;for(let v=0;v<8;v++){let b=g+Mc[v],R=_+Sc[v];if(b<0||R<0||b>=i||R>=i)continue;let w=R*i+b;if(n.blocked[w]||v&1&&(n.blocked[_*i+b]||n.blocked[R*i+g]))continue;let T=m+wv[v]+(this.near[w]?5:0);T<o[w]&&(o[w]=T,h(T<<16|w))}}let d=new Uint8Array(r).fill(255);for(let x=0;x<r;x++){if(o[x]>=a||x===t)continue;let p=x%i,m=x/i|0,g=a,_=255;for(let v=0;v<8;v++){let b=p+Mc[v],R=m+Sc[v];if(b<0||R<0||b>=i||R>=i)continue;let w=R*i+b;o[w]>=a||n.blocked[w]||v&1&&(n.blocked[m*i+b]||n.blocked[R*i+p])||o[w]<g&&(g=o[w],_=v)}d[x]=_}let f={dir:d,cost:o,key:t};if(this.flows.set(t,f),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let x=this.flowOrder.shift();this.activeFlow(x)?this.flowOrder.push(x):this.flows.delete(x)}return f}chaseFlow(t){let e=this.cellOf(this.tx[t]/dt,this.tz[t]/dt),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}applyCmd(t){let e=this.eco;if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n){let i={ids:t,x:e,z:n};{let r=i.ids.filter(_=>_>=0&&_<this.count).sort((_,v)=>_-v);if(!r.length)return;let a=this.grid,o=this.cellOf(i.x,i.z),l=this.nearestFree(o.i,o.j),c=l%a.n,h=l/a.n|0,u=a.ox+c+.5,d=a.oz+h+.5,f=this.flowFor(l),x=r.length,p=[],m=2.399963229728653;for(let _=0,v=0;p.length<x&&v<x*14;v++,_++){let b=.95*Math.sqrt(_+.5)*.9,R=_*m,w=i.x+0+b*od(R),T=i.z+0+b*ld(R);if(this.isBlocked(w,T))continue;let U=this.cellOf(w,T),y=U.j*a.n+U.i;U.i<0||U.j<0||U.i>=a.n||U.j>=a.n||f.cost[y]>Math.round(b*15+40)||p.push([w,T])}for(;p.length<x;)p.push([u,d]);r.map(_=>({id:_,d:(this.x[_]/dt-u)**2+(this.z[_]/dt-d)**2})).sort((_,v)=>_.d-v.d||_.id-v.id).forEach((_,v)=>{let b=_.id;this.tx[b]=Math.round(p[v][0]*dt),this.tz[b]=Math.round(p[v][1]*dt),this.ord[b]=1,this.flowId[b]=f.key,this.stall[b]=0,this.lx[b]=this.x[b],this.lz[b]=this.z[b]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.applyCmd(a);this.queue.length=0}if(this.eco.step(),this.combat.step(),this.skifte.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/dt,l=this.z[a]/dt,c=Ec[this.type[a]],h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,f=(this.z[a]>>8)-e.oz>>1;for(let R=-1;R<=1;R++)for(let w=-1;w<=1;w++){let T=d+w,U=f+R;if(!(T<0||U<0||T>=this.hn||U>=this.hn))for(let y=this.head[U*this.hn+T];y!==-1;y=this.next[y]){if(y===a)continue;let E=o-this.x[y]/dt,z=l-this.z[y]/dt,W=E*E+z*z;if(W>=r)continue;let P=Math.sqrt(W),C,N;if(P<.001){let B=a*2654435761>>>0&3;C=B&1?1:-1,N=B&2?1:-1,P=.001}else C=E/P,N=z/P;let F=(i-P)/i*(this.ord[y]?.7:1)*(this.team[y]===this.team[a]?1:1.2);h+=C*F,u+=N*F}}let x=0,p=0;if(this.ord[a]){let R=this.tx[a]/dt,w=this.tz[a]/dt,T=R-o,U=w-l,y=Math.sqrt(T*T+U*U);if((this.tick+a)%10===0){let z=Math.abs(this.x[a]-this.lx[a])/dt+Math.abs(this.z[a]-this.lz[a])/dt;this.lx[a]=this.x[a],this.lz[a]=this.z[a],z<c*.5*10*fo?this.stall[a]+=10:this.stall[a]=0}let E=this.ord[a]===2;if(!E&&(y<.22||y<3.2&&this.stall[a]>=30||this.stall[a]>=120)||E&&this.stall[a]>=120)this.ord[a]=0,this.stall[a]=0,E&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,R,w)?1:0);let z=T/y,W=U/y;if(!this.los[a]){let C=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(C){let N=o-e.ox-.5,F=l-e.oz-.5,B=Math.floor(N),k=Math.floor(F),H=N-B,Z=F-k,j=0,tt=0,$=0;for(let K=0;K<2;K++)for(let lt=0;lt<2;lt++){let yt=B+lt,_t=k+K;if(yt<0||_t<0||yt>=t||_t>=t)continue;let Dt=C.dir[_t*t+yt];if(Dt===255)continue;let Nt=(lt?H:1-H)*(K?Z:1-Z)+.001;j+=Tv[Dt]*Nt,tt+=Av[Dt]*Nt,$+=Nt}if($>0){let K=Math.sqrt(j*j+tt*tt);K>.001&&(z=j/K,W=tt/K)}}}let P=Math.min(c,y/fo);x=z*P,p=W*P}}let m=this.ord[a]?2.2:1.6;x+=h*m,p+=u*m;let g=Math.sqrt(x*x+p*p),_=c*1.25;g>_&&(x=x/g*_,p=p/g*_),!this.ord[a]&&g<.12&&(x=0,p=0);let v=Math.round((o+x*fo)*dt),b=Math.round((l+p*fo)*dt);this.blockedFx(v,b)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],b)?(v=this.x[a],b=this.z[a]):v=this.x[a]:b=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=v,this.z[a]=b}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(i,r)=>{this.winner=i,this.endTick=this.tick,this.reason=r};e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/dt,this.z[e]/dt)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},tr=1024,cd=new Float64Array(tr),hd=new Float64Array(tr);(()=>{let s=6.283185307179586;for(let t=0;t<tr;t++){let e=t/tr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));hd[t]=n,cd[t]=i}})();function ud(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*tr)&tr-1}function od(s){return cd[ud(s)]}function ld(s){return hd[ud(s)]}var Rv=[{name:"L\xE4rling",workers:14,wave0:11,waveGrow:3,grace:1200*6.5,period:24,barracks:1},{name:"Ges\xE4ll",workers:22,wave0:16,waveGrow:4,grace:1200*5,period:12,barracks:2},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3}];function er(s,t){let e=Rv[s];return t===0?{...e,name:e.name+" (Vargen)",workers:e.workers-1,wave0:e.wave0,waveGrow:e.waveGrow,grace:Math.round(e.grace*.9),barracks:e.barracks}:{...e,name:e.name+" (Bonden)",workers:e.workers+6,wave0:e.wave0+6,waveGrow:e.waveGrow+2,grace:Math.round(e.grace*1.25)}}var es=class{constructor(t,e,n){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.saving=!1;this.thr=n.wave0}persona(){return this.cfg.name.includes("Bonden")?1:0}skifte(){this.saving=!1;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0)return;let r=t.eco,a=[0,1,2].every(l=>r.res[n*3+l]>=i[l]+40);if(e.level[n]<e.stage){a?this.cmd({type:"shift",ids:[],kind:0}):this.saving=!0;return}let o=1200*[4.5,9,14,19][e.stage];if(!(t.tick<o)){if(!a){this.saving=!0;return}this.cmd({type:"shift",ids:[],kind:e.stage===0?this.persona():1-(e.variants[e.stage-1]??0)})}}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;this.skifte();let r=e.buildings.find(P=>P.team===n&&P.kind===ft.hearth&&P.done&&!P.dead),a=P=>e.res[n*3+P],o=P=>a(0)>=P[0]&&a(1)>=P[1]&&a(2)>=P[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0];for(let P=0;P<t.count;P++)if(!(t.team[P]!==n||!t.combat.alive[P]))if(u[t.type[P]]++,t.type[P]===0){l.push(P);let C=e.job[P];C>=1&&C<=3&&e.jnode[P]>=0&&h[e.nodes[e.jnode[P]].type]++}else c.push(P);let d=l.filter(P=>e.job[P]===0&&t.ord[P]===0),f=e.buildings.filter(P=>P.team===n&&P.kind===ft.barracks&&!P.dead),x=r??f[0],p=x?x.x:0,m=x?x.z:0,g=e.buildings.some(P=>P.team===n&&!P.done&&!P.dead&&P.kind!==ft.field);r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&o($n[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let _=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,v=()=>d[0]??l.find(P=>e.job[P]===1||e.job[P]===2);if(!g&&x&&l.length&&!(this.saving&&!_)){if(_&&a(1)>=Tn[ft.house][1]){let P=this.spot(ft.house,p,m),C=v();P&&C!==void 0&&this.cmd({type:"build",ids:l.filter(N=>N===C||e.job[N]===2&&Math.hypot(t.x[N]/dt-P.x,t.z[N]/dt-P.z)<20).slice(0,3),kind:ft.house,x:P.x,z:P.z})}else if(f.length<i.barracks&&a(1)>=Tn[ft.barracks][1]+20&&l.length>=8){let P=this.spot(ft.barracks,p,m),C=v();P&&C!==void 0&&this.cmd({type:"build",ids:[C,l[l.length-1]],kind:ft.barracks,x:P.x,z:P.z})}}let b=e.buildings.filter(P=>P.team===n&&P.kind===ft.field&&!P.dead).length;if(!g&&!this.saving&&x&&a(1)>=60&&h[sn]+h[nn]>b*so-1&&l.length>=8){let P=this.spot(ft.field,p,m),C=v();P&&C!==void 0&&b<6&&this.cmd({type:"build",ids:[C],kind:ft.field,x:P.x,z:P.z})}let R=e.buildings.filter(P=>P.team===n&&P.kind===ft.store&&!P.dead).length;if(!g&&!this.saving&&a(1)>=60&&R<4&&l.length>=8){let P=-1,C=15;for(let N of l){let F=e.job[N];if(F<1||F>3)continue;let B=e.nodes[e.jnode[N]];if(!B||B.type===ts)continue;let k=1e9;for(let H of e.buildings)H.team===n&&!H.dead&&H.done&&(H.kind===ft.hearth||H.kind===ft.store)&&(k=Math.min(k,e.distToBld(H,B.x,B.z)));k>C&&(C=k,P=e.jnode[N])}if(P>=0){let N=e.nodes[P],F=!1;for(let B=4;B<11&&!F;B+=1.5)for(let k=0;k<6.3&&!F;k+=.5){let H=Math.round((N.x+Math.cos(k)*B)*2)/2,Z=Math.round((N.z+Math.sin(k)*B)*2)/2;if(!e.canPlace(ft.store,H,Z,n)){let j=l.filter(tt=>(e.job[tt]===1||e.job[tt]===2)&&Math.hypot(t.x[tt]/dt-N.x,t.z[tt]/dt-N.z)<14).slice(0,2);j.length&&(this.cmd({type:"build",ids:j,kind:ft.store,x:H,z:Z}),F=!0)}}}}let w=Math.max(1,l.length),T=this.saving?[.4,.5,.1]:[.6,.28,.12];for(let P of d){let C=sn,N=-9;for(let k of[sn,Ur,ts]){if(k===ts&&f.length===0)continue;let H=T[k]*w-(h[k]+(k===sn?h[nn]:0));H>N&&(N=H,C=k)}let F=C===sn?e.nearestNode(nn,p,m,40,P):-1,B=C===sn?e.nearestNode(sn,p,m,45,P):-1;C===sn&&B>=0&&(F<0||h[nn]>h[sn])&&(F=B),C!==sn&&(F=e.nearestNode(C,p,m,70,P)),F<0&&(F=e.nearestNode(Ur,p,m,80,P)),F>=0&&(this.cmd({type:"gather",ids:[P],node:F}),h[e.nodes[F].type]++)}for(let P of f){if(!P.done||P.queue.length>=2||this.saving&&e.pop(n)>14)continue;let C=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];u[3]*5>(u[1]+u[2]+3)*1.5&&C.splice(C.indexOf(3),1);for(let N of C)if(o($n[N])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:P.id,utype:N}),u[N]++;break}}let U=this.sim.eco.buildings.filter(P=>P.team!==n&&!P.dead&&P.kind!==ft.field),y=-1,E=e.buildings.filter(P=>P.team===n&&!P.dead&&P.kind!==ft.field);if(E.length){for(let P=0;P<t.count&&y<0;P++)if(!(t.team[P]===n||!t.combat.alive[P])){for(let C of E)if(Math.hypot(t.x[P]/dt-C.x,t.z[P]/dt-C.z)<18){y=P;break}}}let z=c.filter(P=>t.combat.tgt[P]<0&&t.combat.tgtB[P]<0&&t.ord[P]!==2);if(y>=0){let P=z.filter(C=>!t.combat.amove[C]||t.ord[C]===0);P.length&&this.cmd({type:"move",ids:P,x:t.x[y]/dt,z:t.z[y]/dt,amove:!0});return}let W=t.tick>1200*3.5||U.some(P=>t.fog.at(n,P.x,P.z)>0);if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&W&&U.length&&(this.waving=!0,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!U.length){this.waving=!1;return}let P=0,C=0;for(let k of c)P+=t.x[k]/dt,C+=t.z[k]/dt;P/=c.length,C/=c.length;let N=U[0],F=1e18;for(let k of U){let H=(k.x-P)**2+(k.z-C)**2-(k.kind===ft.hearth?400:0);H<F&&(F=H,N=k)}let B=z.filter(k=>t.ord[k]===0||!t.combat.amove[k]);B.length&&this.cmd({type:"move",ids:B,x:N.x,z:N.z,amove:!0})}}};var wc=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},qe=new wc;var On={uTime:pe.time,uSun:pe.sunDir,uShallow:{value:new et(Jt.waterShallow)},uDeep:{value:new et(Jt.waterDeep)},uFoam:{value:new et(Jt.foam)},uSkyH:{value:new et(12572904)},uSkyZ:{value:new et(4884168)},uSunCol:{value:new et(16773328)},uFogCol:{value:new et(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:qn},uLight:{value:1},uSea:{value:0}};function dd(s){On.uHeight.value=s;let t=new we(qn*1.6,qn*1.6,1,1);t.rotateX(-Math.PI/2);let e=new he({uniforms:On,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${Ks}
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
      }`});e.toneMapped=!0;let n=new te(t,e);return n.position.y=0,n.renderOrder=2,n}var Zn=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),mo=[Zn(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),Zn(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),Zn(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),Zn(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),Zn(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),Zn(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),Zn(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),Zn(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),Zn(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),Zn(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],Qy=new et,Cv=new et,nr=(s,t,e,n)=>s.setHex(t).lerp(Cv.setHex(e),n),go=class{constructor(t){this.sun=new qa(16777215,3);this.hemi=new Xa(16777215,5592388,1);this.fog=new Oa(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new D;this.exposure=1.05;this.uni={uZen:{value:new et},uHor:{value:new et},uSunDir:pe.sunDir,uSunCol:{value:new et},uTime:pe.time,uCloud:pe.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new Er(900,48,24),n=new he({uniforms:this.uni,side:Xe,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${Ks}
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
        }`});this.sky=new te(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<mo.length-2&&e>mo[n+1].h;)n++;let i=mo[n],r=mo[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let x=(e-5.5)/14;o=4+Math.sin(x*Math.PI)*56,l=gn(-100,100,x)}else{let p=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(p*Math.PI)*40,l=gn(80,-80,p)}let c=Ne.degToRad(o),h=Ne.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),pe.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;nr(this.sun.color,i.sun,r.sun,a),this.sun.intensity=gn(i.sunI,r.sunI,a),nr(this.hemi.color,i.sky,r.sky,a),nr(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=gn(i.hemiI,r.hemiI,a)*.95,nr(this.uni.uZen.value,i.zen,r.zen,a),nr(this.uni.uHor.value,i.hor,r.hor,a),nr(this.fog.color,i.fog,r.fog,a),this.fog.density=gn(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=gn(i.expo,r.expo,a),pe.cloudAmount.value=gn(i.cloud,r.cloud,a);let d=u?0:1,f=e<12?1-Ne.smoothstep(e,5.6,7.4):Ne.smoothstep(e,18.2,20.2);this.glow=Math.max(d,f),this.uni.uNight.value=this.glow,On.uSkyH.value.copy(this.uni.uHor.value),On.uSkyZ.value.copy(this.uni.uZen.value),On.uSunCol.value.copy(this.sun.color),On.uFogCol.value.copy(this.fog.color),On.uFogDen.value=this.fog.density,On.uLight.value=Ne.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}};var ae=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new jt;this.v=new D;this.c=new et}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=p=>{var g;let m=(g=this.ex)[p]??(g[p]=[]);for(;m.length<o;)m.push(0);return m},[c,h,u,d]=i.grad??[0,1,1,1],f=i.jitter??0;for(let p=0;p<a.count;p++){if(this.v.fromBufferAttribute(a,p),f){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,R=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*f,this.v.y+=(b-Math.floor(b)-.5)*f,this.v.z+=(R-Math.floor(R)-.5)*f}let m=Ne.clamp((this.v.y-c)/(h-c||1),0,1),g=(u+(d-u)*m)*(i.shade??1),_=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),_)for(let v in _)l(v).push(_[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*g,this.c.g*g,this.c.b*g),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let x=this.pos.length/3;for(let p in this.ex)for(;this.ex[p].length<x;)this.ex[p].push(0);r.dispose()}build(){let t=new le;t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("color",new qt(this.col,3));for(let e in this.ex)t.setAttribute(e,new qt(this.ex[e],1));return t.computeVertexNormals(),t}},nb=new jt,fd=new Wn,pd=new Ns,md=new D,gd=new D;function I(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return pd.set(a,o,l),fd.setFromEuler(pd),md.set(s,t,e),gd.set(n,i,r),new jt().compose(md,fd,gd)}var at=(s,t,e)=>{let n=new qi(s,t,e);return n.translate(0,t/2,0),n},ot=(s,t,e,n=8)=>{let i=new Va(s,t,e,n);return i.translate(0,e/2,0),i},Be=(s,t,e=8)=>ot(.001,s,t,e),ee=(s=1,t=1)=>new Ti(s,t);function Li(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=pe.time,i.uniforms.uWind=pe.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function xd(s,t){let e=new Yi({depthPacking:Rr});return Li(e,s,t),e}var xo=ji(77),on=(s,t)=>s+(t-s)*xo(),vd=s=>s[Math.floor(xo()*s.length)];function Pv(){let s=new ae;s.add(ot(.12,.2,.9,6),I(),5913894,{grad:[0,.9,.6,1]});let n=Jt.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(ee(1,1),I(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(Be(.2,.9,6),I(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function Iv(){let s=new ae,t=7231032;return s.add(ot(.2,.3,1.2,6),I(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(ot(.12,.2,1.4,6),I(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(ot(.1,.17,1.1,5),I(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(ee(1,1),I(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function Lv(){let s=new ae,t=6965806;return s.add(ot(.18,.3,3.6,7),I(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(ot(.1,.15,1.3,5),I(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(ee(1,1),I(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function Dv(){let s=new ae;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(ee(1,1),I(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function Uv(s){let t=new ae,e=ji(s),n=ee(1,1);return t.add(n,I(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function Nv(){let s=new ae;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new le,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new Me(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,I(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function _d(s,t,e,n,i={}){let r=new ke({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Li(r,e,n);let a=new Te(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=xd(e,n)),a.frustumCulled=!1,a}var Fv=[];function yd(s,t){let e=new bi;e.name="props";let n=new ie,i=new et,r=js(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(N,F,B,k,H,Z=0)=>{let j=_d(N,F.length,k,H);return F.forEach((tt,$)=>{let K=Et(tt.x,tt.z)+Z-.05;n.position.set(tt.x,K,tt.z),n.rotation.set(0,tt.rot,0),n.scale.set(tt.s*(.9+tt.tint*.2),tt.s*(.9+(1-tt.tint)*.25),tt.s*(.9+tt.tint*.2)),n.updateMatrix(),j.setMatrixAt($,n.matrix),i.setHex(vd(B)).multiplyScalar(.86+tt.tint*.3),j.setColorAt($,i),Fv.push({x:tt.x,z:tt.z,r:1.2*tt.s})}),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),e.add(j),j},f=d(Pv(),a,[16777215],5.3,.22),x=d(Iv(),o,Jt.treeOlive,3.6,.16),p=d(Lv(),l,Jt.treePine,6.2,.2),m=d(Dv(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),g={cyp:f,oli:x,pin:p,bus:m},_=new jt().makeScale(0,0,0),v=(N,F)=>{let B=g[N];B&&(B.setMatrixAt(F,_),B.instanceMatrix.needsUpdate=!0)},b=[Jt.rock,Jt.rockDark,11708820,9077880];for(let N=0;N<3;N++){let F=h.filter((k,H)=>H%3===N),B=_d(Uv(11+N*7),F.length,1,0,{roughness:.96});F.forEach((k,H)=>{n.position.set(k.x,Et(k.x,k.z)-k.s*.12,k.z),n.rotation.set(on(-.1,.1),k.rot,on(-.1,.1)),n.scale.set(k.s,k.s*on(.7,1.1),k.s*on(.85,1.2)),n.updateMatrix(),B.setMatrixAt(H,n.matrix),i.setHex(vd(b)).multiplyScalar(on(.85,1.12)),B.setColorAt(H,i)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),e.add(B)}let R=Nv(),w=new ke({vertexColors:!0,roughness:1});Li(w,1,.5);let T=new Te(R,w,t);T.receiveShadow=!1,T.castShadow=!1,T.frustumCulled=!1;let U=0;for(let N=0;N<t*5&&U<t;N++){let F=on(-72,72),B=on(-72,72),k=Et(F,B);if(k<1.05||$s(F,B,0)||xn(F,B,0)||wn(F,B)>.7||Ci(F,B)>.3&&xo()<.9)continue;let H=en.fbm(F*.09+2,B*.09-5,2)*.5+.5;if(xo()>H*1.3)continue;let Z=on(.32,.7)*(.7+H*.6);n.position.set(F,k-.02,B),n.rotation.set(0,on(0,6.28),0),n.scale.set(Z*1.3,Z,Z*1.3),n.updateMatrix(),T.setMatrixAt(U,n.matrix);let j=me(.42,.72,en.fbm(F*.045+30,B*.045-10,3)*.5+.5);i.setHex(Jt.grassLush).lerp(new et(Jt.grassDry),j).multiplyScalar(on(.85,1.25)),T.setColorAt(U,i),U++}T.count=U,T.instanceMatrix.needsUpdate=!0,T.instanceColor&&(T.instanceColor.needsUpdate=!0),e.add(T);let y=new ae;y.add(new Ti(.07,0),I(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),y.add(ot(.012,.012,.28,3),I(),5799994);let E=new ke({vertexColors:!0,roughness:.7});Li(E,.36,.5);let z=1800,W=new Te(y.build(),E,z);W.frustumCulled=!1;let P=[15979322,16249832,11561680,15231578,15769648],C=0;for(let N=0;N<z*6&&C<z;N++){let F=on(-70,70),B=on(-70,70),k=Et(F,B);if(k<1.2||k>7||$s(F,B,0)||xn(F,B)||Ci(F,B)>.2||wn(F,B)>.6)continue;let H=en.fbm(F*.15+5,B*.15-8,2);if(H<.12)continue;n.position.set(F,k-.02,B),n.rotation.set(0,on(0,6),0);let Z=on(.8,1.5);n.scale.set(Z,Z,Z),n.updateMatrix(),W.setMatrixAt(C,n.matrix),i.setHex(P[Math.floor(H*40)%P.length]),W.setColorAt(C,i),C++}return W.count=C,W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),e.add(W),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function bd(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Ha(t),r=new we(2,2);r.rotateX(-Math.PI/2);let a=new Ue({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Te(r,a,s.length),l=new ie;return s.forEach((c,h)=>{l.position.set(c.x,Et(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var Ac={uNight:{value:0}},Ov={A:new et(Jt.teamA),B:new et(Jt.teamB)};function di(s){let t=new ke({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=pe.time,e.uniforms.uTeam={value:Ov[s]},e.uniforms.uNight=Ac.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}var mt=Jt,zv=new et(mt.wall),kv=s=>zv.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),ir={extra:{aTeam:1}},Rc={extra:{aGlow:1}};function ns(s,t,e,n,i,r,a=0){s.add(at(i+.3,r+.18,.16),I(t,e,n,1,1,1,0,a,0),mt.timberDark),s.add(at(i,r,.2),I(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function Kn(s,t,e,n,i,r,a=0){s.add(at(i+.14,r+.14,.1),I(t,e-.07,n,1,1,1,0,a,0),mt.timberDark),s.add(at(i,r,.14),I(t,e,n+.01,1,1,1,0,a,0),14263882,Rc)}function is(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(ot(.09,.09,a,6),I(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),mt.timber,{grad:[0,a,.6,1]})}}function Tc(s,t,e,n,i,r=.35){s.add(at(t+.3,r,.28),I(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(at(t+.3,r,.28),I(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(at(.28,r,e),I(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(at(.28,r,e),I(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function Md(s,t,e,n,i){s.add(at(.9*i,.25*i,.4*i),I(t,e,n),mt.stone,{grad:[0,.25*i,.8,1.1]}),s.add(Be(.16*i,1*i,6),I(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),mt.stone,{grad:[0,1*i,.85,1.2]}),s.add(Be(.16*i,1*i,6),I(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),mt.stone,{grad:[0,1*i,.85,1.2]})}function Bv(s,t,e,n,i){s.add(ot(.34,.34,.2,8),I(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(ot(.42,.28,i,10),I(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(ot(.5,.42,.28,10),I(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(at(1.1,.22,1.1),I(t,e+.48+i,n),mt.stone,{grad:[0,.22,.85,1.1]})}function vo(s,t,e,n,i,r,a=0){s.add(ot(.07,.09,i,6),I(t,e,n,1,1,1,0,a,0),mt.timberDark,{grad:[0,i,.6,1]}),s.add(ee(.16,0),I(t,e+i+.1,n),mt.bronze);let o=new we(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,I(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,I(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function yo(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let f=u*(r/2)*(1-d/l),x=u*(r/2)*(1-(d+1)/l),p=h(f),m=h(x),g=new le,_=u>0?[-i/2,p,f,i/2,p,f,i/2,m,x,-i/2,p,f,i/2,m,x,-i/2,m,x]:[-i/2,p,f,i/2,m,x,i/2,p,f,-i/2,p,f,-i/2,m,x,i/2,m,x];g.setAttribute("position",new qt(_,3)),s.add(g,I(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new le,f=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new qt(f,3)),s.add(d,I(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function Hv(s){let t=new ae,e=mt.wall;t.add(at(13,.7,10),I(0,-.5,0),mt.stone,{grad:[-.5,.2,.7,1.05]}),t.add(at(12,.4,9),I(0,.2,0),mt.stone,{grad:[.2,.6,.85,1.1]}),t.add(at(5.2,.2,1.1),I(0,0,5.4),mt.stone,{grad:[0,.2,.8,1]}),t.add(at(5,.2,.8),I(0,.2,4.95),mt.stone,{grad:[0,.2,.9,1.1]}),t.add(at(8.4,.5,6.2),I(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(at(8,3,5.8),I(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(at(8.1,.45,5.9),I(0,3.15,-.4),8947848,{...ir}),is(t,8,3.55,2.55,14,0,.7),is(t,8,3.55,-3.35,14,0,.7),t.add(at(8.6,.25,6.4),I(0,4,-.4),mt.timber,{grad:[4,4.25,.7,1]}),Tc(t,8.4,6.2,4.25,e,.5),t.add(at(4.6,2.1,3.8),I(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(at(4.7,.3,3.9),I(.3,6.35,-1.2,1,1,1),mt.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;yo(t,a,l,o,n,i,r,mt.roofClay,8),t.add(ot(.12,.12,n+.8,6),I(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),mt.timber),Md(t,a-2.7,l+r-.1,o,1.1),Md(t,a+2.7,l+r-.1,o,1.1),t.add(ot(.45,.55,.8,8),I(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(at(7.4,.2,2.6),I(0,.6,3.25),mt.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])Bv(t,c,.8,3.7,2.35);t.add(at(7.6,.35,2.4),I(0,4.1,3.2),mt.timber,{grad:[4.1,4.45,.7,1]}),t.add(at(7.7,.5,.3),I(0,4.4,4.45),8947848,{...ir}),t.add(at(7.6,.18,2.5),I(0,4.45,3.2),mt.roofClay,{grad:[4.45,4.65,.8,1.1]}),ns(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])Kn(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])Kn(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(at(3.2,2.3,4.4),I(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(at(3.4,.22,4.6),I(c*5.6,2.9,-.8),mt.timber,{grad:[2.9,3.12,.7,1]}),Tc(t,3.2,4.4,3.12,e,.38),is(t,3.2,2.7,1.45,5,0,.5),Kn(t,c*5.6,1.6,1.42,.5,.7);vo(t,-5.9,.5,4.6,6.2,2.2),vo(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(ot(.22,.36,.7,8),I(c,.2,5.9),mt.bronze,{grad:[0,.7,.7,1.2]}),t.add(ee(.2,0),I(c,1,5.9),16747050,{...Rc});return t.build()}function Cc(s,t){let e=new ae,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=kv(n(4)),l=(s-1)%5;if(e.add(at(i+.3,.55,r+.3),I(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(ot(c,c+.08,a+.3,12),I(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(Be(c+.55,2.1,12),I(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(ot(.1,.1,.5,5),I(0,.3+a+2,0),mt.timberDark),ns(e,0,.3,c+.02,.85,1.55),Kn(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(at(c,u,h),I(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(at(c+.2,.2,h+.2),I(0,.3+u,0),mt.timber,{grad:[0,.2,.7,1]}),Tc(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(at(c+.25,.14,h+.25),I(0,.3+u,0),mt.timber),yo(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(at(.4,1.2,.4),I(c*.28,.3+u+.6,-h*.15),mt.stone)}is(e,c,u-.05,h/2,5,0,.45),is(e,c,u-.05,-h/2,5,0,.45),ns(e,-c*.18,.3,h/2+.02,.85,1.55),Kn(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&Kn(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&Kn(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(at(.5,.2,.5),I(-c*.18,.3,h/2+.55),mt.stone),l===0&&(n(6)>.5?(e.add(at(c*.55,1.4,h*.6),I(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(at(c*.62,.18,h*.68),I(-c*.12,2.1+u,-h*.1),mt.timber),Kn(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(ot(.3,.38,.6,8),I(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(ot(.12,.3,.2,8),I(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(at(.6,.38*(c+1),.5),I(i/2+.35,.3,-r*.35+c*.5),mt.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(ot(.05,.06,1.7,5),I(-i/2-.9,.2,r*.35),mt.timberDark),e.add(ot(.05,.06,1.7,5),I(-i/2-.9,.2,-r*.1),mt.timberDark),e.add(ot(.04,.04,r*.5,5),I(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),mt.timber);let c=new we(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,I(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new we(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,I(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),mt.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(ot(.2,.3,.55,8),I(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(ot(.16,.22,.4,8),I(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function Pc(){let s=new ae;s.add(at(8.6,.3,6.4),I(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(ot(.2,.24,3,7),I(r,.2,a),mt.timber,{grad:[.2,3.2,.65,1.05]});s.add(at(8.8,.22,.4),I(0,3.15,2.8),mt.timberDark),s.add(at(8.8,.22,.4),I(0,3.15,-2.8),mt.timberDark);let t=9.6,e=7,n=2.3;yo(s,0,3.2,0,t,e,n,13214810,12),s.add(at(9.8,.2,.5),I(0,3.2+n-.05,0),6965802),s.add(at(9.7,.4,.2),I(0,2.7,3.2),8947848,{...ir});let i=(r,a,o,l)=>{s.add(ot(.2*o,.35*o,.45*o,8),I(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(ee(1,1),I(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(ot(.12*o,.17*o,.35*o,8),I(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(ee(1,1),I(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(at(.9,.7,.9),I(1.6+r*1,.2,1.4),mt.timber,{grad:[.2,.9,.7,1.05]});return s.add(at(1.1,.7,1.1),I(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(at(1.8,.2,1.1),I(-1.2,.55,1.4),mt.timber),s.add(ot(.45,.45,.12,12),I(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),mt.timberDark),s.add(ot(.45,.45,.12,12),I(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),mt.timberDark),s.build()}function _o(s){let t=new ae,e=9,n=7;t.add(at(e+.8,.14,n+.8),I(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(at(e,.22,n/i*.55),I(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(Be(.1,h,4),I(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(ot(.07,.09,.8,5),I(a,0,o),mt.timber);t.add(ot(.05,.07,1.9,5),I(e/2-1.3,0,.5),mt.timber),t.add(ot(.04,.04,1.2,5),I(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),mt.timber),t.add(ee(.22,1),I(e/2-1.3,2,.5),14272928),t.add(Be(.34,.3,6),I(e/2-1.3,2.15,.5),6965802);let r=new we(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,I(e/2-1.3,1.45,.5),mt.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function Ic(s){let t=new ae;t.add(at(12.4,.5,6.6),I(0,-.2,0),mt.stone,{grad:[-.2,.3,.7,1.05]}),t.add(at(11.4,2.5,4.4),I(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(at(11.5,.4,4.5),I(0,2.2,-.8),8947848,{...ir}),is(t,11.4,2.7,1.43,16,0,.6),is(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;yo(t,0,2.8,-.8,e,n,i,mt.roofClay,8),t.add(ot(.1,.1,e+.6,6),I((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),mt.timber),ns(t,0,.3,1.43,1.9,2),ns(t,-4,.3,1.43,1.4,1.8),ns(t,4,.3,1.43,1.4,1.8),Kn(t,-2,1.5,1.45,.45,.6),Kn(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(at(.12,1.1,.12),I(a,.2,2.5),mt.timberDark),t.add(at(1,.1,.1),I(a+.5,.9,2.5),mt.timberDark),t.add(ot(.025,.025,2.4,4),I(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(Be(.06,.22,4),I(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(ot(.5,.5,.1,14),I(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...ir}),t.add(ee(.14,0),I(-3.6+r*2.4,1.3,1.62),mt.bronze);t.add(ot(3.2,3.2,.1,24),I(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(ot(.12,.14,1.9,6),I(r,0,6.4),mt.timber),t.add(at(.9,.12,.12),I(r,1.3,6.4),mt.timber),t.add(ee(.2,0),I(r,1.85,6.4),13087364);return vo(t,5.6,0,3.1,5.2,1.8),t.build()}function Vv(s){let t=new ae;t.add(ot(2.6,2.9,.6,10),I(0,-.3,0),mt.stone,{grad:[0,.6,.7,1.1]}),t.add(ot(1.7,2.2,6.4,10),I(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(ot(1.75,1.75,.5,10),I(0,3.7,0),8947848,{...ir}),t.add(ot(2.35,1.75,.6,10),I(0,6.5,0),mt.timber,{grad:[6.5,7.1,.7,1]}),t.add(ot(2.4,2.4,.22,10),I(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(at(.7,.8,.5),I(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}ns(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(at(.2,.7,.35),I(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...Rc});return t.add(ot(.07,.09,4,6),I(0,7,0),mt.timberDark),vo(t,0,7,0,4.2,2),t.build()}function Gv(){let s=new ae,t=15;s.add(at(t,.22,1.9),I(-t/2+1,.55,0),mt.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(at(.02,.01,1.92),I(-t+1+e*(t/28),.77,0),mt.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(ot(.13,.15,2.6,6),I(-t+1.3+e*2.2,-1.6,n),mt.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(ot(.2,.2,.5,8),I(-t+3+e*4,.77,1.2),6965802);return s.add(at(1,.6,.8),I(-3.8,.77,-.6),mt.timber),s.add(at(.9,.5,.7),I(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(ot(.18,.28,.55,8),I(-6.1,.77,-.5),10834735),s.add(ot(.18,.28,.55,8),I(-6.5,.77,.3),9652266),s.build()}function Sd(s){let t=new ae,e=9,n=14,i=new le,r=[],a=[],o=[],l=v=>{let b=v/n,R=(b-.5)*e,w=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),T=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),U=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:R,beam:w,sheer:T,keel:U}},c=(v,b,R)=>[v,b,R],h=(v,b,R,w,T)=>{r.push(...v,...b,...R);for(let U=0;U<3;U++)a.push(w.r,w.g,w.b),o.push(T)},u=new et(9067058),d=new et(5913122),f=new et(8947848);for(let v=0;v<n;v++){let b=l(v),R=l(v+1);for(let w of[-1,1]){let T=c(b.x,b.keel,0),U=c(R.x,R.keel,0),y=c(b.x,(b.keel+b.sheer)*.4,w*b.beam),E=c(R.x,(R.keel+R.sheer)*.4,w*R.beam),z=c(b.x,b.sheer,w*b.beam*.92),W=c(R.x,R.sheer,w*R.beam*.92),P=c(b.x,b.sheer-.34,w*b.beam*.97),C=c(R.x,R.sheer-.34,w*R.beam*.97);w>0?(h(T,U,E,d,0),h(T,E,y,d,0),h(y,E,C,u,0),h(y,C,P,u,0),h(P,C,W,f,1),h(P,W,z,f,1)):(h(T,E,U,d,0),h(T,y,E,d,0),h(y,C,E,u,0),h(y,P,C,u,0),h(P,W,C,f,1),h(P,z,W,f,1))}}i.setAttribute("position",new qt(r,3)),i.setAttribute("color",new qt(a,3)),i.setAttribute("aTeam",new qt(o,1));let x=i.attributes.position;for(let v=0;v<x.count;v+=3);i.computeVertexNormals(),t.add(at(e*.78,.12,1.9),I(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(at(.12,.2,2.5),I(-3+v*1.5,.82,0),mt.timber);let p=v=>{t.add(ot(.11,.17,2.2,6),I(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),mt.timber),t.add(ee(.3,0),I(v*(e/2+.7),3,0),mt.bronze)};p(1),p(-1),t.add(ot(.12,.17,6.6,7),I(.4,.6,0),mt.timberDark,{grad:[.6,7.2,.7,1]}),t.add(ot(.07,.07,4.6,6),I(2.7,6,0,1,1,1,0,0,Math.PI/2),mt.timber),t.add(ot(.07,.07,4.6,6),I(2.7,2.8,0,1,1,1,0,0,Math.PI/2),mt.timber);let m=new we(4.3,3.1,10,6);m.translate(0,1.55,0),t.add(m,I(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,b)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let b of[-1,1])t.add(ot(.035,.035,2.3,4),I(-2.2+v*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(ot(.2,.3,.55,8),I(-1.8+v*.5,.64,.4),10834735);let g=t.build();return Wv([i,g])}function Wv(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new le,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new Me(a,r))}return e}function Ed(s){let t=di("A"),e=di("B"),n={},i=(a,o,l,c,h,u,d)=>{let f=new te(o,l);return f.castShadow=!0,f.receiveShadow=!0,f.position.set(c,d??Et(c,h),h),f.rotation.y=u,s.add(f),n[a]=f,f},r=a=>Yn(a);return i("hearth",Hv("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,Cc(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",Pc(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",_o(1),(()=>{let a=di("A");return Li(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",_o(2),(()=>{let a=di("A");return Li(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",Ic("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",Vv("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",Gv(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}var wd=["worker","holder","slinger","runner","chief"],ln=Jt;var Xv=`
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
`;function Lc(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=pe.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Xv}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function Or(s,t,e,n=.16,i=0){s.add(ee(n,1),I(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(ee(.035,0),I(0,t-.01,i+n*.95),3810328)}function zr(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(ot(i*.8,i,.6,6),I(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(ot(i*.95,i*1.15,.3,6),I(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(at(.12,.06,.24),I(r*.11,0,.05),4862752,{extra:{aPart:a}})}function kr(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(ot(.045,.06,.5,6),I(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(ee(.06,0),I(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(ot(.065,.075,.2,6),I(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}var An={aTeam:1};function Br(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(ot(e*.85,e*.7,n-.62,8),I(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(ot(e*.74,e*.74,.07,8),I(0,.78,0,1,1,.7),r),i&&s.add(ot(e*.72,e*1.05,i,9),I(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function qv(){let s=new ae,t=13209443;return zr(s,13281146,0,!0),Br(s,14930856,.28,1.1,.22),kr(s,t,14008977),Or(s,1.27,t),s.add(ot(.3,.3,.025,12),I(0,1.4,0),14730090),s.add(Be(.16,.14,8),I(0,1.4,0),13676629),s.add(ee(.2,1),I(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(at(.5,.06,.34),I(0,1.05,-.12),8947848,{extra:An}),s.add(ot(.02,.025,.95,5),I(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(at(.3,.06,.1),I(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function Yv(){let s=new ae,t=12156244;return zr(s,12556906,ln.bronze,!0,.085),Br(s,15326659,.34,1.14,.2),s.add(at(.66,.1,.38),I(0,.62,0),8947848,{extra:An,grad:[.62,.72,1,1]}),s.add(ot(.3,.26,.38,8),I(0,.78,0,1,1,.72),ln.bronze,{grad:[.78,1.16,.75,1.3]}),kr(s,t,15326659),Or(s,1.3,t,.15),s.add(ee(.2,1),I(0,1.34,0,1,.85,1),ln.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(at(.05,.2,.42),I(0,1.5,-.02),8947848,{extra:An}),s.add(at(.05,.16,.12),I(.17,1.22,.06),ln.bronze),s.add(at(.05,.16,.12),I(-.17,1.22,.06),ln.bronze),s.add(ot(.44,.44,.07,16),I(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(ot(.46,.46,.05,16),I(.4,.64,.1,1,1,1,Math.PI/2,0,0),ln.bronze,{extra:{aPart:3}}),s.add(ee(.1,1),I(.4,1.06,.2,1,1,.5),ln.bronze,{extra:{aPart:3}}),s.add(ot(.022,.026,2.3,5),I(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(Be(.065,.3,5),I(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function $v(){let s=new ae,t=14726284;return zr(s,13217920,0,!0,.065),Br(s,13809798,.25,1.08,.17),s.add(at(.5,.07,.34),I(0,.62,0),8947848,{extra:An,grad:[.62,.7,1,1]}),kr(s,t,13809798),Or(s,1.24,t,.145),s.add(ot(.155,.155,.05,10),I(0,1.27,0),8947848,{extra:An}),s.add(ee(.16,1),I(0,1.33,-.02,1,.5,1),3810328),s.add(ee(.12,1),I(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(ee(.04,0),I(.2,.84,.1),10131088),s.add(ot(.012,.012,.8,4),I(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(ee(.045,0),I(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(at(.07,.1,.05),I(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function Zv(){let s=new ae,t=14263418;zr(s,10123858,0,!0,.07),Br(s,9402966,.25,1.08,.12,4862752),s.add(at(.5,.07,.32),I(0,.9,0),8947848,{extra:An,grad:[.9,.97,1,1]}),kr(s,t,9402966),Or(s,1.24,t,.145),s.add(ee(.165,1),I(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(at(.04,.22,.04),I(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:An}),s.add(ot(.27,.27,.05,12),I(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(ee(.07,1),I(.36,1.05,.18,1,1,.5),ln.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(ot(.016,.018,1.5,4),I(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(Be(.045,.2,4),I(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function Kv(){let s=new ae,t=12156244;zr(s,12556906,ln.bronze,!0,.09),Br(s,15326659,.36,1.16,.24),s.add(ot(.36,.3,.42,8),I(0,.78,0,1,1,.74),ln.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(at(.7,.1,.4),I(0,.62,0),8947848,{extra:An,grad:[.62,.72,1,1]}),kr(s,t,ln.bronze),Or(s,1.32,t,.155),s.add(ee(.21,1),I(0,1.36,0,1,.9,1),ln.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(at(.08,.32,.5),I(0,1.5,-.02),8947848,{extra:An}),s.add(at(.06,.12,.62),I(0,1.8,-.04),8947848,{extra:An});let e=new we(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,I(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:An});let n=e.clone();return n.rotateY(Math.PI),s.add(n,I(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:An}),s.add(ot(.38,.38,.06,16),I(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(ot(.4,.4,.045,16),I(.42,.7,.1,1,1,1,Math.PI/2,0,0),ln.bronze,{extra:{aPart:3}}),s.add(at(.07,1,.025),I(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(at(.2,.04,.05),I(-.3,.07,.24),ln.bronze,{extra:{aPart:4}}),s.build()}var jv={worker:qv,holder:Yv,slinger:$v,runner:Zv,chief:Kv},Jv={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28},Dc=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=jv[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new qt(new Float32Array(r),1));let a=new ke({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:Ea,stencilZPass:Fu});Lc(a,!0,!0),this.mesh=new Te(i,a,e),this.anim=new ui(new Float32Array(e*4),4),this.anim.setUsage(ku),this.tcol=new ui(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new Yi({depthPacking:Rr});Lc(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Te(i,Qv(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};function Qv(){let s=new Ue({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:rc,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:Ou,stencilFail:kn,stencilZFail:kn,stencilZPass:kn});Lc(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}var t_={A:new et(Jt.teamA),B:new et(Jt.teamB)},Td={idle:0,walk:1,work:2,fight:3},sr=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new ie;this.meshes={};for(let n of wd)this.meshes[n]=new Dc(n,n==="chief"?40:e,t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:Jv[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,Td[n.mode],1,Math.random());let i=t_[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=Et(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,Td[e.mode],r,n.anim.getW(e.slot))}for(let e of wd){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}};var rr={uNight:{value:0},uPx:{value:1}};function bo(s){let t=new le,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new Me(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new Me(e,4)),t.boundingSphere=new Dn(s.origin.clone(),200);let n=new he({transparent:!0,depthWrite:!1,blending:s.additive?Ps:Mi,uniforms:{uTime:pe.time,uWind:pe.wind,uNight:rr.uNight,uPx:rr.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new et(s.color0)},uC1:{value:new et(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new Ba(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function Ad(s){let t=Yn("hearth"),e=(r,a,o)=>new D(r,a,o),n=[],i=(r,a,o,l=1)=>bo({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=Yn(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(bo({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(bo({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(bo({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var Mo=class{constructor(t){this.el=t;this.target=new D(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new D(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.lx=0;this.ly=0;this.mouse=new gt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new Vs;this.cam=new Qe(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=an(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new D;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(Et(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=an(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=an(this.tDist*(1+t*1.2),14,120)),this.tT.x=an(this.tT.x,-Fn,Fn),this.tT.z=an(this.tT.z,-Fn,Fn);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),f=d*d*(3-2*d),x=new D(-58,22,30),p=new D(this.tT.x,0,this.tT.z);this.target.set(Ne.lerp(-28,this.tT.x,f),2.5,Ne.lerp(14,this.tT.z,f)),this.yaw=Ne.lerp(-.7,this.tYaw,f),this.dist=Ne.lerp(28,this.tDist,f),this.pitch=Ne.lerp(.5,.92,f),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=Et(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}};var Rd=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding"],vn=s=>document.getElementById(s),Cd=s=>s.map((t,e)=>t?`${t} ${Ii[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",Pd={KeyH:ft.house,KeyL:ft.store,KeyG:ft.field,KeyK:ft.barracks},So=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=di("A");this.matB=di("B");this.ray=new Vs;this.houseN=3;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this._rb="";let r=t.sim.eco;this.nStatic=Zs.length+2,this.statics=Zs.map(p=>n[p.id]),this.meshes=this.statics.slice();let a=new ae;for(let p=0;p<6;p++){let m=p*1.05;a.add(ee(.1,1),I(Math.cos(m)*.36,.55+p%2*.22,Math.sin(m)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(p=>p.kind==="bus").length,c=r.nodes.filter(p=>p.kind==="ore").length;this.berries=new Te(o,new ke({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new ae;for(let p=0;p<5;p++){let m=p*1.3;h.add(Be(.34,1.3+p%3*.35,5),I(Math.cos(m)*.7,.2,Math.sin(m)*.7,1,1,1,.15*p,m,.2),16777215,{})}this.ores=new Te(h.build(),new ke({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+10);let u=new ae;for(let p=0;p<7;p++){let m=p*.9;u.add(Be(.07,1.5+p%3*.4,4),I(Math.cos(m)*.4,.7,Math.sin(m)*.4,1,1,1,.12*(p%3-1),m,.1),16777215,{})}this.reeds=new Te(u.build(),new ke({color:9224282,roughness:.8,flatShading:!0}),20),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new ie,f=0,x=0;r.nodes.forEach((p,m)=>{p.kind==="bus"?(d.position.set(p.x,Et(p.x,p.z),p.z),d.scale.setScalar(1.15),d.rotation.set(0,m,0),d.updateMatrix(),this.berries.setMatrixAt(f,d.matrix),this.berryIdx.set(m,f++)):p.kind==="ore"&&(d.position.set(p.x,Et(p.x,p.z)+.1,p.z),d.scale.setScalar(Math.max(.8,p.reach*.3)),d.rotation.set(0,m*2,0),d.updateMatrix(),this.ores.setMatrixAt(x,d.matrix),this.oreIdx.set(m,x++))}),this.oreN=x,this.berries.count=f,this.ores.count=x;for(let p of[this.berries,this.ores])p.frustumCulled=!1,p.castShadow=!0,p.instanceMatrix.needsUpdate=!0,e.add(p);this.outline=new ka(new le().setAttribute("position",new qt(new Float32Array(12),3)),new Sr({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===ft.house?Cc(e,"A"):t===ft.store?Pc():t===ft.field?_o(e):Ic("A")}groundH(t,e,n,i){return Math.max(Et(t,e),Et(t-n,e-i),Et(t+n,e-i),Et(t-n,e+i),Et(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new te(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===ft.field?.02:.1),i.z),i.kind===ft.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==ft.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(oo[r.kind]+" klar"),qe.build())}this.toastT-=t,this.toastT<0&&(vn("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,Et(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}nodeGone(t,e){if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new jt().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new jt().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&this.hideProp(e.kind,e.idx)}addNode(t){let e=this.v.sim.eco.nodes[t],n=new ie;if(n.position.set(e.x,e.kind==="ore"?Et(e.x,e.z)+.1:Et(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=bc[t.node??0];t.text==="warn"&&qe.horn(),t.text==="done"&&(qe.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"?this.toast(`Skifte ${yc[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=vn("skbtn"),r=vn("skban"),a=vn("skpop"),o=e.cost(0),l=u=>["Mat","Virke","Malm"].map((d,f)=>u[f]?`${u[f]} ${d}`:"").filter(Boolean).join(" + "),c=e.level[0]===e.stage&&!e.pending&&e.stage<Qs,h=e.level[0]<e.stage&&e.follow[0]<0;if(e.pending){let u=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${bc[e.pending.variant]}</b> om ${u} s<br><small>${e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=Qs||!c&&!h&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",c)i.textContent=`Skifte ${yc[e.stage]}`,i.title=o?l(o):"",i.classList.add("go");else if(h){let u=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=u>0?`Eftersken: halv kostnad ${u} s`:"L\xE4r Skiftet",i.title=o?l(o):"",i.classList.toggle("go",u>0)}else i.style.display="none";!c&&!h&&(a.style.display="none")}bindSkifte(){let t=this.v.sim,e=vn("skpop");vn("skbtn").addEventListener("click",()=>{let n=t.skifte;if(n.level[0]<n.stage){t.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0),r=[0,1,2].every(o=>t.eco.res[o]>=i[o]),a=(o,l,c)=>`<button data-v="${o}" class="${r?"":"no"}"><b>${l}</b>${c}<br><small>${["Mat","Virke","Malm"].map((h,u)=>i[u]?i[u]+" "+h:"").filter(Boolean).join(" + ")}</small></button>`;e.innerHTML=a(0,"V\xE5tt","Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar."),e.style.display=e.style.display==="flex"?"none":"flex",e.querySelectorAll("button").forEach(o=>o.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}t.command({type:"shift",ids:[],kind:parseInt(o.dataset.v,10),team:0}),e.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&qe.err();let e=vn("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new D,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,Et(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new gt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===ft.field&&!1||a.kind===ft.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.refresh(!0)}startPlace(t){if(this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new te(this.geoFor(t,1),new Ue({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===ft.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new gt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=Js[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast("H\xE4r g\xE5r det inte att bygga"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i){let r=this.v,a=r.sim,o=[...r.selected];if(this.placing)return this.cancelPlace(),!0;if(!o.length&&this.selBld>=0){let u=a.eco.buildings[this.selBld];if(!u||!Nr[u.kind]?.length)return!0;let d=this.nodeAt(t,e);return a.command({type:"rally",ids:[],bld:u.id,x:n,z:i,node:d}),r.flash(d>=0?a.eco.nodes[d].x:n,d>=0?a.eco.nodes[d].z:i),!0}let l=o.filter(u=>a.type[u]===0);if(!l.length)return!1;let c=this.buildingAt(t,e);if(c>=0){let u=a.eco.buildings[c];if(u.team===0&&!u.done){a.command({type:"assist",ids:l,bld:c});let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}}let h=this.nodeAt(t,e);if(h>=0){a.command({type:"gather",ids:l,node:h});let u=a.eco.nodes[h];r.flash(u.x,u.z);let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=vn("tip");if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${Ii[Math.min(2,r.type)]} kvar`,this.v.canvas.style.cursor=[...this.v.selected].some(o=>this.v.sim.type[o]===0)?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"){if(t.code==="Escape"&&this.cancelPlace(),t.code in Pd&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)&&this.startPlace(Pd[t.code]),t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=Nr[e.kind]?.[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),vn("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),vn("idle").addEventListener("click",()=>this.selectIdle())}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${Ii[0]} <b>${e.res[0]}</b></span><span class="r r1">${Ii[1]} <b>${e.res[1]}</b></span><span class="r r2">${Ii[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(vn("resvals").innerHTML=o,this._rb=o),this.skHud();let l=vn("idle");l.textContent=`Lediga: ${i}`,l.classList.toggle("on",i>0),this.v.selected.size&&this.selBld>=0&&(this.selBld=-1);let c=this.selBld>=0?e.buildings[this.selBld]:null,h=[...this.v.selected].some(f=>n.type[f]===0),u=JSON.stringify([this.v.selSig(),this.selBld,c?[c.prog*20/Math.max(1,c.total)|0,c.queue,c.timer/20|0,c.done]:0,h?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(f=>f>=0?1:0),this.afford(c)]);if(!t&&u===this.sig)return;this.sig=u;let d=vn("selpanel");if(c){let f=`<div class="tot">${oo[c.kind]}${c.team?" (fiende)":""}</div>`;if(!c.done)f+=`<div class="bar"><i style="width:${100*c.prog/c.total|0}%"></i></div><div class="sub">Byggs ${100*c.prog/c.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let x=Nr[c.kind]??[];if(x.length){f+='<div class="btns">';for(let p of x){let m=this.canAfford($n[p]);f+=`<button data-a="train" data-n="${p}" ${m?"":'class="no"'}>${Rd[p]}<small>${Cd($n[p])} \xB7 ${Dr[p]/20} s</small></button>`}f+="</div>",c.queue.length&&(f+='<div class="chips">',c.queue.forEach((p,m)=>{f+=`<span class="chip" data-a="cancel" data-n="${m}" title="Avbryt">${Rd[p]}${m===0?" "+Math.ceil(c.timer/20)+" s":""} \u2715</span>`}),f+="</div>"),f+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else c.kind===ft.house?f+='<div class="sub">Ger +8 i folkgr\xE4ns.</div>':c.kind===ft.store?f+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':c.kind===ft.field&&(f+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>')}d.innerHTML=f;return}this.v.renderUnitPanel(d,h?this.buildMenu():"")}afford(t){return[this.canAfford(Tn[1]),this.canAfford(Tn[2]),this.canAfford(Tn[3]),this.canAfford(Tn[4]),t?[0,1,2,3,4].map(e=>this.canAfford($n[e])?1:0):0]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){return'<div class="btns build">'+[[ft.house,"H"],[ft.store,"L"],[ft.field,"G"],[ft.barracks,"K"]].map(([e,n])=>`<button data-a="build" data-n="${e}" ${this.canAfford(Tn[e])?"":'class="no"'}>${oo[e]} <kbd>${n}</kbd><small>${Cd(Tn[e])} \xB7 ${ro[e]/20} s</small></button>`).join("")+"</div>"}};var Eo=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new zs(this.data,i,i,Ar,Gn),this.tex.minFilter=Oe,this.tex.magFilter=Oe,this.tex.needsUpdate=!0,this.mat=new he({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new jt},uCamW:{value:new jt},uCam:{value:new D},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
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
        }`}),this.mesh=new te(new we(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},wo=class{constructor(t,e){this.v=t;this.tr=[];this.d=new ie;let n=new we(1,1),i=900;this.fill=new ui(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new he({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Te(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new Ti(.1,0),o=new Ue({color:14209208});for(let l=0;l<40;l++){let c=new te(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new D,b:new D,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,f)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(f,.13*Math.max(1,f/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=io[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,f=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,f)!==2||l(d,Et(d,f)+(h===4?2.5:1.85)*e,f,u/io[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=Pi[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,Et(c.x,c.z)+5,c.z,c.hp/Pi[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}};var e_=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding"],n_=["worker","holder","slinger","runner","chief"],_n=s=>document.getElementById(s),Hr=class Hr{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=_n("selbox");this.down=null;this.boxing=!1;this.mini=_n("mini");this.miniDrag=!1;this.tmp=new D;this.d=new ie;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.replay=null;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.sim=new po(ho(),1200),this.sim.setupMatch(),this.crowd=new sr(t,500);let a=[new et(Jt.teamA),new et(Jt.teamB)],o=new ks(.34,.54,20);o.rotateX(-Math.PI/2);let l=new Ue({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Te(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new ks(.58,.72,24);c.rotateX(-Math.PI/2);let h=new Ue({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Te(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new ks(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new te(u,new Ue({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new So(this,t,i,r),this.fogV=new Eo(this,t,e.cam),this.cv=new wo(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:n_[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:Ec[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[f,x]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),p=this.addUnit(d,u,f,x);p>=0&&o.push(p)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new D(e.wx(t),Et(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new D(e.x,Et(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(){try{localStorage.setItem("skiftet.save",JSON.stringify({v:3,folks:this.folks,seed:window.__seed,level:this.level,persona:this.persona,tick:this.sim.tick,log:this.sim.log.filter(t=>!t.ai)}))}catch{}}static hasSave(){try{return!!localStorage.getItem("skiftet.save")}catch{return!1}}load(){let t=localStorage.getItem("skiftet.save");if(!t)return;let e=JSON.parse(t);if(e.seed&&e.seed!==window.__seed){location.href=location.pathname+"?seed="+e.seed+"&load=1";return}this.level=e.level,this.persona=e.persona??0,this.folks=e.folks??[0,1],this.sim.folk=this.folks.slice(),this.sim.ais.push(new es(this.sim,1,er(e.level,this.persona))),this.replay={tick:e.tick,cmds:e.log,i:0},this.started=!0,_n("menu").style.display="none",this.ecoV.toast("Laddar sparat parti \u2026")}stepReplay(){let t=this.replay,e=performance.now()+18;for(;this.sim.tick<t.tick&&performance.now()<e;){for(;t.i<t.cmds.length&&t.cmds[t.i].tick===this.sim.tick;){let{tick:n,...i}=t.cmds[t.i++];this.sim.command(i)}this.sim.step()}this.sim.tick>=t.tick&&(this.replay=null,this.ecoV.toast("Partiet laddat"))}tips(){let t=this.sim.eco,e=this.sim,n=_n("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0],h=f=>()=>e.log.some(x=>!x.ai&&(x.team??0)===0&&f(x)),u=[["Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker.",h(f=>f.type==="gather")],["Klicka p\xE5 Hj\xE4rtat och tr\xE4na en arbetare (T). Fler arbetare ger mer Mat och Virke.",h(f=>f.type==="train"&&f.utype===0)],["Bygg ett Hus: markera arbetare, tryck H och klicka p\xE5 marken. Huset h\xF6jer folkgr\xE4nsen.",h(f=>f.type==="build"&&f.kind===1)],["Bygg en Kasern med K. Den beh\xF6ver Virke.",h(f=>f.type==="build"&&f.kind===4)],["Klicka p\xE5 Kasernen och tr\xE4na soldater: H\xE5llare, Kastare och L\xF6pare (L\xF6pare kr\xE4ver Skifte).",h(f=>f.type==="train"&&f.utype!==0)],["Markera soldater, tryck C och klicka mot datorns bas l\xE5ngt bort: anfallsmarsch.",h(f=>f.type==="move"&&f.amove)],["Skifte: \xE4ndra kartan med Skifte-knappen uppe i mitten. V\xE5tt eller Torrt, du har en minuts f\xF6rvarning.",h(f=>f.type==="shift")]];for(;this.tutIdx<u.length&&u[this.tutIdx][1]();)this.tutIdx++;if(this.tutIdx<u.length&&e.tick<1200*25){n.style.display="block",_n("tip2txt").textContent=`Steg ${this.tutIdx+1} av ${u.length}: ${u[this.tutIdx][0]}`;return}let d="";if(e.tick<1800&&!this.sim.log.some(f=>f.type==="gather"&&!f.ai&&f.tick>5)?d="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?d=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:e.log.some(f=>f.type==="train"&&!f.ai)?i+3>=r?d="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?d="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?d="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(d="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):d="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!d||c.dead){n.style.display="none";return}n.style.display="block",_n("tip2txt").textContent=d}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice();try{localStorage.removeItem("skiftet.save")}catch{}this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new es(this.sim,1,er(t,e))),_n("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+Qi[this.folks[0]].name+", datorn \xE4r "+er(t,e).name+" ("+Qi[this.folks[1]].name+")")}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0)try{localStorage.setItem("skiftet.camp",String(Math.max(Hr.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?qe.win():qe.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);_n("overtitle").textContent=t?"Seger":"Nederlag",_n("overtitle").className=t?"win":"lose",_n("overtxt").textContent=`${t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll"} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let r=_n("nextm");r.style.display=t&&this.camp>=0&&this.camp+1<Hr.CAMP.length?"inline-block":"none",_n("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused)&&(t=0),this.replay?(this.stepReplay(),t=0,this.acc=0):this.started&&(this.saveT+=t,this.tipsT+=t,this.saveT>20&&(this.saveT=0,this.sim.winner<0&&this.save()),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25);let n=0,i=1/Fr;for(;this.acc>=i&&n<6;)this.sim.step(),this.acc-=i,n++;n===6&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=Ne.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?qe.shot():qe.hit())}if(l.kind==="destroyed"&&qe.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&qe.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1,u=(a.px[l]+(a.x[l]-a.px[l])*r)/dt,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/dt,f=a.team[l]===0||a.fog.at(0,u,d)===2,x=h&&f?1:0;c.vis=c.vis??1,c.vis+=(x-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5;let p=a.x[l]-a.px[l],m=a.z[l]-a.pz[l],g=p*p+m*m>4,_=h&&!g&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?g?"walk":_?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(p,m)/dt*Fr),g?c.targetYaw=Math.atan2(p,m):_&&(c.targetYaw=a.combat.face[l]/1e3)}this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*Fr;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/dt,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/dt,h=Et(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),Et(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1);for(let n of t)this.sim.team[n]===0&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let d=0;d<this.sim.count;d++)this.sim.team[d]!==0||!this.visible(d)||this.screenOf(d,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(d);this.setSelection(u,r)}command(t,e){if(!this.selected.size&&this.ecoV.selBld<0)return;let n=this.rc.groundAt(new gt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!n)return;let i=[...this.selected].filter(r=>this.sim.type[r]!==0&&this.sim.combat.alive[r]);if(i.length){let r=this.pick(t,e);if(r>=0&&this.sim.team[r]!==0){this.sim.command({type:"attack",ids:i,target:r}),this.flash(this.sim.wx(r),this.sim.wz(r));return}let a=this.ecoV.buildingAt(t,e),o=a>=0?this.sim.eco.buildings[a]:null;if(o&&o.team!==0&&!o.dead&&this.sim.fog.at(0,o.x,o.z)>0){this.sim.command({type:"attack",ids:i,tbld:a}),this.flash(o.x,o.z);return}}this.ecoV.context(t,e,n.x,n.z)||this.moveTo(n.x,n.z)}flash(t,e){this.marker.position.set(t,Et(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e){this.selected.size&&(this.sim.command({type:"move",ids:[...this.selected].sort((n,i)=>n-i),x:t,z:e}),this.marker.position.set(t,Et(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new gt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&this.command(n.clientX,n.clientY)}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);o>=0&&this.sim.eco.buildings[o].team===0?(this.setSelection([]),this.ecoV.selectBld(o)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>l<this.sim.count);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="Escape"&&(this.amoveMode=!1,this.canvas.style.cursor=""),n.code==="KeyP"&&(this.paused=!this.paused,window.__setPause?.(this.paused)),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*Fn*1.15,z:(a-.5)*2*Fn*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=[0,0,0,0,0];for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga.<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 . lediga \xB7 Ctrl+1..9 grupper \xB7 mittenknapp panorera \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<5;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${e_[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,t.querySelectorAll(".cmd button").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=Fn*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=Et(l,c),u,d,f;if(h<.15){let p=Math.min(1,-h/3);u=34-14*p,d=96-30*p,f=120-25*p}else if(xn(l,c,-3.5))u=40,d=100,f=118;else{let p=Math.min(1,(h-.5)/12);u=128+70*p,d=140+20*p-30*p*p,f=78+90*p;let m=(Et(l-1.5,c-1.5)-Et(l+1.5,c+1.5))*10;u+=m,d+=m,f+=m}let x=(a*180+o)*4;i.data[x]=u,i.data[x+1]=d,i.data[x+2]=f,i.data[x+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=Yn(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-80+n)*r:0,(-80+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){let e=this.sim.skifte;this.shiftPulse=10;let n=_n("skflash");if(n.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",n.style.opacity="1",setTimeout(()=>{n.style.opacity="0"},2600),e.changed.length){let i=e.changed[0],r=1e9,a=this.sim.eco.buildings[0].x,o=this.sim.eco.buildings[0].z;for(let l of e.changed){let c=Math.hypot(l.x-a,l.z-o);c<r&&(r=c,i=l)}this.rc.moveTo(i.x,i.z),this.rc.dist=Math.max(this.rc.dist,60),this.rc.tDist=Math.max(this.rc.tDist,60)}}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=Fn*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.kind===ft.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===ft.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new gt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}};Hr.CAMP=[{name:"F\xF6rsta hamnen",text:"L\xE4r dig grunderna mot en lugn granne.",level:0,persona:1,folk:0,opp:1,seed:7},{name:"Vargen vid skogsbrynet",text:"Skogsfolket pressar tidigt. Bygg f\xF6rsvar och sl\xE5 tillbaka.",level:0,persona:0,folk:0,opp:1,seed:21},{name:"Bergens malm",text:"Bergsfolket bygger ekonomi. Anv\xE4nd Skiftet f\xF6r att f\xE5 \xF6vertaget.",level:1,persona:1,folk:3,opp:2,seed:33},{name:"Stormflod",text:"Strandfolket anfaller med l\xF6pare. H\xE5ll linjen.",level:1,persona:0,folk:2,opp:3,seed:58},{name:"Havets herre",text:"M\xE4staren v\xE4ntar. Allt du l\xE4rt dig beh\xF6vs.",level:2,persona:1,folk:1,opp:0,seed:91}];var Rn=Hr;var rn=new URLSearchParams(location.search),i_=parseInt(rn.get("seed")??"",10)||7,os=vc(i_);_c();window.__seed=os;var Oc=document.getElementById("c"),_e=new Mr({canvas:Oc,antialias:!0,stencil:!0,powerPreference:"high-performance"});_e.outputColorSpace=Ae;_e.toneMapping=Tr;_e.shadowMap.enabled=!0;_e.shadowMap.type=sc;var bn=new za,se=new Mo(Oc),Ye=new go(bn),zc=parseFloat(rn.get("t")??"16.4");Ye.update(zc);var s_=performance.now(),r_=nd(360);bn.add(r_);var Ud=dd(id(512));bn.add(Ud);var kc=yd(bn,16e3),a_=Ed(bn),Nd=[...kc.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=Yn(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;Nd.push({x:t.x,z:t.z,r:e,a:.5})}bn.add(bd(Nd));var w1=Ad(bn),o_={update(s){}},l_=di("A"),c_=Sd("A"),Fd=()=>{let s=new te(c_,l_);return s.castShadow=!0,s.receiveShadow=!0,bn.add(s),s},Co=Fd();Co.position.set(-45.5,.3,13.2);var Uc=Fd(),Lo=new sr(bn,120),kt=new Rn(bn,se,Oc,a_.objects,kc.hide),rs=null,jn="high",fi=!0,Id=new qs(new gt(512,512),.34,.65,1),Od=new Xs({uniforms:{tDiffuse:{value:null},uRes:{value:new gt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),yn=null;function h_(){let s=_e.getDrawingBufferSize(new gt),t=new ze(s.x,s.y,{type:tn,samples:4,stencilBuffer:!0});yn=new Ja(_e,t),yn.addPass(new Qa(bn,se.cam)),yn.addPass(Id),yn.addPass(Od),yn.addPass(new to),yn.setSize(innerWidth,innerHeight),yn.setPixelRatio(_e.getPixelRatio()),Id.resolution.set(s.x/2,s.y/2)}function as(s){jn=s;let t=devicePixelRatio||1;_e.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;_e.shadowMap.enabled=e>0,Ye.sun.castShadow=e>0,e>0&&(Ye.sun.shadow.mapSize.set(e,e),Ye.sun.shadow.map?.dispose(),Ye.sun.shadow.map=null,Ye.sun.shadow.bias=-4e-4,Ye.sun.shadow.normalBias=.05,Ye.sun.shadow.radius=s==="high"?3:2),bn.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),kc.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(yn||h_(),yn.setPixelRatio(_e.getPixelRatio()),yn.setSize(innerWidth,innerHeight)),rr.uPx.value=_e.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(fi?"auto":s)))}function zd(){_e.setSize(innerWidth,innerHeight,!1),se.resize(innerWidth,innerHeight),yn?.setSize(innerWidth,innerHeight),Od.uniforms.uRes.value.set(innerWidth*_e.getPixelRatio(),innerHeight*_e.getPixelRatio()),rr.uPx.value=_e.getPixelRatio()*innerHeight/1e3}addEventListener("resize",zd);var wt=s=>document.getElementById(s),u_=wt("fps"),Do=wt("panel"),Po=!1,Di=zc;wt("gear").onclick=()=>{Do.style.display=Do.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{s.code==="Escape"&&kt.started&&kt.sim.winner<0&&(Do.style.display==="block"?Do.style.display="none":Oo(!kt.paused)),s.code==="F3"&&(wt("fps").style.display=wt("fps").style.display==="none"?"block":"none")});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(fi=!0,Io=0,as("med")):(fi=!1,as(t))});wt("hour").oninput=s=>{Di=parseFloat(s.target.value),ar(Di)};function ar(s){Di=(s%24+24)%24,Ye.update(Di),wt("hour").value=String(Di);let t=Math.floor(Di),e=Math.floor((Di-t)*60);wt("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),_e.toneMappingExposure=Ye.exposure}wt("play").onclick=()=>{Po=!Po,wt("play").classList.toggle("on",Po)};wt("goldn").onclick=()=>ar(17.6);wt("night").onclick=()=>ar(22.5);wt("edge").onclick=()=>{se.edge=!se.edge,wt("edge").classList.toggle("on",se.edge)};wt("intro").onclick=()=>{se.intro=0,se.introOn=!0};wt("stress").onclick=()=>{rs||(rs=kt.stress(400),se.introOn=!1)};var ss=[],No=0,kd=0;function Fo(){ss.length=0,No=1,kd=performance.now(),Bd("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function Bd(s,t=!0){wt("card").style.display="block",wt("cardtxt").textContent=s,wt("cardcopy").textContent="Kopiera",wt("cardcopy").style.display=t?"inline-block":"none",wt("cardclose").style.display=t?"inline-block":"none";let e=wt("res");e.style.display="block",e.textContent=s}wt("bench").onclick=Fo;wt("benchbtn").onclick=Fo;wt("cardclose").onclick=()=>{wt("card").style.display="none"};wt("cardcopy").onclick=()=>{navigator.clipboard?.writeText(wt("cardtxt").textContent??"").then(()=>{wt("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!No&&Fo()});function d_(){No=0;let s=[...ss].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=ss.reduce((o,l)=>o+l,0)/ss.length,n=_e.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet M0 m\xE4tning
GPU: ${r}
Kvalitet: ${fi?"auto ("+jn+")":jn}
Uppl\xF6sning: ${_e.domElement.width}x${_e.domElement.height}
Enheter: ${Lo.count+kt.sim.count}
Bildrutor: ${ss.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;Bd(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:ss.length,quality:jn,units:Lo.count+kt.sim.count,w:_e.domElement.width,h:_e.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}var Ld=!1,f_=new Hs,Vr=0,To=0,Io=0,Nc=0,Fc=0,Dd=0,T1=new D,Ao=0;function Hd(){let s=f_.getDelta(),t=Math.min(s,.1);pe.time.value+=t,Po&&ar(Di+t*.35),rr.uNight.value=Ye.glow,Ac.uNight.value=Ye.glow,Ao+=(kt.sim.skifte.sea-Ao)*(window.__seaSnap?1:Math.min(1,t*.35)),Ud.position.y=Ao,On.uSea.value=Ao,se.update(t,pe.time.value),Lo.update(t),kt.update(t,se.dist);let e=pe.time.value;o_.update(e),Co.position.y=.3+Math.sin(e*1.1)*.06,Co.rotation.z=Math.sin(e*.9)*.025,Co.rotation.x=Math.sin(e*.7+1)*.02;let n=e*.012,i=-66+Math.cos(n)*12,r=Math.sin(n)*44;Uc.position.set(i,.3+Math.sin(e*1.3)*.07,r),Uc.rotation.set(Math.sin(e*.8)*.02,Math.atan2(-Math.cos(n)*44,- -Math.sin(n)*12*-1),Math.sin(e*1)*.045),Uc.rotation.y=-Math.atan2(Math.cos(n)*44,-Math.sin(n)*12)+0;let a=Ne.clamp(se.dist*.95+16,34,100),o=Ye.sun.shadow.camera;if(o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=10,o.far=340,o.updateProjectionMatrix(),Ye.follow(se.target,2*a/Math.max(512,Ye.sun.shadow.mapSize.x)),_e.toneMappingExposure=Ye.exposure,yn&&jn==="high"?yn.render(t):_e.render(bn,se.cam),Vr+=s,To++,Vr>.5&&(u_.textContent=`${(To/Vr).toFixed(0)} fps \xB7 ${(Vr/To*1e3).toFixed(1)} ms \xB7 ${jn}${fi?" (auto)":""}`,Vr=0,To=0),No&&(ss.push(s*1e3),performance.now()-kd>1e4&&d_()),fi&&!se.introOn&&(Io+=s,Fc+=s,Nc++,Io>3)){let l=Fc/Nc*1e3;Io=0,Fc=0,Nc=0,l>30&&jn!=="low"?(Ld=!0,as(jn==="high"?"med":"low")):l<9&&jn!=="high"&&!Ld&&as(jn==="low"?"med":"high")}Dd+=s,Dd>22&&(wt("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(Hd)}var Ro=rn.get("q");Ro==="low"||Ro==="med"||Ro==="high"?(fi=!1,as(Ro)):(fi=!0,as("med"));ar(zc);zd();se.introOn=rn.get("intro")!=="0";rn.get("start")&&kt.start(parseInt(rn.get("ai")??"1",10),parseInt(rn.get("p")??"0",10),parseInt(rn.get("f")??"0",10),parseInt(rn.get("of")??"-1",10));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>kt.start(parseInt(s.dataset.lv,10),parseInt(wt("persona").value,10),parseInt(wt("folk").value,10)));wt("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s};wt("seedtxt").textContent="Karta "+os;var p_=wt("savebtn");p_.onclick=()=>{kt.save(),kt.ecoV.toast("Partiet sparat")};wt("loadbtn").onclick=()=>{Rn.hasSave()&&(location.href=location.pathname+"?seed="+os+"&load=1")};rn.get("load")&&kt.load();if(Rn.hasSave()){let s=wt("contbtn");s.style.display="inline-block",s.onclick=()=>kt.load()}wt("tipx").onclick=()=>{kt.tipOff=!0,wt("tip2").style.display="none"};wt("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+kt.level+"&p="+kt.persona+"&f="+kt.folks[0]+"&of="+kt.folks[1]+"&seed="+os+(kt.camp>=0?"&camp="+kt.camp:"")};rn.get("stress")&&(rs=kt.stress(parseInt(rn.get("stress"),10)));if(rn.get("cam")){let[s,t,e,n]=rn.get("cam").split(",").map(Number);se.target.set(s,2.5,t),se.tT.set(s,2.5,t),se.dist=se.tDist=e,n!==void 0&&(se.yaw=se.tYaw=n),se.introOn=!1}setTimeout(()=>{wt("loading").style.opacity="0",setTimeout(()=>wt("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-s_;window.__setHour=ar;window.__runBench=Fo;window.__setQ=s=>{fi=!1,as(s)};window.__crowd=Lo;window.__cam=(s,t,e,n)=>{se.target.set(s,2.5,t),se.tT.set(s,2.5,t),se.dist=se.tDist=e,se.yaw=se.tYaw=n,se.introOn=!1};window.__stressPos=()=>rs;window.__stress=s=>(rs||(rs=kt.stress(s)),rs);window.__view=kt;window.__bot=(s,t)=>{kt.sim.ais.push(new es(kt.sim,0,er(s,t)))};Hd();addEventListener("pointerdown",()=>{qe.init(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&qe.click()},!0);var Uo=wt("vol"),Vd=wt("mute"),Bc=()=>{let s=localStorage.getItem("skiftet.mute")==="1";qe.set(parseFloat(Uo.value),s),Vd.textContent=s?"Ljud av":"Ljud p\xE5"};try{Uo.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}Uo.oninput=()=>{try{localStorage.setItem("skiftet.vol",Uo.value)}catch{}Bc()};Vd.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}Bc()};Bc();var m_=wt("pausemenu");function Oo(s){kt.paused=s,m_.style.display=s?"flex":"none"}window.__setPause=Oo;var Gd=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+kt.level+"&p="+kt.persona+"&f="+kt.folks[0]+"&of="+kt.folks[1]+"&seed="+os+(kt.camp>=0?"&camp="+kt.camp:""))},Wd=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+os)};wt("pm-resume").onclick=()=>Oo(!1);wt("pm-restart").onclick=Gd;wt("pm-new").onclick=Wd;wt("pm-save").onclick=()=>{kt.save(),kt.ecoV.toast("Partiet sparat")};wt("restartbtn").onclick=Gd;wt("newbtn").onclick=Wd;addEventListener("keydown",s=>{s.code==="KeyP"&&kt.started&&kt.sim.winner<0&&Oo(kt.paused)});wt("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+os};{let s=Rn.campDone(),t=wt("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+Rn.CAMP.map((n,i)=>`<button data-c="${i}" ${i>s?'disabled style="opacity:.4"':""} style="margin:2px">${i+1}. ${n.name}</button>`).join(""),t.querySelectorAll("button").forEach(n=>n.onclick=()=>{let i=parseInt(n.dataset.c,10);if(i>s)return;let r=Rn.CAMP[i];location.href=location.pathname+`?start=1&ai=${r.level}&p=${r.persona}&f=${r.folk}&of=${r.opp}&seed=${r.seed}&camp=${i}`});let e=parseInt(rn.get("camp")??"-1",10);e>=0&&kt.started&&(kt.camp=e,kt.ecoV.toast(`Uppdrag ${e+1}: ${Rn.CAMP[e].name}. ${Rn.CAMP[e].text}`)),wt("nextm").onclick=()=>{let n=kt.camp+1,i=Rn.CAMP[n];location.href=location.pathname+`?start=1&ai=${i.level}&p=${i.persona}&f=${i.folk}&of=${i.opp}&seed=${i.seed}&camp=${n}`}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
