"use strict";(()=>{var dd=0,pc=1,fd=2;var Xh=1,Pl=2,Wn=3,ui=0,ke=1,Pn=2;var Ln=0,li=1,xs=2,mc=3,gc=4,pd=5,Ri=100,md=101,gd=102,xc=103,_c=104,xd=200,_d=201,vd=202,yd=203,Xo=204,qo=205,bd=206,Md=207,Sd=208,Ed=209,wd=210,Td=211,Ad=212,Rd=213,Cd=214,Pd=0,Ld=1,Id=2,ta=3,Ud=4,Dd=5,Ll=6,Nd=7,qh=0,Fd=1,Od=2,ci=0,Il=1,Ul=2,Dl=3,cr=4,zd=5,Nl=6;var Yh=300,_s=301,vs=302,Yo=303,Zo=304,Pa=306,$o=1e3,on=1001,Ko=1002,Ie=1003,vc=1004;var po=1005;var je=1006,Bd=1007;var er=1008;var hi=1009,kd=1010,Hd=1011,Fl=1012,Zh=1013,ri=1014,ai=1015,Je=1016,$h=1017,Kh=1018,Pi=1020,Vd=1021,Mn=1023,Gd=1024,Wd=1025,Li=1026,ys=1027,Ol=1028,Jh=1029,Xd=1030,jh=1031,Qh=1033,mo=33776,go=33777,xo=33778,_o=33779,yc=35840,bc=35841,Mc=35842,Sc=35843,tu=36196,Ec=37492,wc=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Lc=37813,Ic=37814,Uc=37815,Dc=37816,Nc=37817,Fc=37818,Oc=37819,zc=37820,Bc=37821,vo=36492,kc=36494,Hc=36495,qd=36283,Vc=36284,Gc=36285,Wc=36286;var ea=2300,na=2301,yo=2302,Xc=2400,qc=2401,Yc=2402;var eu=3e3,Ii=3001,Yd=3200,hr=3201,nu=0,Zd=1,mn="",Ee="srgb",Zn="srgb-linear",zl="display-p3",La="display-p3-linear",ia="linear",oe="srgb",sa="rec709",ra="p3";var Rn=7680,iu=7681;var su=517;var aa=519,$d=512,Kd=513,Jd=514,ru=515,jd=516,Qd=517,tf=518,ef=519,Zc=35044,au=35048;var $c="300 es",Jo=1035,Yn=2e3,oa=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=1234567,Js=Math.PI/180,nr=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function Bl(i,t){return(i%t+t)%t}function nf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sf(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function rf(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function af(i,t=1){return t-Math.abs(Bl(i,t*2)-t)}function of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hf(i,t){return i+Math.random()*(t-i)}function uf(i){return i*(.5-Math.random())}function df(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ff(i){return i*Js}function pf(i){return i*nr}function jo(i){return(i&i-1)===0&&i!==0}function mf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function la(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le={DEG2RAD:Js,RAD2DEG:nr,generateUUID:Ps,clamp:Be,euclideanModulo:Bl,mapLinear:nf,inverseLerp:sf,lerp:js,damp:rf,pingpong:af,smoothstep:of,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:jo,ceilPowerOfTwo:mf,floorPowerOfTwo:la,setQuaternionFromProperEuler:gf,normalize:Ze,denormalize:us},pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],_=s[4],b=s[7],R=s[2],T=s[5],A=s[8];return r[0]=a*x+o*v+l*R,r[3]=a*g+o*_+l*T,r[6]=a*p+o*b+l*A,r[1]=c*x+h*v+u*R,r[4]=c*g+h*_+u*T,r[7]=c*p+h*b+u*A,r[2]=d*x+f*v+m*R,r[5]=d*g+f*_+m*T,r[8]=d*p+f*b+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(bo.makeScale(t,e)),this}rotate(t){return this.premultiply(bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bo=new Xt;function ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=ca("canvas");return i.style.display="block",i}var Jc={};function Qs(i){i in Jc||(Jc[i]=!0,console.warn(i))}var jc=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qc=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ar={[Zn]:{transfer:ia,primaries:sa,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:oe,primaries:sa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[La]:{transfer:ia,primaries:ra,toReference:i=>i.applyMatrix3(Qc),fromReference:i=>i.applyMatrix3(jc)},[zl]:{transfer:oe,primaries:ra,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Qc),fromReference:i=>i.applyMatrix3(jc).convertLinearToSRGB()}},_f=new Set([Zn,La]),te={enabled:!0,_workingColorSpace:Zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!_f.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ar[t].toReference,s=Ar[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ar[i].primaries},getTransfer:function(i){return i===mn?ia:Ar[i].transfer}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,ha=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=ca("canvas")),$i.width=t.width,$i.height=t.height;let n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vf=0,ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ps(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yf=0,ln=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=on,s=on,r=je,a=er,o=Mn,l=hi,c=i.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ps(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ii?Ee:mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?Ii:eu}set encoding(t){Qs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ii?Ee:mn}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Yh;ln.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,R=(p+1)/2,T=(h+d)/4,A=(u+x)/4,U=(m+g)/4;return _>b&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=A/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Qs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ii?Ee:mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends Qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},da=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tl=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*v);g=Math.sin(g*T)/R,o=Math.sin(o*T)/R}let b=o*v;if(l=l*g+d*b,c=c*g+f*b,h=h*g+m*b,u=u*g+x*b,g===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new I,th=new In,$n=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Cr.subVectors(this.max,Xs),Ki.subVectors(t.a,Xs),Ji.subVectors(t.b,Xs),ji.subVectors(t.c,Xs),ti.subVectors(Ji,Ki),ei.subVectors(ji,Ji),Si.subVectors(Ki,ji);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-Si.z,Si.y,ti.z,0,-ti.x,ei.z,0,-ei.x,Si.z,0,-Si.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-Si.y,Si.x,0];return!wo(e,Ki,Ji,ji,Cr)||(e=[1,0,0,0,1,0,0,0,1],!wo(e,Ki,Ji,ji,Cr))?!1:(Pr.crossVectors(ti,ei),e=[Pr.x,Pr.y,Pr.z],wo(e,Ki,Ji,ji,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bn=[new I,new I,new I,new I,new I,new I,new I,new I],vn=new I,Rr=new $n,Ki=new I,Ji=new I,ji=new I,ti=new I,ei=new I,Si=new I,Xs=new I,Cr=new I,Pr=new I,Ei=new I;function wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bf=new $n,qs=new I,To=new I,Sn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(To.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(To)),this.expandByPoint(qs.copy(t.center).sub(To))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new I,Ao=new I,Lr=new I,ni=new I,Ro=new I,Ir=new I,Co=new I,bs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ao.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Ao);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=ni.dot(this.direction),l=-ni.dot(Lr),c=ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ao).addScaledVector(Lr,d),f}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){Ro.subVectors(e,t),Ir.subVectors(n,t),Co.crossVectors(Ro,Ir);let a=this.direction.dot(Co),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(ni,Ir));if(l<0)return null;let c=o*this.direction.dot(Ro.cross(ni));if(c<0||l+c>a)return null;let h=-o*ni.dot(Co);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,Sf)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),Ur.crossVectors(rn,ii),s[0]=ii.x,s[4]=Ur.x,s[8]=rn.x,s[1]=ii.y,s[5]=Ur.y,s[9]=rn.y,s[2]=ii.z,s[6]=Ur.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],b=n[11],R=n[15],T=s[0],A=s[4],U=s[8],y=s[12],E=s[1],F=s[5],V=s[9],$=s[13],C=s[2],D=s[6],O=s[10],W=s[14],q=s[3],Y=s[7],Z=s[11],K=s[15];return r[0]=a*T+o*E+l*C+c*q,r[4]=a*A+o*F+l*D+c*Y,r[8]=a*U+o*V+l*O+c*Z,r[12]=a*y+o*$+l*W+c*K,r[1]=h*T+u*E+d*C+f*q,r[5]=h*A+u*F+d*D+f*Y,r[9]=h*U+u*V+d*O+f*Z,r[13]=h*y+u*$+d*W+f*K,r[2]=m*T+x*E+g*C+p*q,r[6]=m*A+x*F+g*D+p*Y,r[10]=m*U+x*V+g*O+p*Z,r[14]=m*y+x*$+g*W+p*K,r[3]=v*T+_*E+b*C+R*q,r[7]=v*A+_*F+b*D+R*Y,r[11]=v*U+_*V+b*O+R*Z,r[15]=v*y+_*$+b*W+R*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],v=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,_=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,b=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,R=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,T=e*v+n*_+s*b+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=v*A,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*A,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*A,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*A,t[4]=_*A,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*A,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*A,t[8]=b*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=R*A,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,v=l*c,_=l*h,b=l*u,R=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+b)*R,s[2]=(m-_)*R,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(d+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+_)*A,s[9]=(g-v)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,h=1/a,u=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,m;if(o===Yn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===oa)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,m,x;if(o===Yn)m=(a+r)*u,x=-2*u;else if(o===oa)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new I,yn=new Jt,Mf=new I(0,0,0),Sf=new I(1,1,1),ii=new I,Ur=new I,rn=new I,eh=new Jt,nh=new In,Ms=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ms.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ef=0,ih=new I,ts=new In,Hn=new Jt,Dr=new I,Ys=new I,wf=new I,Tf=new In,sh=new I(1,0,0),rh=new I(0,1,0),ah=new I(0,0,1),Af={type:"added"},Rf={type:"removed"},le=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ms,n=new In,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Xt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ys,Dr,this.up):Hn.lookAt(Dr,Ys,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Hn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Af)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};le.DEFAULT_UP=new I(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new I,Vn=new I,Po=new I,Gn=new I,es=new I,ns=new I,oh=new I,Lo=new I,Io=new I,Uo=new I,Nr=!1,ds=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Vn.subVectors(n,e),Po.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(Vn),l=bn.dot(Po),c=Vn.dot(Vn),h=Vn.dot(Po),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getUV(t,e,n,s,r,a,o,l){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Vn.subVectors(t,e),bn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),Lo.subVectors(t,n);let l=es.dot(Lo),c=ns.dot(Lo);if(l<=0&&c<=0)return e.copy(n);Io.subVectors(t,s);let h=es.dot(Io),u=ns.dot(Io);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);Uo.subVectors(t,r);let f=es.dot(Uo),m=ns.dot(Uo);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ns,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return oh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(oh,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Do(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=Bl(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return te.fromWorkingColorSpace(ze.copy(this),t),Math.round(Be(ze.r*255,0,255))*65536+Math.round(Be(ze.g*255,0,255))*256+Math.round(Be(ze.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ee){te.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Fr);let n=js(si.h,Fr.h,e),s=js(si.s,Fr.s,e),r=js(si.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new tt;tt.NAMES=lu;var Cf=0,Kn=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=li,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=qo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rn,this.stencilZFail=Rn,this.stencilZPass=Rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==aa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},He=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qn=Pf();function Pf(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Lf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Be(i,-65504,65504),qn.floatView[0]=i;let t=qn.uint32View[0],e=t>>23&511;return qn.baseTable[e]+((t&8388607)>>qn.shiftTable[e])}function If(i){let t=i>>10;return qn.uint32View[0]=qn.mantissaTable[qn.offsetTable[t]+(i&1023)]+qn.exponentTable[t],qn.floatView[0]}var cu={toHalfFloat:Lf,fromHalfFloat:If},Se=new I,Or=new pt,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var fa=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Uf=0,pn=new Jt,No=new le,is=new I,an=new $n,Zs=new $n,Ce=new I,re=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?pa:fa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return No.lookAt(t),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Vt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(an.min,Zs.min),an.expandByPoint(Ce),Ce.addVectors(an.max,Zs.max),an.expandByPoint(Ce)):(an.expandByPoint(Zs.min),an.expandByPoint(Zs.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ce.add(is)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new I,h[E]=new I;let u=new I,d=new I,f=new I,m=new pt,x=new pt,g=new pt,p=new I,v=new I;function _(E,F,V){u.fromArray(s,E*3),d.fromArray(s,F*3),f.fromArray(s,V*3),m.fromArray(a,E*2),x.fromArray(a,F*2),g.fromArray(a,V*2),d.sub(u),f.sub(u),x.sub(m),g.sub(m);let $=1/(x.x*g.y-g.x*x.y);isFinite($)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar($),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-g.x).multiplyScalar($),c[E].add(p),c[F].add(p),c[V].add(p),h[E].add(v),h[F].add(v),h[V].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,F=b.length;E<F;++E){let V=b[E],$=V.start,C=V.count;for(let D=$,O=$+C;D<O;D+=3)_(n[D+0],n[D+1],n[D+2])}let R=new I,T=new I,A=new I,U=new I;function y(E){A.fromArray(r,E*3),U.copy(A);let F=c[E];R.copy(F),R.sub(A.multiplyScalar(A.dot(F))).normalize(),T.crossVectors(U,F);let $=T.dot(h[E])<0?-1:1;l[E*4]=R.x,l[E*4+1]=R.y,l[E*4+2]=R.z,l[E*4+3]=$}for(let E=0,F=b.length;E<F;++E){let V=b[E],$=V.start,C=V.count;for(let D=$,O=$+C;D<O;D+=3)y(n[D+0]),y(n[D+1]),y(n[D+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new be(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lh=new Jt,wi=new bs,zr=new Sn,ch=new I,ss=new I,rs=new I,as=new I,Fo=new I,Br=new I,kr=new pt,Hr=new pt,Vr=new pt,hh=new I,uh=new I,dh=new I,Gr=new I,Wr=new I,ie=class extends le{constructor(t=new re,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Fo.fromBufferAttribute(u,t),a?Br.addScaledVector(Fo,h):Br.addScaledVector(Fo.sub(e),h))}e.add(Br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(zr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(zr,ch)===null||wi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,R=_;b<R;b+=3){let T=o.getX(b),A=o.getX(b+1),U=o.getX(b+2);s=Xr(this,p,t,n,c,h,u,T,A,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);s=Xr(this,a,t,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=v,R=_;b<R;b+=3){let T=b,A=b+1,U=b+2;s=Xr(this,p,t,n,c,h,u,T,A,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,b=g+2;s=Xr(this,a,t,n,c,h,u,v,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Df(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ui,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ss),i.getVertexPosition(l,rs),i.getVertexPosition(c,as);let h=Df(i,t,e,n,ss,rs,as,Gr);if(h){s&&(kr.fromBufferAttribute(s,o),Hr.fromBufferAttribute(s,l),Vr.fromBufferAttribute(s,c),h.uv=ds.getInterpolation(Gr,ss,rs,as,kr,Hr,Vr,new pt)),r&&(kr.fromBufferAttribute(r,o),Hr.fromBufferAttribute(r,l),Vr.fromBufferAttribute(r,c),h.uv1=ds.getInterpolation(Gr,ss,rs,as,kr,Hr,Vr,new pt),h.uv2=h.uv1),a&&(hh.fromBufferAttribute(a,o),uh.fromBufferAttribute(a,l),dh.fromBufferAttribute(a,c),h.normal=ds.getInterpolation(Gr,ss,rs,as,hh,uh,dh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};ds.getNormal(ss,rs,as,u.normal),h.face=u}return h}var Ui=class i extends re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(x,g,p,v,_,b,R,T,A,U,y){let E=b/A,F=R/U,V=b/2,$=R/2,C=T/2,D=A+1,O=U+1,W=0,q=0,Y=new I;for(let Z=0;Z<O;Z++){let K=Z*F-$;for(let it=0;it<D;it++){let G=it*E-V;Y[x]=G*v,Y[g]=K*_,Y[p]=C,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(it/A),u.push(1-Z/U),W+=1}}for(let Z=0;Z<U;Z++)for(let K=0;K<A;K++){let it=d+K+D*Z,G=d+K+D*(Z+1),J=d+(K+1)+D*(Z+1),ht=d+(K+1)+D*Z;l.push(it,G,ht),l.push(G,J,ht),q+=6}o.addGroup(f,q,y),f+=q,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Nf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hu(i){return i.getRenderTarget()===null?i.outputColorSpace:te.workingColorSpace}var fi={clone:Ss,merge:$e},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ma=class extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ke=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,ls=1,el=class extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(os,ls,t,e);s.layers=this.layers,this.add(s);let r=new Ke(os,ls,t,e);r.layers=this.layers,this.add(r);let a=new Ke(os,ls,t,e);a.layers=this.layers,this.add(a);let o=new Ke(os,ls,t,e);o.layers=this.layers,this.add(o);let l=new Ke(os,ls,t,e);l.layers=this.layers,this.add(l);let c=new Ke(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ga=class extends ln{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nl=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Qs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ii?Ee:mn),this.texture=new ga(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Ln});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===er&&(e.minFilter=je),new el(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oo=new I,zf=new I,Bf=new Xt,Xn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oo.subVectors(n,e).cross(zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(Oo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new Sn,qr=new I,sr=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],v=s[13],_=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,g-f,b-p).normalize(),n[1].setComponents(l+r,d+c,g+f,b+p).normalize(),n[2].setComponents(l+a,d+h,g+m,b+v).normalize(),n[3].setComponents(l-a,d-h,g-m,b-v).normalize(),n[4].setComponents(l-o,d-u,g-x,b-_).normalize(),e===Yn)n[5].setComponents(l+o,d+u,g+x,b+_).normalize();else if(e===oa)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kf(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,m=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&m.length===0&&i.bufferSubData(u,0,d),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var De=class i extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let b=_*u-r;m.push(b,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,b=v+c*(p+1),R=v+1+c*(p+1),T=v+1+c*p;f.push(_,b,T),f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`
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
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,kp=`struct PhysicalMaterial {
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
}`,Hp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,f0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Hf,alphahash_pars_fragment:Vf,alphamap_fragment:Gf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:qf,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:$f,batching_vertex:Kf,begin_vertex:Jf,beginnormal_vertex:jf,bsdfs:Qf,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:ap,color_pars_fragment:op,color_pars_vertex:lp,color_vertex:cp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:bp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:Ep,fog_pars_vertex:wp,fog_fragment:Tp,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Up,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:zp,lights_physical_fragment:Bp,lights_physical_pars_fragment:kp,lights_fragment_begin:Hp,lights_fragment_maps:Vp,lights_fragment_end:Gp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:$p,map_particle_fragment:Kp,map_particle_pars_fragment:Jp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:dm,iridescence_pars_fragment:fm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:Em,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Im,tonemapping_pars_fragment:Um,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Om,uv_vertex:zm,worldpos_vertex:Bm,background_vert:km,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:Zm,distanceRGBA_frag:$m,equirect_vert:Km,equirect_frag:Jm,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:f0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:_0,sprite_frag:v0},rt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Cn={basic:{uniforms:$e([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:$e([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new tt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:$e([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:$e([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:$e([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new tt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:$e([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:$e([rt.points,rt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:$e([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:$e([rt.common,rt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:$e([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:$e([rt.sprite,rt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:$e([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:$e([rt.lights,rt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Cn.physical={uniforms:$e([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Yr={r:0,b:0,g:0};function y0(i,t,e,n,s,r,a){let o=new tt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(g,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Pa)?(h===void 0&&(h=new ie(new Ui(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Ss(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ie(new De(2,2),new me({name:"BackgroundMaterial",uniforms:Ss(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function x(g,p){g.getRGB(Yr,hu(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(o,l)},render:m}}function b0(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(C,D,O,W,q){let Y=!1;if(a){let Z=x(W,O,D);c!==Z&&(c=Z,f(c.object)),Y=p(C,W,O,q),Y&&v(C,W,O,q)}else{let Z=D.wireframe===!0;(c.geometry!==W.id||c.program!==O.id||c.wireframe!==Z)&&(c.geometry=W.id,c.program=O.id,c.wireframe=Z,Y=!0)}q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,U(C,D,O,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(C){return n.isWebGL2?i.bindVertexArray(C):r.bindVertexArrayOES(C)}function m(C){return n.isWebGL2?i.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,D,O){let W=O.wireframe===!0,q=o[C.id];q===void 0&&(q={},o[C.id]=q);let Y=q[D.id];Y===void 0&&(Y={},q[D.id]=Y);let Z=Y[W];return Z===void 0&&(Z=g(d()),Y[W]=Z),Z}function g(C){let D=[],O=[],W=[];for(let q=0;q<s;q++)D[q]=0,O[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:W,object:C,attributes:{},index:null}}function p(C,D,O,W){let q=c.attributes,Y=D.attributes,Z=0,K=O.getAttributes();for(let it in K)if(K[it].location>=0){let J=q[it],ht=Y[it];if(ht===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor)),J===void 0||J.attribute!==ht||ht&&J.data!==ht.data)return!0;Z++}return c.attributesNum!==Z||c.index!==W}function v(C,D,O,W){let q={},Y=D.attributes,Z=0,K=O.getAttributes();for(let it in K)if(K[it].location>=0){let J=Y[it];J===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let ht={};ht.attribute=J,J&&J.data&&(ht.data=J.data),q[it]=ht,Z++}c.attributes=q,c.attributesNum=Z,c.index=W}function _(){let C=c.newAttributes;for(let D=0,O=C.length;D<O;D++)C[D]=0}function b(C){R(C,0)}function R(C,D){let O=c.newAttributes,W=c.enabledAttributes,q=c.attributeDivisors;O[C]=1,W[C]===0&&(i.enableVertexAttribArray(C),W[C]=1),q[C]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,D),q[C]=D)}function T(){let C=c.newAttributes,D=c.enabledAttributes;for(let O=0,W=D.length;O<W;O++)D[O]!==C[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function A(C,D,O,W,q,Y,Z){Z===!0?i.vertexAttribIPointer(C,D,O,q,Y):i.vertexAttribPointer(C,D,O,W,q,Y)}function U(C,D,O,W){if(n.isWebGL2===!1&&(C.isInstancedMesh||W.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let q=W.attributes,Y=O.getAttributes(),Z=D.defaultAttributeValues;for(let K in Y){let it=Y[K];if(it.location>=0){let G=q[K];if(G===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let J=G.normalized,ht=G.itemSize,_t=e.get(G);if(_t===void 0)continue;let xt=_t.buffer,Ct=_t.type,Ft=_t.bytesPerElement,At=n.isWebGL2===!0&&(Ct===i.INT||Ct===i.UNSIGNED_INT||G.gpuType===Zh);if(G.isInterleavedBufferAttribute){let Kt=G.data,z=Kt.stride,Xe=G.offset;if(Kt.isInstancedInterleavedBuffer){for(let St=0;St<it.locationSize;St++)R(it.location+St,Kt.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let St=0;St<it.locationSize;St++)b(it.location+St);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let St=0;St<it.locationSize;St++)A(it.location+St,ht/it.locationSize,Ct,J,z*Ft,(Xe+ht/it.locationSize*St)*Ft,At)}else{if(G.isInstancedBufferAttribute){for(let Kt=0;Kt<it.locationSize;Kt++)R(it.location+Kt,G.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Kt=0;Kt<it.locationSize;Kt++)b(it.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Kt=0;Kt<it.locationSize;Kt++)A(it.location+Kt,ht/it.locationSize,Ct,J,ht*Ft,ht/it.locationSize*Kt*Ft,At)}}else if(Z!==void 0){let J=Z[K];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(it.location,J);break;case 3:i.vertexAttrib3fv(it.location,J);break;case 4:i.vertexAttrib4fv(it.location,J);break;default:i.vertexAttrib1fv(it.location,J)}}}}T()}function y(){V();for(let C in o){let D=o[C];for(let O in D){let W=D[O];for(let q in W)m(W[q].object),delete W[q];delete D[O]}delete o[C]}}function E(C){if(o[C.id]===void 0)return;let D=o[C.id];for(let O in D){let W=D[O];for(let q in W)m(W[q].object),delete W[q];delete D[O]}delete o[C.id]}function F(C){for(let D in o){let O=o[D];if(O[C.id]===void 0)continue;let W=O[C.id];for(let q in W)m(W[q].object),delete W[q];delete O[C.id]}}function V(){$(),h=!0,c!==l&&(c=l,f(c.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:$,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:b,disableUnusedAttributes:T}}function M0(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,m;if(s)f=i,m="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function S0(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=a||t.has("OES_texture_float"),R=_&&b,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:T}}function E0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,b=p.clippingState||null;l.value=b,b=h(m,d,_,f);for(let R=0;R!==_;++R)b[R]=e[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,b=f;_!==x;++_,b+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function w0(i){let t=new WeakMap;function e(a,o){return o===Yo?a.mapping=_s:o===Zo&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yo||o===Zo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new nl(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Es=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fs=4,fh=[.125,.215,.35,.446,.526,.582],Ci=20,zo=new Es,ph=new tt,Bo=null,ko=0,Ho=0,Ai=(1+Math.sqrt(5))/2,cs=1/Ai,mh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ai,cs),new I(0,Ai,-cs),new I(cs,0,Ai),new I(-cs,0,Ai),new I(Ai,cs,0),new I(-Ai,cs,0)],xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bo,ko,Ho),t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Je,format:Mn,colorSpace:Zn,depthBuffer:!1},s=gh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=A0(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,s){let o=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ph),h.toneMapping=ci,h.autoClear=!1;let f=new He({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new ie(new Ui,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(ph),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Zr(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Zr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=mh[(s-1)%mh.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ci-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ci;g>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ci}`);let p=[],v=0;for(let A=0;A<Ci;++A){let U=A/x,y=Math.exp(-U*U/2);p.push(y),A===0?v+=y:A<g&&(v+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let b=this._sizeLods[s],R=3*b*(s>_-fs?s-_+fs:0),T=4*(this._cubeSize-b);Zr(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(u,zo)}};function T0(i){let t=[],e=[],n=[],s=i,r=i-fs+1+fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-fs?l=fh[a-i+fs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),_=new Float32Array(g*m*f),b=new Float32Array(p*m*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,U=T>2?0:-1,y=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];v.set(y,x*m*T),_.set(d,g*m*T);let E=[T,T,T,T,T,T];b.set(E,p*m*T)}let R=new re;R.setAttribute("position",new be(v,x)),R.setAttribute("uv",new be(_,g)),R.setAttribute("faceIndex",new be(b,p)),t.push(R),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gh(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A0(i,t,e){let n=new Float32Array(Ci),s=new I(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function xh(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function _h(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function R0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yo||l===Zo,h=l===_s||l===vs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new xa(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new xa(i));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function C0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function P0(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,b=v.length;_<b;_+=3){let R=v[_+0],T=v[_+1],A=v[_+2];d.push(R,T,T,A,A,R)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,b=v.length/3-1;_<b;_+=3){let R=_+0,T=_+1,A=_+2;d.push(R,T,T,A,A,R)}}else return;let g=new(ou(d)?pa:fa)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function L0(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,m){i.drawElements(r,m,o,f*l),e.update(m,r,1)}function u(f,m,x){if(x===0)return;let g,p;if(s)g=i,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,o,f*l,x),e.update(m,r,x)}function d(f,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(f[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,o,f,0,x);let p=0;for(let v=0;v<x;v++)p+=m[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function I0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function U0(i,t){return i[0]-t[0]}function D0(i,t){return Math.abs(t[1])-Math.abs(i[1])}function N0(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Pe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==m){let C=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],U=0;v===!0&&(U=1),_===!0&&(U=2),b===!0&&(U=3);let y=h.attributes.position.count*U,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let F=new Float32Array(y*E*4*m),V=new da(F,y,E,m);V.type=ai,V.needsUpdate=!0;let $=U*4;for(let D=0;D<m;D++){let O=R[D],W=T[D],q=A[D],Y=y*E*4*D;for(let Z=0;Z<O.count;Z++){let K=Z*$;v===!0&&(a.fromBufferAttribute(O,Z),F[Y+K+0]=a.x,F[Y+K+1]=a.y,F[Y+K+2]=a.z,F[Y+K+3]=0),_===!0&&(a.fromBufferAttribute(W,Z),F[Y+K+4]=a.x,F[Y+K+5]=a.y,F[Y+K+6]=a.z,F[Y+K+7]=0),b===!0&&(a.fromBufferAttribute(q,Z),F[Y+K+8]=a.x,F[Y+K+9]=a.y,F[Y+K+10]=a.z,F[Y+K+11]=q.itemSize===4?a.w:1)}}x={count:m,texture:V,size:new pt(y,E)},r.set(h,x),h.addEventListener("dispose",C)}let g=0;for(let v=0;v<d.length;v++)g+=d[v];let p=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,m=n[h.id];if(m===void 0||m.length!==f){m=[];for(let _=0;_<f;_++)m[_]=[_,0];n[h.id]=m}for(let _=0;_<f;_++){let b=m[_];b[0]=_,b[1]=d[_]}m.sort(D0);for(let _=0;_<8;_++)_<f&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(U0);let x=h.morphAttributes.position,g=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=o[_],R=b[0],T=b[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+_)!==x[R]&&h.setAttribute("morphTarget"+_,x[R]),g&&h.getAttribute("morphNormal"+_)!==g[R]&&h.setAttribute("morphNormal"+_,g[R]),s[_]=T,p+=T):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function F0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var _a=class extends ln{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:Li,h!==Li&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=ri),n===void 0&&h===ys&&(n=Pi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ie,this.minFilter=l!==void 0?l:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new ln,fu=new _a(1,1);fu.compareFunction=ru;var pu=new da,mu=new tl,gu=new ga,vh=[],yh=[],bh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vh[s];if(r===void 0&&(r=new Float32Array(s),vh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),Te(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Te(e,n)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Te(e,n)}}function W0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?fu:du;e.setTexture2D(t||r,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gu,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function ng(i){switch(i){case 5126:return O0;case 35664:return z0;case 35665:return B0;case 35666:return k0;case 35674:return H0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return $0;case 36295:return K0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(i,t){i.uniform1fv(this.addr,t)}function sg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function rg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function ag(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function ug(i,t){i.uniform2iv(this.addr,t)}function dg(i,t){i.uniform3iv(this.addr,t)}function fg(i,t){i.uniform4iv(this.addr,t)}function pg(i,t){i.uniform1uiv(this.addr,t)}function mg(i,t){i.uniform2uiv(this.addr,t)}function gg(i,t){i.uniform3uiv(this.addr,t)}function xg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||du,r[a])}function vg(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function yg(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gu,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function Mg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return bg}}var il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}},sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vo=/(\w+)(\])?(\[|\.)?/g;function Eh(i,t){i.seq.push(t),i.map[t.id]=t}function Sg(i,t,e){let n=i.name,s=n.length;for(Vo.lastIndex=0;;){let r=Vo.exec(n),a=Vo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eh(e,c===void 0?new il(o,i,t):new sl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new rl(o),Eh(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Sg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Eg=37297,wg=0;function Tg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ag(i){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(i),n;switch(t===e?n="":t===ra&&e===sa?n="LinearDisplayP3ToLinearSRGB":t===sa&&e===ra&&(n="LinearSRGBToLinearDisplayP3"),i){case Zn:case La:return[n,"LinearTransferOETF"];case Ee:case zl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Th(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tg(i.getShaderSource(t),a)}else return s}function Rg(i,t){let e=Ag(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Cg(i,t){let e;switch(t){case Il:e="Linear";break;case Ul:e="Reinhard";break;case Dl:e="OptimizedCineon";break;case cr:e="ACESFilmic";break;case Nl:e="AgX";break;case zd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Pg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ps).join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ps).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ps(i){return i!==""}function Ah(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(i){return i.replace(Dg,Fg)}var Ng=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Fg(i,t){let e=zt[t];if(e===void 0){let n=Ng.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return al(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(Og,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Vg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Fd:t="ENVMAP_BLENDING_MIX";break;case Od:t="ENVMAP_BLENDING_ADD";break}return t}function Gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Wg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bg(e),c=kg(e),h=Hg(e),u=Vg(e),d=Gg(e),f=e.isWebGL2?"":Pg(e),m=Lg(e),x=Ig(r),g=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),v.length>0&&(v+=`
`)):(p=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),v=[f,Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?zt.tonemapping_pars_fragment:"",e.toneMapping!==ci?Cg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=al(a),a=Ah(a,e),a=Rh(a,e),o=al(o),o=Ah(o,e),o=Rh(o,e),a=Ch(a),o=Ch(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=_+p+a,R=_+v+o,T=wh(s,s.VERTEX_SHADER,b),A=wh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,T),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function U(V){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(g).trim(),C=s.getShaderInfoLog(T).trim(),D=s.getShaderInfoLog(A).trim(),O=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,A);else{let q=Th(s,T,"vertex"),Y=Th(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+q+`
`+Y)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(C===""||D==="")&&(W=!1);W&&(V.diagnostics={runnable:O,programLog:$,vertexShader:{log:C,prefix:p},fragmentShader:{log:D,prefix:v}})}s.deleteShader(T),s.deleteShader(A),y=new gs(s,g),E=Ug(s,g)}let y;this.getUniforms=function(){return y===void 0&&U(this),y};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,Eg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}var Xg=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ll(t),e.set(t,n)),n}},ll=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function qg(i,t,e,n,s,r,a){let o=new ir,l=new ol,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function g(y,E,F,V,$){let C=V.fog,D=$.geometry,O=y.isMeshStandardMaterial?V.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),q=W&&W.mapping===Pa?W.image.height:null,Y=m[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=Z!==void 0?Z.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let G,J,ht,_t;if(Y){let qe=Cn[Y];G=qe.vertexShader,J=qe.fragmentShader}else G=y.vertexShader,J=y.fragmentShader,l.update(y),ht=l.getVertexShaderID(y),_t=l.getFragmentShaderID(y);let xt=i.getRenderTarget(),Ct=$.isInstancedMesh===!0,Ft=$.isBatchedMesh===!0,At=!!y.map,Kt=!!y.matcap,z=!!W,Xe=!!y.aoMap,St=!!y.lightMap,Ut=!!y.bumpMap,vt=!!y.normalMap,ge=!!y.displacementMap,Bt=!!y.emissiveMap,w=!!y.metalnessMap,M=!!y.roughnessMap,k=y.anisotropy>0,et=y.clearcoat>0,Q=y.iridescence>0,nt=y.sheen>0,yt=y.transmission>0,ut=k&&!!y.anisotropyMap,mt=et&&!!y.clearcoatMap,Tt=et&&!!y.clearcoatNormalMap,kt=et&&!!y.clearcoatRoughnessMap,j=Q&&!!y.iridescenceMap,se=Q&&!!y.iridescenceThicknessMap,qt=nt&&!!y.sheenColorMap,It=nt&&!!y.sheenRoughnessMap,Mt=!!y.specularMap,gt=!!y.specularColorMap,Ot=!!y.specularIntensityMap,ne=yt&&!!y.transmissionMap,ve=yt&&!!y.thicknessMap,Gt=!!y.gradientMap,st=!!y.alphaMap,L=y.alphaTest>0,lt=!!y.alphaHash,ct=!!y.extensions,Rt=!!D.attributes.uv1,Et=!!D.attributes.uv2,ce=!!D.attributes.uv3,he=ci;return y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(he=i.toneMapping),{isWebGL2:h,shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:J,defines:y.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ft,instancing:Ct,instancingColor:Ct&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Zn,map:At,matcap:Kt,envMap:z,envMapMode:z&&W.mapping,envMapCubeUVHeight:q,aoMap:Xe,lightMap:St,bumpMap:Ut,normalMap:vt,displacementMap:d&&ge,emissiveMap:Bt,normalMapObjectSpace:vt&&y.normalMapType===Zd,normalMapTangentSpace:vt&&y.normalMapType===nu,metalnessMap:w,roughnessMap:M,anisotropy:k,anisotropyMap:ut,clearcoat:et,clearcoatMap:mt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:kt,iridescence:Q,iridescenceMap:j,iridescenceThicknessMap:se,sheen:nt,sheenColorMap:qt,sheenRoughnessMap:It,specularMap:Mt,specularColorMap:gt,specularIntensityMap:Ot,transmission:yt,transmissionMap:ne,thicknessMap:ve,gradientMap:Gt,opaque:y.transparent===!1&&y.blending===li,alphaMap:st,alphaTest:L,alphaHash:lt,combine:y.combine,mapUv:At&&x(y.map.channel),aoMapUv:Xe&&x(y.aoMap.channel),lightMapUv:St&&x(y.lightMap.channel),bumpMapUv:Ut&&x(y.bumpMap.channel),normalMapUv:vt&&x(y.normalMap.channel),displacementMapUv:ge&&x(y.displacementMap.channel),emissiveMapUv:Bt&&x(y.emissiveMap.channel),metalnessMapUv:w&&x(y.metalnessMap.channel),roughnessMapUv:M&&x(y.roughnessMap.channel),anisotropyMapUv:ut&&x(y.anisotropyMap.channel),clearcoatMapUv:mt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(y.sheenRoughnessMap.channel),specularMapUv:Mt&&x(y.specularMap.channel),specularColorMapUv:gt&&x(y.specularColorMap.channel),specularIntensityMapUv:Ot&&x(y.specularIntensityMap.channel),transmissionMapUv:ne&&x(y.transmissionMap.channel),thicknessMapUv:ve&&x(y.thicknessMap.channel),alphaMapUv:st&&x(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||k),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Et,vertexUv3s:ce,pointsUvs:$.isPoints===!0&&!!D.attributes.uv&&(At||st),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:$.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:it,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,useLegacyLights:i._useLegacyLights,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pn,flipSided:y.side===ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ct&&y.extensions.derivatives===!0,extensionFragDepth:ct&&y.extensions.fragDepth===!0,extensionDrawBuffers:ct&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)E.push(F),E.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(v(E,y),_(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function v(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function _(y,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function b(y){let E=m[y.type],F;if(E){let V=Cn[E];F=fi.clone(V.uniforms)}else F=y.uniforms;return F}function R(y,E){let F;for(let V=0,$=c.length;V<$;V++){let C=c[V];if(C.cacheKey===E){F=C,++F.usedTimes;break}}return F===void 0&&(F=new Wg(i,E,y,r),c.push(F)),F}function T(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:U}}function Yg(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ih(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Zg),n.length>1&&n.sort(d||Lh),s.length>1&&s.sort(d||Lh)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $g(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ih,i.set(n,[a])):s>=r.length?(a=new Ih,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new tt};break;case"SpotLight":e={position:new I,direction:new I,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jg=0;function Qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i,t){let e=new Kg,n=Jg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Jt,o=new Jt;function l(h,u){let d=0,f=0,m=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let x=0,g=0,p=0,v=0,_=0,b=0,R=0,T=0,A=0,U=0,y=0;h.sort(Qg);let E=u===!0?Math.PI:1;for(let V=0,$=h.length;V<$;V++){let C=h[V],D=C.color,O=C.intensity,W=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=D.r*O*E,f+=D.g*O*E,m+=D.b*O*E;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(C.sh.coefficients[Y],O);y++}else if(C.isDirectionalLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){let Z=C.shadow,K=n.get(C);K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,s.directionalShadow[x]=K,s.directionalShadowMap[x]=q,s.directionalShadowMatrix[x]=C.shadow.matrix,b++}s.directional[x]=Y,x++}else if(C.isSpotLight){let Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(D).multiplyScalar(O*E),Y.distance=W,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,s.spot[p]=Y;let Z=C.shadow;if(C.map&&(s.spotLightMap[A]=C.map,A++,Z.updateMatrices(C),C.castShadow&&U++),s.spotLightMatrix[p]=Z.matrix,C.castShadow){let K=n.get(C);K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,s.spotShadow[p]=K,s.spotShadowMap[p]=q,T++}p++}else if(C.isRectAreaLight){let Y=e.get(C);Y.color.copy(D).multiplyScalar(O),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),s.rectArea[v]=Y,v++}else if(C.isPointLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity*E),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let Z=C.shadow,K=n.get(C);K.shadowBias=Z.bias,K.shadowNormalBias=Z.normalBias,K.shadowRadius=Z.radius,K.shadowMapSize=Z.mapSize,K.shadowCameraNear=Z.camera.near,K.shadowCameraFar=Z.camera.far,s.pointShadow[g]=K,s.pointShadowMap[g]=q,s.pointShadowMatrix[g]=C.shadow.matrix,R++}s.point[g]=Y,g++}else if(C.isHemisphereLight){let Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(O*E),Y.groundColor.copy(C.groundColor).multiplyScalar(O*E),s.hemi[_]=Y,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=rt.LTC_FLOAT_1,s.rectAreaLTC2=rt.LTC_FLOAT_2):(s.rectAreaLTC1=rt.LTC_HALF_1,s.rectAreaLTC2=rt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=rt.LTC_FLOAT_1,s.rectAreaLTC2=rt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=rt.LTC_HALF_1,s.rectAreaLTC2=rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=m;let F=s.hash;(F.directionalLength!==x||F.pointLength!==g||F.spotLength!==p||F.rectAreaLength!==v||F.hemiLength!==_||F.numDirectionalShadows!==b||F.numPointShadows!==R||F.numSpotShadows!==T||F.numSpotMaps!==A||F.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+A-U,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=y,F.directionalLength=x,F.pointLength=g,F.spotLength=p,F.rectAreaLength=v,F.hemiLength=_,F.numDirectionalShadows=b,F.numPointShadows=R,F.numSpotShadows=T,F.numSpotMaps=A,F.numLightProbes=y,s.version=jg++)}function c(h,u){let d=0,f=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let b=h[v];if(b.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(b.isSpotLight){let R=s.spot[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let R=s.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:l,setupView:c,state:s}}function Uh(i,t){let e=new tx(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ex(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Uh(i,t),e.set(r,[l])):a>=o.length?(l=new Uh(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Di=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function sx(i,t,e){let n=new sr,s=new pt,r=new pt,a=new Pe,o=new Di({depthPacking:hr}),l=new cl,c={},h=e.maxTextureSize,u={[ui]:ke,[ke]:ui,[Pn]:Pn},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new re;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(T,A,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ln),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let $=p!==Wn&&this.type===Wn,C=p===Wn&&this.type!==Wn;for(let D=0,O=T.length;D<O;D++){let W=T[D],q=W.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Y=q.getFrameExtents();if(s.multiply(Y),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,q.mapSize.y=r.y)),q.map===null||$===!0||C===!0){let K=this.type!==Wn?{minFilter:Ie,magFilter:Ie}:{};q.map!==null&&q.map.dispose(),q.map=new Ue(s.x,s.y,K),q.map.texture.name=W.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let Z=q.getViewportCount();for(let K=0;K<Z;K++){let it=q.getViewport(K);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),V.viewport(a),q.updateMatrices(W,K),n=q.getFrustum(),b(A,U,q.camera,W,this.type)}q.isPointLightShadow!==!0&&this.type===Wn&&v(q,U),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,E,F)};function v(T,A){let U=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ue(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,U,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,U,f,x,null)}function _(T,A,U,y){let E=null,F=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)E=F;else if(E=U.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=E.uuid,$=A.uuid,C=c[V];C===void 0&&(C={},c[V]=C);let D=C[$];D===void 0&&(D=E.clone(),C[$]=D,A.addEventListener("dispose",R)),E=D}if(E.visible=A.visible,E.wireframe=A.wireframe,y===Wn?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let V=i.properties.get(E);V.light=U}return E}function b(T,A,U,y,E){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let $=t.update(T),C=T.material;if(Array.isArray(C)){let D=$.groups;for(let O=0,W=D.length;O<W;O++){let q=D[O],Y=C[q.materialIndex];if(Y&&Y.visible){let Z=_(T,Y,y,E);T.onBeforeShadow(i,T,A,U,$,Z,q),i.renderBufferDirect(U,null,$,Z,T,q),T.onAfterShadow(i,T,A,U,$,Z,q)}}}else if(C.visible){let D=_(T,C,y,E);T.onBeforeShadow(i,T,A,U,$,D,null),i.renderBufferDirect(U,null,$,D,T,null),T.onAfterShadow(i,T,A,U,$,D,null)}}let V=T.children;for(let $=0,C=V.length;$<C;$++)b(V[$],A,U,y,E)}function R(T){T.target.removeEventListener("dispose",R);for(let U in c){let y=c[U],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function rx(i,t,e){let n=e.isWebGL2;function s(){let L=!1,lt=new Pe,ct=null,Rt=new Pe(0,0,0,0);return{setMask:function(Et){ct!==Et&&!L&&(i.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){L=Et},setClear:function(Et,ce,he,Ae,qe){qe===!0&&(Et*=Ae,ce*=Ae,he*=Ae),lt.set(Et,ce,he,Ae),Rt.equals(lt)===!1&&(i.clearColor(Et,ce,he,Ae),Rt.copy(lt))},reset:function(){L=!1,ct=null,Rt.set(-1,0,0,0)}}}function r(){let L=!1,lt=null,ct=null,Rt=null;return{setTest:function(Et){Et?Ft(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Et){lt!==Et&&!L&&(i.depthMask(Et),lt=Et)},setFunc:function(Et){if(ct!==Et){switch(Et){case Pd:i.depthFunc(i.NEVER);break;case Ld:i.depthFunc(i.ALWAYS);break;case Id:i.depthFunc(i.LESS);break;case ta:i.depthFunc(i.LEQUAL);break;case Ud:i.depthFunc(i.EQUAL);break;case Dd:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Et}},setLocked:function(Et){L=Et},setClear:function(Et){Rt!==Et&&(i.clearDepth(Et),Rt=Et)},reset:function(){L=!1,lt=null,ct=null,Rt=null}}}function a(){let L=!1,lt=null,ct=null,Rt=null,Et=null,ce=null,he=null,Ae=null,qe=null;return{setTest:function(ue){L||(ue?Ft(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!L&&(i.stencilMask(ue),lt=ue)},setFunc:function(ue,Ye,An){(ct!==ue||Rt!==Ye||Et!==An)&&(i.stencilFunc(ue,Ye,An),ct=ue,Rt=Ye,Et=An)},setOp:function(ue,Ye,An){(ce!==ue||he!==Ye||Ae!==An)&&(i.stencilOp(ue,Ye,An),ce=ue,he=Ye,Ae=An)},setLocked:function(ue){L=ue},setClear:function(ue){qe!==ue&&(i.clearStencil(ue),qe=ue)},reset:function(){L=!1,lt=null,ct=null,Rt=null,Et=null,ce=null,he=null,Ae=null,qe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,b=null,R=null,T=null,A=null,U=null,y=new tt(0,0,0),E=0,F=!1,V=null,$=null,C=null,D=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Y=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=Y>=1):Z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=Y>=2);let K=null,it={},G=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ht=new Pe().fromArray(G),_t=new Pe().fromArray(J);function xt(L,lt,ct,Rt){let Et=new Uint8Array(4),ce=i.createTexture();i.bindTexture(L,ce),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<ct;he++)n&&(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)?i.texImage3D(lt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(lt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ce}let Ct={};Ct[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ct[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ft(i.DEPTH_TEST),l.setFunc(ta),Bt(!1),w(pc),Ft(i.CULL_FACE),vt(Ln);function Ft(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function At(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Kt(L,lt){return f[L]!==lt?(i.bindFramebuffer(L,lt),f[L]=lt,n&&(L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=lt),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=lt)),!0):!1}function z(L,lt){let ct=x,Rt=!1;if(L)if(ct=m.get(lt),ct===void 0&&(ct=[],m.set(lt,ct)),L.isWebGLMultipleRenderTargets){let Et=L.texture;if(ct.length!==Et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,he=Et.length;ce<he;ce++)ct[ce]=i.COLOR_ATTACHMENT0+ce;ct.length=Et.length,Rt=!0}}else ct[0]!==i.COLOR_ATTACHMENT0&&(ct[0]=i.COLOR_ATTACHMENT0,Rt=!0);else ct[0]!==i.BACK&&(ct[0]=i.BACK,Rt=!0);Rt&&(e.isWebGL2?i.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function Xe(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let St={[Ri]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};if(n)St[xc]=i.MIN,St[_c]=i.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(St[xc]=L.MIN_EXT,St[_c]=L.MAX_EXT)}let Ut={[xd]:i.ZERO,[_d]:i.ONE,[vd]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(L,lt,ct,Rt,Et,ce,he,Ae,qe,ue){if(L===Ln){p===!0&&(At(i.BLEND),p=!1);return}if(p===!1&&(Ft(i.BLEND),p=!0),L!==pd){if(L!==v||ue!==F){if((_!==Ri||T!==Ri)&&(i.blendEquation(i.FUNC_ADD),_=Ri,T=Ri),ue)switch(L){case li:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,R=null,A=null,U=null,y.set(0,0,0),E=0,v=L,F=ue}return}Et=Et||lt,ce=ce||ct,he=he||Rt,(lt!==_||Et!==T)&&(i.blendEquationSeparate(St[lt],St[Et]),_=lt,T=Et),(ct!==b||Rt!==R||ce!==A||he!==U)&&(i.blendFuncSeparate(Ut[ct],Ut[Rt],Ut[ce],Ut[he]),b=ct,R=Rt,A=ce,U=he),(Ae.equals(y)===!1||qe!==E)&&(i.blendColor(Ae.r,Ae.g,Ae.b,qe),y.copy(Ae),E=qe),v=L,F=!1}function ge(L,lt){L.side===Pn?At(i.CULL_FACE):Ft(i.CULL_FACE);let ct=L.side===ke;lt&&(ct=!ct),Bt(ct),L.blending===li&&L.transparent===!1?vt(Ln):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let Rt=L.stencilWrite;c.setTest(Rt),Rt&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),k(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(L){V!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),V=L)}function w(L){L!==dd?(Ft(i.CULL_FACE),L!==$&&(L===pc?i.cullFace(i.BACK):L===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),$=L}function M(L){L!==C&&(q&&i.lineWidth(L),C=L)}function k(L,lt,ct){L?(Ft(i.POLYGON_OFFSET_FILL),(D!==lt||O!==ct)&&(i.polygonOffset(lt,ct),D=lt,O=ct)):At(i.POLYGON_OFFSET_FILL)}function et(L){L?Ft(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Q(L){L===void 0&&(L=i.TEXTURE0+W-1),K!==L&&(i.activeTexture(L),K=L)}function nt(L,lt,ct){ct===void 0&&(K===null?ct=i.TEXTURE0+W-1:ct=K);let Rt=it[ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},it[ct]=Rt),(Rt.type!==L||Rt.texture!==lt)&&(K!==ct&&(i.activeTexture(ct),K=ct),i.bindTexture(L,lt||Ct[L]),Rt.type=L,Rt.texture=lt)}function yt(){let L=it[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ot(L){ht.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ht.copy(L))}function ne(L){_t.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function ve(L,lt){let ct=u.get(lt);ct===void 0&&(ct=new WeakMap,u.set(lt,ct));let Rt=ct.get(L);Rt===void 0&&(Rt=i.getUniformBlockIndex(lt,L.name),ct.set(L,Rt))}function Gt(L,lt){let Rt=u.get(lt).get(L);h.get(lt)!==Rt&&(i.uniformBlockBinding(lt,Rt,L.__bindingPointIndex),h.set(lt,Rt))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,it={},f={},m=new WeakMap,x=[],g=null,p=!1,v=null,_=null,b=null,R=null,T=null,A=null,U=null,y=new tt(0,0,0),E=0,F=!1,V=null,$=null,C=null,D=null,O=null,ht.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ft,disable:At,bindFramebuffer:Kt,drawBuffers:z,useProgram:Xe,setBlending:vt,setMaterial:ge,setFlipSided:Bt,setCullFace:w,setLineWidth:M,setPolygonOffset:k,setScissorTest:et,activeTexture:Q,bindTexture:nt,unbindTexture:yt,compressedTexImage2D:ut,compressedTexImage3D:mt,texImage2D:Mt,texImage3D:gt,updateUBOMapping:ve,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:It,texSubImage2D:Tt,texSubImage3D:kt,compressedTexSubImage2D:j,compressedTexSubImage3D:se,scissor:Ot,viewport:ne,reset:st}}function ax(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return f?new OffscreenCanvas(w,M):ca("canvas")}function x(w,M,k,et){let Q=1;if((w.width>et||w.height>et)&&(Q=et/Math.max(w.width,w.height)),Q<1||M===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let nt=M?la:Math.floor,yt=nt(Q*w.width),ut=nt(Q*w.height);u===void 0&&(u=m(yt,ut));let mt=k?m(yt,ut):u;return mt.width=yt,mt.height=ut,mt.getContext("2d").drawImage(w,0,0,yt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+yt+"x"+ut+")."),mt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function g(w){return jo(w.width)&&jo(w.height)}function p(w){return o?!1:w.wrapS!==on||w.wrapT!==on||w.minFilter!==Ie&&w.minFilter!==je}function v(w,M){return w.generateMipmaps&&M&&w.minFilter!==Ie&&w.minFilter!==je}function _(w){i.generateMipmap(w)}function b(w,M,k,et,Q=!1){if(o===!1)return M;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=M;if(M===i.RED&&(k===i.FLOAT&&(nt=i.R32F),k===i.HALF_FLOAT&&(nt=i.R16F),k===i.UNSIGNED_BYTE&&(nt=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(nt=i.R8UI),k===i.UNSIGNED_SHORT&&(nt=i.R16UI),k===i.UNSIGNED_INT&&(nt=i.R32UI),k===i.BYTE&&(nt=i.R8I),k===i.SHORT&&(nt=i.R16I),k===i.INT&&(nt=i.R32I)),M===i.RG&&(k===i.FLOAT&&(nt=i.RG32F),k===i.HALF_FLOAT&&(nt=i.RG16F),k===i.UNSIGNED_BYTE&&(nt=i.RG8)),M===i.RGBA){let yt=Q?ia:te.getTransfer(et);k===i.FLOAT&&(nt=i.RGBA32F),k===i.HALF_FLOAT&&(nt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(nt=yt===oe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function R(w,M,k){return v(w,k)===!0||w.isFramebufferTexture&&w.minFilter!==Ie&&w.minFilter!==je?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function T(w){return w===Ie||w===vc||w===po?i.NEAREST:i.LINEAR}function A(w){let M=w.target;M.removeEventListener("dispose",A),y(M),M.isVideoTexture&&h.delete(M)}function U(w){let M=w.target;M.removeEventListener("dispose",U),F(M)}function y(w){let M=n.get(w);if(M.__webglInit===void 0)return;let k=w.source,et=d.get(k);if(et){let Q=et[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(w),Object.keys(et).length===0&&d.delete(k)}n.remove(w)}function E(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let k=w.source,et=d.get(k);delete et[M.__cacheKey],a.memory.textures--}function F(w){let M=w.texture,k=n.get(w),et=n.get(M);if(et.__webglTexture!==void 0&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(k.__webglFramebuffer[Q]))for(let nt=0;nt<k.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(k.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(k.__webglFramebuffer[Q]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[Q])}else{if(Array.isArray(k.__webglFramebuffer))for(let Q=0;Q<k.__webglFramebuffer.length;Q++)i.deleteFramebuffer(k.__webglFramebuffer[Q]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Q=0;Q<k.__webglColorRenderbuffer.length;Q++)k.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[Q]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let Q=0,nt=M.length;Q<nt;Q++){let yt=n.get(M[Q]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(M[Q])}n.remove(M),n.remove(w)}let V=0;function $(){V=0}function C(){let w=V;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function D(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function O(w,M){let k=n.get(w);if(w.isVideoTexture&&ge(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let et=w.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,w,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function W(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ht(k,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function q(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ht(k,w,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Y(w,M){let k=n.get(w);if(w.version>0&&k.__version!==w.version){_t(k,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let Z={[$o]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},K={[Ie]:i.NEAREST,[vc]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Bd]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},it={[$d]:i.NEVER,[ef]:i.ALWAYS,[Kd]:i.LESS,[ru]:i.LEQUAL,[Jd]:i.EQUAL,[tf]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function G(w,M,k){if(k?(i.texParameteri(w,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Z[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,K[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,K[M.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==on||M.wrapT!==on)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,T(M.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,T(M.minFilter)),M.minFilter!==Ie&&M.minFilter!==je&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let et=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===Ie||M.minFilter!==po&&M.minFilter!==er||M.type===ai&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===Je&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(w,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function J(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));let et=M.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let nt=D(M);if(nt!==w.__cacheKey){Q[nt]===void 0&&(Q[nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[nt].usedTimes++;let yt=Q[w.__cacheKey];yt!==void 0&&(Q[w.__cacheKey].usedTimes--,yt.usedTimes===0&&E(M)),w.__cacheKey=nt,w.__webglTexture=Q[nt].texture}return k}function ht(w,M,k){let et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=i.TEXTURE_3D);let Q=J(w,M),nt=M.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+k);let yt=n.get(nt);if(nt.version!==yt.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let ut=te.getPrimaries(te.workingColorSpace),mt=M.colorSpace===mn?null:te.getPrimaries(M.colorSpace),Tt=M.colorSpace===mn||ut===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let kt=p(M)&&g(M.image)===!1,j=x(M.image,kt,!1,s.maxTextureSize);j=Bt(M,j);let se=g(j)||o,qt=r.convert(M.format,M.colorSpace),It=r.convert(M.type),Mt=b(M.internalFormat,qt,It,M.colorSpace,M.isVideoTexture);G(et,M,se);let gt,Ot=M.mipmaps,ne=o&&M.isVideoTexture!==!0&&Mt!==tu,ve=yt.__version===void 0||Q===!0,Gt=R(M,j,se);if(M.isDepthTexture)Mt=i.DEPTH_COMPONENT,o?M.type===ai?Mt=i.DEPTH_COMPONENT32F:M.type===ri?Mt=i.DEPTH_COMPONENT24:M.type===Pi?Mt=i.DEPTH24_STENCIL8:Mt=i.DEPTH_COMPONENT16:M.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Li&&Mt===i.DEPTH_COMPONENT&&M.type!==Fl&&M.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ri,It=r.convert(M.type)),M.format===ys&&Mt===i.DEPTH_COMPONENT&&(Mt=i.DEPTH_STENCIL,M.type!==Pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Pi,It=r.convert(M.type))),ve&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Mt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,Mt,j.width,j.height,0,qt,It,null));else if(M.isDataTexture)if(Ot.length>0&&se){ne&&ve&&e.texStorage2D(i.TEXTURE_2D,Gt,Mt,Ot[0].width,Ot[0].height);for(let st=0,L=Ot.length;st<L;st++)gt=Ot[st],ne?e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,qt,It,gt.data):e.texImage2D(i.TEXTURE_2D,st,Mt,gt.width,gt.height,0,qt,It,gt.data);M.generateMipmaps=!1}else ne?(ve&&e.texStorage2D(i.TEXTURE_2D,Gt,Mt,j.width,j.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,qt,It,j.data)):e.texImage2D(i.TEXTURE_2D,0,Mt,j.width,j.height,0,qt,It,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ne&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Mt,Ot[0].width,Ot[0].height,j.depth);for(let st=0,L=Ot.length;st<L;st++)gt=Ot[st],M.format!==Mn?qt!==null?ne?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,j.depth,qt,gt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Mt,gt.width,gt.height,j.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,j.depth,qt,It,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Mt,gt.width,gt.height,j.depth,0,qt,It,gt.data)}else{ne&&ve&&e.texStorage2D(i.TEXTURE_2D,Gt,Mt,Ot[0].width,Ot[0].height);for(let st=0,L=Ot.length;st<L;st++)gt=Ot[st],M.format!==Mn?qt!==null?ne?e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,qt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Mt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt.width,gt.height,qt,It,gt.data):e.texImage2D(i.TEXTURE_2D,st,Mt,gt.width,gt.height,0,qt,It,gt.data)}else if(M.isDataArrayTexture)ne?(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Mt,j.width,j.height,j.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,qt,It,j.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,j.width,j.height,j.depth,0,qt,It,j.data);else if(M.isData3DTexture)ne?(ve&&e.texStorage3D(i.TEXTURE_3D,Gt,Mt,j.width,j.height,j.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,qt,It,j.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,j.width,j.height,j.depth,0,qt,It,j.data);else if(M.isFramebufferTexture){if(ve)if(ne)e.texStorage2D(i.TEXTURE_2D,Gt,Mt,j.width,j.height);else{let st=j.width,L=j.height;for(let lt=0;lt<Gt;lt++)e.texImage2D(i.TEXTURE_2D,lt,Mt,st,L,0,qt,It,null),st>>=1,L>>=1}}else if(Ot.length>0&&se){ne&&ve&&e.texStorage2D(i.TEXTURE_2D,Gt,Mt,Ot[0].width,Ot[0].height);for(let st=0,L=Ot.length;st<L;st++)gt=Ot[st],ne?e.texSubImage2D(i.TEXTURE_2D,st,0,0,qt,It,gt):e.texImage2D(i.TEXTURE_2D,st,Mt,qt,It,gt);M.generateMipmaps=!1}else ne?(ve&&e.texStorage2D(i.TEXTURE_2D,Gt,Mt,j.width,j.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,It,j)):e.texImage2D(i.TEXTURE_2D,0,Mt,qt,It,j);v(M,se)&&_(et),yt.__version=nt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function _t(w,M,k){if(M.image.length!==6)return;let et=J(w,M),Q=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let nt=n.get(Q);if(Q.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+k);let yt=te.getPrimaries(te.workingColorSpace),ut=M.colorSpace===mn?null:te.getPrimaries(M.colorSpace),mt=M.colorSpace===mn||yt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,kt=M.image[0]&&M.image[0].isDataTexture,j=[];for(let st=0;st<6;st++)!Tt&&!kt?j[st]=x(M.image[st],!1,!0,s.maxCubemapSize):j[st]=kt?M.image[st].image:M.image[st],j[st]=Bt(M,j[st]);let se=j[0],qt=g(se)||o,It=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),gt=b(M.internalFormat,It,Mt,M.colorSpace),Ot=o&&M.isVideoTexture!==!0,ne=nt.__version===void 0||et===!0,ve=R(M,se,qt);G(i.TEXTURE_CUBE_MAP,M,qt);let Gt;if(Tt){Ot&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,gt,se.width,se.height);for(let st=0;st<6;st++){Gt=j[st].mipmaps;for(let L=0;L<Gt.length;L++){let lt=Gt[L];M.format!==Mn?It!==null?Ot?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,0,0,lt.width,lt.height,It,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,0,0,lt.width,lt.height,It,Mt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L,gt,lt.width,lt.height,0,It,Mt,lt.data)}}}else{Gt=M.mipmaps,Ot&&ne&&(Gt.length>0&&ve++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,gt,j[0].width,j[0].height));for(let st=0;st<6;st++)if(kt){Ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,j[st].width,j[st].height,It,Mt,j[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,gt,j[st].width,j[st].height,0,It,Mt,j[st].data);for(let L=0;L<Gt.length;L++){let ct=Gt[L].image[st].image;Ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,0,0,ct.width,ct.height,It,Mt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,gt,ct.width,ct.height,0,It,Mt,ct.data)}}else{Ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,It,Mt,j[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,gt,It,Mt,j[st]);for(let L=0;L<Gt.length;L++){let lt=Gt[L];Ot?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,0,0,It,Mt,lt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,L+1,gt,It,Mt,lt.image[st])}}}v(M,qt)&&_(i.TEXTURE_CUBE_MAP),nt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function xt(w,M,k,et,Q,nt){let yt=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),mt=b(k.internalFormat,yt,ut,k.colorSpace);if(!n.get(M).__hasExternalTextures){let kt=Math.max(1,M.width>>nt),j=Math.max(1,M.height>>nt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,nt,mt,kt,j,M.depth,0,yt,ut,null):e.texImage2D(Q,nt,mt,kt,j,0,yt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),vt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,n.get(k).__webglTexture,0,Ut(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,n.get(k).__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer&&!M.stencilBuffer){let et=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(k||vt(M)){let Q=M.depthTexture;Q&&Q.isDepthTexture&&(Q.type===ai?et=i.DEPTH_COMPONENT32F:Q.type===ri&&(et=i.DEPTH_COMPONENT24));let nt=Ut(M);vt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,et,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,et,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,et,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(M.depthBuffer&&M.stencilBuffer){let et=Ut(M);k&&vt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,M.width,M.height):vt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{let et=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Q=0;Q<et.length;Q++){let nt=et[Q],yt=r.convert(nt.format,nt.colorSpace),ut=r.convert(nt.type),mt=b(nt.internalFormat,yt,ut,nt.colorSpace),Tt=Ut(M);k&&vt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,mt,M.width,M.height):vt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let et=n.get(M.depthTexture).__webglTexture,Q=Ut(M);if(M.depthTexture.format===Li)vt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(M.depthTexture.format===ys)vt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function At(w){let M=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ft(M.__webglFramebuffer,w)}else if(k){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]=i.createRenderbuffer(),Ct(M.__webglDepthbuffer[et],w,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),Ct(M.__webglDepthbuffer,w,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(w,M,k){let et=n.get(w);M!==void 0&&xt(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&At(w)}function z(w){let M=w.texture,k=n.get(w),et=n.get(M);w.addEventListener("dispose",U),w.isWebGLMultipleRenderTargets!==!0&&(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=M.version,a.memory.textures++);let Q=w.isWebGLCubeRenderTarget===!0,nt=w.isWebGLMultipleRenderTargets===!0,yt=g(w)||o;if(Q){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let mt=0;mt<M.mipmaps.length;mt++)k.__webglFramebuffer[ut][mt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(nt)if(s.drawBuffers){let ut=w.texture;for(let mt=0,Tt=ut.length;mt<Tt;mt++){let kt=n.get(ut[mt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&vt(w)===!1){let ut=nt?M:[M];k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){let Tt=ut[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);let kt=r.convert(Tt.format,Tt.colorSpace),j=r.convert(Tt.type),se=b(Tt.internalFormat,kt,j,Tt.colorSpace,w.isXRRenderTarget===!0),qt=Ut(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),G(i.TEXTURE_CUBE_MAP,M,yt);for(let ut=0;ut<6;ut++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)xt(k.__webglFramebuffer[ut][mt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,mt);else xt(k.__webglFramebuffer[ut],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);v(M,yt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){let ut=w.texture;for(let mt=0,Tt=ut.length;mt<Tt;mt++){let kt=ut[mt],j=n.get(kt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),G(i.TEXTURE_2D,kt,yt),xt(k.__webglFramebuffer,w,kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),v(kt,yt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,et.__webglTexture),G(ut,M,yt),o&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)xt(k.__webglFramebuffer[mt],w,M,i.COLOR_ATTACHMENT0,ut,mt);else xt(k.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,ut,0);v(M,yt)&&_(ut),e.unbindTexture()}w.depthBuffer&&At(w)}function Xe(w){let M=g(w)||o,k=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let et=0,Q=k.length;et<Q;et++){let nt=k[et];if(v(nt,M)){let yt=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ut=n.get(nt).__webglTexture;e.bindTexture(yt,ut),_(yt),e.unbindTexture()}}}function St(w){if(o&&w.samples>0&&vt(w)===!1){let M=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],k=w.width,et=w.height,Q=i.COLOR_BUFFER_BIT,nt=[],yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(w),mt=w.isWebGLMultipleRenderTargets===!0;if(mt)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){nt.push(i.COLOR_ATTACHMENT0+Tt),w.depthBuffer&&nt.push(yt);let kt=ut.__ignoreDepthValues!==void 0?ut.__ignoreDepthValues:!1;if(kt===!1&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),mt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]),kt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[yt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[yt])),mt){let j=n.get(M[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,Q,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[Tt]);let kt=n.get(M[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}}function Ut(w){return Math.min(s.maxSamples,w.samples)}function vt(w){let M=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Bt(w,M){let k=w.colorSpace,et=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Jo||k!==Zn&&k!==mn&&(te.getTransfer(k)===oe?o===!1?t.has("EXT_sRGB")===!0&&et===Mn?(w.format=Jo,w.minFilter=je,w.generateMipmaps=!1):M=ha.sRGBToLinear(M):(et!==Mn||Q!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}this.allocateTextureUnit=C,this.resetTextureUnits=$,this.setTexture2D=O,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=Y,this.rebindTextures=Kt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=vt}function ox(i,t,e){let n=e.isWebGL2;function s(r,a=mn){let o,l=te.getTransfer(a);if(r===hi)return i.UNSIGNED_BYTE;if(r===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Kh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===kd)return i.BYTE;if(r===Hd)return i.SHORT;if(r===Fl)return i.UNSIGNED_SHORT;if(r===Zh)return i.INT;if(r===ri)return i.UNSIGNED_INT;if(r===ai)return i.FLOAT;if(r===Je)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Vd)return i.ALPHA;if(r===Mn)return i.RGBA;if(r===Gd)return i.LUMINANCE;if(r===Wd)return i.LUMINANCE_ALPHA;if(r===Li)return i.DEPTH_COMPONENT;if(r===ys)return i.DEPTH_STENCIL;if(r===Jo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Ol)return i.RED;if(r===Jh)return i.RED_INTEGER;if(r===Xd)return i.RG;if(r===jh)return i.RG_INTEGER;if(r===Qh)return i.RGBA_INTEGER;if(r===mo||r===go||r===xo||r===_o)if(l===oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===mo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===mo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===go)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_o)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yc||r===bc||r===Mc||r===Sc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===yc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ec||r===wc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ec)return l===oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===wc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tc||r===Ac||r===Rc||r===Cc||r===Pc||r===Lc||r===Ic||r===Uc||r===Dc||r===Nc||r===Fc||r===Oc||r===zc||r===Bc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Tc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ac)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ic)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Oc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bc)return l===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vo||r===kc||r===Hc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===vo)return l===oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===qd||r===Vc||r===Gc||r===Wc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===vo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Vc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Pi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var hl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oi=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ul=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=e.getContextAttributes(),g=null,p=null,v=[],_=[],b=new pt,R=null,T=new Ke;T.layers.enable(1),T.viewport=new Pe;let A=new Ke;A.layers.enable(2),A.viewport=new Pe;let U=[T,A],y=new hl;y.layers.enable(1),y.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=v[G];return J===void 0&&(J=new tr,v[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=v[G];return J===void 0&&(J=new tr,v[G]=J),J.getGripSpace()},this.getHand=function(G){let J=v[G];return J===void 0&&(J=new tr,v[G]=J),J.getHandSpace()};function V(G){let J=_.indexOf(G.inputSource);if(J===-1)return;let ht=v[J];ht!==void 0&&(ht.update(G.inputSource,G.frame,c||a),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",C);for(let G=0;G<v.length;G++){let J=_[G];J!==null&&(_[G]=null,v[G].disconnect(J))}E=null,F=null,t.setRenderTarget(g),f=null,d=null,u=null,s=null,p=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let J={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ue(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let J=null,ht=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=x.stencil?ys:Li,ht=x.stencil?Pi:ri);let xt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Ue(d.textureWidth,d.textureHeight,{format:Mn,type:hi,depthTexture:new _a(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Ct=t.properties.get(p);Ct.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(G){for(let J=0;J<G.removed.length;J++){let ht=G.removed[J],_t=_.indexOf(ht);_t>=0&&(_[_t]=null,v[_t].disconnect(ht))}for(let J=0;J<G.added.length;J++){let ht=G.added[J],_t=_.indexOf(ht);if(_t===-1){for(let Ct=0;Ct<v.length;Ct++)if(Ct>=_.length){_.push(ht),_t=Ct;break}else if(_[Ct]===null){_[Ct]=ht,_t=Ct;break}if(_t===-1)break}let xt=v[_t];xt&&xt.connect(ht)}}let D=new I,O=new I;function W(G,J,ht){D.setFromMatrixPosition(J.matrixWorld),O.setFromMatrixPosition(ht.matrixWorld);let _t=D.distanceTo(O),xt=J.projectionMatrix.elements,Ct=ht.projectionMatrix.elements,Ft=xt[14]/(xt[10]-1),At=xt[14]/(xt[10]+1),Kt=(xt[9]+1)/xt[5],z=(xt[9]-1)/xt[5],Xe=(xt[8]-1)/xt[0],St=(Ct[8]+1)/Ct[0],Ut=Ft*Xe,vt=Ft*St,ge=_t/(-Xe+St),Bt=ge*-Xe;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Bt),G.translateZ(ge),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let w=Ft+ge,M=At+ge,k=Ut-Bt,et=vt+(_t-Bt),Q=Kt*At/M*w,nt=z*At/M*w;G.projectionMatrix.makePerspective(k,et,Q,nt,w,M),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function q(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;y.near=A.near=T.near=G.near,y.far=A.far=T.far=G.far,(E!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,F=y.far);let J=G.parent,ht=y.cameras;q(y,J);for(let _t=0;_t<ht.length;_t++)q(ht[_t],J);ht.length===2?W(y,T,A):y.projectionMatrix.copy(T.projectionMatrix),Y(G,y,J)};function Y(G,J,ht){ht===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=nr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let Z=null;function K(G,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let _t=!1;ht.length!==y.cameras.length&&(y.cameras.length=0,_t=!0);for(let xt=0;xt<ht.length;xt++){let Ct=ht[xt],Ft=null;if(f!==null)Ft=f.getViewport(Ct);else{let Kt=u.getViewSubImage(d,Ct);Ft=Kt.viewport,xt===0&&(t.setRenderTargetTextures(p,Kt.colorTexture,d.ignoreDepthValues?void 0:Kt.depthStencilTexture),t.setRenderTarget(p))}let At=U[xt];At===void 0&&(At=new Ke,At.layers.enable(xt),At.viewport=new Pe,U[xt]=At),At.matrix.fromArray(Ct.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Ct.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),xt===0&&(y.matrix.copy(At.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),_t===!0&&y.cameras.push(At)}}for(let ht=0;ht<v.length;ht++){let _t=_[ht],xt=v[ht];_t!==null&&xt!==void 0&&xt.update(_t,J,c||a)}Z&&Z(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let it=new uu;it.setAnimationLoop(K),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}};function cx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,hu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let b=_.program;n.uniformBlockBinding(v,b)}function c(v,_){let b=s[v.id];b===void 0&&(m(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",g));let R=_.program;n.updateUBOMapping(v,R);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let _=u();v.__bindingPointIndex=_;let b=i.createBuffer(),R=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],b=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=b.length;T<A;T++){let U=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=U.length;y<E;y++){let F=U[y];if(f(F,T,y,R)===!0){let V=F.__offset,$=Array.isArray(F.value)?F.value:[F.value],C=0;for(let D=0;D<$.length;D++){let O=$[D],W=x(O);typeof O=="number"||typeof O=="boolean"?(F.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,V+C,F.__data)):O.isMatrix3?(F.__data[0]=O.elements[0],F.__data[1]=O.elements[1],F.__data[2]=O.elements[2],F.__data[3]=0,F.__data[4]=O.elements[3],F.__data[5]=O.elements[4],F.__data[6]=O.elements[5],F.__data[7]=0,F.__data[8]=O.elements[6],F.__data[9]=O.elements[7],F.__data[10]=O.elements[8],F.__data[11]=0):(O.toArray(F.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,b,R){let T=v.value,A=_+"_"+b;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let U=R[A];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return R[A]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function m(v){let _=v.uniforms,b=0,R=16;for(let A=0,U=_.length;A<U;A++){let y=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,F=y.length;E<F;E++){let V=y[E],$=Array.isArray(V.value)?V.value:[V.value];for(let C=0,D=$.length;C<D;C++){let O=$[C],W=x(O),q=b%R;q!==0&&R-q<W.boundary&&(b+=R-q),V.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=W.storage}}}let T=b%R;return T>0&&(b+=R-T),v.__size=b,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var rr=class{constructor(t={}){let{canvas:e=xf(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,b=!1,R=0,T=0,A=null,U=-1,y=null,E=new Pe,F=new Pe,V=null,$=new tt(0),C=0,D=e.width,O=e.height,W=1,q=null,Y=null,Z=new Pe(0,0,D,O),K=new Pe(0,0,D,O),it=!1,G=new sr,J=!1,ht=!1,_t=null,xt=new Jt,Ct=new pt,Ft=new I,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Kt(){return A===null?W:1}let z=n;function Xe(S,N){for(let H=0;H<S.length;H++){let X=S[H],B=e.getContext(X,N);if(B!==null)return B}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){let N=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&N.shift(),z=Xe(N,S),z===null)throw Xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let St,Ut,vt,ge,Bt,w,M,k,et,Q,nt,yt,ut,mt,Tt,kt,j,se,qt,It,Mt,gt,Ot,ne;function ve(){St=new C0(z),Ut=new S0(z,St,t),St.init(Ut),gt=new ox(z,St,Ut),vt=new rx(z,St,Ut),ge=new I0(z),Bt=new Yg,w=new ax(z,St,vt,Bt,Ut,gt,ge),M=new w0(_),k=new R0(_),et=new kf(z,Ut),Ot=new b0(z,St,et,Ut),Q=new P0(z,et,ge,Ot),nt=new F0(z,Q,et,ge),qt=new N0(z,Ut,w),kt=new E0(Bt),yt=new qg(_,M,k,St,Ut,Ot,kt),ut=new cx(_,Bt),mt=new $g,Tt=new ex(St,Ut),se=new y0(_,M,k,vt,nt,d,l),j=new sx(_,nt,Ut),ne=new hx(z,ge,Ut,vt),It=new M0(z,St,ge,Ut),Mt=new L0(z,St,ge,Ut),ge.programs=yt.programs,_.capabilities=Ut,_.extensions=St,_.properties=Bt,_.renderLists=mt,_.shadowMap=j,_.state=vt,_.info=ge}ve();let Gt=new ul(_,z);this.xr=Gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=St.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=St.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(D,O,!1))},this.getSize=function(S){return S.set(D,O)},this.setSize=function(S,N,H=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,O=N,e.width=Math.floor(S*W),e.height=Math.floor(N*W),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(D*W,O*W).floor()},this.setDrawingBufferSize=function(S,N,H){D=S,O=N,W=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,N,H,X){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,N,H,X),vt.viewport(E.copy(Z).multiplyScalar(W).floor())},this.getScissor=function(S){return S.copy(K)},this.setScissor=function(S,N,H,X){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,N,H,X),vt.scissor(F.copy(K).multiplyScalar(W).floor())},this.getScissorTest=function(){return it},this.setScissorTest=function(S){vt.setScissorTest(it=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){Y=S},this.getClearColor=function(S){return S.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(S=!0,N=!0,H=!0){let X=0;if(S){let B=!1;if(A!==null){let dt=A.texture.format;B=dt===Qh||dt===jh||dt===Jh}if(B){let dt=A.texture.type,bt=dt===hi||dt===ri||dt===Fl||dt===Pi||dt===$h||dt===Kh,wt=se.getClearColor(),Pt=se.getClearAlpha(),Ht=wt.r,Dt=wt.g,Nt=wt.b;bt?(f[0]=Ht,f[1]=Dt,f[2]=Nt,f[3]=Pt,z.clearBufferuiv(z.COLOR,0,f)):(m[0]=Ht,m[1]=Dt,m[2]=Nt,m[3]=Pt,z.clearBufferiv(z.COLOR,0,m))}else X|=z.COLOR_BUFFER_BIT}N&&(X|=z.DEPTH_BUFFER_BIT),H&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),mt.dispose(),Tt.dispose(),Bt.dispose(),M.dispose(),k.dispose(),nt.dispose(),Ot.dispose(),ne.dispose(),yt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",qe),Gt.removeEventListener("sessionend",ue),_t&&(_t.dispose(),_t=null),Ye.stop()};function st(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=ge.autoReset,N=j.enabled,H=j.autoUpdate,X=j.needsUpdate,B=j.type;ve(),ge.autoReset=S,j.enabled=N,j.autoUpdate=H,j.needsUpdate=X,j.type=B}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ct(S){let N=S.target;N.removeEventListener("dispose",ct),Rt(N)}function Rt(S){Et(S),Bt.remove(S)}function Et(S){let N=Bt.get(S).programs;N!==void 0&&(N.forEach(function(H){yt.releaseProgram(H)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,X,B,dt){N===null&&(N=At);let bt=B.isMesh&&B.matrixWorld.determinant()<0,wt=ld(S,N,H,X,B);vt.setMaterial(X,bt);let Pt=H.index,Ht=1;if(X.wireframe===!0){if(Pt=Q.getWireframeAttribute(H),Pt===void 0)return;Ht=2}let Dt=H.drawRange,Nt=H.attributes.position,Me=Dt.start*Ht,sn=(Dt.start+Dt.count)*Ht;dt!==null&&(Me=Math.max(Me,dt.start*Ht),sn=Math.min(sn,(dt.start+dt.count)*Ht)),Pt!==null?(Me=Math.max(Me,0),sn=Math.min(sn,Pt.count)):Nt!=null&&(Me=Math.max(Me,0),sn=Math.min(sn,Nt.count));let Re=sn-Me;if(Re<0||Re===1/0)return;Ot.setup(B,X,wt,H,Pt);let zn,xe=It;if(Pt!==null&&(zn=et.get(Pt),xe=Mt,xe.setIndex(zn)),B.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*Kt()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(B.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),vt.setLineWidth(Wt*Kt()),B.isLineSegments?xe.setMode(z.LINES):B.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else B.isPoints?xe.setMode(z.POINTS):B.isSprite&&xe.setMode(z.TRIANGLES);if(B.isBatchedMesh)xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)xe.renderInstances(Me,Re,B.count);else if(H.isInstancedBufferGeometry){let Wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,co=Math.min(H.instanceCount,Wt);xe.renderInstances(Me,Re,co)}else xe.render(Me,Re)};function ce(S,N,H){S.transparent===!0&&S.side===Pn&&S.forceSinglePass===!1?(S.side=ke,S.needsUpdate=!0,Tr(S,N,H),S.side=ui,S.needsUpdate=!0,Tr(S,N,H),S.side=Pn):Tr(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),g=Tt.get(H),g.init(),v.push(g),H.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),S!==H&&S.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights(_._useLegacyLights);let X=new Set;return S.traverse(function(B){let dt=B.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let wt=dt[bt];ce(wt,H,B),X.add(wt)}else ce(dt,H,B),X.add(dt)}),v.pop(),g=null,X},this.compileAsync=function(S,N,H=null){let X=this.compile(S,N,H);return new Promise(B=>{function dt(){if(X.forEach(function(bt){Bt.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){B(S);return}setTimeout(dt,10)}St.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let he=null;function Ae(S){he&&he(S)}function qe(){Ye.stop()}function ue(){Ye.start()}let Ye=new uu;Ye.setAnimationLoop(Ae),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(S){he=S,Gt.setAnimationLoop(S),S===null?Ye.stop():Ye.start()},Gt.addEventListener("sessionstart",qe),Gt.addEventListener("sessionend",ue),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(N),N=Gt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,A),g=Tt.get(S,v.length),g.init(),v.push(g),xt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(xt),ht=this.localClippingEnabled,J=kt.init(this.clippingPlanes,ht),x=mt.get(S,p.length),x.init(),p.push(x),An(S,N,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(q,Y),this.info.render.frame++,J===!0&&kt.beginShadows();let H=g.state.shadowsArray;if(j.render(H,S,N),J===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(x,S),g.setupLights(_._useLegacyLights),N.isArrayCamera){let X=N.cameras;for(let B=0,dt=X.length;B<dt;B++){let bt=X[B];lc(x,S,bt,bt.viewport)}}else lc(x,S,N);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,N),Ot.resetDefaultState(),U=-1,y=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function An(S,N,H,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){X&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xt);let bt=nt.update(S),wt=S.material;wt.visible&&x.push(S,bt,wt,H,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){let bt=nt.update(S),wt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(xt)),Array.isArray(wt)){let Pt=bt.groups;for(let Ht=0,Dt=Pt.length;Ht<Dt;Ht++){let Nt=Pt[Ht],Me=wt[Nt.materialIndex];Me&&Me.visible&&x.push(S,bt,Me,H,Ft.z,Nt)}}else wt.visible&&x.push(S,bt,wt,H,Ft.z,null)}}let dt=S.children;for(let bt=0,wt=dt.length;bt<wt;bt++)An(dt[bt],N,H,X)}function lc(S,N,H,X){let B=S.opaque,dt=S.transmissive,bt=S.transparent;g.setupLightsView(H),J===!0&&kt.setGlobalState(_.clippingPlanes,H),dt.length>0&&od(B,dt,N,H),X&&vt.viewport(E.copy(X)),B.length>0&&wr(B,N,H),dt.length>0&&wr(dt,N,H),bt.length>0&&wr(bt,N,H),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function od(S,N,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let dt=Ut.isWebGL2;_t===null&&(_t=new Ue(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?Je:hi,minFilter:er,samples:dt?4:0})),_.getDrawingBufferSize(Ct),dt?_t.setSize(Ct.x,Ct.y):_t.setSize(la(Ct.x),la(Ct.y));let bt=_.getRenderTarget();_.setRenderTarget(_t),_.getClearColor($),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear();let wt=_.toneMapping;_.toneMapping=ci,wr(S,H,X),w.updateMultisampleRenderTarget(_t),w.updateRenderTargetMipmap(_t);let Pt=!1;for(let Ht=0,Dt=N.length;Ht<Dt;Ht++){let Nt=N[Ht],Me=Nt.object,sn=Nt.geometry,Re=Nt.material,zn=Nt.group;if(Re.side===Pn&&Me.layers.test(X.layers)){let xe=Re.side;Re.side=ke,Re.needsUpdate=!0,cc(Me,H,X,sn,Re,zn),Re.side=xe,Re.needsUpdate=!0,Pt=!0}}Pt===!0&&(w.updateMultisampleRenderTarget(_t),w.updateRenderTargetMipmap(_t)),_.setRenderTarget(bt),_.setClearColor($,C),_.toneMapping=wt}function wr(S,N,H){let X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,dt=S.length;B<dt;B++){let bt=S[B],wt=bt.object,Pt=bt.geometry,Ht=X===null?bt.material:X,Dt=bt.group;wt.layers.test(H.layers)&&cc(wt,N,H,Pt,Ht,Dt)}}function cc(S,N,H,X,B,dt){S.onBeforeRender(_,N,H,X,B,dt),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,N,H,X,S,dt),B.transparent===!0&&B.side===Pn&&B.forceSinglePass===!1?(B.side=ke,B.needsUpdate=!0,_.renderBufferDirect(H,N,X,B,S,dt),B.side=ui,B.needsUpdate=!0,_.renderBufferDirect(H,N,X,B,S,dt),B.side=Pn):_.renderBufferDirect(H,N,X,B,S,dt),S.onAfterRender(_,N,H,X,B,dt)}function Tr(S,N,H){N.isScene!==!0&&(N=At);let X=Bt.get(S),B=g.state.lights,dt=g.state.shadowsArray,bt=B.state.version,wt=yt.getParameters(S,B.state,dt,N,H),Pt=yt.getProgramCacheKey(wt),Ht=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?k:M).get(S.envMap||X.environment),Ht===void 0&&(S.addEventListener("dispose",ct),Ht=new Map,X.programs=Ht);let Dt=Ht.get(Pt);if(Dt!==void 0){if(X.currentProgram===Dt&&X.lightsStateVersion===bt)return uc(S,wt),Dt}else wt.uniforms=yt.getUniforms(S),S.onBuild(H,wt,_),S.onBeforeCompile(wt,_),Dt=yt.acquireProgram(wt,Pt),Ht.set(Pt,Dt),X.uniforms=wt.uniforms;let Nt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Nt.clippingPlanes=kt.uniform),uc(S,wt),X.needsLights=hd(S),X.lightsStateVersion=bt,X.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Dt,X.uniformsList=null,Dt}function hc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=gs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function uc(S,N){let H=Bt.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function ld(S,N,H,X,B){N.isScene!==!0&&(N=At),w.resetTextureUnits();let dt=N.fog,bt=X.isMeshStandardMaterial?N.environment:null,wt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zn,Pt=(X.isMeshStandardMaterial?k:M).get(X.envMap||bt),Ht=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Dt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!H.morphAttributes.position,Me=!!H.morphAttributes.normal,sn=!!H.morphAttributes.color,Re=ci;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=_.toneMapping);let zn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xe=zn!==void 0?zn.length:0,Wt=Bt.get(X),co=g.state.lights;if(J===!0&&(ht===!0||S!==y)){let fn=S===y&&X.id===U;kt.setState(X,S,fn)}let ye=!1;X.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==co.state.version||Wt.outputColorSpace!==wt||B.isBatchedMesh&&Wt.batching===!1||!B.isBatchedMesh&&Wt.batching===!0||B.isInstancedMesh&&Wt.instancing===!1||!B.isInstancedMesh&&Wt.instancing===!0||B.isSkinnedMesh&&Wt.skinning===!1||!B.isSkinnedMesh&&Wt.skinning===!0||B.isInstancedMesh&&Wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Wt.instancingColor===!1&&B.instanceColor!==null||Wt.envMap!==Pt||X.fog===!0&&Wt.fog!==dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==kt.numPlanes||Wt.numIntersection!==kt.numIntersection)||Wt.vertexAlphas!==Ht||Wt.vertexTangents!==Dt||Wt.morphTargets!==Nt||Wt.morphNormals!==Me||Wt.morphColors!==sn||Wt.toneMapping!==Re||Ut.isWebGL2===!0&&Wt.morphTargetsCount!==xe)&&(ye=!0):(ye=!0,Wt.__version=X.version);let bi=Wt.currentProgram;ye===!0&&(bi=Tr(X,N,B));let dc=!1,Ws=!1,ho=!1,Fe=bi.getUniforms(),Mi=Wt.uniforms;if(vt.useProgram(bi.program)&&(dc=!0,Ws=!0,ho=!0),X.id!==U&&(U=X.id,Ws=!0),dc||y!==S){Fe.setValue(z,"projectionMatrix",S.projectionMatrix),Fe.setValue(z,"viewMatrix",S.matrixWorldInverse);let fn=Fe.map.cameraPosition;fn!==void 0&&fn.setValue(z,Ft.setFromMatrixPosition(S.matrixWorld)),Ut.logarithmicDepthBuffer&&Fe.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Ws=!0,ho=!0)}if(B.isSkinnedMesh){Fe.setOptional(z,B,"bindMatrix"),Fe.setOptional(z,B,"bindMatrixInverse");let fn=B.skeleton;fn&&(Ut.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Fe.setValue(z,"boneTexture",fn.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Fe.setOptional(z,B,"batchingTexture"),Fe.setValue(z,"batchingTexture",B._matricesTexture,w));let uo=H.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0&&Ut.isWebGL2===!0)&&qt.update(B,H,bi),(Ws||Wt.receiveShadow!==B.receiveShadow)&&(Wt.receiveShadow=B.receiveShadow,Fe.setValue(z,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mi.envMap.value=Pt,Mi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Ws&&(Fe.setValue(z,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&cd(Mi,ho),dt&&X.fog===!0&&ut.refreshFogUniforms(Mi,dt),ut.refreshMaterialUniforms(Mi,X,W,O,_t),gs.upload(z,hc(Wt),Mi,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(gs.upload(z,hc(Wt),Mi,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(z,"center",B.center),Fe.setValue(z,"modelViewMatrix",B.modelViewMatrix),Fe.setValue(z,"normalMatrix",B.normalMatrix),Fe.setValue(z,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let fn=X.uniformsGroups;for(let fo=0,ud=fn.length;fo<ud;fo++)if(Ut.isWebGL2){let fc=fn[fo];ne.update(fc,bi),ne.bind(fc,bi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bi}function cd(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function hd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,N,H){Bt.get(S.texture).__webglTexture=N,Bt.get(S.depthTexture).__webglTexture=H;let X=Bt.get(S);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=H===void 0,X.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,N){let H=Bt.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,H=0){A=S,R=N,T=H;let X=!0,B=null,dt=!1,bt=!1;if(S){let Pt=Bt.get(S);Pt.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(z.FRAMEBUFFER,null),X=!1):Pt.__webglFramebuffer===void 0?w.setupRenderTarget(S):Pt.__hasExternalTextures&&w.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(bt=!0);let Dt=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?B=Dt[N][H]:B=Dt[N],dt=!0):Ut.isWebGL2&&S.samples>0&&w.useMultisampledRTT(S)===!1?B=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?B=Dt[H]:B=Dt,E.copy(S.viewport),F.copy(S.scissor),V=S.scissorTest}else E.copy(Z).multiplyScalar(W).floor(),F.copy(K).multiplyScalar(W).floor(),V=it;if(vt.bindFramebuffer(z.FRAMEBUFFER,B)&&Ut.drawBuffers&&X&&vt.drawBuffers(S,B),vt.viewport(E),vt.scissor(F),vt.setScissorTest(V),dt){let Pt=Bt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,H)}else if(bt){let Pt=Bt.get(S.texture),Ht=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pt.__webglTexture,H||0,Ht)}U=-1},this.readRenderTargetPixels=function(S,N,H,X,B,dt,bt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt]),wt){vt.bindFramebuffer(z.FRAMEBUFFER,wt);try{let Pt=S.texture,Ht=Pt.format,Dt=Pt.type;if(Ht!==Mn&&gt.convert(Ht)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Nt=Dt===Je&&(St.has("EXT_color_buffer_half_float")||Ut.isWebGL2&&St.has("EXT_color_buffer_float"));if(Dt!==hi&&gt.convert(Dt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Dt===ai&&(Ut.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!Nt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&H>=0&&H<=S.height-B&&z.readPixels(N,H,X,B,gt.convert(Ht),gt.convert(Dt),dt)}finally{let Pt=A!==null?Bt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Pt)}}},this.copyFramebufferToTexture=function(S,N,H=0){let X=Math.pow(2,-H),B=Math.floor(N.image.width*X),dt=Math.floor(N.image.height*X);w.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,S.x,S.y,B,dt),vt.unbindTexture()},this.copyTextureToTexture=function(S,N,H,X=0){let B=N.image.width,dt=N.image.height,bt=gt.convert(H.format),wt=gt.convert(H.type);w.setTexture2D(H,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment),N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,X,S.x,S.y,B,dt,bt,wt,N.image.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,X,S.x,S.y,N.mipmaps[0].width,N.mipmaps[0].height,bt,N.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,X,S.x,S.y,bt,wt,N.image),X===0&&H.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(S,N,H,X,B=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=S.max.x-S.min.x+1,bt=S.max.y-S.min.y+1,wt=S.max.z-S.min.z+1,Pt=gt.convert(X.format),Ht=gt.convert(X.type),Dt;if(X.isData3DTexture)w.setTexture3D(X,0),Dt=z.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)w.setTexture2DArray(X,0),Dt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Nt=z.getParameter(z.UNPACK_ROW_LENGTH),Me=z.getParameter(z.UNPACK_IMAGE_HEIGHT),sn=z.getParameter(z.UNPACK_SKIP_PIXELS),Re=z.getParameter(z.UNPACK_SKIP_ROWS),zn=z.getParameter(z.UNPACK_SKIP_IMAGES),xe=H.isCompressedTexture?H.mipmaps[B]:H.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,xe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,S.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,S.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,S.min.z),H.isDataTexture||H.isData3DTexture?z.texSubImage3D(Dt,B,N.x,N.y,N.z,dt,bt,wt,Pt,Ht,xe.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Dt,B,N.x,N.y,N.z,dt,bt,wt,Pt,xe.data)):z.texSubImage3D(Dt,B,N.x,N.y,N.z,dt,bt,wt,Pt,Ht,xe),z.pixelStorei(z.UNPACK_ROW_LENGTH,Nt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me),z.pixelStorei(z.UNPACK_SKIP_PIXELS,sn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zn),B===0&&X.generateMipmaps&&z.generateMipmap(Dt),vt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),vt.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,vt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===zl?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===La?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?Ii:eu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ii?Ee:Zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},dl=class extends rr{};dl.prototype.isWebGL1Renderer=!0;var va=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ya=class extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var ba=class extends ln{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new Jt,Dh=new Jt,$r=[],Nh=new $n,ux=new Jt,$s=new ie,Ks=new Sn,Ne=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ux)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Nh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ks.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Dh.multiplyMatrices(n,hs),$s.matrixWorld=Dh,$s.raycast(t,$r);for(let a=0,o=$r.length;a<o;a++){let l=$r[a];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ar=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fh=new I,Oh=new I,zh=new Jt,Go=new bs,Kr=new Sn,fl=class extends le{constructor(t=new re,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fh.fromBufferAttribute(e,s-1),Oh.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fh.distanceTo(Oh);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;zh.copy(s).invert(),Go.copy(t.ray).applyMatrix4(zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,u=new I,d=new I,f=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){let p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let _=p,b=v-1;_<b;_+=f){let R=m.getX(_),T=m.getX(_+1);if(c.fromBufferAttribute(g,R),h.fromBufferAttribute(g,T),Go.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(d);U<t.near||U>t.far||e.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let _=p,b=v-1;_<b;_+=f){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),Go.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};var Ma=class extends fl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},pl=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bh=new Jt,ml=new bs,Jr=new Sn,jr=new I,Sa=class extends le{constructor(t=new re,e=new pl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;Bh.copy(s).invert(),ml.copy(t.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let g=c.getX(m);jr.fromBufferAttribute(u,g),kh(jr,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)jr.fromBufferAttribute(u,m),kh(jr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kh(i,t,e,n,s,r,a){let o=ml.distanceSqToPoint(i);if(o<e){let l=new I;ml.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Ea=class extends ln{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wa=class i extends re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(f,2));function v(){let b=new I,R=new I,T=0,A=(e-t)/n;for(let U=0;U<=r;U++){let y=[],E=U/r,F=E*(e-t)+t;for(let V=0;V<=s;V++){let $=V/s,C=$*l+o,D=Math.sin(C),O=Math.cos(C);R.x=F*D,R.y=-E*n+g,R.z=F*O,u.push(R.x,R.y,R.z),b.set(D,A,O).normalize(),d.push(b.x,b.y,b.z),f.push($,1-E),y.push(m++)}x.push(y)}for(let U=0;U<s;U++)for(let y=0;y<r;y++){let E=x[y][U],F=x[y+1][U],V=x[y+1][U+1],$=x[y][U+1];h.push(E,F,$),h.push(F,V,$),T+=6}c.addGroup(p,T,0),p+=T}function _(b){let R=m,T=new pt,A=new I,U=0,y=b===!0?t:e,E=b===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),m++;let F=m;for(let V=0;V<=s;V++){let C=V/s*l+o,D=Math.cos(C),O=Math.sin(C);A.x=y*O,A.y=g*E,A.z=y*D,u.push(A.x,A.y,A.z),d.push(0,E,0),T.x=D*.5+.5,T.y=O*.5*E+.5,f.push(T.x,T.y),m++}for(let V=0;V<s;V++){let $=R+V,C=F+V;b===!0?h.push(C,C+1,$):h.push(C+1,C,$),U+=3}c.addGroup(p,U,b===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gl=class i extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new I,b=new I,R=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],b),f(e[T+2],R),l(_,b,R,v)}function l(v,_,b,R){let T=R+1,A=[];for(let U=0;U<=T;U++){A[U]=[];let y=v.clone().lerp(b,U/T),E=_.clone().lerp(b,U/T),F=T-U;for(let V=0;V<=F;V++)V===0&&U===T?A[U][V]=y:A[U][V]=y.clone().lerp(E,V/F)}for(let U=0;U<T;U++)for(let y=0;y<2*(T-U)-1;y++){let E=Math.floor(y/2);y%2===0?(d(A[U][E+1]),d(A[U+1][E]),d(A[U][E])):(d(A[U][E+1]),d(A[U+1][E+1]),d(A[U+1][E]))}}function c(v){let _=new I;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(v),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let v=new I;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let b=g(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;a.push(b,1-R)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],b=a[v+2],R=a[v+4],T=Math.max(_,b,R),A=Math.min(_,b,R);T>.9&&A<.1&&(_<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let b=v*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function m(){let v=new I,_=new I,b=new I,R=new I,T=new pt,A=new pt,U=new pt;for(let y=0,E=0;y<r.length;y+=9,E+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),T.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),U.set(a[E+4],a[E+5]),R.copy(v).add(_).add(b).divideScalar(3);let F=g(R);x(T,E+0,v,F),x(A,E+2,_,F),x(U,E+4,b,F)}}function x(v,_,b,R){R<0&&v.x===1&&(a[_]=v.x-1),b.x===0&&b.z===0&&(a[_]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ws=class i extends gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ts=class i extends re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,m=new pt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,_=v,b=v+n+1,R=v+n+2,T=v+1;o.push(_,b,T),o.push(b,R,T)}}this.setIndex(o),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var or=class i extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let T=R/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+b,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],b=h[p][v],R=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(_,b,T),(p!==n-1||l<Math.PI)&&f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ta=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=t,o=2*e-n;break;case Yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,l=2*n-e;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,b=f*g-f*x;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+_*a[l+R]+b*a[u+R];return r}},_l=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=na;var Fi=class extends En{};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ea;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends En{};yl.prototype.ValueTypeName="color";var bl=class extends En{};bl.prototype.ValueTypeName="number";var Ml=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends En{InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.DefaultInterpolation=na;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends En{};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ea;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends En{};Sl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},fx=new El,wl=class{constructor(t){this.manager=t!==void 0?t:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ra=class extends Aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wo=new Jt,Hh=new I,Vh=new I,Tl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),Wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Al=class extends Tl{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ca=class extends Aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rs=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Gh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Gh(){return(typeof performance>"u"?Date:performance).now()}var Hl="\\[\\]\\.:\\/",px=new RegExp("["+Hl+"]","g"),Vl="[^"+Hl+"]",mx="[^"+Hl.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",Vl),xx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),yx=new RegExp("^"+gx+xx+_x+vx+"$"),bx=["material","materials","bones","map"],Rl=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Rl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w_=new Float32Array(1);var Cs=class{constructor(t,e,n=0,s=1/0){this.ray=new bs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Cl(t,this,n,e),n.sort(Wh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Cl(t[s],this,n,e);return n.sort(Wh),n}};function Wh(i,t){return i.distance-t.distance}function Cl(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Cl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mx=new Es(-1,1,1,-1,0,1),Gl=class extends re{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},Sx=new Gl,pi=class{constructor(t){this._mesh=new ie(Sx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Mx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Is=class extends cn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new pi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ur=class extends cn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Da=class extends cn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Na=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new pt);this._width=n.width,this._height=n.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Is(Ua),this.copyPass.material.blending=Ln,this.clock=new Rs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ur!==void 0&&(a instanceof ur?n=!0:a instanceof Da&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fa=class extends cn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var xu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Us=class i extends cn{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,a,{type:Je}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ue(r,a,{type:Je});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ue(r,a,{type:Je});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=xu;this.highPassUniforms=fi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ua;this.copyUniforms=fi.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:xs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new He,this.fsQuad=new pi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Us.BlurDirectionX=new pt(1,0);Us.BlurDirectionY=new pt(0,1);var _u={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Oa=class extends cn{constructor(){super();let t=_u;this.uniforms=fi.clone(t.uniforms),this.material=new Ta({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function zi(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ex=.5*(Math.sqrt(3)-1),dr=(3-Math.sqrt(3))/6,Wl=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],fr=class{constructor(t=1){this.perm=new Uint8Array(512);let e=zi(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){let r=Math.floor(e()*(s+1)),a=n[s];n[s]=n[r],n[r]=a}for(let s=0;s<512;s++)this.perm[s]=n[s&255]}n2(t,e){let n=(t+e)*Ex,s=Math.floor(t+n),r=Math.floor(e+n),a=(s+r)*dr,o=t-(s-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+dr,d=l-h+dr,f=o-1+2*dr,m=l-1+2*dr,x=s&255,g=r&255,p=this.perm,v=0,_=.5-o*o-l*l;if(_>0){let b=Wl[p[x+p[g]]&7];_*=_,v+=_*_*(b[0]*o+b[1]*l)}if(_=.5-u*u-d*d,_>0){let b=Wl[p[x+c+p[g+h]]&7];_*=_,v+=_*_*(b[0]*u+b[1]*d)}if(_=.5-f*f-m*m,_>0){let b=Wl[p[x+1+p[g+1]]&7];_*=_,v+=_*_*(b[0]*f+b[1]*m)}return 70*v}fbm(t,e,n=4,s=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=s;return l/c}},Qe=(i,t,e)=>i<t?t:i>e?e:i,hn=(i,t,e)=>i+(t-i)*e,fe=(i,t,e)=>{let n=Qe((e-i)/(t-i),0,1);return n*n*(3-2*n)};var Un=240,wn=70,tn=new fr(7),pr=new fr(19),vu={x:2,z:2};function wx(i){return-36+11*Math.sin(i*.045+1.3)+5*Math.sin(i*.11+.4)+4*tn.n2(i*.03,3.1)}var Bi={x:34,z:24,r:9};function Lt(i,t){let e=wx(t),n=i-e,s=Math.max(Math.abs(i),Math.abs(t)),r=fe(112,86,s),a=fe(6,46,n),o=tn.fbm(i*.028+4,t*.028-2,4)*5.2+pr.fbm(i*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(tn.n2(i*.02+9,t*.02+1))),3)*6*fe(-6,-44,t),c=fe(-30,-62,t)*11*(.55+.45*pr.n2(i*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(i-vu.x,(t-vu.z)*1.15),d=1-fe(24,46,u);h=hn(h,2.5+.35*pr.n2(i*.08,t*.08),d);let f=Math.hypot(i-Bi.x,t-Bi.z);h-=4.2*Math.exp(-(f*f)/(Bi.r*Bi.r*.75))*(1-fe(0,1,0));let m;if(n<0)m=-(.9+Qe(-n*.11,0,5.5))+pr.n2(i*.05,t*.05)*.2;else{let x=fe(0,9,n);m=hn(-.9+n*.16,h,x),n<5.5&&(m=Math.max(m,-.9+n*.22))}return hn(-4.5,m,r)}function Dn(i,t){let n=Lt(i+.6,t)-Lt(i-.6,t),s=Lt(i,t+.6)-Lt(i,t-.6);return Math.hypot(n,s)/(2*.6)}var Tx=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];function mi(i,t){let e=1e9;for(let s of Tx)for(let r=0;r<s.length-1;r++){let[a,o]=s[r],[l,c]=s[r+1],h=l-a,u=c-o,d=i-a,f=t-o,m=Qe((h*d+u*f)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(i-(a+h*m),t-(o+u*m)))}let n=pr.n2(i*.5,t*.5)*.35;return 1-fe(.9+n,1.9+n,e)}var ki=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];function Tn(i){let t=ki.find(e=>e.id===i);if(!t)throw new Error(i);return t}function Ds(i,t,e=0){for(let n of ki)if(Math.hypot(i-n.x,t-n.z)<n.r+e)return!0;return!1}var mr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];function yu(i,t,e=0){for(let n of mr){let s=Tn(n.id),r=i-s.x,a=t-s.z;if(n.r){if(Math.hypot(r,a)<n.r+e)return!0;continue}let o=Math.cos(s.rot),l=Math.sin(s.rot),c=r*o-a*l,h=r*l+a*o;if(Math.abs(c)<n.hw+e&&Math.abs(h-n.cz)<n.hd+e)return!0}return!1}function xn(i,t,e=0){return Math.hypot(i-Bi.x,t-Bi.z)<Bi.r+3+e}var Ax={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},$t=Ax;var Ns=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`;var de={time:{value:0},sunDir:{value:new I(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new pt(.6,.25)}};function bu(i=360){let t=new De(Un,Un,i,i);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,s=new Float32Array(n*3),r={lush:new tt($t.grassLush),dry:new tt($t.grassDry),olive:new tt($t.grassOlive),earth:new tt($t.earth),sand:new tt($t.sand),wet:new tt($t.wetSand),rock:new tt($t.rock),rockD:new tt($t.rockDark),path:new tt($t.path)},a=new tt,o=new tt;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),f=Lt(u,d);e.setY(h,f);let m=Dn(u,d),x=tn.fbm(u*.045+30,d*.045-10,3)*.5+.5,g=tn.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,fe(.3,.8,g)),a.lerp(r.dry,fe(.45,.78,x)*.62),a.lerp(r.earth,fe(5.5,10,f)*.5);let p=Math.max(fe(.55,1.05,m),fe(10,15,f)*.8);o.copy(r.rock).lerp(r.rockD,Qe(tn.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,p);let v=mi(u,d);a.lerp(r.path,v*.85*(1-p));let _=(1-fe(.55,1.35,f))*fe(-.6,0,f);a.lerp(r.sand,_);let b=1-fe(-.9,.12,f);a.lerp(r.wet,b*.9),xn(u,d)&&a.lerp(r.earth,(1-fe(-.3,.8,f))*.6);let R=.88+.12*Qe(m*-1.2+1,0,1);a.multiplyScalar(R*(.94+.12*tn.n2(u*.7,d*.7))),s[h*3]=a.r,s[h*3+1]=a.g,s[h*3+2]=a.b}t.setAttribute("color",new be(s,3)),t.computeVertexNormals();let l=new Ve({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTime=de.time,h.uniforms.uCloud=de.cloudAmount,h.uniforms.uWind=de.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${Ns}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)};let c=new ie(t,l);return c.receiveShadow=!0,c}function Mu(i=512){let t=new Uint16Array(i*i);for(let n=0;n<i;n++)for(let s=0;s<i;s++){let r=(s/(i-1)-.5)*Un,a=(n/(i-1)-.5)*Un;t[n*i+s]=cu.toHalfFloat(Lt(r,a))}let e=new ba(t,i,i,Ol,Je);return e.minFilter=e.magFilter=je,e.wrapS=e.wrapT=on,e.needsUpdate=!0,e}var Jn={uTime:de.time,uSun:de.sunDir,uShallow:{value:new tt($t.waterShallow)},uDeep:{value:new tt($t.waterDeep)},uFoam:{value:new tt($t.foam)},uSkyH:{value:new tt(12572904)},uSkyZ:{value:new tt(4884168)},uSunCol:{value:new tt(16773328)},uFogCol:{value:new tt(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:Un},uLight:{value:1}};function Su(i){Jn.uHeight.value=i;let t=new De(Un*1.6,Un*1.6,1,1);t.rotateX(-Math.PI/2);let e=new me({uniforms:Jn,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${Ns}
      vec2 wave(vec2 p, vec2 dir, float freq, float spd, float t){ float ph = dot(p,dir)*freq + t*spd; return dir*cos(ph)*freq; }
      void main(){
        vec2 uv = vWP.xz/uWorld + 0.5;
        float h = texture2D(uHeight, uv).r;
        float depth = -h;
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
      }`});e.toneMapped=!0;let n=new ie(t,e);return n.position.y=0,n.renderOrder=2,n}var Nn=(i,t,e,n,s,r,a,o,l,c,h,u)=>({h:i,sun:t,sunI:e,sky:n,ground:s,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),za=[Nn(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),Nn(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),Nn(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),Nn(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),Nn(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),Nn(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),Nn(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),Nn(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),Nn(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),Nn(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],bv=new tt,Rx=new tt,Fs=(i,t,e,n)=>i.setHex(t).lerp(Rx.setHex(e),n),Ba=class{constructor(t){this.sun=new Ca(16777215,3);this.hemi=new Ra(16777215,5592388,1);this.fog=new va(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new I;this.exposure=1.05;this.uni={uZen:{value:new tt},uHor:{value:new tt},uSunDir:de.sunDir,uSunCol:{value:new tt},uTime:de.time,uCloud:de.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new or(900,48,24),n=new me({uniforms:this.uni,side:ke,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${Ns}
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
        }`});this.sky=new ie(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<za.length-2&&e>za[n+1].h;)n++;let s=za[n],r=za[n+1],a=(e-s.h)/(r.h-s.h),o,l;if(e>=5.5&&e<=19.5){let m=(e-5.5)/14;o=4+Math.sin(m*Math.PI)*56,l=hn(-100,100,m)}else{let x=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(x*Math.PI)*40,l=hn(80,-80,x)}let c=Le.degToRad(o),h=Le.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),de.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;Fs(this.sun.color,s.sun,r.sun,a),this.sun.intensity=hn(s.sunI,r.sunI,a),Fs(this.hemi.color,s.sky,r.sky,a),Fs(this.hemi.groundColor,s.ground,r.ground,a),this.hemi.intensity=hn(s.hemiI,r.hemiI,a)*.95,Fs(this.uni.uZen.value,s.zen,r.zen,a),Fs(this.uni.uHor.value,s.hor,r.hor,a),Fs(this.fog.color,s.fog,r.fog,a),this.fog.density=hn(s.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=hn(s.expo,r.expo,a),de.cloudAmount.value=hn(s.cloud,r.cloud,a);let d=u?0:1,f=e<12?1-Le.smoothstep(e,5.6,7.4):Le.smoothstep(e,18.2,20.2);this.glow=Math.max(d,f),this.uni.uNight.value=this.glow,Jn.uSkyH.value.copy(this.uni.uHor.value),Jn.uSkyZ.value.copy(this.uni.uZen.value),Jn.uSunCol.value.copy(this.sun.color),Jn.uFogCol.value.copy(this.fog.color),Jn.uFogDen.value=this.fog.density,Jn.uLight.value=Le.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}};var ae=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new Jt;this.v=new I;this.c=new tt}add(t,e,n,s={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=x=>{var p;let g=(p=this.ex)[x]??(p[x]=[]);for(;g.length<o;)g.push(0);return g},[c,h,u,d]=s.grad??[0,1,1,1],f=s.jitter??0;for(let x=0;x<a.count;x++){if(this.v.fromBufferAttribute(a,x),f){let _=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,R=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(_-Math.floor(_)-.5)*f,this.v.y+=(b-Math.floor(b)-.5)*f,this.v.z+=(R-Math.floor(R)-.5)*f}let g=Le.clamp((this.v.y-c)/(h-c||1),0,1),p=(u+(d-u)*g)*(s.shade??1),v=s.extraFn?s.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),v)for(let _ in v)l(_).push(v[_]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*p,this.c.g*p,this.c.b*p),s.extra)for(let _ in s.extra)l(_).push(s.extra[_])}let m=this.pos.length/3;for(let x in this.ex)for(;this.ex[x].length<m;)this.ex[x].push(0);r.dispose()}build(){let t=new re;t.setAttribute("position",new Vt(this.pos,3)),t.setAttribute("color",new Vt(this.col,3));for(let e in this.ex)t.setAttribute(e,new Vt(this.ex[e],1));return t.computeVertexNormals(),t}},Ev=new Jt,Eu=new In,wu=new Ms,Tu=new I,Au=new I;function P(i=0,t=0,e=0,n=1,s=1,r=1,a=0,o=0,l=0){return wu.set(a,o,l),Eu.setFromEuler(wu),Tu.set(i,t,e),Au.set(n,s,r),new Jt().compose(Tu,Eu,Au)}var at=(i,t,e)=>{let n=new Ui(i,t,e);return n.translate(0,t/2,0),n},ot=(i,t,e,n=8)=>{let s=new wa(i,t,e,n);return s.translate(0,e/2,0),s},Ge=(i,t,e=8)=>ot(.001,i,t,e),jt=(i=1,t=1)=>new ws(i,t);function gi(i,t,e,n=!0){i.onBeforeCompile=s=>{s.uniforms.uTime=de.time,s.uniforms.uWind=de.wind,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},i.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function Ru(i,t){let e=new Di({depthPacking:hr});return gi(e,i,t),e}var ka=null;function Os(){if(ka)return ka;let i=zi(2025),t=(f,m)=>f+(m-f)*i(),e=f=>f[Math.floor(i()*f.length)],n=[],s=(f,m,x)=>{for(let g of n)if(Math.hypot(g.x-f,g.z-m)<g.r+x)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=14e3;for(let f=0;f<h;f++){let m=t(-95,95),x=t(-95,95),g=Lt(m,x);if(g<.95||g>13||Ds(m,x,1.4)||xn(m,x,-1)||mi(m,x)>.12||Dn(m,x)>.75)continue;let v=tn.fbm(m*.05+3,x*.05+9,3)*.5+.5,_=Math.hypot(m-2,x-2),b=fe(.5,.72,v)*fe(20,42,_),R=1-fe(1,4.5,g),T=i();if(T<b*.7){let A=i(),U=t(.8,1.35);if(g>5.5||A<.5){let y=1.6*U;s(m,x,y)&&(l.push({x:m,z:x,s:U,rot:t(0,6.28),tint:i(),type:2}),n.push({x:m,z:x,r:y}),r.push({x:m,z:x,r:2.4*U,a:.4}))}else if(A<.8){let y=1.3*U;s(m,x,y)&&(a.push({x:m,z:x,s:U,rot:t(0,6.28),tint:i(),type:0}),n.push({x:m,z:x,r:y}),r.push({x:m,z:x,r:1.5*U,a:.35}))}else{let y=1.5*U;s(m,x,y)&&(o.push({x:m,z:x,s:U,rot:t(0,6.28),tint:i(),type:1}),n.push({x:m,z:x,r:y}),r.push({x:m,z:x,r:2.2*U,a:.35}))}}else if(R>.2&&T<.03+R*.04){let A=t(.9,1.3),U=1.6*A;s(m,x,U)&&(l.push({x:m,z:x,s:A,rot:t(0,6.28),tint:i(),type:2}),n.push({x:m,z:x,r:U}),r.push({x:m,z:x,r:2.4*A,a:.4}))}else if(_<40&&T>.985&&g<7){let A=t(.8,1.15),U=1.4*A;s(m,x,U)&&(i()<.5?a.push({x:m,z:x,s:A,rot:t(0,6.28),tint:i(),type:0}):o.push({x:m,z:x,s:A,rot:t(0,6.28),tint:i(),type:1}),n.push({x:m,z:x,r:U}),r.push({x:m,z:x,r:1.8*A,a:.33}))}else if(T>.9&&v>.4){let A=t(.7,1.4),U=.7*A;s(m,x,U)&&(c.push({x:m,z:x,s:A,rot:t(0,6.28),tint:i(),type:3}),n.push({x:m,z:x,r:U*.7}))}}let u=[];for(let f=0;f<9e3&&u.length<420;f++){let m=t(-100,100),x=t(-100,100),g=Lt(m,x);if(g<-.3||Ds(m,x,3.2)||xn(m,x,-3))continue;let p=Dn(m,x);if(!(p>.5||g>8||g>-.2&&g<1.2&&i()<.05||i()<.01)||mi(m,x)>.2)continue;let _=(p>.5||g>8)&&i()<.55;u.push({x:m,z:x,s:_?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let f of u)f.s>.8&&r.push({x:f.x,z:f.z,r:f.s*1.5,a:.3});let d=[...a,...o,...l].map(f=>({x:f.x,z:f.z,r:1.2*f.s}));return ka={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},ka}var Ha=zi(77),en=(i,t)=>i+(t-i)*Ha(),Cu=i=>i[Math.floor(Ha()*i.length)];function Cx(){let i=new ae;i.add(ot(.12,.2,.9,6),P(),5913894,{grad:[0,.9,.6,1]});let n=$t.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>i.add(jt(1,1),P(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),i.add(Ge(.2,.9,6),P(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),i.build()}function Px(){let i=new ae,t=7231032;return i.add(ot(.2,.3,1.2,6),P(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),i.add(ot(.12,.2,1.4,6),P(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),i.add(ot(.1,.17,1.1,5),P(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,s,r,a,o])=>i.add(jt(1,1),P(n,s,r,a,a*o,a),16777215,{grad:[s-a*o,s+a*o,.62,1.2],jitter:.22})),i.build()}function Lx(){let i=new ae,t=6965806;return i.add(ot(.18,.3,3.6,7),P(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),i.add(ot(.1,.15,1.3,5),P(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,s,r,a])=>i.add(jt(1,1),P(n,s,r,a,a*.42,a),16777215,{grad:[s-a*.4,s+a*.4,.58,1.18],jitter:.25})),i.build()}function Ix(){let i=new ae;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,s])=>i.add(jt(1,1),P(t,e,n,s,s*.72,s),16777215,{grad:[e-s*.7,e+s*.7,.6,1.15],jitter:.16})),i.build()}function Ux(i){let t=new ae,e=zi(i),n=jt(1,1);return t.add(n,P(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function Dx(){let i=new ae;for(let n=0;n<3;n++){let s=n/3*Math.PI,r=new re,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new be(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),i.add(r,P(0,0,0,1,1,1,0,s,0),16777215,{grad:[0,1,.7,1.3]})}let t=i.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function Pu(i,t,e,n,s={}){let r=new Ve({vertexColors:!0,roughness:s.roughness??.92,metalness:0});n>0&&gi(r,e,n);let a=new Ne(i,r,t);return a.castShadow=s.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=Ru(e,n)),a.frustumCulled=!1,a}var Nx=[];function Lu(i,t){let e=new oi;e.name="props";let n=new le,s=new tt,r=Os(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(D,O,W,q,Y,Z=0)=>{let K=Pu(D,O.length,q,Y);return O.forEach((it,G)=>{let J=Lt(it.x,it.z)+Z-.05;n.position.set(it.x,J,it.z),n.rotation.set(0,it.rot,0),n.scale.set(it.s*(.9+it.tint*.2),it.s*(.9+(1-it.tint)*.25),it.s*(.9+it.tint*.2)),n.updateMatrix(),K.setMatrixAt(G,n.matrix),s.setHex(Cu(W)).multiplyScalar(.86+it.tint*.3),K.setColorAt(G,s),Nx.push({x:it.x,z:it.z,r:1.2*it.s})}),K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),e.add(K),K},f=d(Cx(),a,[16777215],5.3,.22),m=d(Px(),o,$t.treeOlive,3.6,.16),x=d(Lx(),l,$t.treePine,6.2,.2),g=d(Ix(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),p={cyp:f,oli:m,pin:x,bus:g},v=new Jt().makeScale(0,0,0),_=(D,O)=>{let W=p[D];W&&(W.setMatrixAt(O,v),W.instanceMatrix.needsUpdate=!0)},b=[$t.rock,$t.rockDark,11708820,9077880];for(let D=0;D<3;D++){let O=h.filter((q,Y)=>Y%3===D),W=Pu(Ux(11+D*7),O.length,1,0,{roughness:.96});O.forEach((q,Y)=>{n.position.set(q.x,Lt(q.x,q.z)-q.s*.12,q.z),n.rotation.set(en(-.1,.1),q.rot,en(-.1,.1)),n.scale.set(q.s,q.s*en(.7,1.1),q.s*en(.85,1.2)),n.updateMatrix(),W.setMatrixAt(Y,n.matrix),s.setHex(Cu(b)).multiplyScalar(en(.85,1.12)),W.setColorAt(Y,s)}),W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),e.add(W)}let R=Dx(),T=new Ve({vertexColors:!0,roughness:1});gi(T,1,.5);let A=new Ne(R,T,t);A.receiveShadow=!1,A.castShadow=!1,A.frustumCulled=!1;let U=0;for(let D=0;D<t*5&&U<t;D++){let O=en(-72,72),W=en(-72,72),q=Lt(O,W);if(q<1.05||Ds(O,W,0)||xn(O,W,0)||Dn(O,W)>.7||mi(O,W)>.3&&Ha()<.9)continue;let Y=tn.fbm(O*.09+2,W*.09-5,2)*.5+.5;if(Ha()>Y*1.3)continue;let Z=en(.32,.7)*(.7+Y*.6);n.position.set(O,q-.02,W),n.rotation.set(0,en(0,6.28),0),n.scale.set(Z*1.3,Z,Z*1.3),n.updateMatrix(),A.setMatrixAt(U,n.matrix);let K=fe(.42,.72,tn.fbm(O*.045+30,W*.045-10,3)*.5+.5);s.setHex($t.grassLush).lerp(new tt($t.grassDry),K).multiplyScalar(en(.85,1.25)),A.setColorAt(U,s),U++}A.count=U,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),e.add(A);let y=new ae;y.add(new ws(.07,0),P(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),y.add(ot(.012,.012,.28,3),P(),5799994);let E=new Ve({vertexColors:!0,roughness:.7});gi(E,.36,.5);let F=1800,V=new Ne(y.build(),E,F);V.frustumCulled=!1;let $=[15979322,16249832,11561680,15231578,15769648],C=0;for(let D=0;D<F*6&&C<F;D++){let O=en(-70,70),W=en(-70,70),q=Lt(O,W);if(q<1.2||q>7||Ds(O,W,0)||xn(O,W)||mi(O,W)>.2||Dn(O,W)>.6)continue;let Y=tn.fbm(O*.15+5,W*.15-8,2);if(Y<.12)continue;n.position.set(O,q-.02,W),n.rotation.set(0,en(0,6),0);let Z=en(.8,1.5);n.scale.set(Z,Z,Z),n.updateMatrix(),V.setMatrixAt(C,n.matrix),s.setHex($[Math.floor(Y*40)%$.length]),V.setColorAt(C,s),C++}return V.count=C,V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),e.add(V),i.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:_}}function Iu(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=new Ea(t),r=new De(2,2);r.rotateX(-Math.PI/2);let a=new He({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Ne(r,a,i.length),l=new le;return i.forEach((c,h)=>{l.position.set(c.x,Lt(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var ql={uNight:{value:0}},Fx={A:new tt($t.teamA),B:new tt($t.teamB)};function xi(i){let t=new Ve({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=de.time,e.uniforms.uTeam={value:Fx[i]},e.uniforms.uNight=ql.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+i,t}var ft=$t,Ox=new tt(ft.wall),zx=i=>Ox.clone().offsetHSL((i-.5)*.03,(i-.5)*.1,(i-.5)*.08),zs={extra:{aTeam:1}},Yl={extra:{aGlow:1}};function Hi(i,t,e,n,s,r,a=0){i.add(at(s+.3,r+.18,.16),P(t,e,n,1,1,1,0,a,0),ft.timberDark),i.add(at(s,r,.2),P(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function Fn(i,t,e,n,s,r,a=0){i.add(at(s+.14,r+.14,.1),P(t,e-.07,n,1,1,1,0,a,0),ft.timberDark),i.add(at(s,r,.14),P(t,e,n+.01,1,1,1,0,a,0),14263882,Yl)}function Vi(i,t,e,n,s,r=0,a=.5){for(let o=0;o<s;o++){let l=-t/2+(o+.5)*(t/s);i.add(ot(.09,.09,a,6),P(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),ft.timber,{grad:[0,a,.6,1]})}}function Xl(i,t,e,n,s,r=.35){i.add(at(t+.3,r,.28),P(0,n,e/2+.07),s,{grad:[0,r,.8,1.1]}),i.add(at(t+.3,r,.28),P(0,n,-e/2-.07),s,{grad:[0,r,.8,1.1]}),i.add(at(.28,r,e),P(t/2+.07,n,0),s,{grad:[0,r,.8,1.1]}),i.add(at(.28,r,e),P(-t/2-.07,n,0),s,{grad:[0,r,.8,1.1]})}function Uu(i,t,e,n,s){i.add(at(.9*s,.25*s,.4*s),P(t,e,n),ft.stone,{grad:[0,.25*s,.8,1.1]}),i.add(Ge(.16*s,1*s,6),P(t-.32*s,e+.22*s,n,1,1,1,0,0,.35),ft.stone,{grad:[0,1*s,.85,1.2]}),i.add(Ge(.16*s,1*s,6),P(t+.32*s,e+.22*s,n,1,1,1,0,0,-.35),ft.stone,{grad:[0,1*s,.85,1.2]})}function Bx(i,t,e,n,s){i.add(ot(.34,.34,.2,8),P(t,e,n),2761760,{grad:[0,.2,.8,1]}),i.add(ot(.42,.28,s,10),P(t,e+.2,n),12075050,{grad:[0,s,.7,1.15]}),i.add(ot(.5,.42,.28,10),P(t,e+.2+s,n),1906708,{grad:[0,.28,.8,1.1]}),i.add(at(1.1,.22,1.1),P(t,e+.48+s,n),ft.stone,{grad:[0,.22,.85,1.1]})}function Va(i,t,e,n,s,r,a=0){i.add(ot(.07,.09,s,6),P(t,e,n,1,1,1,0,a,0),ft.timberDark,{grad:[0,s,.6,1]}),i.add(jt(.16,0),P(t,e+s+.1,n),ft.bronze);let o=new De(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;i.add(l,P(t,e+s-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),i.add(c,P(t,e+s-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function Wa(i,t,e,n,s,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let f=u*(r/2)*(1-d/l),m=u*(r/2)*(1-(d+1)/l),x=h(f),g=h(m),p=new re,v=u>0?[-s/2,x,f,s/2,x,f,s/2,g,m,-s/2,x,f,s/2,g,m,-s/2,g,m]:[-s/2,x,f,s/2,g,m,s/2,x,f,-s/2,x,f,-s/2,g,m,s/2,g,m];p.setAttribute("position",new Vt(v,3)),i.add(p,P(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new re,f=u>0?[s/2,0,-r/2,s/2,0,r/2,s/2,a,0]:[-s/2,0,r/2,-s/2,0,-r/2,-s/2,a,0];d.setAttribute("position",new Vt(f,3)),i.add(d,P(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function kx(i){let t=new ae,e=ft.wall;t.add(at(13,.7,10),P(0,-.5,0),ft.stone,{grad:[-.5,.2,.7,1.05]}),t.add(at(12,.4,9),P(0,.2,0),ft.stone,{grad:[.2,.6,.85,1.1]}),t.add(at(5.2,.2,1.1),P(0,0,5.4),ft.stone,{grad:[0,.2,.8,1]}),t.add(at(5,.2,.8),P(0,.2,4.95),ft.stone,{grad:[0,.2,.9,1.1]}),t.add(at(8.4,.5,6.2),P(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(at(8,3,5.8),P(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(at(8.1,.45,5.9),P(0,3.15,-.4),8947848,{...zs}),Vi(t,8,3.55,2.55,14,0,.7),Vi(t,8,3.55,-3.35,14,0,.7),t.add(at(8.6,.25,6.4),P(0,4,-.4),ft.timber,{grad:[4,4.25,.7,1]}),Xl(t,8.4,6.2,4.25,e,.5),t.add(at(4.6,2.1,3.8),P(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(at(4.7,.3,3.9),P(.3,6.35,-1.2,1,1,1),ft.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,s=4.7,r=1.5,a=.3,o=-1.2,l=6.5;Wa(t,a,l,o,n,s,r,ft.roofClay,8),t.add(ot(.12,.12,n+.8,6),P(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),ft.timber),Uu(t,a-2.7,l+r-.1,o,1.1),Uu(t,a+2.7,l+r-.1,o,1.1),t.add(ot(.45,.55,.8,8),P(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(at(7.4,.2,2.6),P(0,.6,3.25),ft.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])Bx(t,c,.8,3.7,2.35);t.add(at(7.6,.35,2.4),P(0,4.1,3.2),ft.timber,{grad:[4.1,4.45,.7,1]}),t.add(at(7.7,.5,.3),P(0,4.4,4.45),8947848,{...zs}),t.add(at(7.6,.18,2.5),P(0,4.45,3.2),ft.roofClay,{grad:[4.45,4.65,.8,1.1]}),Hi(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])Fn(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])Fn(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(at(3.2,2.3,4.4),P(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(at(3.4,.22,4.6),P(c*5.6,2.9,-.8),ft.timber,{grad:[2.9,3.12,.7,1]}),Xl(t,3.2,4.4,3.12,e,.38),Vi(t,3.2,2.7,1.45,5,0,.5),Fn(t,c*5.6,1.6,1.42,.5,.7);Va(t,-5.9,.5,4.6,6.2,2.2),Va(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(ot(.22,.36,.7,8),P(c,.2,5.9),ft.bronze,{grad:[0,.7,.7,1.2]}),t.add(jt(.2,0),P(c,1,5.9),16747050,{...Yl});return t.build()}function Zl(i,t){let e=new ae,n=c=>{let h=Math.sin(i*91.7+c*17.3)*43758.5;return h-Math.floor(h)},s=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=zx(n(4)),l=(i-1)%5;if(e.add(at(s+.3,.55,r+.3),P(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(s,r)*.5+.1;e.add(ot(c,c+.08,a+.3,12),P(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(Ge(c+.55,2.1,12),P(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(ot(.1,.1,.5,5),P(0,.3+a+2,0),ft.timberDark),Hi(e,0,.3,c+.02,.85,1.55),Fn(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?s*1.35:l===4?s*.72:s,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(at(c,u,h),P(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(at(c+.2,.2,h+.2),P(0,.3+u,0),ft.timber,{grad:[0,.2,.7,1]}),Xl(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(at(c+.25,.14,h+.25),P(0,.3+u,0),ft.timber),Wa(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(at(.4,1.2,.4),P(c*.28,.3+u+.6,-h*.15),ft.stone)}Vi(e,c,u-.05,h/2,5,0,.45),Vi(e,c,u-.05,-h/2,5,0,.45),Hi(e,-c*.18,.3,h/2+.02,.85,1.55),Fn(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&Fn(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&Fn(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(at(.5,.2,.5),P(-c*.18,.3,h/2+.55),ft.stone),l===0&&(n(6)>.5?(e.add(at(c*.55,1.4,h*.6),P(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(at(c*.62,.18,h*.68),P(-c*.12,2.1+u,-h*.1),ft.timber),Fn(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(ot(.3,.38,.6,8),P(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(ot(.12,.3,.2,8),P(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(at(.6,.38*(c+1),.5),P(s/2+.35,.3,-r*.35+c*.5),ft.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(ot(.05,.06,1.7,5),P(-s/2-.9,.2,r*.35),ft.timberDark),e.add(ot(.05,.06,1.7,5),P(-s/2-.9,.2,-r*.1),ft.timberDark),e.add(ot(.04,.04,r*.5,5),P(-s/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),ft.timber);let c=new De(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,P(-s/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new De(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,P(-s/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),ft.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(ot(.2,.3,.55,8),P(s*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(ot(.16,.22,.4,8),P(s*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function $l(){let i=new ae;i.add(at(8.6,.3,6.4),P(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])i.add(ot(.2,.24,3,7),P(r,.2,a),ft.timber,{grad:[.2,3.2,.65,1.05]});i.add(at(8.8,.22,.4),P(0,3.15,2.8),ft.timberDark),i.add(at(8.8,.22,.4),P(0,3.15,-2.8),ft.timberDark);let t=9.6,e=7,n=2.3;Wa(i,0,3.2,0,t,e,n,13214810,12),i.add(at(9.8,.2,.5),P(0,3.2+n-.05,0),6965802),i.add(at(9.7,.4,.2),P(0,2.7,3.2),8947848,{...zs});let s=(r,a,o,l)=>{i.add(ot(.2*o,.35*o,.45*o,8),P(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),i.add(jt(1,1),P(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),i.add(ot(.12*o,.17*o,.35*o,8),P(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)s(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)s(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)i.add(jt(1,1),P(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)i.add(at(.9,.7,.9),P(1.6+r*1,.2,1.4),ft.timber,{grad:[.2,.9,.7,1.05]});return i.add(at(1.1,.7,1.1),P(2,.9,1.45,1,1,1,0,.4,0),8213808),i.add(at(1.8,.2,1.1),P(-1.2,.55,1.4),ft.timber),i.add(ot(.45,.45,.12,12),P(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),ft.timberDark),i.add(ot(.45,.45,.12,12),P(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),ft.timberDark),i.build()}function Ga(i){let t=new ae,e=9,n=7;t.add(at(e+.8,.14,n+.8),P(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let s=12;for(let a=0;a<s;a++){let o=-n/2+(a+.5)*(n/s);t.add(at(e,.22,n/s*.55),P(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+i)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+i);t.add(Ge(.1,h,4),P(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(ot(.07,.09,.8,5),P(a,0,o),ft.timber);t.add(ot(.05,.07,1.9,5),P(e/2-1.3,0,.5),ft.timber),t.add(ot(.04,.04,1.2,5),P(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),ft.timber),t.add(jt(.22,1),P(e/2-1.3,2,.5),14272928),t.add(Ge(.34,.3,6),P(e/2-1.3,2.15,.5),6965802);let r=new De(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,P(e/2-1.3,1.45,.5),ft.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function Kl(i){let t=new ae;t.add(at(12.4,.5,6.6),P(0,-.2,0),ft.stone,{grad:[-.2,.3,.7,1.05]}),t.add(at(11.4,2.5,4.4),P(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(at(11.5,.4,4.5),P(0,2.2,-.8),8947848,{...zs}),Vi(t,11.4,2.7,1.43,16,0,.6),Vi(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,s=1.9;Wa(t,0,2.8,-.8,e,n,s,ft.roofClay,8),t.add(ot(.1,.1,e+.6,6),P((e+.6)/2,2.8+s,-.8,1,1,1,0,0,Math.PI/2),ft.timber),Hi(t,0,.3,1.43,1.9,2),Hi(t,-4,.3,1.43,1.4,1.8),Hi(t,4,.3,1.43,1.4,1.8),Fn(t,-2,1.5,1.45,.45,.6),Fn(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(at(.12,1.1,.12),P(a,.2,2.5),ft.timberDark),t.add(at(1,.1,.1),P(a+.5,.9,2.5),ft.timberDark),t.add(ot(.025,.025,2.4,4),P(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(Ge(.06,.22,4),P(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(ot(.5,.5,.1,14),P(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...zs}),t.add(jt(.14,0),P(-3.6+r*2.4,1.3,1.62),ft.bronze);t.add(ot(3.2,3.2,.1,24),P(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(ot(.12,.14,1.9,6),P(r,0,6.4),ft.timber),t.add(at(.9,.12,.12),P(r,1.3,6.4),ft.timber),t.add(jt(.2,0),P(r,1.85,6.4),13087364);return Va(t,5.6,0,3.1,5.2,1.8),t.build()}function Hx(i){let t=new ae;t.add(ot(2.6,2.9,.6,10),P(0,-.3,0),ft.stone,{grad:[0,.6,.7,1.1]}),t.add(ot(1.7,2.2,6.4,10),P(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(ot(1.75,1.75,.5,10),P(0,3.7,0),8947848,{...zs}),t.add(ot(2.35,1.75,.6,10),P(0,6.5,0),ft.timber,{grad:[6.5,7.1,.7,1]}),t.add(ot(2.4,2.4,.22,10),P(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(at(.7,.8,.5),P(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}Hi(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(at(.2,.7,.35),P(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...Yl});return t.add(ot(.07,.09,4,6),P(0,7,0),ft.timberDark),Va(t,0,7,0,4.2,2),t.build()}function Vx(){let i=new ae,t=15;i.add(at(t,.22,1.9),P(-t/2+1,.55,0),ft.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)i.add(at(.02,.01,1.92),P(-t+1+e*(t/28),.77,0),ft.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])i.add(ot(.13,.15,2.6,6),P(-t+1.3+e*2.2,-1.6,n),ft.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)i.add(ot(.2,.2,.5,8),P(-t+3+e*4,.77,1.2),6965802);return i.add(at(1,.6,.8),P(-3.8,.77,-.6),ft.timber),i.add(at(.9,.5,.7),P(-4.2,.77,.5,1,1,1,0,.3,0),8213808),i.add(ot(.18,.28,.55,8),P(-6.1,.77,-.5),10834735),i.add(ot(.18,.28,.55,8),P(-6.5,.77,.3),9652266),i.build()}function Du(i){let t=new ae,e=9,n=14,s=new re,r=[],a=[],o=[],l=_=>{let b=_/n,R=(b-.5)*e,T=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),A=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),U=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:R,beam:T,sheer:A,keel:U}},c=(_,b,R)=>[_,b,R],h=(_,b,R,T,A)=>{r.push(..._,...b,...R);for(let U=0;U<3;U++)a.push(T.r,T.g,T.b),o.push(A)},u=new tt(9067058),d=new tt(5913122),f=new tt(8947848);for(let _=0;_<n;_++){let b=l(_),R=l(_+1);for(let T of[-1,1]){let A=c(b.x,b.keel,0),U=c(R.x,R.keel,0),y=c(b.x,(b.keel+b.sheer)*.4,T*b.beam),E=c(R.x,(R.keel+R.sheer)*.4,T*R.beam),F=c(b.x,b.sheer,T*b.beam*.92),V=c(R.x,R.sheer,T*R.beam*.92),$=c(b.x,b.sheer-.34,T*b.beam*.97),C=c(R.x,R.sheer-.34,T*R.beam*.97);T>0?(h(A,U,E,d,0),h(A,E,y,d,0),h(y,E,C,u,0),h(y,C,$,u,0),h($,C,V,f,1),h($,V,F,f,1)):(h(A,E,U,d,0),h(A,y,E,d,0),h(y,C,E,u,0),h(y,$,C,u,0),h($,V,C,f,1),h($,F,V,f,1))}}s.setAttribute("position",new Vt(r,3)),s.setAttribute("color",new Vt(a,3)),s.setAttribute("aTeam",new Vt(o,1));let m=s.attributes.position;for(let _=0;_<m.count;_+=3);s.computeVertexNormals(),t.add(at(e*.78,.12,1.9),P(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let _=0;_<5;_++)t.add(at(.12,.2,2.5),P(-3+_*1.5,.82,0),ft.timber);let x=_=>{t.add(ot(.11,.17,2.2,6),P(_*(e/2-.1),.7,0,1,1,1,0,0,-_*.45),ft.timber),t.add(jt(.3,0),P(_*(e/2+.7),3,0),ft.bronze)};x(1),x(-1),t.add(ot(.12,.17,6.6,7),P(.4,.6,0),ft.timberDark,{grad:[.6,7.2,.7,1]}),t.add(ot(.07,.07,4.6,6),P(2.7,6,0,1,1,1,0,0,Math.PI/2),ft.timber),t.add(ot(.07,.07,4.6,6),P(2.7,2.8,0,1,1,1,0,0,Math.PI/2),ft.timber);let g=new De(4.3,3.1,10,6);g.translate(0,1.55,0),t.add(g,P(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(_,b)=>({aTeam:Math.floor((_+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let _=0;_<4;_++)for(let b of[-1,1])t.add(ot(.035,.035,2.3,4),P(-2.2+_*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let _=0;_<3;_++)t.add(ot(.2,.3,.55,8),P(-1.8+_*.5,.64,.4),10834735);let p=t.build();return Gx([s,p])}function Gx(i){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new re,n=0;for(let s of i)n+=s.attributes.position.count;for(let s of t){let r=s==="position"||s==="color"||s==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of i){let c=l.attributes[s];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(s,new be(a,r))}return e}function Nu(i){let t=xi("A"),e=xi("B"),n={},s=(a,o,l,c,h,u,d)=>{let f=new ie(o,l);return f.castShadow=!0,f.receiveShadow=!0,f.position.set(c,d??Lt(c,h),h),f.rotation.y=u,i.add(f),n[a]=f,f},r=a=>Tn(a);return s("hearth",kx("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);s(a,Zl(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),s("store",$l(),t,r("store").x,r("store").z,r("store").rot,2.45),s("field1",Ga(1),(()=>{let a=xi("A");return gi(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),s("field2",Ga(2),(()=>{let a=xi("A");return gi(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),s("barracks",Kl("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),s("tower",Hx("A"),t,r("tower").x,r("tower").z,r("tower").rot),s("pier",Vx(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}var Fu=["worker","holder","slinger","runner","chief"],nn=$t;var Wx=`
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
`;function Jl(i,t,e){i.onBeforeCompile=n=>{n.uniforms.uTime=de.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${Wx}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},i.customProgramCacheKey=()=>"unit"+t+e}function gr(i,t,e,n=.16,s=0){i.add(jt(n,1),P(0,t,s,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),i.add(jt(.035,0),P(0,t-.01,s+n*.95),3810328)}function xr(i,t,e=0,n=!0,s=.075){for(let[r,a]of[[1,1],[-1,2]])i.add(ot(s*.8,s,.6,6),P(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&i.add(ot(s*.95,s*1.15,.3,6),P(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&i.add(at(.12,.06,.24),P(r*.11,0,.05),4862752,{extra:{aPart:a}})}function _r(i,t,e=15260864){for(let[n,s]of[[1,3],[-1,4]])i.add(ot(.045,.06,.5,6),P(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:s}}),i.add(jt(.06,0),P(n*.3,.6,0),t,{extra:{aPart:s}}),i.add(ot(.065,.075,.2,6),P(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:s}})}var _n={aTeam:1};function vr(i,t,e=.3,n=1.12,s=0,r=4862752){i.add(ot(e*.85,e*.7,n-.62,8),P(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),i.add(ot(e*.74,e*.74,.07,8),P(0,.78,0,1,1,.7),r),s&&i.add(ot(e*.72,e*1.05,s,9),P(0,.62-s+.1,0,1,1,.8),t,{grad:[.62-s,.7,.8,1.05]})}function Xx(){let i=new ae,t=13209443;return xr(i,13281146,0,!0),vr(i,14930856,.28,1.1,.22),_r(i,t,14008977),gr(i,1.27,t),i.add(ot(.3,.3,.025,12),P(0,1.4,0),14730090),i.add(Ge(.16,.14,8),P(0,1.4,0),13676629),i.add(jt(.2,1),P(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),i.add(at(.5,.06,.34),P(0,1.05,-.12),8947848,{extra:_n}),i.add(ot(.02,.025,.95,5),P(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),i.add(at(.3,.06,.1),P(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),i.build()}function qx(){let i=new ae,t=12156244;return xr(i,12556906,nn.bronze,!0,.085),vr(i,15326659,.34,1.14,.2),i.add(at(.66,.1,.38),P(0,.62,0),8947848,{extra:_n,grad:[.62,.72,1,1]}),i.add(ot(.3,.26,.38,8),P(0,.78,0,1,1,.72),nn.bronze,{grad:[.78,1.16,.75,1.3]}),_r(i,t,15326659),gr(i,1.3,t,.15),i.add(jt(.2,1),P(0,1.34,0,1,.85,1),nn.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),i.add(at(.05,.2,.42),P(0,1.5,-.02),8947848,{extra:_n}),i.add(at(.05,.16,.12),P(.17,1.22,.06),nn.bronze),i.add(at(.05,.16,.12),P(-.17,1.22,.06),nn.bronze),i.add(ot(.44,.44,.07,16),P(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),i.add(ot(.46,.46,.05,16),P(.4,.64,.1,1,1,1,Math.PI/2,0,0),nn.bronze,{extra:{aPart:3}}),i.add(jt(.1,1),P(.4,1.06,.2,1,1,.5),nn.bronze,{extra:{aPart:3}}),i.add(ot(.022,.026,2.3,5),P(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),i.add(Ge(.065,.3,5),P(-.3,1.95,.2),13813671,{extra:{aPart:4}}),i.build()}function Yx(){let i=new ae,t=14726284;return xr(i,13217920,0,!0,.065),vr(i,13809798,.25,1.08,.17),i.add(at(.5,.07,.34),P(0,.62,0),8947848,{extra:_n,grad:[.62,.7,1,1]}),_r(i,t,13809798),gr(i,1.24,t,.145),i.add(ot(.155,.155,.05,10),P(0,1.27,0),8947848,{extra:_n}),i.add(jt(.16,1),P(0,1.33,-.02,1,.5,1),3810328),i.add(jt(.12,1),P(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),i.add(jt(.04,0),P(.2,.84,.1),10131088),i.add(ot(.012,.012,.8,4),P(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),i.add(jt(.045,0),P(-.3,.2,.1),10131088,{extra:{aPart:4}}),i.add(at(.07,.1,.05),P(-.3,.62,.12),8018486,{extra:{aPart:4}}),i.build()}function Zx(){let i=new ae,t=14263418;xr(i,10123858,0,!0,.07),vr(i,9402966,.25,1.08,.12,4862752),i.add(at(.5,.07,.32),P(0,.9,0),8947848,{extra:_n,grad:[.9,.97,1,1]}),_r(i,t,9402966),gr(i,1.24,t,.145),i.add(jt(.165,1),P(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),i.add(at(.04,.22,.04),P(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:_n}),i.add(ot(.27,.27,.05,12),P(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),i.add(jt(.07,1),P(.36,1.05,.18,1,1,.5),nn.bronze,{extra:{aPart:3}});for(let e of[0,.07])i.add(ot(.016,.018,1.5,4),P(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return i.add(Ge(.045,.2,4),P(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),i.build()}function $x(){let i=new ae,t=12156244;xr(i,12556906,nn.bronze,!0,.09),vr(i,15326659,.36,1.16,.24),i.add(ot(.36,.3,.42,8),P(0,.78,0,1,1,.74),nn.bronze,{grad:[.78,1.2,.75,1.35]}),i.add(at(.7,.1,.4),P(0,.62,0),8947848,{extra:_n,grad:[.62,.72,1,1]}),_r(i,t,nn.bronze),gr(i,1.32,t,.155),i.add(jt(.21,1),P(0,1.36,0,1,.9,1),nn.bronze,{grad:[1.2,1.55,.75,1.4]}),i.add(at(.08,.32,.5),P(0,1.5,-.02),8947848,{extra:_n}),i.add(at(.06,.12,.62),P(0,1.8,-.04),8947848,{extra:_n});let e=new De(.64,.95,1,1);e.translate(0,-.47,0),i.add(e,P(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:_n});let n=e.clone();return n.rotateY(Math.PI),i.add(n,P(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:_n}),i.add(ot(.38,.38,.06,16),P(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),i.add(ot(.4,.4,.045,16),P(.42,.7,.1,1,1,1,Math.PI/2,0,0),nn.bronze,{extra:{aPart:3}}),i.add(at(.07,1,.025),P(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),i.add(at(.2,.04,.05),P(-.3,.07,.24),nn.bronze,{extra:{aPart:4}}),i.build()}var Kx={worker:Xx,holder:qx,slinger:Yx,runner:Zx,chief:$x},Jx={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28},jl=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let s=Kx[t](),r=s.attributes.position.count;for(let l of["aPart","aTeam"])s.attributes[l]||s.setAttribute(l,new Vt(new Float32Array(r),1));let a=new Ve({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:aa,stencilZPass:iu});Jl(a,!0,!0),this.mesh=new Ne(s,a,e),this.anim=new Ni(new Float32Array(e*4),4),this.anim.setUsage(au),this.tcol=new Ni(new Float32Array(e*3),3),s.setAttribute("aAnim",this.anim),s.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new Di({depthPacking:hr});Jl(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Ne(s,jx(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};function jx(){let i=new He({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:Ll,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:su,stencilFail:Rn,stencilZFail:Rn,stencilZPass:Rn});Jl(i,!1,!1);let t=i.onBeforeCompile;return i.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},i.customProgramCacheKey=()=>"unitxray",i}var Qx={A:new tt($t.teamA),B:new tt($t.teamB)},Ou={idle:0,walk:1,work:2,fight:3},Bs=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new le;this.meshes={};for(let n of Fu)this.meshes[n]=new jl(n,n==="chief"?40:e,t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:Jx[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,Ou[n.mode],1,Math.random());let s=Qx[n.team];return e.tcol.setXYZ(n.slot,s.r,s.g,s.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],s=Lt(e.x,e.z);this.d.position.set(e.x,s,e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,Ou[e.mode],r,n.anim.getW(e.slot))}for(let e of Fu){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}};var ks={uNight:{value:0},uPx:{value:1}};function Xa(i){let t=new re,e=new Float32Array(i.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new be(new Float32Array(i.count*3),3)),t.setAttribute("aSeed",new be(e,4)),t.boundingSphere=new Sn(i.origin.clone(),200);let n=new me({transparent:!0,depthWrite:!1,blending:i.additive?xs:li,uniforms:{uTime:de.time,uWind:de.wind,uNight:ks.uNight,uPx:ks.uPx,uOrigin:{value:i.origin},uLife:{value:i.life},uSpread:{value:i.spread},uVel:{value:i.vel},uWindK:{value:i.wind??0},uS0:{value:i.size0},uS1:{value:i.size1},uC0:{value:new tt(i.color0)},uC1:{value:new tt(i.color1)},uAlpha:{value:i.alpha},uFlick:{value:i.flicker??0},uNightOnly:{value:i.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),s=new Sa(t,n);return s.frustumCulled=!1,s.renderOrder=5,s}function zu(i){let t=Tn("hearth"),e=(r,a,o)=>new I(r,a,o),n=[],s=(r,a,o,l=1)=>Xa({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(s(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=Tn(r);n.push(s(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(Xa({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(Xa({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(Xa({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)i.add(r);return n}var qa=class{constructor(t){this.el=t;this.target=new I(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new I(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.lx=0;this.ly=0;this.mouse=new pt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new Cs;this.cam=new Ke(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag=!1}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.drag){let n=this.tDist*.0016,s=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=s*.005:this.pan(-s*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),s=Qe(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-s/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=s},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),s=Math.cos(this.tYaw);this.tT.x+=t*s+e*n,this.tT.z+=-t*n+e*s}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let s=(2.5-e.y)/n.y,r=new I;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,s),s=(Lt(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,s)}update(t,e){let n=this.keys,s=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*s,a*s),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=Qe(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=Qe(this.tDist*(1+t*1.2),14,120)),this.tT.x=Qe(this.tT.x,-wn,wn),this.tT.z=Qe(this.tT.z,-wn,wn);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),f=d*d*(3-2*d),m=new I(-58,22,30),x=new I(this.tT.x,0,this.tT.z);this.target.set(Le.lerp(-28,this.tT.x,f),2.5,Le.lerp(14,this.tT.z,f)),this.yaw=Le.lerp(-.7,this.tYaw,f),this.dist=Le.lerp(28,this.tDist,f),this.pitch=Le.lerp(.5,.92,f),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=Lt(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}};var _i=["Mat","Virke","Malm"],Bu=0,t_=1,e_=2,Hs=3,n_=[14,16,18,20],i_=10,ku=5,Yt={hearth:0,house:1,store:2,field:3,barracks:4,tower:5},$a=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn"],jn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,0,0]],Ya=[0,500,600,400,1e3,0],yr=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9]],s_=8,r_=20,a_=150,Gi=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150]],br=[300,400,400,440,800],Mr=[[0],[],[],[],[1,2,3]],o_=[0,10,17,23,28,32,36,40],Za=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.jbld=new Int32Array(1200);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}setupWorld(t,e){let n=Os(),s={x:4,z:0},r=c=>(c.x-s.x)**2+(c.z-s.z)**2,a=(c,h)=>c.forEach((u,d)=>{r(u)<3025&&this.nodes.push({x:u.x,z:u.z,type:t_,kind:h,idx:d,amt:40,alive:!0,reach:2.7,bld:-1})});a(n.cyp,"cyp"),a(n.oli,"oli"),a(n.pin,"pin"),n.bus.forEach((c,h)=>{r(c)<1444&&this.nodes.push({x:c.x,z:c.z,type:Bu,kind:"bus",idx:h,amt:150,alive:!0,reach:1.7,bld:-1})});let o=n.rocks.map((c,h)=>({r:c,idx:h})).filter(c=>c.r.s>1.2&&r(c.r)<4900).sort((c,h)=>r(c.r)-r(h.r)||c.idx-h.idx).slice(0,8);for(let c of o)this.nodes.push({x:c.r.x,z:c.r.z,type:e_,kind:"ore",idx:c.idx,amt:400,alive:!0,reach:c.r.s*.85+2.2,bld:-1});let l=c=>ki.find(h=>h.id===c);for(let c of mr){let h=l(c.id),u=c.id==="hearth"?0:c.id.startsWith("house")?1:c.id==="store"?2:c.id==="barracks"?4:5,d=c.r??c.hw,f=c.r??c.hd;this.buildings.push({id:this.buildings.length,kind:u,team:0,x:h.x,z:h.z,c:t(h.rot),s:e(h.rot),hw:d,hd:f,cz:c.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:h.x,rz:h.z+8,rnode:-1,hp:1})}for(let c of["field1","field2"]){let h=l(c);this.addField(h.x,h.z,!0)}for(let c=0;c<2;c++)this.res[c*3]=250,this.res[c*3+1]=250,this.res[c*3+2]=60}addField(t,e,n,s=0){let[r,a]=yr[Yt.field],o={id:this.buildings.length,kind:Yt.field,team:s,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:Ya[Yt.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:1};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:Hs,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=r_;for(let n of this.buildings)n.team===t&&n.done&&n.kind===Yt.house&&(e+=s_);return Math.min(a_,e)}pop(t,e=!0){let n=0,s=this.sim;for(let r=0;r<s.count;r++)s.team[r]===t&&n++;if(e)for(let r of this.buildings)r.team===t&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let s=e-t.x,r=n-t.z;return{lx:s*t.c-r*t.s,lz:s*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:s,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(s)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:s,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,s)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(s)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(s)?h=r>=0?t.hd+a:-t.hd-a:c=s>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,s){let[r,a]=yr[t],o=this.sim,l=o.grid;for(let f of this.buildings){if(f.kind===Yt.field&&t!==Yt.field)continue;let m=Math.abs(e-f.x)-(r+f.hw),x=Math.abs(n-f.z)-(a+f.hd);if(f.c===1&&m<.2&&x<.2||f.c!==1&&Math.hypot(e-f.x,n-f.z)<f.hw+f.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let f=u;f<=d;f++)for(let m=c;m<=h;m++)if(m<0||f<0||m>=l.n||f>=l.n||l.blocked[f*l.n+m])return"Marken g\xE5r inte att bygga p\xE5";for(let f=0;f<o.count;f++){let m=o.x[f]/Zt,x=o.z[f]/Zt;if(Math.abs(m-e)<r+.5&&Math.abs(x-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),s=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz);for(let o=r;o<=a;o++)for(let l=n;l<=s;l++)e.blocked[o*e.n+l]=1;this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let s=0;s<3;s++)this.res[t*3+s]-=n*e[s]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,s)=>n-s)}gather(t,e){let n=this.nodes[e];if(!n||!n.alive)return;let s=this.sim;for(let r of this.workers(t)){if(n.type===Hs&&this.fieldCount(e,r)>=ku){this.msg("\xC5kern \xE4r full",s.team[r]);continue}this.ctype[r]!==n.type&&(this.carry[r]=0),this.ctype[r]=n.type,this.job[r]=1,this.jnode[r]=e,this.jtry[r]=0,this.orderTo(r,n.x,n.z)}}fieldCount(t,e=-1){let n=0;for(let s=0;s<this.sim.count;s++)s!==e&&this.job[s]>=1&&this.job[s]<=3&&this.jnode[s]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,s){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>4)return;let o=this.canPlace(e,n,s,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,jn[e]);if(l>=0){this.msg("F\xF6r lite "+_i[l],a);return}this.pay(a,jn[e],1);let c;if(e===Yt.field)c=this.addField(n,s,!1,a);else{let[h,u]=yr[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:s,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:Ya[e]*10,done:!1,queue:[],timer:0,rx:n,rz:s+u+2,rnode:-1,hp:1},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done))for(let s of this.workers(t)){this.job[s]=4,this.jnode[s]=e,this.jtry[s]=0;let r=this.edgePoint(n,this.sim.x[s]/Zt,this.sim.z[s]/Zt);this.orderTo(s,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||!(Mr[n.kind]??[]).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}let s=this.canAfford(n.team,Gi[e]);if(s>=0){this.msg("F\xF6r lite "+_i[s],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,Gi[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=br[e])}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,Gi[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=br[n.queue[0]]))}rally(t,e,n,s){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=s)}nearestNode(t,e,n,s,r){let a=-1,o=s*s;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===Hs&&this.fieldCount(l,r)>=ku)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let s=-1,r=1e18;for(let a of this.buildings){if(a.team!==t||!a.done||a.kind!==Yt.hearth&&a.kind!==Yt.store)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,s=a.id)}return s}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){let s=this.job[n];if(!s)continue;let r=t.x[n]/Zt,a=t.z[n]/Zt;if(s===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(s===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]>=n_[o.type]&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===Hs?Bu:o.type,o.type!==Hs&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=i_&&this.toDrop(n))}else if(s===3){let o=this.buildings[this.jbld[n]];if(!o){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===Hs?0:this.ctype[n];this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0;let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(s===4){let o=this.buildings[this.jnode[n]];if(!o||o.done){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(s===5){let o=this.buildings[this.jnode[n]];if(!o||o.done){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings){if(!n.done&&e[n.id]&&(n.prog+=o_[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.kind===Yt.field){let s=this.nodeOfField(n.id);s>=0&&(this.nodes[s].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let s=n.queue.shift(),r=this.spawnAt(n,s);n.queue.length&&(n.timer=br[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&s===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}toDrop(t){let e=this.sim,n=e.x[t]/Zt,s=e.z[t]/Zt,r=this.dropoffFor(e.team[t],n,s);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,s);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===Yt.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}spawnAt(t,e){let n=this.sim,s=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(s.x,s.z),a=n.freeCell(r.i,r.j),o=n.grid;return n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}idleWorkers(t){let e=[],n=this.sim;for(let s=0;s<n.count;s++)n.team[s]===t&&n.type[s]===0&&this.job[s]===0&&n.ord[s]===0&&e.push(s);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}};var Sr=20,Ka=1/Sr,Zt=256,ec=[1.4,1.7,1.9,2.8,1.9];var Ql=[1,1,0,-1,-1,-1,0,1],tc=[0,1,1,1,0,-1,-1,-1],l_=[10,14,10,14,10,14,10,14],c_=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],h_=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678],Ja=class{constructor(t,e=1200){this.grid=t;this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.cap=e;let n=t.n;this.eco=new Za(this);let s=()=>new Int32Array(e);this.x=s(),this.z=s(),this.px=s(),this.pz=s(),this.vx=s(),this.vz=s(),this.tx=s(),this.tz=s(),this.flowId=s(),this.lx=s(),this.lz=s(),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(n>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(n*n);for(let r=0;r<n;r++)for(let a=0;a<n;a++)if(!t.blocked[r*n+a])for(let o=0;o<8;o++){let l=a+Ql[o],c=r+tc[o];if(l<0||c<0||l>=n||c>=n||t.blocked[c*n+l]){this.near[r*n+a]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,s=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return s<0||r<0||s>=n.n||r>=n.n?!0:n.blocked[r*n.n+s]===1}blockedFx(t,e){let n=this.grid,s=(t>>8)-n.ox,r=(e>>8)-n.oz;return s<0||r<0||s>=n.n||r>=n.n?!0:n.blocked[r*n.n+s]===1}nearestFree(t,e){let n=this.grid,s=n.n;if(t=Math.min(s-1,Math.max(0,t)),e=Math.min(s-1,Math.max(0,e)),!n.blocked[e*s+t])return e*s+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=s||c>=s)&&!n.blocked[c*s+l])return c*s+l}return e*s+t}setupVillage(){this.eco.setupWorld(Hu,Vu)}spawn(t,e,n,s){if(this.count>=this.cap)return-1;let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*Zt),this.z[r]=this.pz[r]=Math.round(s*Zt),this.type[r]=t,this.team[r]=e,this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/Zt}wz(t){return this.z[t]/Zt}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,s=n.n,r=s*s,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=m=>{let x=c++;for(l[x]=m;x>0;){let g=x-1>>1;if(l[g]<=l[x])break;let p=l[g];l[g]=l[x],l[x]=p,x=g}},u=()=>{let m=l[0];l[0]=l[--c];let x=0;for(;;){let g=2*x+1,p=g+1,v=x;if(g<c&&l[g]<l[v]&&(v=g),p<c&&l[p]<l[v]&&(v=p),v===x)break;let _=l[v];l[v]=l[x],l[x]=_,x=v}return m};for(o[t]=0,h(t);c>0;){let m=u(),x=m&65535,g=m>>>16;if(g>o[x])continue;let p=x%s,v=x/s|0;for(let _=0;_<8;_++){let b=p+Ql[_],R=v+tc[_];if(b<0||R<0||b>=s||R>=s)continue;let T=R*s+b;if(n.blocked[T]||_&1&&(n.blocked[v*s+b]||n.blocked[R*s+p]))continue;let A=g+l_[_]+(this.near[T]?5:0);A<o[T]&&(o[T]=A,h(A<<16|T))}}let d=new Uint8Array(r).fill(255);for(let m=0;m<r;m++){if(o[m]>=a||m===t)continue;let x=m%s,g=m/s|0,p=a,v=255;for(let _=0;_<8;_++){let b=x+Ql[_],R=g+tc[_];if(b<0||R<0||b>=s||R>=s)continue;let T=R*s+b;o[T]>=a||n.blocked[T]||_&1&&(n.blocked[g*s+b]||n.blocked[R*s+x])||o[T]<p&&(p=o[T],v=_)}d[m]=v}let f={dir:d,cost:o,key:t};if(this.flows.set(t,f),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let m=this.flowOrder.shift();this.activeFlow(m)?this.flowOrder.push(m):this.flows.delete(m)}return f}invalidateFlows(){this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,s){let r=n-t,a=s-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}applyCmd(t){let e=this.eco;if(t.type==="gather"){e.gather(t.ids,t.node);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n));return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&e.clear(n);this.orderMove(t.ids,t.x,t.z)}}orderMove(t,e,n){let s={ids:t,x:e,z:n};{let r=s.ids.filter(v=>v>=0&&v<this.count).sort((v,_)=>v-_);if(!r.length)return;let a=this.grid,o=this.cellOf(s.x,s.z),l=this.nearestFree(o.i,o.j),c=l%a.n,h=l/a.n|0,u=a.ox+c+.5,d=a.oz+h+.5,f=this.flowFor(l),m=r.length,x=[],g=2.399963229728653;for(let v=0,_=0;x.length<m&&_<m*14;_++,v++){let b=.95*Math.sqrt(v+.5)*.9,R=v*g,T=s.x+0+b*Hu(R),A=s.z+0+b*Vu(R);if(this.isBlocked(T,A))continue;let U=this.cellOf(T,A),y=U.j*a.n+U.i;U.i<0||U.j<0||U.i>=a.n||U.j>=a.n||f.cost[y]>Math.round(b*15+40)||x.push([T,A])}for(;x.length<m;)x.push([u,d]);r.map(v=>({id:v,d:(this.x[v]/Zt-u)**2+(this.z[v]/Zt-d)**2})).sort((v,_)=>v.d-_.d||v.id-_.id).forEach((v,_)=>{let b=v.id;this.tx[b]=Math.round(x[_][0]*Zt),this.tz[b]=Math.round(x[_][1]*Zt),this.ord[b]=1,this.flowId[b]=f.key,this.stall[b]=0,this.lx[b]=this.x[b],this.lz[b]=this.z[b]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.applyCmd(a);this.queue.length=0}this.eco.step();let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){this.px[a]=this.x[a],this.pz[a]=this.z[a];let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let s=.85,r=s*s;for(let a=0;a<n;a++){let o=this.x[a]/Zt,l=this.z[a]/Zt,c=ec[this.type[a]],h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,f=(this.z[a]>>8)-e.oz>>1;for(let R=-1;R<=1;R++)for(let T=-1;T<=1;T++){let A=d+T,U=f+R;if(!(A<0||U<0||A>=this.hn||U>=this.hn))for(let y=this.head[U*this.hn+A];y!==-1;y=this.next[y]){if(y===a)continue;let E=o-this.x[y]/Zt,F=l-this.z[y]/Zt,V=E*E+F*F;if(V>=r)continue;let $=Math.sqrt(V),C,D;if($<.001){let W=a*2654435761>>>0&3;C=W&1?1:-1,D=W&2?1:-1,$=.001}else C=E/$,D=F/$;let O=(s-$)/s*(this.ord[y]?.7:1)*(this.team[y]===this.team[a]?1:1.2);h+=C*O,u+=D*O}}let m=0,x=0;if(this.ord[a]){let R=this.tx[a]/Zt,T=this.tz[a]/Zt,A=R-o,U=T-l,y=Math.sqrt(A*A+U*U);if((this.tick+a)%10===0){let E=Math.abs(this.x[a]-this.lx[a])/Zt+Math.abs(this.z[a]-this.lz[a])/Zt;this.lx[a]=this.x[a],this.lz[a]=this.z[a],E<c*.5*10*Ka?this.stall[a]+=10:this.stall[a]=0}if(y<.22||y<3.2&&this.stall[a]>=30||this.stall[a]>=120)this.ord[a]=0,this.stall[a]=0;else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,R,T)?1:0);let E=A/y,F=U/y;if(!this.los[a]){let $=this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if($){let C=o-e.ox-.5,D=l-e.oz-.5,O=Math.floor(C),W=Math.floor(D),q=C-O,Y=D-W,Z=0,K=0,it=0;for(let G=0;G<2;G++)for(let J=0;J<2;J++){let ht=O+J,_t=W+G;if(ht<0||_t<0||ht>=t||_t>=t)continue;let xt=$.dir[_t*t+ht];if(xt===255)continue;let Ct=(J?q:1-q)*(G?Y:1-Y)+.001;Z+=c_[xt]*Ct,K+=h_[xt]*Ct,it+=Ct}if(it>0){let G=Math.sqrt(Z*Z+K*K);G>.001&&(E=Z/G,F=K/G)}}}let V=Math.min(c,y/Ka);m=E*V,x=F*V}}let g=this.ord[a]?2.2:1.6;m+=h*g,x+=u*g;let p=Math.sqrt(m*m+x*x),v=c*1.25;p>v&&(m=m/p*v,x=x/p*v),!this.ord[a]&&p<.12&&(m=0,x=0);let _=Math.round((o+m*Ka)*Zt),b=Math.round((l+x*Ka)*Zt);this.blockedFx(_,b)&&(this.blockedFx(_,this.z[a])?this.blockedFx(this.x[a],b)?(_=this.x[a],b=this.z[a]):_=this.x[a]:b=this.z[a]),this.vx[a]=_-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=_,this.z[a]=b}this.tick++}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};e(this.tick),e(this.count),this.eco.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.isBlocked(this.x[e]/Zt,this.z[e]/Zt)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.ord[e]&&t++;return t}},Vs=1024,Gu=new Float64Array(Vs),Wu=new Float64Array(Vs);(()=>{let i=6.283185307179586;for(let t=0;t<Vs;t++){let e=t/Vs*i;e>3.141592653589793&&(e-=i);let n=0,s=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,s+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));Wu[t]=n,Gu[t]=s}})();function Xu(i){let t=i/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*Vs)&Vs-1}function Hu(i){return Gu[Xu(i)]}function Vu(i){return Wu[Xu(i)]}var u_=160;function qu(){let i=u_,t=-80,e=-80,n=new Uint8Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=t+o+.5,c=e+a+.5,u=Lt(l,c)<.25||Dn(l,c)>.9||xn(l,c,-1.5);!u&&yu(l,c,.1)&&(u=!0),n[a*i+o]=u?1:0}let s=Os(),r=(a,o,l)=>{let c=Math.floor(a-l-t),h=Math.floor(a+l-t),u=Math.floor(o-l-e),d=Math.floor(o+l-e);for(let f=u;f<=d;f++)for(let m=c;m<=h;m++){if(m<0||f<0||m>=i||f>=i)continue;let x=t+m+.5,g=e+f+.5;Math.hypot(x-a,g-o)<=l+.5&&(n[f*i+m]=1)}};for(let a of s.trees)r(a.x,a.z,.45);for(let a of s.rocks)a.s>.7&&r(a.x,a.z,a.s*.85);return{n:i,ox:t,oz:e,blocked:n}}var Yu=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding"],vi=i=>document.getElementById(i),Zu=i=>i.map((t,e)=>t?`${t} ${_i[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",$u={KeyH:Yt.house,KeyL:Yt.store,KeyG:Yt.field,KeyK:Yt.barracks},ja=class{constructor(t,e,n,s){this.v=t;this.scene=e;this.hideProp=s;this.meshes=[];this.selBld=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=xi("A");this.ray=new Cs;this.houseN=3;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this._rb="";let r=t.sim.eco;this.nStatic=r.buildings.length,this.statics=mr.map(m=>n[m.id]),this.meshes=this.statics.slice();let a=new ae;for(let m=0;m<6;m++){let x=m*1.05;a.add(jt(.1,1),P(Math.cos(x)*.36,.55+m%2*.22,Math.sin(x)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(m=>m.kind==="bus").length,c=r.nodes.filter(m=>m.kind==="ore").length;this.berries=new Ne(o,new Ve({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new ae;for(let m=0;m<5;m++){let x=m*1.3;h.add(Ge(.34,1.3+m%3*.35,5),P(Math.cos(x)*.7,.2,Math.sin(x)*.7,1,1,1,.15*m,x,.2),16777215,{})}this.ores=new Ne(h.build(),new Ve({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),Math.max(1,c));let u=new le,d=0,f=0;r.nodes.forEach((m,x)=>{m.kind==="bus"?(u.position.set(m.x,Lt(m.x,m.z),m.z),u.scale.setScalar(1.15),u.rotation.set(0,x,0),u.updateMatrix(),this.berries.setMatrixAt(d,u.matrix),this.berryIdx.set(x,d++)):m.kind==="ore"&&(u.position.set(m.x,Lt(m.x,m.z)+.1,m.z),u.scale.setScalar(Math.max(.8,m.reach*.3)),u.rotation.set(0,x*2,0),u.updateMatrix(),this.ores.setMatrixAt(f,u.matrix),this.oreIdx.set(x,f++))}),this.berries.count=d,this.ores.count=f;for(let m of[this.berries,this.ores])m.frustumCulled=!1,m.castShadow=!0,m.instanceMatrix.needsUpdate=!0,e.add(m);this.outline=new Ma(new re().setAttribute("position",new Vt(new Float32Array(12),3)),new ar({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI()}geoFor(t,e=0){return t===Yt.house?Zl(e,"A"):t===Yt.store?$l():t===Yt.field?Ga(e):Kl("A")}groundH(t,e,n,s){return Math.max(Lt(t,e),Lt(t-n,e-s),Lt(t+n,e-s),Lt(t-n,e+s),Lt(t+n,e+s))}update(t){let e=this.v.sim.eco;for(let s of e.buildings){if(s.id<this.nStatic)continue;let r=this.meshes[s.id];if(!r){let o=this.geoFor(s.kind,this.houseN++%5+s.id%5),l=new ie(o,this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(s.x,this.groundH(s.x,s.z,s.hw,s.hd)-(s.kind===Yt.field?.02:.1),s.z),s.kind===Yt.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[s.id]=r=l}let a=s.done?1:.12+.88*s.prog/s.total;s.kind!==Yt.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let s of e.events.splice(0))if(s.kind==="msg")this.toast(s.text);else if(s.kind==="depleted"){let r=e.nodes[s.node];this.nodeGone(s.node,r)}else if(s.kind==="built"){let r=e.buildings[s.bld];r.team===0&&r.id>=this.nStatic&&this.toast($a[r.kind]+" klar")}this.toastT-=t,this.toastT<0&&(vi("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let s=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;s.setXYZ(l,u,Lt(u,d)+.25,d)}),s.needsUpdate=!0}this.refresh(!1)}nodeGone(t,e){if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new Jt().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new Jt().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&this.hideProp(e.kind,e.idx)}toast(t){let e=vi("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let s=this.v.sim.eco,r=new I,a=-1,o=n;for(let l=0;l<s.nodes.length;l++){let c=s.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,Lt(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new pt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let s=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===Yt.field&&!1||a.kind===Yt.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,s=a.id)}return s}selectBld(t){this.selBld=t,this.refresh(!0)}startPlace(t){if(this.cancelPlace(),![...this.v.selected].filter(s=>this.v.sim.type[s]===0).length)return;this.placing=t;let n=new ie(this.geoFor(t,1),new He({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===Yt.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new pt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=yr[this.placing],s=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,s,r,0);this.ghostPos={x:s,z:r,ok:!a},this.ghost.position.set(s,this.groundH(s,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast("H\xE4r g\xE5r det inte att bygga"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,s){let r=this.v,a=r.sim,o=[...r.selected];if(this.placing)return this.cancelPlace(),!0;if(!o.length&&this.selBld>=0){let u=a.eco.buildings[this.selBld];if(!u||!Mr[u.kind]?.length)return!0;let d=this.nodeAt(t,e);return a.command({type:"rally",ids:[],bld:u.id,x:n,z:s,node:d}),r.flash(d>=0?a.eco.nodes[d].x:n,d>=0?a.eco.nodes[d].z:s),!0}let l=o.filter(u=>a.type[u]===0);if(!l.length)return!1;let c=this.buildingAt(t,e);if(c>=0){let u=a.eco.buildings[c];if(u.team===0&&!u.done){a.command({type:"assist",ids:l,bld:c});let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:s}),!0}}let h=this.nodeAt(t,e);if(h>=0){a.command({type:"gather",ids:l,node:h});let u=a.eco.nodes[h];r.flash(u.x,u.z);let d=o.filter(f=>a.type[f]!==0);return d.length&&a.command({type:"move",ids:d,x:n,z:s}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=vi("tip");if(this.placing){n.style.display="none";return}let s=this.nodeAt(t,e,24);if(s<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[s],a=r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${_i[Math.min(2,r.type)]} kvar`,this.v.canvas.style.cursor=[...this.v.selected].some(o=>this.v.sim.type[o]===0)?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"){if(t.code==="Escape"&&this.cancelPlace(),t.code in $u&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)&&this.startPlace($u[t.code]),t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=Mr[e.kind]?.[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),vi("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,s=+e.dataset.n;n==="build"?this.startPlace(s):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:s}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:s})}),vi("idle").addEventListener("click",()=>this.selectIdle())}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,s=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${_i[0]} <b>${e.res[0]}</b></span><span class="r r1">${_i[1]} <b>${e.res[1]}</b></span><span class="r r2">${_i[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(vi("resvals").innerHTML=o,this._rb=o);let l=vi("idle");l.textContent=`Lediga: ${s}`,l.classList.toggle("on",s>0),this.v.selected.size&&this.selBld>=0&&(this.selBld=-1);let c=this.selBld>=0?e.buildings[this.selBld]:null,h=[...this.v.selected].some(f=>n.type[f]===0),u=JSON.stringify([this.v.selSig(),this.selBld,c?[c.prog*20/Math.max(1,c.total)|0,c.queue,c.timer/20|0,c.done]:0,h?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(f=>f>=0?1:0),this.afford(c)]);if(!t&&u===this.sig)return;this.sig=u;let d=vi("selpanel");if(c){let f=`<div class="tot">${$a[c.kind]}${c.team?" (fiende)":""}</div>`;if(!c.done)f+=`<div class="bar"><i style="width:${100*c.prog/c.total|0}%"></i></div><div class="sub">Byggs ${100*c.prog/c.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let m=Mr[c.kind]??[];if(m.length){f+='<div class="btns">';for(let x of m){let g=this.canAfford(Gi[x]);f+=`<button data-a="train" data-n="${x}" ${g?"":'class="no"'}>${Yu[x]}<small>${Zu(Gi[x])} \xB7 ${br[x]/20} s</small></button>`}f+="</div>",c.queue.length&&(f+='<div class="chips">',c.queue.forEach((x,g)=>{f+=`<span class="chip" data-a="cancel" data-n="${g}" title="Avbryt">${Yu[x]}${g===0?" "+Math.ceil(c.timer/20)+" s":""} \u2715</span>`}),f+="</div>"),f+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else c.kind===Yt.house?f+='<div class="sub">Ger +8 i folkgr\xE4ns.</div>':c.kind===Yt.store?f+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':c.kind===Yt.field&&(f+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>')}d.innerHTML=f;return}this.v.renderUnitPanel(d,h?this.buildMenu():"")}afford(t){return[this.canAfford(jn[1]),this.canAfford(jn[2]),this.canAfford(jn[3]),this.canAfford(jn[4]),t?[0,1,2,3,4].map(e=>this.canAfford(Gi[e])?1:0):0]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){return'<div class="btns build">'+[[Yt.house,"H"],[Yt.store,"L"],[Yt.field,"G"],[Yt.barracks,"K"]].map(([e,n])=>`<button data-a="build" data-n="${e}" ${this.canAfford(jn[e])?"":'class="no"'}>${$a[e]} <kbd>${n}</kbd><small>${Zu(jn[e])} \xB7 ${Ya[e]/20} s</small></button>`).join("")+"</div>"}};var d_=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding"],f_=["worker","holder","slinger","runner","chief"],Ku=i=>document.getElementById(i),Qa=class{constructor(t,e,n,s,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.acc=0;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=Ku("selbox");this.down=null;this.boxing=!1;this.mini=Ku("mini");this.miniDrag=!1;this.tmp=new I;this.d=new le;this.lastTap={t:0,id:-1};this.selDirty=!0;this.sim=new Ja(qu(),1200),this.sim.setupVillage(),this.crowd=new Bs(t,500);let a=[new tt($t.teamA),new tt($t.teamB)],o=new Ts(.34,.54,20);o.rotateX(-Math.PI/2);let l=new He({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Ne(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new Ts(.58,.72,24);c.rotateX(-Math.PI/2);let h=new He({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Ne(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new Ts(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new ie(u,new He({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.spawnArmies(),this.ecoV=new ja(this,t,s,r),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(s,r)=>!this.sim.isBlocked(s,r)&&!this.sim.isBlocked(s+.5,r)&&!this.sim.isBlocked(s-.5,r)&&!this.sim.isBlocked(s,r+.5)&&!this.sim.isBlocked(s,r-.5);for(let s=0;s<14;s+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*s,o=e+Math.sin(r)*s;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,s){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,s);if(r<0)return-1;let a=this.crowd.add({type:f_[t],team:e?"B":"A",x:n,z:s,yaw:e?Math.PI/2:-Math.PI/2,mode:"idle",speed:ec[t],loop:!1,route:[]});return this.agents[r]=a,r}spawnArmies(){let t=Tn("barracks"),e=t.x+Math.sin(t.rot)*8.5,n=t.z+Math.cos(t.rot)*8.5;[0,0,0,0,0,0,4,1,1,1,1,2,2,3].forEach((d,f)=>{let[m,x]=this.freeNear(e-5+f%6*1.5,n-2+Math.floor(f/6)*1.6);this.addUnit(d,0,m,x)});let r=this.sim.eco,a=[];for(let d=0;d<this.sim.count;d++)this.sim.type[d]===0&&a.push(d);let o=r.nodes.map((d,f)=>({n:d,k:f})).filter(d=>d.n.kind==="field");o.length>=2&&(this.sim.command({type:"gather",ids:a.slice(0,2),node:o[0].k}),this.sim.command({type:"gather",ids:a.slice(2,4),node:o[1].k}));let l=-1,c=1e9;r.nodes.forEach((d,f)=>{if(d.type===1){let m=Math.hypot(d.x-e,d.z-n);m<c&&(c=m,l=f)}}),l>=0&&this.sim.command({type:"gather",ids:a.slice(4,6),node:l});let h=18,u=20;for(let d=0;d<12;d++){let[f,m]=this.freeNear(h+d%4*1.6,u+Math.floor(d/4)*1.6);this.addUnit(d%3===0?2:1,1,f,m)}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),s=this.freeNear(2,32),r=s[0],a=s[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[f,m]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),x=this.addUnit(d,u,f,m);x>=0&&o.push(x)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}update(t,e){this.acc+=Math.min(t,.25);let n=0,s=1/Sr;for(;this.acc>=s&&n<6;)this.sim.step(),this.acc-=s,n++;n===6&&(this.acc=0);let r=this.acc/s,a=this.sim;this.crowd.lod=Le.clamp(e/42,1,1.7);for(let o=0;o<a.count;o++){let l=this.agents[o];if(!l)continue;let c=(a.px[o]+(a.x[o]-a.px[o])*r)/Zt,h=(a.pz[o]+(a.z[o]-a.pz[o])*r)/Zt,u=a.x[o]-a.px[o],d=a.z[o]-a.pz[o],f=u*u+d*d>4;l.x=c,l.z=h;let m=this.sim.eco.job[o];l.mode=f?"walk":m===2||m===5?"work":"idle",l.speed=Math.max(.8,Math.hypot(u,d)/Zt*Sr),f&&(l.targetYaw=Math.atan2(u,d))}this.crowd.update(t),this.ecoV.update(t),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,s=0,r=this.discs.userData.col,a=this.acc*Sr;for(let o=0;o<e.count;o++){let l=(e.px[o]+(e.x[o]-e.px[o])*a)/Zt,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/Zt,h=Lt(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(s++,this.d.matrix)}if(this.discs.count=n,this.rings.count=s,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),Lt(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,s=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<s&&(s=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1);for(let n of t)this.sim.team[n]===0&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,s,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,s),c=Math.max(e,s),h={x:0,y:0},u=[];for(let d=0;d<this.sim.count;d++)this.sim.team[d]===0&&this.screenOf(d,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(d);this.setSelection(u,r)}command(t,e){if(!this.selected.size&&this.ecoV.selBld<0)return;let n=this.rc.groundAt(new pt(t/innerWidth*2-1,-(e/innerHeight)*2+1));n&&(this.ecoV.context(t,e,n.x,n.z)||this.moveTo(n.x,n.z))}flash(t,e){this.marker.position.set(t,Lt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e){this.selected.size&&(this.sim.command({type:"move",ids:[...this.selected].sort((n,s)=>n-s),x:t,z:e}),this.marker.position.set(t,Lt(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&this.command(n.clientX,n.clientY)}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let s=this.box.style;s.display="block",s.left=Math.min(this.down.x,n.clientX)+"px",s.top=Math.min(this.down.y,n.clientY)+"px",s.width=Math.abs(n.clientX-this.down.x)+"px",s.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===0&&this.down){let s=this.down;if(this.down=null,this.box.style.display="none",this.boxing)this.boxSelect(s.x,s.y,n.clientX,n.clientY,s.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,s.shift)}else if(r>=0)s.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],s.shift);else{let o=s.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);o>=0&&this.sim.eco.buildings[o].team===0?(this.setSelection([]),this.ecoV.selectBld(o)):s.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let s=/^Digit([1-9])$/.exec(n.code);if(s){let r=+s[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>l<this.sim.count);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let s=this.mini.getBoundingClientRect(),r=(n.clientX-s.left)/s.width,a=(n.clientY-s.top)/s.height;return{x:(r-.5)*2*wn*1.15,z:(a-.5)*2*wn*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let s=e(n);n.button===2?this.moveTo(s.x,s.z):(this.miniDrag=!0,this.rc.moveTo(s.x,s.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let s=e(n);this.rc.moveTo(s.x,s.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let s of t)e+=this.sim.wx(s),n+=this.sim.wz(s);return{x:e/t.length,z:n/t.length}}selSig(){let t=[0,0,0,0,0];for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga.</div>';return}let s=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let r=0;r<5;r++)n[r]&&(s+=`<span class="chip t${r}">${n[r]} ${d_[r]}</span>`);s+="</div>"+e,t.innerHTML=s}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),s=n.createImageData(180,180),r=wn*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=Lt(l,c),u,d,f;if(h<.15){let x=Math.min(1,-h/3);u=34-14*x,d=96-30*x,f=120-25*x}else if(xn(l,c,-3.5))u=40,d=100,f=118;else{let x=Math.min(1,(h-.5)/12);u=128+70*x,d=140+20*x-30*x*x,f=78+90*x;let g=(Lt(l-1.5,c-1.5)-Lt(l+1.5,c+1.5))*10;u+=g,d+=g,f+=g}let m=(a*180+o)*4;s.data[m]=u,s.data[m+1]=d,s.data[m+2]=f,s.data[m+3]=255}n.putImageData(s,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=Tn(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=wn*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let s=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(s(r.wx(o))-l/2,s(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(s(r.wx(o))-2.4,s(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.kind===Yt.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===Yt.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(s(o.x-o.hw*.7),s(o.z-o.hd*.7),Math.max(2,s(o.x+o.hw*.7)-s(o.x-o.hw*.7)),Math.max(2,s(o.z+o.hd*.7)-s(o.z+-o.hd*.7))),t.globalAlpha=1);t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new pt(o,l));if(!h)return;let u=s(h.x),d=s(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}};var qi=new URLSearchParams(location.search),rc=document.getElementById("c"),_e=new rr({canvas:rc,antialias:!0,stencil:!0,powerPreference:"high-performance"});_e.outputColorSpace=Ee;_e.toneMapping=cr;_e.shadowMap.enabled=!0;_e.shadowMap.type=Pl;var dn=new ya,ee=new qa(rc),We=new Ba(dn),ac=parseFloat(qi.get("t")??"16.4");We.update(ac);var p_=performance.now(),m_=bu(360);dn.add(m_);var g_=Su(Mu(512));dn.add(g_);var oc=Lu(dn,16e3),x_=Nu(dn),td=[...oc.ao];for(let i of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=Tn(i),e=i==="hearth"?8.5:i==="barracks"?7:i==="store"?5.5:i==="tower"?3.6:3.4;td.push({x:t.x,z:t.z,r:e,a:.5})}dn.add(Iu(td));var qy=zu(dn),__={update(i){}},v_=xi("A"),y_=Du("A"),ed=()=>{let i=new ie(y_,v_);return i.castShadow=!0,i.receiveShadow=!0,dn.add(i),i},no=ed();no.position.set(-45.5,.3,13.2);var nc=ed(),ro=new Bs(dn,120),Yi=new Qa(dn,ee,rc,x_.objects,oc.hide),Xi=null,On="high",Qn=!0,Ju=new Us(new pt(512,512),.34,.65,1),nd=new Is({uniforms:{tDiffuse:{value:null},uRes:{value:new pt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),un=null;function b_(){let i=_e.getDrawingBufferSize(new pt),t=new Ue(i.x,i.y,{type:Je,samples:4,stencilBuffer:!0});un=new Na(_e,t),un.addPass(new Fa(dn,ee.cam)),un.addPass(Ju),un.addPass(nd),un.addPass(new Oa),un.setSize(innerWidth,innerHeight),un.setPixelRatio(_e.getPixelRatio()),Ju.resolution.set(i.x/2,i.y/2)}function Zi(i){On=i;let t=devicePixelRatio||1;_e.setPixelRatio(i==="low"?1:i==="med"?Math.min(t,1.5):Math.min(t,2));let e=i==="low"?0:i==="med"?1024:2048;_e.shadowMap.enabled=e>0,We.sun.castShadow=e>0,e>0&&(We.sun.shadow.mapSize.set(e,e),We.sun.shadow.map?.dispose(),We.sun.shadow.map=null,We.sun.shadow.bias=-4e-4,We.sun.shadow.normalBias=.05,We.sun.shadow.radius=i==="high"?3:2),dn.traverse(n=>{let s=n.material;s&&(Array.isArray(s)?s:[s]).forEach(r=>r.needsUpdate=!0)}),oc.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),i==="high"&&(un||b_(),un.setPixelRatio(_e.getPixelRatio()),un.setSize(innerWidth,innerHeight)),ks.uPx.value=_e.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(Qn?"auto":i)))}function id(){_e.setSize(innerWidth,innerHeight,!1),ee.resize(innerWidth,innerHeight),un?.setSize(innerWidth,innerHeight),nd.uniforms.uRes.value.set(innerWidth*_e.getPixelRatio(),innerHeight*_e.getPixelRatio()),ks.uPx.value=_e.getPixelRatio()*innerHeight/1e3}addEventListener("resize",id);var Qt=i=>document.getElementById(i),M_=Qt("fps"),ao=Qt("panel"),io=!1,yi=ac;Qt("gear").onclick=()=>{ao.style.display=ao.style.display==="block"?"none":"block"};addEventListener("keydown",i=>{i.code==="Escape"&&(ao.style.display=ao.style.display==="block"?"none":"block"),i.code==="F3"&&(Qt("fps").style.display=Qt("fps").style.display==="none"?"block":"none")});document.querySelectorAll("#qrow button").forEach(i=>i.onclick=()=>{let t=i.dataset.q;t==="auto"?(Qn=!0,so=0,Zi("med")):(Qn=!1,Zi(t))});Qt("hour").oninput=i=>{yi=parseFloat(i.target.value),Gs(yi)};function Gs(i){yi=(i%24+24)%24,We.update(yi),Qt("hour").value=String(yi);let t=Math.floor(yi),e=Math.floor((yi-t)*60);Qt("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),_e.toneMappingExposure=We.exposure}Qt("play").onclick=()=>{io=!io,Qt("play").classList.toggle("on",io)};Qt("goldn").onclick=()=>Gs(17.6);Qt("night").onclick=()=>Gs(22.5);Qt("edge").onclick=()=>{ee.edge=!ee.edge,Qt("edge").classList.toggle("on",ee.edge)};Qt("intro").onclick=()=>{ee.intro=0,ee.introOn=!0};Qt("stress").onclick=()=>{Xi||(Xi=Yi.stress(400),ee.introOn=!1)};var Wi=[],oo=0,sd=0;function lo(){Wi.length=0,oo=1,sd=performance.now(),rd("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function rd(i,t=!0){Qt("card").style.display="block",Qt("cardtxt").textContent=i,Qt("cardcopy").textContent="Kopiera",Qt("cardcopy").style.display=t?"inline-block":"none",Qt("cardclose").style.display=t?"inline-block":"none";let e=Qt("res");e.style.display="block",e.textContent=i}Qt("bench").onclick=lo;Qt("benchbtn").onclick=lo;Qt("cardclose").onclick=()=>{Qt("card").style.display="none"};Qt("cardcopy").onclick=()=>{navigator.clipboard?.writeText(Qt("cardtxt").textContent??"").then(()=>{Qt("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",i=>{i.code==="KeyM"&&!oo&&lo()});function S_(){oo=0;let i=[...Wi].sort((o,l)=>o-l),t=o=>i[Math.min(i.length-1,Math.floor(i.length*o))],e=Wi.reduce((o,l)=>o+l,0)/Wi.length,n=_e.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),r=s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet M0 m\xE4tning
GPU: ${r}
Kvalitet: ${Qn?"auto ("+On+")":On}
Uppl\xF6sning: ${_e.domElement.width}x${_e.domElement.height}
Enheter: ${ro.count+Yi.sim.count}
Bildrutor: ${Wi.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${i[i.length-1].toFixed(1)} ms`;rd(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:i[i.length-1],frames:Wi.length,quality:On,units:ro.count+Yi.sim.count,w:_e.domElement.width,h:_e.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}var ju=!1,E_=new Rs,Er=0,to=0,so=0,ic=0,sc=0,Qu=0,Yy=new I;function ad(){let i=E_.getDelta(),t=Math.min(i,.1);de.time.value+=t,io&&Gs(yi+t*.35),ks.uNight.value=We.glow,ql.uNight.value=We.glow,ee.update(t,de.time.value),ro.update(t),Yi.update(t,ee.dist);let e=de.time.value;__.update(e),no.position.y=.3+Math.sin(e*1.1)*.06,no.rotation.z=Math.sin(e*.9)*.025,no.rotation.x=Math.sin(e*.7+1)*.02;let n=e*.012,s=-66+Math.cos(n)*12,r=Math.sin(n)*44;nc.position.set(s,.3+Math.sin(e*1.3)*.07,r),nc.rotation.set(Math.sin(e*.8)*.02,Math.atan2(-Math.cos(n)*44,- -Math.sin(n)*12*-1),Math.sin(e*1)*.045),nc.rotation.y=-Math.atan2(Math.cos(n)*44,-Math.sin(n)*12)+0;let a=Le.clamp(ee.dist*.95+16,34,100),o=We.sun.shadow.camera;if(o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=10,o.far=340,o.updateProjectionMatrix(),We.follow(ee.target,2*a/Math.max(512,We.sun.shadow.mapSize.x)),_e.toneMappingExposure=We.exposure,un&&On==="high"?un.render(t):_e.render(dn,ee.cam),Er+=i,to++,Er>.5&&(M_.textContent=`${(to/Er).toFixed(0)} fps \xB7 ${(Er/to*1e3).toFixed(1)} ms \xB7 ${On}${Qn?" (auto)":""}`,Er=0,to=0),oo&&(Wi.push(i*1e3),performance.now()-sd>1e4&&S_()),Qn&&!ee.introOn&&(so+=i,sc+=i,ic++,so>3)){let l=sc/ic*1e3;so=0,sc=0,ic=0,l>30&&On!=="low"?(ju=!0,Zi(On==="high"?"med":"low")):l<9&&On!=="high"&&!ju&&Zi(On==="low"?"med":"high")}Qu+=i,Qu>22&&(Qt("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(ad)}var eo=qi.get("q");eo==="low"||eo==="med"||eo==="high"?(Qn=!1,Zi(eo)):(Qn=!0,Zi("med"));Gs(ac);id();ee.introOn=qi.get("intro")!=="0";qi.get("stress")&&(Xi=Yi.stress(parseInt(qi.get("stress"),10)));if(qi.get("cam")){let[i,t,e,n]=qi.get("cam").split(",").map(Number);ee.target.set(i,2.5,t),ee.tT.set(i,2.5,t),ee.dist=ee.tDist=e,n!==void 0&&(ee.yaw=ee.tYaw=n),ee.introOn=!1}setTimeout(()=>{Qt("loading").style.opacity="0",setTimeout(()=>Qt("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-p_;window.__setHour=Gs;window.__runBench=lo;window.__setQ=i=>{Qn=!1,Zi(i)};window.__crowd=ro;window.__cam=(i,t,e,n)=>{ee.target.set(i,2.5,t),ee.tT.set(i,2.5,t),ee.dist=ee.tDist=e,ee.yaw=ee.tYaw=n,ee.introOn=!1};window.__stressPos=()=>Xi;window.__stress=i=>(Xi||(Xi=Yi.stress(i)),Xi);window.__view=Yi;ad();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
