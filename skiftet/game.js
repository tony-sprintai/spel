"use strict";(()=>{var Y0=Object.defineProperty;var Ut=(s,t)=>()=>(s&&(t=s(s=0)),t);var $0=(s,t)=>{for(var e in t)Y0(s,e,{get:t[e],enumerable:!0})};function Z0(s=new Date){return Math.floor((s.getTime()-Date.UTC(2026,0,5))/6048e5)}function J0(s,t,e){return{folk:s,food:e?95:65,wood:72,people:30,focus:0,trust:t,done:an.map(()=>!1),work:-1,ready:0,promise:0,lost:!1,deliveries:0,exports:0,bonus:0,hunger:0,previous:e}}function Hc(s,t=0,e=0,n,i=Z0()){let r=s==="weekly";r&&(t=0,e=(i%4+4)%4,n=void 0);let a=r?Math.abs(i*7919+17):73,o=r?300+a%61:[360,300,240][t],l=[0,1].map(c=>J0(s==="duel"?e:(e+2*c)%4,n?.trust[c]??50,!!n?.saved[c]));return{v:1,mode:s,seed:a,chapter:t,week:i,towns:l,sec:0,tideAt:o,tide:0,previousRoute:n?.route??"",freight:[],log:[],interrupted:0,rescued:0,restored:-1,connected:0,broken:0,surge:!1,end:"",winner:-1,nextShipment:20,lostStores:0}}function mr(s,t){let e=[2,6,0,5][s.folk],n=t===e?[40,30,25,30][s.folk]:0;return Math.max(5,an[t].cost-n+(s.trust<40?15:s.trust>=75?-10:0))}function Os(s,t){return t===6&&s.folk===1?10:an[t].duration}function In(s){return s.towns.some(t=>t.done[3])?"H\xF6gbro":s.tide?s.tide===1&&s.towns.some(t=>t.done[2])?"Vallv\xE4g":s.towns.some(t=>t.done[4]&&t.done[0])?"Kanal":s.towns.every(t=>t.done[0])?"F\xE4rja":"":"Landv\xE4g"}function gr(s){return s.done[2]||s.done[5]||s.done[6]}function Pn(s,t){s.log.push({at:s.sec,text:t,route:In(s),people:s.towns[0].people+s.towns[1].people,food:s.towns[0].food+s.towns[1].food,tide:s.tide})}function Ua(s,t){let e=s.towns[t],n=(t?45:35)+(e.trust<40?10:0),i=t?"70 virke":e.done[0]||e.work===0?"65 virke":"en f\xE4rdig kaj";return{amount:n,resource:t?"virke":"mat",reward:i,name:t?"Skogsby":"Fyr\xF6n"}}function Uo(s,t,e){let n=s.towns[t];if(!n||!Number.isInteger(e)||!Fs[e]||s.end)return"Ogiltigt val";if(e<3)return"";if(e===10)return s.mode==="duel"?"Inga avtal i duell":n.promise?"L\xF6ftet \xE4r redan behandlat":s.sec<90||s.sec>=s.tideAt?"Erbjudandet g\xE4ller fr\xE5n 1:30 till f\xF6rsta floden":"";if(e===11)return n.promise!==1?"Ge f\xF6rst ett l\xF6fte":(t?n.wood:n.food)<Ua(s,t).amount?"Otillr\xE4ckligt f\xF6rr\xE5d":"";let i=e-3;return n.done[i]?"F\xE4rdig":i===3&&s.towns.some(r=>r.done[3]||r.work===3)?"H\xF6gbron \xE4r gemensam":n.work>=0?"Byggarna \xE4r upptagna":(i===1||i===4)&&!n.done[0]?"Bygg en kaj f\xF6rst":i===6&&n.lost?"Lagret \xE4r f\xF6rst\xF6rt":n.wood<mr(n,i)?"Mer virke beh\xF6vs":""}function zs(s,t,e){if(Uo(s,t,e))return!1;let n=s.towns[t],i=xi[t];if(e<3)return n.focus=e,!0;if(e===10)n.promise=1,Pn(s,i+" lovade att hj\xE4lpa "+Ua(s,t).name);else if(e===11){let r=Ua(s,t);t?(n.wood-=r.amount,n.wood+=70):(n.food-=r.amount,n.done[0]||n.work===0?n.wood+=65:n.done[0]=!0),n.promise=2,n.trust=Math.min(100,n.trust+30),Pn(s,r.name+" tackade "+i+" \xB7 f\xF6rtroende +30")}else{let r=e-3;n.wood-=mr(n,r),n.work=r,n.ready=s.sec+Os(n,r)}return!0}function ei(s,t){let e=s.towns[t];return e.people*10+e.exports*8+e.deliveries*4+e.trust+Math.min(100,e.food)+e.bonus}function Vc(s){return{trust:s.towns.map(t=>t.trust),saved:s.towns.map(t=>!t.lost),route:In(s),chapter:s.chapter,folk:s.towns[0].folk}}function Q0(s){let t=s.towns[1];s.sec>=90&&s.sec<s.tideAt&&t.wood>=45&&!t.promise&&(zs(s,1,10),zs(s,1,11)),t.work<0&&(t.done[0]?!t.done[6]&&!t.lost?zs(s,1,9):t.done[1]||zs(s,1,4):zs(s,1,3)),t.focus=t.food<(s.tide?72:48)?0:t.wood<70?1:2}function Bc(s,t){s.tide=t;let e=In(s);for(let n of s.freight)n.route=e;if(!t){Pn(s,"Vattnet drar sig tillbaka");return}for(let[n,i]of s.towns.entries())i.promise===1&&(i.promise=3,i.trust=Math.max(0,i.trust-30),Pn(s,xi[n]+" br\xF6t sitt l\xF6fte \xB7 f\xF6rtroende \u221230")),!gr(i)&&!i.lost&&(i.lost=!0,i.food=Math.floor(i.food/2),i.people-=Math.min(5,i.people),s.lostStores++,Pn(s,xi[n]+" f\xF6rlorade lagret och halva maten"));e||(s.interrupted+=s.freight.length,s.freight=[]),Pn(s,(t===2?"Stormflod":"Flod")+" \xB7 "+(e||"leden \xE4r bruten"))}function tg(s,t){if(t.people<=0)return;let e=t.work===6?0:t.focus===0?10:t.focus===1?1:4,n=t.done[1]?t.done[4]?5:3:0;t.food+=e+n+(s.tide&&t.done[5]?3:0)-6-(s.chapter===1?1:0)-(s.tide?s.tide===2?6:3:0),t.wood+=t.focus===1?8:t.focus===0?1:3,t.food<0&&(t.hunger++,t.people=Math.max(0,t.people-2),t.food=0)}function No(s){return s.mode==="weekly"||s.chapter>0?0:1}function Bs(s){return s.sec<s.tideAt?s.tideAt:(s.chapter===2||s.mode==="weekly")&&s.sec<540?540:0}function Rd(s){let t=Math.min(Da,s.sec+60),e=structuredClone(s);for(;e.sec<t&&!e.end;)Gc(e);return{route:In(e),shortages:e.towns.map((n,i)=>n.hunger>s.towns[i].hunger)}}function Gc(s){if(s.end)return;let t=++s.sec;if((s.mode==="solo"||s.mode==="weekly")&&t%5===0&&Q0(s),s.towns.forEach((n,i)=>{n.work>=0&&t>=n.ready&&(n.done[n.work]=!0,Pn(s,xi[i]+" \xB7 "+an[n.work].title+" klar"),n.work=-1)}),t===90&&s.mode!=="duel"&&Pn(s,"Fyr\xF6n och Skogsby ber om hj\xE4lp"),t===s.tideAt-60&&Pn(s,"Fyren varnar \xB7 en minut kvar"),t===s.tideAt&&Bc(s,1),(s.chapter===2||s.mode==="weekly")&&(t===420&&Bc(s,0),t===480&&(s.surge=!0,Pn(s,"Stormflod om en minut \xB7 vallen r\xE4cker inte")),t===540&&Bc(s,2)),t%10===0)for(let n of s.towns)tg(s,n);let e=In(s);if(e)for(let n of s.freight)n.route=e;t>=s.tideAt&&(e?(s.connected++,s.restored<0&&(s.restored=t,Pn(s,"F\xF6rbindelsen fungerar via "+e.toLowerCase()))):s.broken++);for(let n of s.freight){if(t!==n.arrival)continue;let i=s.towns[n.from],r=s.towns[1-n.from];i.exports++,r.food+=n.amount,r.deliveries++,t>=s.tideAt&&(i.bonus+=6,s.rescued++)}if(s.freight=s.freight.filter(n=>n.arrival>t),t>=s.nextShipment&&t+16<=Da&&(s.nextShipment+=20,e?s.towns.forEach((n,i)=>{let r=n.focus===2?10:5;n.food<18+r||!n.people||(n.focus===2&&(n.wood+=5,n.bonus+=5),n.food-=r,s.freight.push({from:i,sent:t,route:e,arrival:t+16,amount:r}))}):s.interrupted++),t===Da||s.towns.some(n=>!n.people)){if(s.mode==="duel")s.winner=ei(s,0)===ei(s,1)?-1:+(ei(s,1)>ei(s,0)),s.end=s.winner<0?"Lika po\xE4ng":xi[s.winner]+" vinner";else{let n=e&&s.rescued>=4&&s.towns.every(i=>i.people>=20&&i.food>0)&&s.broken<=100&&s.lostStores<=No(s);s.winner=n?0:1,s.end=n?"Kusten \xF6verlevde":"F\xF6rs\xF6rjningen brast"}Pn(s,s.end)}}var Do,xi,an,K0,Ad,Fs,Da,xr=Ut(()=>{"use strict";Do=["Den sista f\xE4rjan","Saltets pris","Barnen vid sundet"],xi=["Salthamn","H\xF6jden"],an=[{title:"Kaj",cost:65,duration:32,tip:"En kaj p\xE5 varje sida \xF6ppnar f\xE4rjan n\xE4r v\xE4gen bryts."},{title:"Fiskeb\xE5t",cost:42,duration:25,tip:"Kr\xE4ver kaj. Ger 3 extra mat var tionde sekund."},{title:"Vall",cost:145,duration:55,tip:"Skyddar b\xE5da sidors v\xE4g vid normalt h\xF6gvatten. Skyddar ditt lager."},{title:"H\xF6gbro",cost:195,duration:80,tip:"T\xE5l alla floder. B\xE5da byarna f\xE5r fri passage."},{title:"Kanal",cost:70,duration:35,tip:"Med kaj kan du trafikera andra stranden utan en andra kaj. Ger 2 extra mat per fiske."},{title:"P\xE5lhus",cost:55,duration:30,tip:"R\xE4ddar lagret och ger 3 mat fr\xE5n odling i br\xE4ckt vatten var tionde sekund vid flod."},{title:"Flytta lager",cost:40,duration:25,tip:"Skyddar maten och r\xE4ddar familjerna. Sk\xF6rden stannar under flytten."}],K0=["Mat","Virke","Handel"],Ad=["Vall \u221240 virke","Flytt f\xF6r 10 virke p\xE5 10 s","Kaj \u221225 virke","P\xE5lhus \u221230 virke"],Fs=[...K0,...an.map(s=>s.title),"Ge l\xF6fte","Leverera"],Da=600});function ni(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var eg,Na,Wc,Bi,je,Dn,le,Hs=Ut(()=>{"use strict";eg=.5*(Math.sqrt(3)-1),Na=(3-Math.sqrt(3))/6,Wc=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],Bi=class{constructor(t=1){this.perm=new Uint8Array(512);let e=ni(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*eg,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*Na,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+Na,d=l-h+Na,p=o-1+2*Na,f=l-1+2*Na,x=i&255,m=r&255,g=this.perm,y=0,v=.5-o*o-l*l;if(v>0){let b=Wc[g[x+g[m]]&7];v*=v,y+=v*v*(b[0]*o+b[1]*l)}if(v=.5-u*u-d*d,v>0){let b=Wc[g[x+c+g[m+h]]&7];v*=v,y+=v*v*(b[0]*u+b[1]*d)}if(v=.5-p*p-f*f,v>0){let b=Wc[g[x+1+g[m+1]]&7];v*=v,y+=v*v*(b[0]*p+b[1]*f)}return 70*y}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},je=(s,t,e)=>s<t?t:s>e?e:s,Dn=(s,t,e)=>s+(t-s)*e,le=(s,t,e)=>{let n=je((e-s)/(t-s),0,1);return n*n*(3-2*n)}});var ke,vi,zo,Cd,Hi,Pd,ls=Ut(()=>{"use strict";ke=(globalThis.__MAP|0)===1?1:0,vi=ke?104:80,zo=vi*2,Cd=ke?98:70,Hi=ke?112:95,Pd=ke?21e3:14e3});function ng(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*wn.n2(s*.03,3.1)}function At(s,t){let e=ng(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=le(112,86,i),a=le(6,46,n),o=wn.fbm(s*.028+4,t*.028-2,4)*5.2+vr.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(wn.n2(s*.02+9,t*.02+1))),3)*6*le(-6,-44,t),c=le(-30,-62,t)*11*(.55+.45*vr.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-Ld.x,(t-Ld.z)*1.15),d=1-le(24,46,u);h=Dn(h,2.5+.35*vr.n2(s*.08,t*.08),d);let p=Math.hypot(s-Vs.x,t-Vs.z);h-=4.2*Math.exp(-(p*p)/(Vs.r*Vs.r*.75))*(1-le(0,1,0));let f;if(n<0)f=-(.9+je(-n*.11,0,5.5))+vr.n2(s*.05,t*.05)*.2;else{let x=le(0,9,n);f=Dn(-.9+n*.16,h,x),n<5.5&&(f=Math.max(f,-.9+n*.22))}return Dn(-4.5,f,r)}function jn(s,t){let n=At(s+.6,t)-At(s-.6,t),i=At(s,t+.6)-At(s,t-.6);return Math.hypot(n,i)/(2*.6)}function cs(s,t){let e=1e9;for(let i of ig)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,p=t-o,f=je((h*d+u*p)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*f),t-(o+u*f)))}let n=vr.n2(s*.5,t*.5)*.35;return 1-le(.9+n,1.9+n,e)}function yi(s){let t=ii.find(e=>e.id===s);if(!t)throw new Error(s);return t}function br(s,t,e=0){for(let n of ii)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}function Fo(s,t,e=0,n){for(let i of yr){if(n&&i.id!==n)continue;let r=yi(i.id),a=s-r.x,o=t-r.z;if(i.r){if(Math.hypot(a,o)<i.r+e)return!0;continue}let l=Math.cos(r.rot),c=Math.sin(r.rot),h=a*l-o*c,u=a*c+o*l;if(Math.abs(h)<i.hw+e&&Math.abs(u-i.cz)<i.hd+e)return!0}return!1}function Un(s,t,e=0){return Math.hypot(s-Vs.x,t-Vs.z)<Vs.r+3+e}function Id(){let s=zo,t=-vi,e=new Uint8Array(s*s);for(let p=0;p<s;p++)for(let f=0;f<s;f++){let x=t+f+.5,m=t+p+.5;e[p*s+f]=At(x,m)>=.25&&jn(x,m)<=.9&&!Un(x,m,-1.5)?1:0}let n=new Uint8Array(s*s),i=Math.floor(4-t),a=[Math.floor(12-t)*s+i];n[a[0]]=1;for(let p=0;p<a.length;p++){let f=a[p],x=f%s,m=f/s|0;for(let g=0;g<4;g++){let y=x+[1,-1,0,0][g],v=m+[0,0,1,-1][g];if(y<0||v<0||y>=s||v>=s)continue;let b=v*s+y;n[b]||!e[b]||(n[b]=1,a.push(b))}}let o=null,l=-1e9,c=vi-18,h=ke?80:44,u=ke?135:90,d=ke?108:62;for(let p=-c;p<=c;p+=3)for(let f=-c;f<=c;f+=3){let x=Math.hypot(f-4,p);if(x<h||x>u)continue;let m=!0,g=0;for(let v=0;v<16&&m;v++)for(let b of[6,12,17]){let E=f+Math.cos(v*.3927)*b,M=p+Math.sin(v*.3927)*b,A=Math.floor(M-t)*s+Math.floor(E-t);if(!e[A]||!n[A]){m=!1;break}g+=jn(E,M)}if(!m||At(f,p)<1.2)continue;for(let v=p-t-6;v<p-t+6&&m;v++)for(let b=f-t-7;b<f-t+7;b++)if(!e[v*s+b]||!n[v*s+b]){m=!1;break}if(!m)continue;let y=Math.min(x,ke?120:70)-g*2-Math.abs(x-d)*.2;y>l&&(l=y,o={x:f,z:p})}return o}function Xc(s){for(let t=0;t<40;t++){let e=s+t*131;wn=new Bi(e),vr=new Bi(19+(e-7)*13),kd=e;let n=ii.findIndex(i=>i.id==="enemy");if(n>=0&&ii.splice(n,1),bi=Id(),bi)return ii.push({id:"enemy",x:bi.x,z:bi.z,rot:0,r:20}),e}return kd}var Sn,Ye,wn,vr,kd,Ld,Vs,ig,ii,yr,bi,Be=Ut(()=>{"use strict";Hs();ls();Sn=240,Ye=Cd,wn=new Bi(7),vr=new Bi(19),kd=7,Ld={x:2,z:2};Vs={x:34,z:24,r:9};ig=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];ii=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];yr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];bi=Id();bi&&ii.push({id:"enemy",x:bi.x,z:bi.z,rot:0,r:20})});function sg(s,t){return{x:s,z:t,done:an.map(()=>!1),work:-1,ready:0,trust:50,pledge:0,deadline:0,order:1,cargo:0,amount:0,journey:0,travel:0,deliveries:0,afterFlood:0,fish:0,blocked:!1,cut:!1,blockadeTicks:0,opening:0,last:"",lastTick:0}}function _r(s,t,e){return mr({folk:s.folk[t],trust:s.harbor.ports[t].trust},e)}function Mr(s,t,e){return Os({folk:s.folk[t]},e)}function Kc(s,t){return(t===1?32:22)+(s.trust>=75?10:s.trust<40?-6:0)}function wr(s,t){return t<=0||s.done[2]||s.done[6]||s.done[5]&&t<=1.5}function Gs(s,t){return s.done[0]?s.blocked?"Blockad":s.cut?"Landv\xE4gen bruten":s.work===6?"Lagerflytt":wr(s,t)?t<0&&!s.done[4]?"L\xE5gvatten":"":"\xD6versv\xE4mmat":"Ingen kaj"}function qc(s,t,e,n){let i=s.grid,r=i.n,a=s.eco.buildings.find(u=>u.team===t&&!u.dead&&u.done&&u.kind===0);if(!a)return!1;let o=(Math.floor(n)-i.oz)*r+Math.floor(e)-i.ox;if(i.blocked[o])return!1;let l=new Uint8Array(r*r),c=new Int32Array(r*r),h=1;c[0]=o,l[o]=1;for(let u=0;u<h;u++){let d=c[u],p=d%r,f=Math.floor(d/r);if(Math.abs(p+i.ox+.5-a.x)<=9&&Math.abs(f+i.oz+.5-a.z)<=9)return!0;for(let x of[p>0?d-1:-1,p<r-1?d+1:-1,d-r,d+r])x>=0&&x<r*r&&!l[x]&&!i.blocked[x]&&(l[x]=1,c[h++]=x)}return!1}var jc,Yc,$c,za,Oo,Sr=Ut(()=>{"use strict";xr();Be();jc=[...an.map(s=>s.title),"Ge l\xF6fte","Skicka hj\xE4lp","Virke","Malm","Pausa handel"],Yc=["\xD6ppnar sj\xF6handel. Varje tur kostar 10 mat. Leveransen g\xE5r till basens f\xF6rr\xE5d.","Ger 8 mat var tionde sekund n\xE4r hamnen \xE4r \xF6ppen.","Skyddar hamnen \xE4ven vid h\xF6gt vatten.","\xD6ppnar en passage \xF6ver kanalen f\xF6r b\xE5da arm\xE9erna.","\xD6ppnar farleden vid l\xE5gvatten och kortar b\xE5tturen fr\xE5n 30 till 20 s. Sk\xE4r av strandv\xE4gen.","Skyddar mot f\xF6rsta h\xF6gvattnet. Ger 4 extra mat per sk\xF6rd d\xE5.","Flyttar lagret in\xE5t land och skyddar det vid h\xF6gvatten. Trafiken stannar under flytten.","Lova 60 mat inom 90 s. Uppfyllt l\xF6fte ger b\xE4ttre pris och st\xF6rre laster. Brutet l\xF6fte h\xF6jer priserna.","L\xE4mna 60 mat innan tiden g\xE5r ut. Kr\xE4ver \xF6ppen hamn.","N\xE4sta f\xE4rja h\xE4mtar virke.","N\xE4sta f\xE4rja h\xE4mtar malm.","Stoppa nya handelsresor. Fisket forts\xE4tter."],$c=["Fyr\xF6n","Skogsby"],za=20;Oo=class{constructor(t){this.sim=t;this.ports=[]}setup(){if(this.ports.length)return;let t=this.sim,e=t.grid,n=e.n;if(!e.water||!t.eco.startSites[1])return;let i=[],r=new Map;for(let a=0;a<n;a++){let o=e.oz+a+.5;if(Math.abs(o)>Ye-12)continue;let l=0;for(;l<n&&e.water[a*n+l];)l++;if(l<14||l>=n-15||e.ox+l>=-5)continue;let c=e.ox+l+.5;if(c-14<-Ye)continue;let h=!0;for(let u=-1;u<=1;u++)for(let d=0;d<=9;d++){let p=(a+u)*n+l+d;(e.terrain?.[p]||t.eco.occupied(p))&&(h=!1)}if(!t.eco.buildings.some(u=>!u.dead&&Math.abs(o-u.z)<u.hd+3.4&&c+4>u.x-u.hw&&c-4<u.x+u.hw)&&h&&!e.blocked[(a+3)*n+l+7]){let u=sg(c,o),d=0;for(let f=2;f<=7;f++)for(let x=-3;x<=9;x++){let m=(a+f)*n+l+x;(e.terrain?.[m]||t.eco.occupied(m))&&d++}let p=t.eco.nodes.some(f=>["pin","cyp","oli"].includes(f.kind)&&Math.abs(f.x-c)<5&&f.z>o&&f.z<o+10);r.set(u,Math.min(1300,d*65)+(p?1500:0)),i.push(u)}}for(let a of[0,1]){let o=t.eco.startSites[a],l=h=>(h.x-o.x)**2+(h.z-o.z)**2+r.get(h),c=i.filter(h=>this.ports.every(u=>Math.abs(h.z-u.z)>=18)).sort((h,u)=>l(h)-l(u)).find(h=>qc(t,a,h.x+7,h.z+3));if(!c){this.ports=[];return}this.ports.push(c)}}reserved(t,e){return this.ports.some(n=>t>=n.x-1&&t<=n.x+10&&Math.abs(e-n.z)<=4)}channel(t,e){return this.ports.find(n=>n.done[4]&&t>=n.x-13.5&&t<n.x+9.5&&Math.abs(e-n.z)<1.5)}bridge(t,e){let n=this.channel(t,e);return!!n&&n.done[3]&&Math.abs(t-n.x-6)<1.5}syncGrid(){let t=this.sim,e=t.grid;if(e.water){for(let n of this.ports)if(n.done[4])for(let i=-13;i<=9;i++)for(let r=-1;r<=1;r++){let a=n.x+i,o=n.z+r,l=(Math.floor(o)-e.oz)*e.n+Math.floor(a)-e.ox;e.water[l]=1,e.blocked[l]=Number(!this.bridge(a,o)||t.eco.occupied(l))}t.invalidateFlows()}}reason(t,e){let n=this.sim,i=this.ports[t];return!i||n.winner>=0||!Number.isInteger(e)||!jc[e]?"Ogiltigt val":e===0&&i.done[0]?"Kaj f\xE4rdig":e!==0&&!i.done[0]?"Bygg en kaj f\xF6rst":e===7?i.pledge?"Avtalet \xE4r redan behandlat":"":e===8?i.pledge!==1?"Ge ett l\xF6fte f\xF6rst":n.tick>=i.deadline?"Tiden har g\xE5tt ut":Gs(i,n.skifte.sea)||(n.eco.res[t*3]<60?"Det beh\xF6vs 60 mat":""):e>=9?"":i.done[e]?"F\xE4rdig":i.work>=0?"Inv\xE4nta bygget":e===3&&!i.done[4]?"Gr\xE4v en kanal f\xF6rst":n.eco.res[t*3+1]<_r(n,t,e)?"Mer virke beh\xF6vs":""}note(t,e){let n=this.ports[t];n.last=e,n.lastTick=this.sim.tick,this.sim.eco.msg(e,t)}act(t,e){let n=this.sim,i=this.ports[t],r=this.reason(t,e);if(r){n.eco.msg(r,t);return}e===7?(i.pledge=1,i.deadline=n.tick+90*za,this.note(t,$c[t]+" v\xE4ntar p\xE5 60 mat.")):e===8?(i.pledge=2,i.trust=80,n.eco.res[3*t]-=60,this.note(t,"Avtal klart \xB7 +10 per last och \u221210 virke per bygge")):e>=9?i.order=e===11?0:e-8:(n.eco.res[3*t+1]-=_r(n,t,e),i.work=e,i.ready=n.tick+Mr(n,t,e)*za,this.note(t,an[e].title+" p\xE5b\xF6rjad"))}blocked(t){let e=this.sim,n=this.ports[t],i=0;for(let r=0;r<e.count;r++)!e.combat.alive[r]||!e.type[r]||(e.wx(r)-n.x-5)**2+(e.wz(r)-n.z)**2<100&&(i+=e.team[r]===t?-1:1);return i>=2}step(){let t=this.sim;for(let[e,n]of this.ports.entries()){if(n.work>=0&&t.tick>=n.ready){let a=n.work;n.done[a]=!0,n.work=-1,(a===3||a===4)&&(this.syncGrid(),a===4&&t.relocateBlocked()),a===0&&(n.opening=t.tick,n.cut=!qc(t,e,n.x+7,n.z+3)),this.note(e,an[a].title+" klar")}if(!n.done[0])continue;if(n.pledge===1&&t.tick>=n.deadline&&(n.trust=20,n.pledge=3,this.note(e,"Brutet l\xF6fte \xB7 dyrare byggen och mindre laster")),t.tick%za===0||t.skifte.lastDone===t.tick||n.ready===t.tick){let a=this.blocked(e);a!==n.blocked&&(n.blocked=a,this.note(e,a?"Blockad i hamnen! Skicka soldater.":"Blockaden \xE4r h\xE4vd.")),(t.tick%100===0||t.skifte.lastDone===t.tick||n.ready===t.tick)&&(n.cut=!qc(t,e,n.x+7,n.z+3))}if(n.blocked&&n.blockadeTicks++,Gs(n,t.skifte.sea))continue;let i=e*3,r=t.eco.res;if(t.tick%(10*za)===0){let a=(n.done[1]?8:0)+(n.done[5]&&t.skifte.sea>0?4:0);r[i]+=a,n.fish+=a}n.cargo?++n.journey>=n.travel&&(r[i+n.cargo]+=n.amount,n.deliveries++,t.skifte.sea>0&&n.afterFlood++,n.cargo=0,n.journey=0):n.order&&r[i]>=10&&(r[i]-=10,n.cargo=n.order,n.amount=Kc(n,n.order),n.travel=(n.done[4]?20:30)*za)}}hash(t){for(let e of this.ports){for(let n of[e.x*2,e.z*2,e.work,e.ready,e.trust,e.pledge,e.deadline,e.order,e.cargo,e.amount,e.journey,e.travel,e.deliveries,e.afterFlood,e.fish,e.blockadeTicks,e.opening])t(n);for(let n of[...e.done,e.cut,e.blocked])t(+n)}}}});var Fa,Bo,Zc=Ut(()=>{"use strict";Fa=[{title:"Ekonomi",effects:["+2 i b\xE4rf\xF6rm\xE5ga","+4 i b\xE4rf\xF6rm\xE5ga totalt"]},{title:"Samh\xE4lle",effects:["+2 folk per hus och snabbare trohet","+4 folk per hus och \xE4nnu snabbare trohet"]},{title:"Anpassning",effects:["10 % billigare Skiften","20 % billigare Skiften totalt"]}],Bo=class{constructor(t){this.sim=t;this.levels=[[0,0,0],[0,0,0]]}available(t){return this.sim.skifte.level[t]-this.levels[t].reduce((e,n)=>e+n,0)}choose(t,e){!Number.isInteger(e)||!Fa[e]||!this.levels[t]||this.available(t)<1||this.levels[t][e]>=2||(this.levels[t][e]++,this.sim.eco.msg(Fa[e].title+" \xB7 "+Fa[e].effects[this.levels[t][e]-1],t))}}});function Jc(){Oa=null}function Er(){if(Oa)return Oa;let s=ni(2025),t=(p,f)=>p+(f-p)*s(),e=p=>p[Math.floor(s()*p.length)],n=[],i=(p,f,x)=>{for(let m of n)if(Math.hypot(m.x-p,m.z-f)<m.r+x)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=Pd;for(let p=0;p<h;p++){let f=t(-Hi,Hi),x=t(-Hi,Hi),m=At(f,x);if(m<.95||m>13||br(f,x,1.4)||Un(f,x,-1)||cs(f,x)>.12||jn(f,x)>.75)continue;let y=wn.fbm(f*.05+3,x*.05+9,3)*.5+.5,v=Math.hypot(f-2,x-2),b=le(.5,.72,y)*le(20,42,v),E=1-le(1,4.5,m),M=s();if(M<b*.7){let A=s(),D=t(.8,1.35);if(m>5.5||A<.5){let _=1.6*D;i(f,x,_)&&(l.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.4*D,a:.4}))}else if(A<.8){let _=1.3*D;i(f,x,_)&&(a.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:0}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:1.5*D,a:.35}))}else{let _=1.5*D;i(f,x,_)&&(o.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.2*D,a:.35}))}}else if(E>.2&&M<.03+E*.04){let A=t(.9,1.3),D=1.6*A;i(f,x,D)&&(l.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:D}),r.push({x:f,z:x,r:2.4*A,a:.4}))}else if(v<40&&M>.985&&m<7){let A=t(.8,1.15),D=1.4*A;i(f,x,D)&&(s()<.5?a.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:0}):o.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:D}),r.push({x:f,z:x,r:1.8*A,a:.33}))}else if(M>.9&&y>.4){let A=t(.7,1.4),D=.7*A;i(f,x,D)&&(c.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:3}),n.push({x:f,z:x,r:D*.7}))}}let u=[];for(let p=0;p<(ke?13500:9e3)&&u.length<(ke?640:420);p++){let f=t(-Hi-5,Hi+5),x=t(-Hi-5,Hi+5),m=At(f,x);if(m<-.3||br(f,x,3.2)||Un(f,x,-3))continue;let g=jn(f,x);if(!(g>.5||m>8||m>-.2&&m<1.2&&s()<.05||s()<.01)||cs(f,x)>.2)continue;let v=(g>.5||m>8)&&s()<.55;u.push({x:f,z:x,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let p of u)p.s>.8&&r.push({x:p.x,z:p.z,r:p.s*1.5,a:.3});let d=[...a,...o,...l].map(p=>({x:p.x,z:p.z,r:1.2*p.s}));return Oa={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Oa}var Oa,Tr=Ut(()=>{"use strict";ls();Be();Oa=null});var si,En,Rr,us,pn,rg,ag,Ho,J,Wo,Ha,Nn,Vo,Ar,og,lg,cg,on,Ba,Xo,hg,ug,sw,dg,Go,Yn=Ut(()=>{"use strict";ds();Tr();Be();_i();ls();si=["Mat","Virke","Malm"],En=0,Rr=1,us=2,pn=3,rg=[14,16,18,20],ag=10,Ho=5,J={hearth:0,house:1,store:2,field:3,barracks:4,tower:5,camp:6,market:7,beacon:8},Wo=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn","L\xE4ger","Marknad","Fyr"],Ha={5:0,6:1,7:2,8:3},Nn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,100,60],[0,110,0],[0,120,0],[0,100,40]],Vo=[0,500,600,400,1e3,700,600,700,600],Ar=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9],[3.6,3.2],[3.8,3],[2.4,2.4]],og=8,lg=20,cg=150,on=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150],[0,85,50],[100,40,60],[0,0,40],[45,25,35],[60,20,25],[90,30,60],[0,0,85],[40,40,25]],Ba=[300,400,400,440,800,620,510,220,470,510,540,450,440],Xo=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding","Murbrytare","Ryttare","Hyrling","Stormb\xE4rare","Pansarvakt","Pilryttare","Livvakt","V\xE5gbrytare"],hg=[[0],[],[],[],[1,2,3],[],[0,1,2],[]],ug=[[[4,5],[4,9]],[[4,6],[6,6],[6,10]],[[7,7],[7,11]],[[4,8],[4,12]]],sw=1200*5,dg=[0,10,17,23,28,32,36,40],Go=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.cells=new Map;this.occupancy=new Uint16Array(this.sim.grid.n**2);this.startSites=[];this.enemy=null;this.jbld=new Int32Array(this.sim.cap);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}grow(t){this.job=re(this.job,t),this.jnode=re(this.jnode,t,-1),this.carry=re(this.carry,t),this.ctype=re(this.ctype,t),this.jtimer=re(this.jtimer,t),this.jtry=re(this.jtry,t),this.jbld=re(this.jbld,t)}occupied(t){return this.occupancy[t]>0}occupy(t,e){this.cells.set(t,e);for(let n of e)this.occupancy[n]++,this.sim.grid.blocked[n]=1}setupWorld(t,e){let n=Er(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(f,x)=>(f.x-x.x)**2+(f.z-x.z)**2,o=f=>r?Math.min(a(f,i),a(f,r)):a(f,i),l=(f,x)=>f.forEach((m,g)=>{o(m)<(ke?68:55)**2&&this.nodes.push({x:m.x,z:m.z,type:Rr,kind:x,idx:g,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((f,x)=>{o(f)<(ke?46:38)**2&&this.nodes.push({x:f.x,z:f.z,type:En,kind:"bus",idx:x,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((f,x)=>({r:f,idx:x})).filter(f=>f.r.s>1.2),h=f=>c.filter(x=>a(x.r,f)<4900).sort((x,m)=>a(x.r,f)-a(m.r,f)||x.idx-m.idx).slice(0,ke?10:8),u=new Map;for(let f of h(i))u.set(f.idx,f);if(r)for(let f of h(r))u.set(f.idx,f);let d=[...u.values()].sort((f,x)=>f.idx-x.idx);for(let f of d)this.nodes.push({x:f.r.x,z:f.r.z,type:us,kind:"ore",idx:f.idx,amt:400,alive:!0,reach:f.r.s*.85+2.2,bld:-1});let p=f=>ii.find(x=>x.id===f);for(let f of yr){let x=p(f.id),m=f.id==="hearth"?0:f.id.startsWith("house")?1:f.id==="store"?2:f.id==="barracks"?4:5,g=f.r??f.hw,y=f.r??f.hd,v=this.sim.grid,b=[],E=Math.ceil(g+y+Math.abs(f.cz)+1);for(let M=Math.floor(x.z-v.oz)-E;M<=x.z-v.oz+E;M++)for(let A=Math.floor(x.x-v.ox)-E;A<=x.x-v.ox+E;A++)A>=0&&M>=0&&A<v.n&&M<v.n&&Fo(v.ox+A+.5,v.oz+M+.5,.1,f.id)&&b.push(M*v.n+A);this.occupy(this.buildings.length,b),this.buildings.push({id:this.buildings.length,kind:m,team:0,x:x.x,z:x.z,c:t(x.rot),s:e(x.rot),hw:g,hd:y,cz:f.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:x.x,rz:x.z+8,rnode:-1,hp:hs[m]})}for(let f of["field1","field2"]){let x=p(f);this.addField(x.x,x.z,!0)}r&&this.buildEnemyBase(r),this.startSites=[0,1].map(f=>{let x=this.buildings.find(m=>m.team===f&&m.kind===J.hearth);return x&&{x:x.x,z:x.z}});for(let f=0;f<2;f++)this.res[f*3]=250,this.res[f*3+1]=250,this.res[f*3+2]=60}findEnemySite(){return bi}buildEnemyBase(t){for(let n=0;n<14&&!this.buildings.some(i=>i.team===1&&i.kind===0);n+=2)for(let i=0;i<(n?6.3:.1)&&!this.buildings.some(r=>r.team===1&&r.kind===0);i+=.6)this.placeBuilding(0,1,Math.round((t.x+Math.cos(i)*n)*2)/2,Math.round((t.z+Math.sin(i)*n)*2)/2);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=Ar[J.field],o={id:this.buildings.length,kind:J.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:Vo[J.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:hs[J.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:pn,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=lg;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===J.house?e+=og+2*this.sim.research.levels[t][1]:n.team===t&&n.done&&!n.dead&&n.kind===J.camp&&(e+=4);return Math.min(cg,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=Ar[t],o=this.sim,l=o.grid;for(let p of this.buildings){if(p.dead||p.kind===J.field&&t!==J.field)continue;let f=Math.abs(e-p.x)-(r+p.hw),x=Math.abs(n-p.z)-(a+p.hd);if(p.c===1&&f<.2&&x<.2||p.c!==1&&Math.hypot(e-p.x,n-p.z)<p.hw+p.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let p=u;p<=d;p++)for(let f=c;f<=h;f++)if(f<0||p<0||f>=l.n||p>=l.n||l.blocked[p*l.n+f]||o.harbor.reserved(l.ox+f+.5,l.oz+p+.5))return"Marken g\xE5r inte att bygga p\xE5";for(let p=0;p<o.count;p++){if(!o.combat.alive[p])continue;let f=o.x[p]/ft,x=o.z[p]/ft,m=Math.floor(f-l.ox),g=Math.floor(x-l.oz);if(Math.abs(f-e)<r+.5&&Math.abs(x-n)<a+.5||t!==J.field&&m>=c&&m<=h&&g>=u&&g<=d)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz),o=[];for(let l=r;l<=a;l++)for(let c=n;c<=i;c++)o.push(l*e.n+c);this.occupy(t.id,o),this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e,n=!1){let i=this.nodes[e];if(!i||!i.alive)return;let r=this.sim;for(let a of this.workers(t)){if(i.type===pn&&this.fieldCount(e,a)>=Ho){this.msg("\xC5kern \xE4r full",r.team[a]);continue}n&&r.team[a]===0&&(r.progress.gathered=!0),this.ctype[a]!==i.type&&(this.carry[a]=0),this.ctype[a]=i.type,this.job[a]=1,this.jnode[a]=e,this.jtry[a]=0,this.orderTo(a,i.x,i.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>8)return;if(Ha[e]!==void 0&&Ha[e]!==this.sim.folk[a]){this.msg("Inte ditt folks byggnad",a);return}let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,Nn[e]);if(l>=0){this.msg("F\xF6r lite "+si[l],a);return}this.pay(a,Nn[e],1);let c;if(e===J.field)c=this.addField(n,i,!1,a);else{let[h,u]=Ar[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:Vo[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:hs[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/ft,this.sim.z[i]/ft);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!this.trainable(n).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,on[e]);if(i>=0){this.msg("F\xF6r lite "+si[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,on[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Ba[e])}trainable(t){let e=(hg[t.kind]??[]).slice();for(let[n,i]of ug[this.sim.folk[t.team]]??[])n===t.kind&&!e.includes(i)&&e.push(i);return e}trade(t,e){if(this.sim.folk[t]!==2)return;let n=Math.floor(e/3),i=e%3;if(!(n===i||n>2||i>2)){if(!this.buildings.some(r=>r.team===t&&r.kind===J.market&&r.done&&!r.dead)){this.msg("Du beh\xF6ver en Marknad",t);return}if(this.res[t*3+n]<100){this.msg("F\xF6r lite "+si[n],t);return}this.res[t*3+n]-=100,this.res[t*3+i]+=75}}pack(t,e){let n=this.buildings[t];!n||n.dead||n.team!==e||n.kind!==J.camp||!n.done||(this.destroy(t),this.res[e*3+1]+=50,this.msg("L\xE4gret packat, 50 Virke tillbaka",e))}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,on[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Ba[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===pn&&this.fieldCount(l,r)>=Ho)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==J.hearth&&a.kind!==J.store&&a.kind!==J.camp)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/ft,a=t.z[n]/ft;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*this.gatherPct(n)>=rg[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===pn?En:o.type,o.type!==pn&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=ag+2*t.research.levels[t.team[n]][0]&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===pn?0:this.ctype[n];if(this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0,t.hasNext(n)){this.clear(n);continue}let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=dg[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.team===0&&t.progress.built[n.kind]++,n.kind===J.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue[0],r=this.spawnAt(n,i);if(r<0){n.timer=1;continue}n.queue.shift(),n.team===0&&t.progress.trained[i===0?0:1]++,n.queue.length&&(n.timer=Ba[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}gatherPct(t){let e=this.sim,n=e.team[t];if(e.folk[n]===2)return 114;if(e.folk[n]===3)return 116;if(e.folk[n]!==0||e.skifte.sea>.4)return 100;let i=this.buildings.find(o=>o.team===n&&o.kind===J.hearth&&!o.dead);if(!i)return 100;let r=e.x[t]/ft-i.x,a=e.z[t]/ft-i.z;return r*r+a*a<400?120:100}toDrop(t){let e=this.sim,n=e.x[t]/ft,i=e.z[t]/ft,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===J.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==J.field){for(let i of this.cells.get(e.id)??[])this.occupancy[i]--,n.blocked[i]=this.occupied(i)||n.terrain?.[i]||n.water?.[i]?1:0;this.cells.delete(e.id),this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=Ar[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:hs[t]};return t===J.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:pn,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return o.blocked[a]?-1:n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===J.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(Rr,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}}});var qo,Dd=Ut(()=>{"use strict";ds();_i();Yn();qo=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let p=0;p<d.length;p+=2){let f=h+d[p],x=u+d[p+1];f<0||x<0||f>=e||x>=e||(c[x*e+f]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/ft,t.z[r]/ft,Va[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==J.field&&i(r.team,r.x,r.z,r.kind===J.hearth?14:r.kind===J.tower?13:r.kind===J.beacon?24:8);for(let[r,a]of t.harbor.ports.entries())i(r,a.x+2,a.z,10),a.done[0]&&i(r,a.x-8,a.z,9);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}}});var Ud,fg,pg,mg,gg,jo,Qc=Ut(()=>{"use strict";ls();ds();Yn();Ud=60,fg=3,pg=1200*5,mg=50,gg=["Sandviken","R\xF6dhamn","Korpholmen","Gr\xE4svall","Bryggebo"],jo=class{constructor(t){this.sim=t;this.list=[];this.on=!1;this.timer=[0,0]}setup(){let t=this.sim,e=t.eco,n=t.grid;if(this.list.length)return;let i=e.buildings.find(E=>E.team===0&&E.kind===J.hearth),r=e.buildings.find(E=>E.team===1&&E.kind===J.hearth)??i,a=n.n,o=new Uint8Array(a*a),l=[],c=t.cellOf(i.x,i.z-7),h=t.freeCell(c.i,c.j);o[h]=1,l.push(h);for(let E=0;E<l.length;E++){let M=l[E],A=M%a,D=M/a|0;for(let[_,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let U=A+_,B=D+T;if(U<0||B<0||U>=a||B>=a)continue;let Q=B*a+U;!o[Q]&&!n.blocked[Q]&&(o[Q]=1,l.push(Q))}}let u=(i.x+r.x)/2,d=(i.z+r.z)/2,p=r.x-i.x,f=r.z-i.z,x=Math.hypot(p,f)||1,m=-f/x,g=p/x,y=[[0,0],[1,-.28],[1,.3],[-1,-.2],[-1,.25]],v=ke?1.45:1,b=[[0,0],[24*v,-.24],[-24*v,.24],[24*v,.24],[-24*v,-.24]];for(let E=0;E<5;E++){let M=!1;for(let A=0;A<64&&!M;A+=2)for(let D=0;D<6.3&&!M;D+=.8){let _=Math.round(u+m*b[E][0]+p*b[E][1]+Math.cos(D)*A)+.5,T=Math.round(d+g*b[E][0]+f*b[E][1]+Math.sin(D)*A)+.5,U=t.cellOf(_,T);if(U.i<3||U.j<3||U.i>=a-3||U.j>=a-3)continue;let B=!0;for(let Q=U.j-2;Q<=U.j+2&&B;Q++)for(let k=U.i-2;k<=U.i+2;k++)if(n.blocked[Q*a+k]||!o[Q*a+k]){B=!1;break}B&&(this.list.some(Q=>Math.hypot(Q.x-_,Q.z-T)<14)||e.buildings.some(Q=>!Q.dead&&Math.hypot(Q.x-_,Q.z-T)<13)||(this.list.push({x:_,z:T,owner:-1,trust:0,name:gg[E]}),M=!0))}}}feed(t,e){let n=this.list[e];if(!n||!this.on)return;let i=this.sim.eco;if(n.owner===t){n.owner=-1,n.trust=Math.min(n.trust,30),i.msg("Du sl\xE4ppte "+n.name,t);return}if(n.owner>=0&&n.trust>40){i.msg(n.name+" \xE4r redan bunden",t);return}if(i.res[t*3]<Ud){i.msg("F\xF6r lite Mat (60 beh\xF6vs)",t);return}i.res[t*3]-=Ud,n.owner=t,n.trust=25,i.msg(n.name+" f\xF6rs\xF6rjs nu av dig",t)}held(t){let e=0;for(let n of this.list)n.owner===t&&n.trust>=mg&&e++;return e}step(){if(!this.on||!this.list.length)return;let t=this.sim,e=t.eco;if(t.tick%60===0)for(let n of this.list){n.owner>=0&&(e.res[n.owner*3]>=1?(e.res[n.owner*3]-=1,n.trust=Math.min(100,n.trust+2+t.research.levels[n.owner][1])):n.trust-=3);let i=0;for(let r=0;r<t.count;r++)!t.combat.alive[r]||t.type[r]===0||n.owner>=0&&t.team[r]===n.owner||Math.abs(t.x[r]/ft-n.x)<7&&Math.abs(t.z[r]/ft-n.z)<7&&i++;i&&(n.trust-=Math.min(10,3+i)),n.trust<=0&&(n.trust=0,n.owner>=0&&(e.msg(n.name+" f\xF6ll ifr\xE5n",n.owner),n.owner=-1))}for(let n=0;n<2;n++)this.timer[n]=this.held(n)>=fg?this.timer[n]+1:0}winner(){for(let t=0;t<2;t++)if(this.timer[t]>=pg)return t;return-1}hash(t){for(let e of this.list)t(e.owner+1),t(e.trust);t(this.timer[0]),t(this.timer[1])}}});function Ws(s,t){let e={...xg[s],persona:t};return t===1?{...e,name:e.name+" (Bonden)",workers:e.workers+4,wave0:Math.min(e.armyCap??100,e.wave0+4),grace:e.grace+1200}:t===2?{...e,name:e.name+" (Skuggan)",wave0:Math.max(7,e.wave0-5),grace:e.grace-600}:t===3?{...e,name:e.name+" (F\xF6rbundaren)",wave0:e.wave0+3}:{...e,name:e.name+" (Vargen)"}}var xg,Vi,Ga=Ut(()=>{"use strict";Sr();ds();Yn();xg=[{name:"L\xE4rling",workers:9,wave0:6,waveGrow:2,grace:1200*8,period:40,barracks:1,armyCap:7},{name:"Ges\xE4ll",workers:20,wave0:16,waveGrow:3,grace:1200*5.5,period:14,barracks:2,armyCap:24},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3},{name:"Veteran",workers:44,wave0:26,waveGrow:6,grace:1200*4.5,period:4,barracks:5}];Vi=class{constructor(t,e,n,i=0){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.phase=0;this.stageT=0;this.stuck=new Map;this.deadlines=new Map;this.sightings=new Map;this.saveCost=[0,0,0];this.saving=!1;this.saveStart=-1;this.saveCool=0;this.oreLack=!1;this.thr=n.wave0+i%4-1,i&&(this.cfg={...n,workers:n.workers+i%3*2-2,grace:n.grace+(i*7%5-2)*400})}persona(){return this.cfg.persona??0}due(t,e){return this.sim.tick<(this.deadlines.get(t)??0)?!1:(this.deadlines.set(t,this.sim.tick+e),!0)}scan(){let t=this.sim;for(let e of t.eco.buildings)e.team===this.team||e.kind===J.field||t.fog.at(this.team,e.x,e.z)!==2||(e.dead?this.sightings.delete(e.id):this.sightings.set(e.id,{kind:e.kind,x:e.x,z:e.z}));return[...this.sightings.values()]}save(t){let e=this.sim,n=this.team;if(this.saveStart<0&&(this.saveStart=e.tick),e.tick-this.saveStart>1200*6){this.saveStart=-1,this.saveCool=e.tick+1200*3;return}this.saving=!0,this.saveCost=t,this.oreLack=e.eco.res[n*3+2]<t[2]+40}skifte(){if(this.saving=!1,this.oreLack=!1,this.sim.tick<this.saveCool)return;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0||t.scn?.shifts.some(d=>!d.done))return;let r=t.eco,a=[0,1,2].every(d=>r.res[n*3+d]>=i[d]+40);if(e.level[n]<e.stage){a?(this.saveStart=-1,this.cmd({type:"shift",ids:[],kind:0})):this.save(i);return}let o=1200*[3.5,7,11,15][e.stage];if(t.tick<o)return;if(!a){this.save(i);return}this.saveStart=-1;let l=r.buildings.filter(d=>d.team===n&&!d.dead&&e.threatened(0,d.x,d.z)),c=[...this.sightings.values()].some(d=>e.threatened(0,d.x,d.z)),h=t.folk[n]===3&&(e.stage===2||r.res[n*3+1]<100),u=!l.length&&(c||e.sea<0&&t.folk[n]!==0);this.cmd({type:"shift",ids:[],kind:h?2:u?0:1})}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}shipping(){let t=this.sim,e=this.team,n=t.harbor.ports[e];if(!n||t.tick<20*(this.persona()===0?50:18)||!this.due("harbor",80))return;let i=t.eco.res[e*3+1],r=t.eco.res[e*3],a=t.eco.res[e*3+2],o=d=>this.cmd({type:"harbor",ids:[],kind:d}),l=(d,p=35)=>t.harbor.reason(e,d)||i<_r(t,e,d)+p?!1:(o(d),!0);if(!n.done[0]){this.saving||l(0);return}let c=t.skifte,h=c.revealed(e)?c.pending.variant:-1,u=c.sea+(h===0?1.5:h===1?-1.2:0);if(!(!wr(n,u)&&!n.done[6]&&l(t.folk[e]===3&&u<=1.5?5:6,0))&&!(u<0&&!n.done[4]&&l(4,0))){if(n.pledge===1&&!t.harbor.reason(e,8)){o(8);return}if(r<35&&n.order){o(11);return}if(r>95){let d=a<100&&i>130?2:1;if(n.order!==d){o(d+8);return}}if(!(this.saving||n.blocked||n.cut)){if(!n.pledge&&r>170&&n.work!==6&&wr(n,c.sea)&&(c.sea>=0||n.done[4])){o(7);return}!n.done[1]&&l(1)||this.persona()!==0&&!n.done[4]&&l(4,130)||n.done[4]&&!n.done[3]&&l(3,180)}}}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;if(t.research.available(n)>0){let I=(this.persona()===3&&t.villages.on?[1,0,2]:this.persona()===1?[0,2,1]:[2,0,1]).find(z=>t.research.levels[n][z]<2);I!==void 0&&this.cmd({type:"research",ids:[],kind:I})}this.skifte(),this.shipping();let r=e.buildings.find(w=>w.team===n&&w.kind===J.hearth&&w.done&&!w.dead),a=w=>e.res[n*3+w],o=w=>a(0)>=w[0]&&a(1)>=w[1]&&a(2)>=w[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0,0,0,0,0,0,0,0,0],d=t.folk[n];for(let w=0;w<t.count;w++)if(!(t.team[w]!==n||!t.combat.alive[w]))if(u[t.type[w]]++,t.type[w]===0){l.push(w);let I=e.job[w];I>=1&&I<=3&&e.jnode[w]>=0&&h[e.nodes[e.jnode[w]].type]++}else c.push(w);let p=l.filter(w=>e.job[w]===0&&t.ord[w]===0),f=e.buildings.filter(w=>w.team===n&&w.kind===J.barracks&&!w.dead),x=r??f[0],m=x?x.x:0,g=x?x.z:0;for(let w of e.buildings){if(w.team!==n||w.done||w.dead||w.kind===J.field)continue;let I=this.stuck.get(w.id);if(!I||I.p!==w.prog){this.stuck.set(w.id,{p:w.prog,t:t.tick});continue}if(t.tick-I.t>600&&l.length&&this.due("assist"+w.id,100)){let z=l.slice().sort((H,j)=>Math.hypot(t.x[H]/ft-w.x,t.z[H]/ft-w.z)-Math.hypot(t.x[j]/ft-w.x,t.z[j]/ft-w.z)).slice(0,3);this.cmd({type:"assist",ids:z,bld:w.id})}}let y=e.buildings.some(w=>w.team===n&&!w.done&&!w.dead&&w.kind!==J.field&&!(this.stuck.has(w.id)&&t.tick-this.stuck.get(w.id).t>1800));r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&!(this.saving&&l.length>=14)&&o(on[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let v=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,b=()=>p[0]??l.find(w=>e.job[w]===1||e.job[w]===2);if(!y&&x&&l.length&&!(this.saving&&!v)){if(v&&a(1)>=Nn[J.house][1]){let w=this.spot(J.house,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:l.filter(z=>z===I||e.job[z]===2&&Math.hypot(t.x[z]/ft-w.x,t.z[z]/ft-w.z)<20).slice(0,3),kind:J.house,x:w.x,z:w.z})}else if(f.length<i.barracks&&a(1)>=Nn[J.barracks][1]+20&&l.length>=8){let w=this.spot(J.barracks,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:[I,l[l.length-1]],kind:J.barracks,x:w.x,z:w.z})}}let E=e.buildings.filter(w=>w.team===n&&w.kind===J.field&&!w.dead).length;if(!y&&!this.saving&&x&&a(1)>=60&&h[En]+h[pn]>E*Ho-1&&l.length>=8){let w=this.spot(J.field,m,g),I=b();w&&I!==void 0&&E<6&&this.cmd({type:"build",ids:[I],kind:J.field,x:w.x,z:w.z})}let M=e.buildings.filter(w=>w.team===n&&(w.kind===J.store||w.kind===J.camp)&&!w.dead).length;if(!y&&!this.saving&&a(1)>=60&&M<4&&l.length>=8){let w=-1,I=15;for(let z of l){let H=e.job[z];if(H<1||H>3)continue;let j=e.nodes[e.jnode[z]];if(!j||j.type===us)continue;let q=1e9;for(let O of e.buildings)O.team===n&&!O.dead&&O.done&&(O.kind===J.hearth||O.kind===J.store||O.kind===J.camp)&&(q=Math.min(q,e.distToBld(O,j.x,j.z)));q>I&&(I=q,w=e.jnode[z])}if(w>=0){let z=e.nodes[w],H=!1;for(let j=4;j<11&&!H;j+=1.5)for(let q=0;q<6.3&&!H;q+=.5){let O=Math.round((z.x+Math.cos(q)*j)*2)/2,tt=Math.round((z.z+Math.sin(q)*j)*2)/2;if(!e.canPlace(d===1?J.camp:J.store,O,tt,n)){let pt=l.filter(wt=>(e.job[wt]===1||e.job[wt]===2)&&Math.hypot(t.x[wt]/ft-z.x,t.z[wt]/ft-z.z)<14).slice(0,2);pt.length&&(this.cmd({type:"build",ids:pt,kind:d===1?J.camp:J.store,x:O,z:tt}),H=!0)}}}}let A=Math.max(1,l.length);if(l.length>=10){for(let w=0;w<3;w++)if(a(w)>250){let I=-1,z=120;for(let H=0;H<3;H++)H!==w&&a(H)<z&&!(H===2&&f.length===0)&&(z=a(H),I=H);if(I>=0){let H=l.filter(q=>{let O=e.job[q];return(O===1||O===2)&&e.jnode[q]>=0&&(e.nodes[e.jnode[q]].type===w||w===0&&e.nodes[e.jnode[q]].type===pn)}).slice(0,2),j=I===0?pn:I===1?Rr:us;for(let q of H){let O=e.nearestNode(j,m,g,70,q);O>=0&&this.cmd({type:"gather",ids:[q],node:O})}}}}let D=this.saving?this.oreLack?[.4,.3,.3]:[.4,.5,.1]:[.6,.28,.12];for(let w of p){let I=En,z=-9;for(let q of[En,Rr,us]){if(q===us&&f.length===0)continue;let O=D[q]*A-(h[q]+(q===En?h[pn]:0));O>z&&(z=O,I=q)}let H=I===En?e.nearestNode(pn,m,g,40,w):-1,j=I===En?e.nearestNode(En,m,g,45,w):-1;I===En&&j>=0&&(H<0||h[pn]>h[En])&&(H=j),I!==En&&(H=e.nearestNode(I,m,g,70,w)),H<0&&(H=e.nearestNode(Rr,m,g,80,w)),H>=0&&(this.cmd({type:"gather",ids:[w],node:H}),h[e.nodes[H].type]++)}let _=t.villages;if(_.on&&x&&this.due("villages",i.period*(this.persona()===3?3:5))&&_.list.filter(I=>I.owner===n).length<(this.persona()===3?5:4)&&a(0)>=200){let I=-1,z=1e9;_.list.forEach((H,j)=>{if(H.owner===n||H.owner>=0&&H.trust>=25)return;let q=Math.hypot(H.x-m,H.z-g);q<z&&(z=q,I=j)}),I>=0&&this.cmd({type:"feed",ids:[],kind:I})}if(x&&!y&&!this.saving){if(d===1&&a(1)>=Nn[J.camp][1]&&l.length>=8&&!e.buildings.some(w=>w.team===n&&w.kind===J.camp&&!w.dead)){let w=this.spot(J.camp,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.camp,x:w.x,z:w.z})}if(d===0&&e.buildings.filter(w=>w.team===n&&w.kind===J.tower&&!w.dead).length<Math.min(1,Math.floor(t.tick/(1200*3)))&&a(1)>=100&&a(2)>=60){let w=this.spot(J.tower,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.tower,x:w.x,z:w.z})}if(d===2&&!e.buildings.some(w=>w.team===n&&w.kind===J.market&&!w.dead)&&a(1)>=140&&l.length>=10){let w=this.spot(J.market,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.market,x:w.x,z:w.z})}}if(d===2&&this.due("market",400)&&e.buildings.some(w=>w.team===n&&w.kind===J.market&&w.done&&!w.dead)){let w=0,I=0;for(let H=1;H<3;H++)a(H)>a(w)&&(w=H),a(H)<a(I)&&(I=H);a(w)>=450&&a(I)<130&&w!==I&&this.cmd({type:"trade",ids:[],kind:w*3+I});let z=e.buildings.find(H=>H.team===n&&H.kind===J.market&&H.done&&!H.dead);z&&z.queue.length<2&&u[11]<4&&c.length>=8&&o(on[11])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.cmd({type:"train",ids:[],bld:z.id,utype:11}),z&&z.queue.length<2&&u[7]<6&&c.length>=this.thr-8&&o(on[7])&&e.pop(n)<e.popCap(n)&&t.tick>=i.grace-1200&&this.cmd({type:"train",ids:[],bld:z.id,utype:7})}if(d===1){let w=e.buildings.find(I=>I.team===n&&I.kind===J.camp&&I.done&&!I.dead);w&&w.queue.length<2&&u[10]<4&&c.length>=8&&o(on[10])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.due("camp",100)&&this.cmd({type:"train",ids:[],bld:w.id,utype:10})}if(d===3&&x&&!y&&!this.saving&&t.tick>1200*4&&!e.buildings.some(w=>w.team===n&&w.kind===J.beacon&&!w.dead)&&a(1)>=130&&a(2)>=50){let w=this.spot(J.beacon,m,g),I=b();w&&I!==void 0&&this.cmd({type:"build",ids:[I],kind:J.beacon,x:w.x,z:w.z})}let T=w=>o(w)&&(w!==on[3]||t.skifte.level[n]>0)&&(!this.saving||[0,1,2].every(I=>w[I]===0||a(I)>=this.saveCost[I]+40));for(let w of f){if(!w.done||w.queue.length>=2||c.length>=(i.armyCap??999))continue;let I=d===0?9:d===3?12:-1;if(I>=0&&u[I]<4&&c.length>=8&&T(on[I])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4){this.cmd({type:"train",ids:[],bld:w.id,utype:I}),u[I]++;continue}let z=d===0?5:d===1?6:d===3?8:-1,H=z===5?1:z===6?7:5;if(z>=0&&u[z]<H&&c.length>=5&&T(on[z])&&e.pop(n)<e.popCap(n)&&t.tick>1200*3){this.cmd({type:"train",ids:[],bld:w.id,utype:z}),u[z]++;continue}let j=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];(this.persona()===0||this.persona()===2)&&u[3]<(u[1]+u[2])*.7?j.splice(0,0,...j.splice(j.indexOf(3),1)):u[3]*5>(u[1]+u[2]+3)*1.5&&j.splice(j.indexOf(3),1);for(let q of j)if(T(on[q])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:w.id,utype:q}),u[q]++;break}}let U=this.scan(),B=-1,Q=e.buildings.filter(w=>w.team===n&&!w.dead&&w.kind!==J.field);if(Q.length){for(let w=0;w<t.count&&B<0;w++)if(!(t.team[w]===n||!t.combat.alive[w]||t.fog.at(n,t.wx(w),t.wz(w))!==2)){for(let I of Q)if(Math.hypot(t.x[w]/ft-I.x,t.z[w]/ft-I.z)<18){B=w;break}}}let k=c.filter(w=>t.combat.tgt[w]<0&&t.combat.tgtB[w]<0&&t.ord[w]!==2);if(B>=0){let w=k.filter(I=>!t.combat.amove[I]||t.ord[I]===0);w.length&&this.cmd({type:"move",ids:w,x:t.x[B]/ft,z:t.z[B]/ft,amove:!0});return}let F=t.harbor.ports[n],G=t.harbor.ports[1-n];if(F?.blocked&&k.length&&this.due("relief",180)){this.cmd({type:"move",ids:k.slice(0,6),x:F.x+5,z:F.z+3,amove:!0});return}if(G&&this.persona()===2&&t.tick>=i.grace&&k.length>=5&&this.due("harborScout",1100)){let w=t.fog.at(n,G.x+3,G.z)===2;if(!w||G.done[0]){this.cmd({type:"move",ids:k.slice(0,w?5:3),x:G.x+5,z:G.z+3,amove:!0});return}}if(!U.length&&t.tick>=i.grace&&k.length&&this.due("scout",400)){let w=t.eco.startSites[1-n];if(w){let I=k.filter(j=>!t.ord[j]).sort((j,q)=>+(t.type[q]===3)-+(t.type[j]===3)),z=Math.floor(t.tick/400)*2.4,H=t.fog.at(n,w.x,w.z)?16:0;I.length&&this.cmd({type:"move",ids:I.slice(0,2),x:w.x+Math.cos(z)*H,z:w.z+Math.sin(z)*H,amove:!0})}}if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&U.length&&(this.waving=!0,this.phase=0,this.stageT=t.tick,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!U.length){this.waving=!1,x&&this.cmd({type:"move",ids:c,x:m+4,z:g+4});return}let w=0,I=0;for(let q of c)w+=t.x[q]/ft,I+=t.z[q]/ft;w/=c.length,I/=c.length;let z=U[0],H=1e18;if(t.villages.on){let q=t.villages.list.filter(O=>O.owner>=0&&O.owner!==n&&O.trust>=30).sort((O,tt)=>Math.hypot(O.x-w,O.z-I)-Math.hypot(tt.x-w,tt.z-I))[0];if(q&&(this.persona()===2||t.tick%2400<1500)){let O=k.filter(tt=>t.ord[tt]===0||!t.combat.amove[tt]);O.length&&this.cmd({type:"move",ids:O,x:q.x,z:q.z,amove:!0});return}}for(let q of U){let O=this.persona()===2&&(q.kind===J.store||q.kind===J.house||q.kind===J.market)?900:0,tt=(q.x-w)**2+(q.z-I)**2-(q.kind===J.hearth&&!O?400:0)-O;tt<H&&(H=tt,z=q)}if(this.phase===0&&x){let q=m-z.x,O=g-z.z,tt=Math.hypot(q,O)||1,pt=z.x+q/tt*24,wt=z.z+O/tt*24,K=0;for(let ht of c)Math.hypot(t.x[ht]/ft-pt,t.z[ht]/ft-wt)<11&&K++;if(K>=c.length*.8||t.tick-this.stageT>1e3)this.phase=1;else{let ht=c.filter(ut=>t.combat.tgt[ut]<0&&t.combat.tgtB[ut]<0&&Math.hypot(t.x[ut]/ft-pt,t.z[ut]/ft-wt)>9);ht.length&&(t.tick-this.stageT)%(i.period*6)<i.period&&this.cmd({type:"move",ids:ht,x:pt,z:wt,amove:!0});return}}let j=k.filter(q=>t.ord[q]===0||!t.combat.amove[q]);j.length&&this.cmd({type:"move",ids:j,x:z.x,z:z.z,amove:!0})}}}});function Nd(s,t){let e=en[t];s.folk=[e.folk,e.opp],s.scn={idx:t,shifts:(e.shifts??[]).map(r=>({tick:Math.round(r.at*1200),variant:r.variant,done:!1})),baseHouses:0,baseStores:0};let n=s.eco;if(e.nodeScale)for(let r of n.nodes)r.type!==3&&(r.amt=Math.max(8,Math.round(r.amt*e.nodeScale)));if(e.startRes)for(let r=0;r<3;r++)n.res[r]=e.startRes[r];if(e.towers){let r=n.buildings.find(o=>o.team===1&&o.kind===J.hearth),a=0;for(let o=11;o<24&&a<e.towers;o+=1.5)for(let l=.3;l<6.3&&a<e.towers;l+=1.1){let c=Math.round(r.x+Math.cos(l)*o)+.5,h=Math.round(r.z+Math.sin(l)*o)+.5;n.placeBuilding(J.tower,1,c,h)&&a++}}e.league&&(s.villages.on=!0,s.villages.setup()),s.scn.baseHouses=n.buildings.filter(r=>r.team===0&&r.kind===J.house&&!r.dead).length,s.scn.baseStores=n.buildings.filter(r=>r.team===0&&r.kind===J.store&&!r.dead).length;let i=Ws(e.level,e.persona);return e.passive?{...i,grace:1200*90,waveGrow:0}:i}function zd(s){let t=s.scn;if(!t)return null;let e=en[t.idx],n=s.eco;for(let i of t.shifts)!i.done&&s.tick>=i.tick-1200&&!s.skifte.pending&&(i.done=!0,s.skifte.script(i.variant));if(e.goal==="harbor"){let i=s.harbor.ports[0];if(!n.buildings.some(r=>r.team===0&&r.kind===J.hearth&&!r.dead))return[1,"hamnbas"];if(i?.pledge===3)return[1,"l\xF6ftesbrott"];if(i?.pledge===2&&i.afterFlood>=2)return[0,"sj\xF6handel"]}if(e.goal==="survive"&&s.tick>=(e.minutes??10)*1200)return[0,"\xF6verlevde"];if(e.goal==="chief"){let i=!1;for(let r=0;r<s.count;r++)if(s.team[r]===1&&s.type[r]===4&&s.combat.alive[r]){i=!0;break}if(!i)return[0,"h\xF6vding"]}if(e.goal==="tutorial"){let i=n.buildings.filter(a=>a.team===0&&a.kind===J.house&&a.done&&!a.dead).length,r=n.buildings.filter(a=>a.team===0&&a.kind===J.store&&a.done&&!a.dead).length;if(i>t.baseHouses&&r>t.baseStores&&n.pop(0,!1)>=24)return[0,"handledning"]}return null}function Fd(s){let t=s.scn,e=s.villages;if(!t)return e.on?`F\xF6rbund: du ${e.held(0)}/3 byar, datorn ${e.held(1)}/3`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:""):"";let n=en[t.idx],i=s.eco;if(n.goal==="harbor"){let a=s.harbor.ports[0];return a?.done[0]?a.pledge?a.pledge===1?"Skicka hj\xE4lp \xB7 "+Math.max(0,Math.ceil((a.deadline-s.tick)/20))+" s":"Laster vid h\xF6gvatten "+a.afterFlood+"/2"+(s.tick<3600?" \xB7 flod om "+Math.ceil((3600-s.tick)/20)+" s":""):"Ge Fyr\xF6n ett l\xF6fte":"Bygg en kaj i Hamn"}if(n.goal==="survive"){let a=Math.max(0,(n.minutes??10)*60-Math.floor(s.tick/20));return`\xD6verlev: ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} kvar`}if(n.goal==="league")return`F\xF6rbund: du ${e.held(0)}/3 byar`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:", datorn "+e.held(1)+"/3");if(n.goal==="chief")return"F\xE4ll fiendens h\xF6vding";if(n.goal==="tutorial"){let a=i.buildings.filter(l=>l.team===0&&l.kind===J.house&&l.done&&!l.dead).length-t.baseHouses,o=i.buildings.filter(l=>l.team===0&&l.kind===J.store&&l.done&&!l.dead).length-t.baseStores;return`Hus ${Math.min(1,a)}/1 \xB7 Lager ${Math.min(1,o)}/1 \xB7 Folk ${Math.min(24,i.pop(0,!1))}/24`}let r=t.shifts.find(a=>!a.done);return"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern"+(r?` \xB7 Skifte om ${Math.max(0,Math.ceil((r.tick-s.tick)/1200))} min`:"")}var en,Wa=Ut(()=>{"use strict";Yn();Ga();en=[{name:"F\xF6rsta h\xF6sten",seed:7,level:0,persona:1,folk:0,opp:1,goal:"tutorial",passive:!0,intro:["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.","Palatsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.","Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],goalText:"Bygg ett Hus och ett Lager och v\xE4x till 24 inv\xE5nare.",tip:"Handledningen i h\xF6rnet visar n\xE4sta steg."},{name:"Sv\xE4lten",seed:21,level:0,persona:1,folk:0,opp:2,goal:"conquer",nodeScale:.6,startRes:[120,120,0],intro:["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.","Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.","Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",tip:"Bygg \xE5krar tidigt, de tar aldrig slut."},{name:"Vadst\xE4llet",seed:33,level:1,persona:0,folk:0,opp:1,goal:"survive",minutes:12,shifts:[{at:5,variant:0}],intro:["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.","\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.","H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],goalText:"\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",tip:"Flytta hamnlagret eller bygg en vall f\xF6re floden. Hus p\xE5 l\xE5g mark kan rasa."},{name:"Torkans pris",seed:58,level:1,persona:1,folk:3,opp:2,goal:"conquer",shifts:[{at:3,variant:1}],intro:["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.","Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Hamnst\xE4derna i norr kommer snart.","Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",tip:"Gr\xE4v en kanal f\xF6r att forts\xE4tta handla vid l\xE5gvatten. Bygg en h\xF6gbro \xF6ver kanalen."},{name:"Byarna",seed:91,level:1,persona:1,folk:2,opp:1,goal:"league",league:!0,intro:["Mellan er och St\xE4ppvandrarna ligger fem byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.","Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.","Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],goalText:"F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",tip:"Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."},{name:"H\xF6vdingens fall",seed:117,level:1,persona:0,folk:1,opp:0,goal:"chief",towers:3,intro:["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.","St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.","N\xE4r h\xF6vdingen faller, faller riket."],goalText:"F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",tip:"Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."},{name:"Sista Skiftet",seed:140,level:2,persona:1,folk:0,opp:3,goal:"conquer",shifts:[{at:3,variant:0},{at:7,variant:1},{at:11,variant:2}],intro:["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.","Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.","Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",tip:"Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."},{name:"Salthamnsleden",seed:7,level:0,persona:1,folk:2,opp:1,goal:"harbor",startRes:[300,360,60],shifts:[{at:3,variant:0}],intro:["Fyr\xF6n beh\xF6ver mat. I utbyte kan f\xE4rjan h\xE4mta virke eller malm till din arm\xE9. Om tre minuter stiger havet.","\xD6ppna Hamn och bygg en kaj. Ge Fyr\xF6n ett l\xF6fte och skicka 60 mat inom 90 sekunder. Flytta lagret eller bygg ett skydd f\xF6re floden.","Soldater fr\xE5n b\xE5da sidor kan ta kontroll \xF6ver en hamn. Tv\xE5 fler fiender \xE4n f\xF6rsvarare inom tio rutor stoppar trafiken."],goalText:"H\xE5ll l\xF6ftet och ta emot tv\xE5 laster vid h\xF6gvatten. Beh\xE5ll Hj\xE4rtat.",tip:"Samma hamn finns i fria matcher. H\xF6gbron l\xE5ter \xE4ven fienden korsa din kanal."}]});function fs(s,t,e){return At(s,t)<e+.25||Un(s,t,-1.5+5*e)}function th(s=!0){let t=zo,e=-vi,n=-vi,i=new Uint8Array(t*t),r=i.slice();for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=e+h+.5,d=n+c+.5,p=c*t+h;s&&fs(u,d,0)&&(r[p]=1),jn(u,d)>.9&&(i[p]=1)}let a=Er(),o=(c,h,u)=>{let d=Math.floor(c-u-e),p=Math.floor(c+u-e),f=Math.floor(h-u-n),x=Math.floor(h+u-n);for(let m=f;m<=x;m++)for(let g=d;g<=p;g++){if(g<0||m<0||g>=t||m>=t)continue;let y=e+g+.5,v=n+m+.5;Math.hypot(y-c,v-h)<=u+.5&&(i[m*t+g]=1)}};for(let c of a.trees)o(c.x,c.z,.45);for(let c of a.rocks)c.s>.7&&o(c.x,c.z,c.s*.85);let l=i.slice();for(let c=0;c<i.length;c++)(r[c]||Fo(e+c%t+.5,n+Math.floor(c/t)+.5,.1))&&(i[c]=1);return{n:t,ox:e,oz:n,blocked:i,terrain:l,water:r}}var eh=Ut(()=>{"use strict";Be();Tr();ls()});var Od,Mi,nh,Bd,vg,bg,ih,yg,Yo,$o=Ut(()=>{"use strict";Wa();eh();Be();Yn();Od=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],Mi=4,nh=["I","II","III","IV"],Bd=1200,vg=1e3,bg=1800,ih=["V\xE5tt","Torrt","Storm"],yg=[1.5,-1.2,0],Yo=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}restoreWater(){this.initWater&&(this.base=this.sim.grid.terrain??this.sim.grid.blocked.slice(),this.water=this.sim.grid.water??this.initWater.slice())}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=t.terrain??t.blocked.slice(),this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=fs(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice(),t.water&&(this.water=t.water)}cost(t){let e=this.cost0(t),n=(this.sim.folk[t]===3?60:100)*(10-this.sim.research.levels[t][2]);return e&&e.map(i=>Math.floor(i*n/1e3))}revealed(t){let e=this.pending;return!!e&&(e.team===t||this.sim.folk[t]===1||e.at-this.sim.tick<=600)}nextSea(t){return Math.max(-2.6,Math.min(3.2,this.sea+yg[t]))}threatened(t,e,n){if(t!==0)return!1;let i=Math.floor(e)+.5,r=Math.floor(n)+.5;return this.sim.harbor.channel(i,r)?!1:!fs(i,r,this.sea)&&fs(i,r,this.nextSea(t))}forecast(t){let e=this.sim.grid,n=this.nextSea(t),i=new Int8Array(e.n*e.n);for(let r=0;r<i.length;r++){let a=e.ox+r%e.n+.5,o=e.oz+Math.floor(r/e.n)+.5;this.sim.harbor.channel(a,o)||(i[r]=Number(fs(a,o,n))-Number(fs(a,o,this.sea)))}return i}cost0(t){if(this.sim.scn&&en[this.sim.scn.idx]?.goal==="harbor")return null;let e=this.level[t];if(e>=Mi)return null;if(e===this.stage)return this.pending||this.stage>=Mi?null:Od[this.stage];let n=Od[e];return this.sim.tick-this.lastDone<=bg?n.map(r=>r>>1):n}script(t){this.pending||this.stage>=Mi||(this.pending={team:0,variant:t,at:this.sim.tick+Bd,all:!0},this.sim.eco.events.push({kind:"shift",text:"warn",node:t,bld:this.stage}))}isLeader(t){return this.level[t]===this.stage&&this.stage<Mi&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===2&&this.sim.folk[t]===3?2:e===1?1:0,at:this.sim.tick+Bd},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+vg}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,e.all?this.level[0]=this.level[1]=this.stage:this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base;if(t===2){this.storm();return}let l=this.nextSea(t),c=new Uint8Array(i*i);for(let f=0;f<i;f++)for(let x=0;x<i;x++)c[f*i+x]=fs(n.ox+x+.5,n.oz+f+.5,l)?1:0;for(let f of e.harbor.ports)if(f.done[4])for(let x=-13;x<=9;x++)for(let m=-1;m<=1;m++)c[(Math.floor(f.z)-n.oz+m)*i+Math.floor(f.x)-n.ox+x]=1;let h=[],u=[];for(let f=0;f<i*i;f++)a[f]!==c[f]&&(c[f]?(n.blocked[f]=1,h.push(f)):!o[f]&&!r.occupied(f)&&(n.blocked[f]=0,u.push(f)));this.diff||(this.diff=new Int8Array(i*i));for(let f=0;f<i*i;f++)this.diff[f]=c[f]===this.initWater[f]?0:c[f]?1:-1;this.changed=[...h,...u].map(f=>({x:n.ox+f%i+.5,z:n.oz+(f/i|0)+.5})),n.water=c,this.water=c,this.sea=l,e.harbor.syncGrid();for(let f of r.buildings){if(f.dead)continue;let x=e.cellOf(f.x,f.z);x.i>=0&&x.j>=0&&x.i<i&&x.j<i&&c[x.j*i+x.i]&&a[x.j*i+x.i]===0&&r.destroy(f.id)}e.relocateBlocked(),r.nodes.forEach((f,x)=>{if(!f.alive||f.kind==="field")return;let m=e.cellOf(f.x,f.z);(m.i>=0&&m.j>=0&&c[m.j*i+m.i]&&!a[m.j*i+m.i]||t===1&&f.kind==="bus"&&f.idx%5<3||t===0&&f.kind==="ore"&&At(f.x,f.z)<l+.9)&&(f.alive=!1,r.events.push({kind:"depleted",node:x}))});let d=(f,x,m,g,y)=>{let v=[];for(let b of f){if(v.length>=m)break;if(!y(b))continue;let E=n.ox+b%i+.5,M=n.oz+(b/i|0)+.5;if(v.some(D=>Math.hypot(D.x-E,D.z-M)<g))continue;v.push({x:E,z:M});let A=x(E,M);r.nodes.push(A),r.events.push({kind:"node",node:r.nodes.length-1})}},p=f=>{let x=0;for(let m of[1,-1,i,-i]){let g=f+m;g>=0&&g<i*i&&!n.blocked[g]&&x++}return x};t===1?d(u,(f,x)=>({x:f,z:x,type:us,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,f=>p(f)>=3):d(h,(f,x)=>({x:f,z:x,type:En,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,f=>p(f)>=1)}storm(){this.init();let t=this.sim,e=t.grid,n=e.n,i=t.eco;this.changed=[],i.nodes.forEach((l,c)=>{l.alive&&(l.kind==="cyp"||l.kind==="oli"||l.kind==="pin")&&(l.idx*7+c)%5<2&&(l.alive=!1,this.changed.push({x:l.x,z:l.z}),i.events.push({kind:"depleted",node:c}))});let r=i.buildings[0],a=i.buildings.find(l=>l.team===1&&!l.dead)??r,o=0;for(let l=10;l<60&&o<10;l+=5)for(let c=0;c<6.3&&o<10;c+=.7){let h=o%2?a:r,u=Math.round(h.x+Math.cos(c+l)*l)+.5,d=Math.round(h.z+Math.sin(c+l)*l)+.5,p=t.cellOf(u,d);p.i<1||p.j<1||p.i>=n-1||p.j>=n-1||e.blocked[p.j*n+p.i]||i.canPlace(2,u,d,0)||i.nodes.some(f=>f.alive&&Math.hypot(f.x-u,f.z-d)<6)||(i.nodes.push({x:u,z:d,type:1,kind:"sapl",idx:-1,amt:60,alive:!0,reach:2.2,bld:-1}),i.events.push({kind:"node",node:i.nodes.length-1}),this.changed.push({x:u,z:d}),o++)}t.invalidateFlows()}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}}});function re(s,t,e=0){let n=s.constructor,i=new n(t);return e&&i.fill(e),i.set(s),i}function Xd(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*Pr)&Pr-1}function Hd(s){return Gd[Xd(s)]}function Vd(s){return Wd[Xd(s)]}var Xa,Ko,ft,ah,sh,rh,_g,Mg,wg,Cr,Pr,Gd,Wd,ds=Ut(()=>{"use strict";Sr();Zc();Yn();_i();Dd();Qc();$o();Wa();Xa=20,Ko=1/Xa,ft=256,ah=[1.4,1.7,1.9,2.8,1.9,1.3,3.3,2.5,1.8,1.5,3.2,2.2,1.9],sh=[1,1,0,-1,-1,-1,0,1],rh=[0,1,1,1,0,-1,-1,-1],_g=[10,14,10,14,10,14,10,14],Mg=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],wg=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678];Cr=class{constructor(t,e=1200){this.research=new Bo(this);this.harbor=new Oo(this);this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.scn=null;this.routes=new Map;this.progress={gathered:!1,marched:!1,trained:[0,0],built:new Array(9).fill(0)};this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice(),terrain:t.terrain?.slice(),water:t.water?.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new Go(this),this.combat=new Zo(this),this.fog=new qo(this),this.skifte=new Yo(this),this.villages=new jo(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.born=new Int32Array(e),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i),this.refreshEdges()}refreshEdges(){let t=this.grid,e=t.n;this.near.fill(0);for(let n=0;n<e;n++)for(let i=0;i<e;i++)if(!t.blocked[n*e+i])for(let r=0;r<8;r++){let a=i+sh[r],o=n+rh[r];if(a<0||o<0||a>=e||o>=e||t.blocked[o*e+a]){this.near[n*e+i]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1),this.harbor.setup()}setupVillage(){this.eco.setupWorld(Hd,Vd)}grow(){let t=Math.max(32,this.cap*2);this.x=re(this.x,t),this.z=re(this.z,t),this.px=re(this.px,t),this.pz=re(this.pz,t),this.vx=re(this.vx,t),this.vz=re(this.vz,t),this.tx=re(this.tx,t),this.tz=re(this.tz,t),this.lx=re(this.lx,t),this.lz=re(this.lz,t),this.born=re(this.born,t),this.flowId=re(this.flowId,t),this.type=re(this.type,t),this.team=re(this.team,t),this.stall=re(this.stall,t),this.ord=re(this.ord,t),this.los=re(this.los,t),this.next=re(this.next,t),this.combat.grow(t),this.eco.grow(t),this.cap=t}spawn(t,e,n,i){this.count>=this.cap&&this.grow();let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*ft),this.z[r]=this.pz[r]=Math.round(i*ft),this.type[r]=t,this.team[r]=e,this.born[r]=this.tick,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/ft}wz(t){return this.z[t]/ft}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=f=>{let x=c++;for(l[x]=f;x>0;){let m=x-1>>1;if(l[m]<=l[x])break;let g=l[m];l[m]=l[x],l[x]=g,x=m}},u=()=>{let f=l[0];l[0]=l[--c];let x=0;for(;;){let m=2*x+1,g=m+1,y=x;if(m<c&&l[m]<l[y]&&(y=m),g<c&&l[g]<l[y]&&(y=g),y===x)break;let v=l[y];l[y]=l[x],l[x]=v,x=y}return f};for(o[t]=0,h(t);c>0;){let f=u(),x=f&65535,m=f>>>16;if(m>o[x])continue;let g=x%i,y=x/i|0;for(let v=0;v<8;v++){let b=g+sh[v],E=y+rh[v];if(b<0||E<0||b>=i||E>=i)continue;let M=E*i+b;if(n.blocked[M]||v&1&&(n.blocked[y*i+b]||n.blocked[E*i+g]))continue;let A=m+_g[v]+(this.near[M]?5:0);A<o[M]&&(o[M]=A,h(A<<16|M))}}let d=new Uint8Array(r).fill(255);for(let f=0;f<r;f++){if(o[f]>=a||f===t)continue;let x=f%i,m=f/i|0,g=a,y=255;for(let v=0;v<8;v++){let b=x+sh[v],E=m+rh[v];if(b<0||E<0||b>=i||E>=i)continue;let M=E*i+b;o[M]>=a||n.blocked[M]||v&1&&(n.blocked[m*i+b]||n.blocked[E*i+x])||o[M]<g&&(g=o[M],y=v)}d[f]=y}let p={dir:d,cost:o,key:t};if(this.flows.set(t,p),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let f=this.flowOrder.shift();this.activeFlow(f)?this.flowOrder.push(f):this.flows.delete(f)}return p}chaseFlow(t){let e=this.cellOf(this.tx[t]/ft,this.tz[t]/ft),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.refreshEdges(),this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}hasNext(t){return this.routes.has(t)}busy(t){return this.ord[t]||this.eco.job[t]||this.combat.tgt[t]>=0||this.combat.tgtB[t]>=0}dispatch(t){if(!t.ids.length){this.applyCmd(t);return}let e=t.ids.filter(n=>this.combat.alive[n]);if(t.append)for(let n of e){let i=this.routes.get(n)??[];i.push({...t,ids:[n],append:!1}),this.routes.set(n,i)}else{for(let n of e)this.routes.delete(n);e.length&&this.applyCmd({...t,ids:e})}}advanceRoutes(){for(let[t,e]of this.routes){if(!this.combat.alive[t]){this.routes.delete(t);continue}this.busy(t)||(this.applyCmd(e.shift()),e.length||this.routes.delete(t))}}relocateBlocked(){let t=this,e=t.eco,n=t.grid,i=n.n;for(let r=0;r<t.count;r++)if(t.combat.alive[r]&&t.blockedFx(t.x[r],t.z[r])){let a=t.cellOf(t.x[r]/ft,t.z[r]/ft),o=t.freeCell(a.i,a.j);t.x[r]=t.px[r]=(n.ox+o%i+.5)*ft|0,t.z[r]=t.pz[r]=(n.oz+(o/i|0)+.5)*ft|0,t.ord[r]=0,e.clear(r)}}applyCmd(t){if(t.type==="harbor"){this.harbor.act(t.team??0,t.kind??-1);return}let e=this.eco;if(t.type==="research"){this.research.choose(t.team??0,t.kind);return}if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="feed"){this.villages.feed(t.team??0,t.kind??0);return}if(t.type==="trade"){e.trade(t.team??0,t.kind??0);return}if(t.type==="pack"){e.pack(t.tbld??-1,t.team??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node,!t.ai);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z,t.formation),t.amove&&!t.ai&&t.ids.some(n=>this.team[n]===0&&this.type[n]!==0&&this.ord[n])&&(this.progress.marched=!0),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n,i=0){let r={ids:t,x:e,z:n};{let a=r.ids.filter(b=>b>=0&&b<this.count).sort((b,E)=>b-E);if(!a.length)return;let o=this.grid,l=this.cellOf(r.x,r.z),c=this.nearestFree(l.i,l.j),h=c%o.n,u=c/o.n|0,d=o.ox+h+.5,p=o.oz+u+.5,f=this.flowFor(c),x=a.length,m=[],g=2.399963229728653,y=Math.atan2(n-this.wz(a[0]),e-this.wx(a[0]))+Math.PI/2;for(let b=0,E=0;m.length<x&&E<x*14;E++,b++){let M=i===1&&b<x,A=M?Math.abs(b-(x-1)/2)*1.15:(i===2?1.65:.855)*Math.sqrt(b+.5),D=M?y+(b<(x-1)/2?Math.PI:0):b*g,_=e+A*Hd(D),T=n+A*Vd(D);if(this.isBlocked(_,T))continue;let U=this.cellOf(_,T),B=U.j*o.n+U.i;U.i<0||U.j<0||U.i>=o.n||U.j>=o.n||f.cost[B]>Math.round(A*15+40)||m.push([_,T])}for(;m.length<x;)m.push([d,p]);a.map(b=>({id:b,d:(this.x[b]/ft-d)**2+(this.z[b]/ft-p)**2})).sort((b,E)=>b.d-E.d||b.id-E.id).forEach((b,E)=>{let M=b.id;this.tx[M]=Math.round(m[E][0]*ft),this.tz[M]=Math.round(m[E][1]*ft),this.ord[M]=1,this.flowId[M]=f.key,this.stall[M]=0,this.lx[M]=this.x[M],this.lz[M]=this.z[M]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.dispatch(a);this.queue.length=0}if(this.routes.size&&this.advanceRoutes(),this.eco.step(),this.combat.step(),this.skifte.step(),this.harbor.step(),this.villages.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/ft,l=this.z[a]/ft,c=ah[this.type[a]],h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,p=(this.z[a]>>8)-e.oz>>1;for(let E=-1;E<=1;E++)for(let M=-1;M<=1;M++){let A=d+M,D=p+E;if(!(A<0||D<0||A>=this.hn||D>=this.hn))for(let _=this.head[D*this.hn+A];_!==-1;_=this.next[_]){if(_===a)continue;let T=o-this.x[_]/ft,U=l-this.z[_]/ft,B=T*T+U*U;if(B>=r)continue;let Q=Math.sqrt(B),k,F;if(Q<.001){let w=a*2654435761>>>0&3;k=w&1?1:-1,F=w&2?1:-1,Q=.001}else k=T/Q,F=U/Q;let G=(i-Q)/i*(this.ord[_]?.7:1)*(this.team[_]===this.team[a]?1:1.2);h+=k*G,u+=F*G}}let f=0,x=0;if(this.ord[a]){let E=this.tx[a]/ft,M=this.tz[a]/ft,A=E-o,D=M-l,_=Math.sqrt(A*A+D*D);if((this.tick+a)%10===0){let U=Math.abs(this.x[a]-this.lx[a])/ft+Math.abs(this.z[a]-this.lz[a])/ft;this.lx[a]=this.x[a],this.lz[a]=this.z[a],U<c*.5*10*Ko?this.stall[a]+=10:this.stall[a]=0}let T=this.ord[a]===2;if(!T&&(_<.22||_<3.2&&this.stall[a]>=30||this.stall[a]>=120)||T&&this.stall[a]>=120)this.stall[a]>=120&&this.team[a]===0&&!T&&!this.eco.job[a]&&!this.combat.amove[a]&&this.eco.msg("V\xE4gen \xE4r blockerad. V\xE4lj en ny v\xE4gpunkt med h\xF6gerklick.",0),this.ord[a]=0,this.stall[a]=0,T&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,E,M)?1:0);let U=A/_,B=D/_;if(!this.los[a]){let k=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(k){let F=o-e.ox-.5,G=l-e.oz-.5,w=Math.floor(F),I=Math.floor(G),z=F-w,H=G-I,j=0,q=0,O=0;for(let tt=0;tt<2;tt++)for(let pt=0;pt<2;pt++){let wt=w+pt,K=I+tt;if(wt<0||K<0||wt>=t||K>=t)continue;let ht=k.dir[K*t+wt];if(ht===255)continue;let ut=(pt?z:1-z)*(tt?H:1-H)+.001;j+=Mg[ht]*ut,q+=wg[ht]*ut,O+=ut}if(O>0){let tt=Math.sqrt(j*j+q*q);tt>.001&&(U=j/tt,B=q/tt)}}}let Q=Math.min(c,_/Ko);f=U*Q,x=B*Q}}let m=this.ord[a]?2.2:1.6;f+=h*m,x+=u*m;let g=Math.sqrt(f*f+x*x),y=c*1.25;g>y&&(f=f/g*y,x=x/g*y),!this.ord[a]&&g<.12&&(f=0,x=0);let v=Math.round((o+f*Ko)*ft),b=Math.round((l+x*Ko)*ft);this.blockedFx(v,b)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],b)?(v=this.x[a],b=this.z[a]):v=this.x[a]:b=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=b-this.z[a],this.x[a]=v,this.z[a]=b}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(a,o)=>{this.winner=a,this.endTick=this.tick,this.reason=o},i=zd(this);if(i){n(i[0],i[1]);return}let r=this.villages.on?this.villages.winner():-1;r>=0?n(r,"f\xF6rbund"):e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};for(let n of this.research.levels)n.forEach(e);e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e),this.villages.hash(e),this.harbor.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/ft,this.z[e]/ft)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},Pr=1024,Gd=new Float64Array(Pr),Wd=new Float64Array(Pr);(()=>{let s=6.283185307179586;for(let t=0;t<Pr;t++){let e=t/Pr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));Wd[t]=n,Gd[t]=i}})()});var Qo,qd,Sg,Jo,jd,Va,Gi,hs,Eg,Tn,Zo,_i=Ut(()=>{"use strict";ds();Yn();Qo=[25,120,45,80,300,150,65,70,65,190,60,110,150],qd=[3,8,7,9,14,6,8,9,11,8,6,10,9],Sg={5:32},Jo=[1.2,1.2,7,1.2,1.4,1.4,1.2,1.2,8.5,1.4,6,1.2,1.2],jd=[20,20,28,16,20,30,16,18,36,22,22,18,18],Va=[8,9,11,11,10,8,12,8,11,8,12,9,10],Gi=[[0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0],[0,5,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0],[0,4,0,0,0,0,0,0,0]];for(let s of Gi)for(;s.length<13;)s.push(0);for(;Gi.length<13;)Gi.push(new Array(13).fill(0));Gi[9][6]=6;Gi[10][1]=4;Gi[11][2]=4;Gi[12][5]=5;Gi[12][3]=3;hs=[1500,250,350,150,800,600,320,380,420],Eg=2,Tn=[{name:"Palatsfolket",short:"A",info:"Bofasta: arbetare n\xE4ra Hj\xE4rtat f\xE5r +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. F\xF6rlorar sk\xF6rdebonusen n\xE4r havet st\xE5r h\xF6gt (V\xE5tt).",color:4161488},{name:"St\xE4ppvandrarna",short:"B",info:"Vandrare: L\xE4ger som kan packas, starka Ryttare, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.",color:5941322},{name:"Hamnst\xE4derna",short:"C",info:"Handlare: +14 % sk\xF6rd. Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.",color:10115272},{name:"Havsvandrarna",short:"D",info:"Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).",color:14716973}],Zo=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}grow(t){this.hp=re(this.hp,t),this.alive=re(this.alive,t),this.tgt=re(this.tgt,t,-1),this.tgtB=re(this.tgtB,t,-1),this.cd=re(this.cd,t),this.face=re(this.face,t),this.auto=re(this.auto,t),this.amove=re(this.amove,t),this.mvx=re(this.mvx,t),this.mvz=re(this.mvz,t)}init(t,e){this.hp[t]=Qo[e],this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*ft),this.mvz[i]=Math.round(n*ft))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===J.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;if(t.tick%30===0)for(let i of e.buildings){if(i.dead||!i.done||i.kind!==J.tower)continue;let r=-1,a=144;for(let o=0;o<n;o++){if(!this.alive[o]||t.team[o]===i.team)continue;let l=t.x[o]/ft-i.x,c=t.z[o]/ft-i.z,h=l*l+c*c;h<a&&(a=h,r=o)}r>=0&&(this.hp[r]-=9,e.events.push({kind:"shot",unit:-1,node:r,bld:i.id,text:"r"}),this.hp[r]<=0&&(this.kill(r,-1),this.kills[i.team]++))}if(t.tick%20===0)for(let i=0;i<n;i++)this.alive[i]&&t.type[i]===7&&t.tick-t.born[i]>6e3&&this.kill(i,-1);for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/ft,c=t.z[i]/ft;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Va[r]*Va[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let p=t.x[d]/ft-l,f=t.z[d]/ft-c,x=p*p+f*f;x<u&&(u=x,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===J.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===0){let d=this.mvx[i]/ft,p=this.mvz[i]/ft;Math.hypot(d-l,p-c)>3.5?t.orderMove([i],d,p):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/ft-l,p=u/ft-c,f=Math.sqrt(d*d+p*p);if(this.face[i]=Math.round(Math.atan2(d,p)*1e3),f<=Jo[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=jd[r];let x=qd[r]+Gi[r][t.type[a]];this.hp[a]-=x,e.events.push({kind:"shot",unit:i,node:a,text:Jo[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&f>Va[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=Jo[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=jd[r],this.hurtBuilding(o,Sg[r]??Math.max(1,qd[r]/Eg|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:Jo[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*ft),t.tz[i]=Math.round(d.z*ft))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}}});function ga(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function xn(s,t,e){return Math.max(t,Math.min(e,s))}function Pu(s,t){return(s%t+t)%t}function gx(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function xx(s,t,e){return s!==t?(e-s)/(t-s):0}function to(s,t,e){return(1-e)*s+e*t}function vx(s,t,e,n){return to(s,t,1-Math.exp(-e*n))}function bx(s,t=1){return t-Math.abs(Pu(s,t*2)-t)}function yx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function _x(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wx(s,t){return s+Math.random()*(t-s)}function Sx(s){return s*(.5-Math.random())}function Ex(s){s!==void 0&&(kf=s);let t=kf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tx(s){return s*Qa}function Ax(s){return s*so}function qh(s){return(s&s-1)===0&&s!==0}function Rx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ul(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function jr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function An(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Xp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Nl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Px(){let s=Nl("canvas");return s.style.display="block",s}function eo(s){s in Lf||(Lf[s]=!0,console.warn(s))}function Zr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mh(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function gh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function vh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qs.fromArray(s,r);let o=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ah(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Gx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Wx(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=xn(s,-65504,65504),Ki.floatView[0]=s;let t=Ki.uint32View[0],e=t>>23&511;return Ki.baseTable[e]+((t&8388607)>>Ki.shiftTable[e])}function Xx(s){let t=s>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[t]+(s&1023)]+Ki.exponentTable[t],Ki.floatView[0]}function jx(s,t,e,n,i,r,a,o){let l;if(t.side===vn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ws,o),l===null)return null;xl.copy(o),xl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:s}}function vl(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Br),s.getVertexPosition(l,Hr),s.getVertexPosition(c,Vr);let h=jx(s,t,e,n,Br,Hr,Vr,gl);if(h){i&&(fl.fromBufferAttribute(i,o),pl.fromBufferAttribute(i,l),ml.fromBufferAttribute(i,c),h.uv=Yr.getInterpolation(gl,Br,Hr,Vr,fl,pl,ml,new Rt)),r&&(fl.fromBufferAttribute(r,o),pl.fromBufferAttribute(r,l),ml.fromBufferAttribute(r,c),h.uv1=Yr.getInterpolation(gl,Br,Hr,Vr,fl,pl,ml,new Rt),h.uv2=h.uv1),a&&(Xf.fromBufferAttribute(a,o),qf.fromBufferAttribute(a,l),jf.fromBufferAttribute(a,c),h.normal=Yr.getInterpolation(gl,Br,Hr,Vr,Xf,qf,jf,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Yr.getNormal(Br,Hr,Vr,u.normal),h.face=u}return h}function ra(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Rn(s){let t={};for(let e=0;e<s.length;e++){let n=ra(s[e]);for(let i in n)t[i]=n[i]}return t}function Yx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function jp(s){return s.getRenderTarget()===null?s.outputColorSpace:xe.workingColorSpace}function Yp(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qx(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,p=u.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,f=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&f.length===0&&s.bufferSubData(u,0,d),f.length!==0){for(let x=0,m=f.length;x<m;x++){let g=f[x];e?s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}function Ib(s,t,e,n,i,r,a){let o=new at(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function f(m,g){let y=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Jl)?(h===void 0&&(h=new zt(new es(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:ra(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=xe.getTransfer(v.colorSpace)!==_e,(u!==v||d!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new zt(new Re(2,2),new ge({name:"BackgroundMaterial",uniforms:ra(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=xe.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,g){m.getRGB(yl,jp(s)),n.buffers.color.setClear(yl.r,yl.g,yl.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:f}}function Db(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(k,F,G,w,I){let z=!1;if(a){let H=x(w,G,F);c!==H&&(c=H,p(c.object)),z=g(k,w,G,I),z&&y(k,w,G,I)}else{let H=F.wireframe===!0;(c.geometry!==w.id||c.program!==G.id||c.wireframe!==H)&&(c.geometry=w.id,c.program=G.id,c.wireframe=H,z=!0)}I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,D(k,F,G,w),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(k){return n.isWebGL2?s.bindVertexArray(k):r.bindVertexArrayOES(k)}function f(k){return n.isWebGL2?s.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function x(k,F,G){let w=G.wireframe===!0,I=o[k.id];I===void 0&&(I={},o[k.id]=I);let z=I[F.id];z===void 0&&(z={},I[F.id]=z);let H=z[w];return H===void 0&&(H=m(d()),z[w]=H),H}function m(k){let F=[],G=[],w=[];for(let I=0;I<i;I++)F[I]=0,G[I]=0,w[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:w,object:k,attributes:{},index:null}}function g(k,F,G,w){let I=c.attributes,z=F.attributes,H=0,j=G.getAttributes();for(let q in j)if(j[q].location>=0){let tt=I[q],pt=z[q];if(pt===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(pt=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(pt=k.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;H++}return c.attributesNum!==H||c.index!==w}function y(k,F,G,w){let I={},z=F.attributes,H=0,j=G.getAttributes();for(let q in j)if(j[q].location>=0){let tt=z[q];tt===void 0&&(q==="instanceMatrix"&&k.instanceMatrix&&(tt=k.instanceMatrix),q==="instanceColor"&&k.instanceColor&&(tt=k.instanceColor));let pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),I[q]=pt,H++}c.attributes=I,c.attributesNum=H,c.index=w}function v(){let k=c.newAttributes;for(let F=0,G=k.length;F<G;F++)k[F]=0}function b(k){E(k,0)}function E(k,F){let G=c.newAttributes,w=c.enabledAttributes,I=c.attributeDivisors;G[k]=1,w[k]===0&&(s.enableVertexAttribArray(k),w[k]=1),I[k]!==F&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,F),I[k]=F)}function M(){let k=c.newAttributes,F=c.enabledAttributes;for(let G=0,w=F.length;G<w;G++)F[G]!==k[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function A(k,F,G,w,I,z,H){H===!0?s.vertexAttribIPointer(k,F,G,I,z):s.vertexAttribPointer(k,F,G,w,I,z)}function D(k,F,G,w){if(n.isWebGL2===!1&&(k.isInstancedMesh||w.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let I=w.attributes,z=G.getAttributes(),H=F.defaultAttributeValues;for(let j in z){let q=z[j];if(q.location>=0){let O=I[j];if(O===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(O=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(O=k.instanceColor)),O!==void 0){let tt=O.normalized,pt=O.itemSize,wt=e.get(O);if(wt===void 0)continue;let K=wt.buffer,ht=wt.type,ut=wt.bytesPerElement,bt=n.isWebGL2===!0&&(ht===s.INT||ht===s.UNSIGNED_INT||O.gpuType===Lp);if(O.isInterleavedBufferAttribute){let Ct=O.data,W=Ct.stride,Ue=O.offset;if(Ct.isInstancedInterleavedBuffer){for(let Pt=0;Pt<q.locationSize;Pt++)E(q.location+Pt,Ct.meshPerAttribute);k.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Pt=0;Pt<q.locationSize;Pt++)b(q.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Pt=0;Pt<q.locationSize;Pt++)A(q.location+Pt,pt/q.locationSize,ht,tt,W*ut,(Ue+pt/q.locationSize*Pt)*ut,bt)}else{if(O.isInstancedBufferAttribute){for(let Ct=0;Ct<q.locationSize;Ct++)E(q.location+Ct,O.meshPerAttribute);k.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Ct=0;Ct<q.locationSize;Ct++)b(q.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ct=0;Ct<q.locationSize;Ct++)A(q.location+Ct,pt/q.locationSize,ht,tt,pt*ut,pt/q.locationSize*Ct*ut,bt)}}else if(H!==void 0){let tt=H[j];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(q.location,tt);break;case 3:s.vertexAttrib3fv(q.location,tt);break;case 4:s.vertexAttrib4fv(q.location,tt);break;default:s.vertexAttrib1fv(q.location,tt)}}}}M()}function _(){B();for(let k in o){let F=o[k];for(let G in F){let w=F[G];for(let I in w)f(w[I].object),delete w[I];delete F[G]}delete o[k]}}function T(k){if(o[k.id]===void 0)return;let F=o[k.id];for(let G in F){let w=F[G];for(let I in w)f(w[I].object),delete w[I];delete F[G]}delete o[k.id]}function U(k){for(let F in o){let G=o[F];if(G[k.id]===void 0)continue;let w=G[k.id];for(let I in w)f(w[I].object),delete w[I];delete G[k.id]}}function B(){Q(),h=!0,c!==l&&(c=l,p(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:Q,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:b,disableUnusedAttributes:M}}function Ub(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,f;if(i)p=s,f="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d;f++)this.render(h[f],u[f]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];e.update(f,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Nb(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=a||t.has("OES_texture_float"),E=v&&b,M=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:E,maxSamples:M}}function zb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new li,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,v=y*4,b=g.clippingState||null;l.value=b,b=h(f,d,v,p);for(let E=0;E!==v;++E)b[E]=e[E];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=p;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Fb(s){let t=new WeakMap;function e(a,o){return o===Hh?a.mapping=ta:o===Vh&&(a.mapping=ea),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hh||o===Vh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Kh(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function Ob(s){let t=[],e=[],n=[],i=s,r=s-$r+1+Yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-$r?l=Yf[a-s+$r-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,f=6,x=3,m=2,g=1,y=new Float32Array(x*f*p),v=new Float32Array(m*f*p),b=new Float32Array(g*f*p);for(let M=0;M<p;M++){let A=M%3*2/3-1,D=M>2?0:-1,_=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];y.set(_,x*f*M),v.set(d,m*f*M);let T=[M,M,M,M,M,M];b.set(T,g*f*M)}let E=new oe;E.setAttribute("position",new me(y,x)),E.setAttribute("uv",new me(v,m)),E.setAttribute("faceIndex",new me(b,g)),t.push(E),i>$r&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zf(s,t,e){let n=new Ke(s,t,e);return n.texture.mapping=Jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _l(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Bb(s,t,e){let n=new Float32Array(Zs),i=new L(0,1,0);return new ge({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ku(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Jf(){return new ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Qf(){return new ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ku(){return`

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
	`}function Hb(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hh||l===Vh,h=l===ta||l===ea;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Wl(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Wl(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Gb(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let x=d.morphAttributes[f];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let f in p){let x=p[f];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,f=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,b=y.length;v<b;v+=3){let E=y[v+0],M=y[v+1],A=y[v+2];d.push(E,M,M,A,A,E)}}else if(f!==void 0){let y=f.array;x=f.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let E=v+0,M=v+1,A=v+2;d.push(E,M,M,A,A,E)}}else return;let m=new(Xp(d)?Hl:Bl)(d,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Wb(s,t,e,n){let i=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,f){s.drawElements(r,f,o,p*l),e.update(f,r,1)}function u(p,f,x){if(x===0)return;let m,g;if(i)m=s,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,f,o,p*l,x),e.update(f,r,x)}function d(p,f,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<x;g++)this.render(p[g]/l,f[g]);else{m.multiDrawElementsWEBGL(r,f,0,o,p,0,x);let g=0;for(let y=0;y<x;y++)g+=f[y];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Xb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qb(s,t){return s[0]-t[0]}function jb(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Yb(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Me,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==f){let k=function(){B.dispose(),r.delete(h),h.removeEventListener("dispose",k)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],D=0;y===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let _=h.attributes.position.count*D,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let U=new Float32Array(_*T*4*f),B=new Ol(U,_,T,f);B.type=ys,B.needsUpdate=!0;let Q=D*4;for(let F=0;F<f;F++){let G=E[F],w=M[F],I=A[F],z=_*T*4*F;for(let H=0;H<G.count;H++){let j=H*Q;y===!0&&(a.fromBufferAttribute(G,H),U[z+j+0]=a.x,U[z+j+1]=a.y,U[z+j+2]=a.z,U[z+j+3]=0),v===!0&&(a.fromBufferAttribute(w,H),U[z+j+4]=a.x,U[z+j+5]=a.y,U[z+j+6]=a.z,U[z+j+7]=0),b===!0&&(a.fromBufferAttribute(I,H),U[z+j+8]=a.x,U[z+j+9]=a.y,U[z+j+10]=a.z,U[z+j+11]=I.itemSize===4?a.w:1)}}x={count:f,texture:B,size:new Rt(_,T)},r.set(h,x),h.addEventListener("dispose",k)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let g=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,f=n[h.id];if(f===void 0||f.length!==p){f=[];for(let v=0;v<p;v++)f[v]=[v,0];n[h.id]=f}for(let v=0;v<p;v++){let b=f[v];b[0]=v,b[1]=d[v]}f.sort(jb);for(let v=0;v<8;v++)v<p&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(qb);let x=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let b=o[v],E=b[0],M=b[1];E!==Number.MAX_SAFE_INTEGER&&M?(x&&h.getAttribute("morphTarget"+v)!==x[E]&&h.setAttribute("morphTarget"+v,x[E]),m&&h.getAttribute("morphNormal"+v)!==m[E]&&h.setAttribute("morphNormal"+v,m[E]),i[v]=M,g+=M):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function $b(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function xa(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=tp[i];if(r===void 0&&(r=new Float32Array(i),tp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ec(s,t){let e=ep[t];e===void 0&&(e=new Int32Array(t),ep[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Kb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function Jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function Qb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function ty(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;sp.set(n),s.uniformMatrix2fv(this.addr,!1,sp),Je(e,n)}}function ey(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;ip.set(n),s.uniformMatrix3fv(this.addr,!1,ip),Je(e,n)}}function ny(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;np.set(n),s.uniformMatrix4fv(this.addr,!1,np),Je(e,n)}}function iy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function ay(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function oy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function uy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Kp:$p;e.setTexture2D(t||r,i)}function dy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jp,i)}function fy(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qp,i)}function py(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zp,i)}function my(s){switch(s){case 5126:return Kb;case 35664:return Zb;case 35665:return Jb;case 35666:return Qb;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(s,t){s.uniform1fv(this.addr,t)}function xy(s,t){let e=xa(t,this.size,2);s.uniform2fv(this.addr,e)}function vy(s,t){let e=xa(t,this.size,3);s.uniform3fv(this.addr,e)}function by(s,t){let e=xa(t,this.size,4);s.uniform4fv(this.addr,e)}function yy(s,t){let e=xa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _y(s,t){let e=xa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function My(s,t){let e=xa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function wy(s,t){s.uniform1iv(this.addr,t)}function Sy(s,t){s.uniform2iv(this.addr,t)}function Ey(s,t){s.uniform3iv(this.addr,t)}function Ty(s,t){s.uniform4iv(this.addr,t)}function Ay(s,t){s.uniform1uiv(this.addr,t)}function Ry(s,t){s.uniform2uiv(this.addr,t)}function Cy(s,t){s.uniform3uiv(this.addr,t)}function Py(s,t){s.uniform4uiv(this.addr,t)}function ky(s,t,e){let n=this.cache,i=t.length,r=ec(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||$p,r[a])}function Ly(s,t,e){let n=this.cache,i=t.length,r=ec(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jp,r[a])}function Iy(s,t,e){let n=this.cache,i=t.length,r=ec(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Qp,r[a])}function Dy(s,t,e){let n=this.cache,i=t.length,r=ec(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zp,r[a])}function Uy(s){switch(s){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return by;case 35674:return yy;case 35675:return _y;case 35676:return My;case 5124:case 35670:return wy;case 35667:case 35671:return Sy;case 35668:case 35672:return Ey;case 35669:case 35673:return Ty;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Dy}}function rp(s,t){s.seq.push(t),s.map[t.id]=t}function Ny(s,t,e){let n=s.name,i=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){rp(e,c===void 0?new Zh(o,s,t):new Jh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Qh(o),rp(e,u)),e=u}}}function ap(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function Oy(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function By(s){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(s),n;switch(t===e?n="":t===Ll&&e===kl?n="LinearDisplayP3ToLinearSRGB":t===kl&&e===Ll&&(n="LinearSRGBToLinearDisplayP3"),s){case Ji:case Ql:return[n,"LinearTransferOETF"];case $e:case Cu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function op(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Oy(s.getShaderSource(t),a)}else return i}function Hy(s,t){let e=By(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Vy(s,t){let e;switch(t){case Su:e="Linear";break;case Eu:e="Reinhard";break;case Tu:e="OptimizedCineon";break;case uo:e="ACESFilmic";break;case Au:e="AgX";break;case Jg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Gy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Kr).join(`
`)}function Wy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Kr).join(`
`)}function Xy(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qy(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Kr(s){return s!==""}function lp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function tu(s){return s.replace(jy,$y)}function $y(s,t){let e=Qt[t];if(e===void 0){let n=Yy.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}function hp(s){return s.replace(Ky,Zy)}function Zy(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function up(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ho?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$i&&(t="SHADOWMAP_TYPE_VSM"),t}function Qy(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ta:case ea:t="ENVMAP_TYPE_CUBE";break;case Jl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ea:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Pp:t="ENVMAP_BLENDING_MULTIPLY";break;case Kg:t="ENVMAP_BLENDING_MIX";break;case Zg:t="ENVMAP_BLENDING_ADD";break}return t}function n_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function i_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jy(e),c=Qy(e),h=t_(e),u=e_(e),d=n_(e),p=e.isWebGL2?"":Gy(e),f=Wy(e),x=Xy(r),m=i.createProgram(),g,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Kr).join(`
`),g.length>0&&(g+=`
`),y=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Kr).join(`
`),y.length>0&&(y+=`
`)):(g=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),y=[p,up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ms?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=tu(a),a=lp(a,e),a=cp(a,e),o=tu(o),o=lp(o,e),o=cp(o,e),a=hp(a),o=hp(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=v+g+a,E=v+y+o,M=ap(i,i.VERTEX_SHADER,b),A=ap(i,i.FRAGMENT_SHADER,E);i.attachShader(m,M),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function D(B){if(s.debug.checkShaderErrors){let Q=i.getProgramInfoLog(m).trim(),k=i.getShaderInfoLog(M).trim(),F=i.getShaderInfoLog(A).trim(),G=!0,w=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,A);else{let I=op(i,M,"vertex"),z=op(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+I+`
`+z)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(k===""||F==="")&&(w=!1);w&&(B.diagnostics={runnable:G,programLog:Q,vertexShader:{log:k,prefix:g},fragmentShader:{log:F,prefix:y}})}i.deleteShader(M),i.deleteShader(A),_=new Jr(i,m),T=qy(i,m)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,zy)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}function r_(s,t,e,n,i,r,a){let o=new ro,l=new eu,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,T,U,B,Q){let k=B.fog,F=Q.geometry,G=_.isMeshStandardMaterial?B.environment:null,w=(_.isMeshStandardMaterial?e:t).get(_.envMap||G),I=w&&w.mapping===Jl?w.image.height:null,z=f[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=H!==void 0?H.length:0,q=0;F.morphAttributes.position!==void 0&&(q=1),F.morphAttributes.normal!==void 0&&(q=2),F.morphAttributes.color!==void 0&&(q=3);let O,tt,pt,wt;if(z){let _n=Si[z];O=_n.vertexShader,tt=_n.fragmentShader}else O=_.vertexShader,tt=_.fragmentShader,l.update(_),pt=l.getVertexShaderID(_),wt=l.getFragmentShaderID(_);let K=s.getRenderTarget(),ht=Q.isInstancedMesh===!0,ut=Q.isBatchedMesh===!0,bt=!!_.map,Ct=!!_.matcap,W=!!w,Ue=!!_.aoMap,Pt=!!_.lightMap,Ht=!!_.bumpMap,kt=!!_.normalMap,ae=!!_.displacementMap,Ft=!!_.emissiveMap,P=!!_.metalnessMap,S=!!_.roughnessMap,X=_.anisotropy>0,st=_.clearcoat>0,ot=_.iridescence>0,lt=_.sheen>0,It=_.transmission>0,nt=X&&!!_.anisotropyMap,yt=st&&!!_.clearcoatMap,xt=st&&!!_.clearcoatNormalMap,$t=st&&!!_.clearcoatRoughnessMap,ct=ot&&!!_.iridescenceMap,ve=ot&&!!_.iridescenceThicknessMap,te=lt&&!!_.sheenColorMap,Ot=lt&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,St=!!_.specularColorMap,Wt=!!_.specularIntensityMap,de=It&&!!_.transmissionMap,ze=It&&!!_.thicknessMap,ne=!!_.gradientMap,mt=!!_.alphaMap,N=_.alphaTest>0,_t=!!_.alphaHash,Mt=!!_.extensions,Xt=!!F.attributes.uv1,Bt=!!F.attributes.uv2,Ee=!!F.attributes.uv3,Te=Ms;return _.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Te=s.toneMapping),{isWebGL2:h,shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:O,fragmentShader:tt,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:ut,instancing:ht,instancingColor:ht&&Q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ji,map:bt,matcap:Ct,envMap:W,envMapMode:W&&w.mapping,envMapCubeUVHeight:I,aoMap:Ue,lightMap:Pt,bumpMap:Ht,normalMap:kt,displacementMap:d&&ae,emissiveMap:Ft,normalMapObjectSpace:kt&&_.normalMapType===lx,normalMapTangentSpace:kt&&_.normalMapType===Bp,metalnessMap:P,roughnessMap:S,anisotropy:X,anisotropyMap:nt,clearcoat:st,clearcoatMap:yt,clearcoatNormalMap:xt,clearcoatRoughnessMap:$t,iridescence:ot,iridescenceMap:ct,iridescenceThicknessMap:ve,sheen:lt,sheenColorMap:te,sheenRoughnessMap:Ot,specularMap:Nt,specularColorMap:St,specularIntensityMap:Wt,transmission:It,transmissionMap:de,thicknessMap:ze,gradientMap:ne,opaque:_.transparent===!1&&_.blending===_s,alphaMap:mt,alphaTest:N,alphaHash:_t,combine:_.combine,mapUv:bt&&x(_.map.channel),aoMapUv:Ue&&x(_.aoMap.channel),lightMapUv:Pt&&x(_.lightMap.channel),bumpMapUv:Ht&&x(_.bumpMap.channel),normalMapUv:kt&&x(_.normalMap.channel),displacementMapUv:ae&&x(_.displacementMap.channel),emissiveMapUv:Ft&&x(_.emissiveMap.channel),metalnessMapUv:P&&x(_.metalnessMap.channel),roughnessMapUv:S&&x(_.roughnessMap.channel),anisotropyMapUv:nt&&x(_.anisotropyMap.channel),clearcoatMapUv:yt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(_.sheenRoughnessMap.channel),specularMapUv:Nt&&x(_.specularMap.channel),specularColorMapUv:St&&x(_.specularColorMap.channel),specularIntensityMapUv:Wt&&x(_.specularIntensityMap.channel),transmissionMapUv:de&&x(_.transmissionMap.channel),thicknessMapUv:ze&&x(_.thicknessMap.channel),alphaMapUv:mt&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(kt||X),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Xt,vertexUv2s:Bt,vertexUv3s:Ee,pointsUvs:Q.isPoints===!0&&!!F.attributes.uv&&(bt||mt),fog:!!k,useFog:_.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Q.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,useLegacyLights:s._useLegacyLights,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===_e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Mt&&_.extensions.derivatives===!0,extensionFragDepth:Mt&&_.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function g(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)T.push(U),T.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(T,_),v(T,_),T.push(s.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function y(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function v(_,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function b(_){let T=f[_.type],U;if(T){let B=Si[T];U=Jn.clone(B.uniforms)}else U=_.uniforms;return U}function E(_,T){let U;for(let B=0,Q=c.length;B<Q;B++){let k=c[B];if(k.cacheKey===T){U=k,++U.usedTimes;break}}return U===void 0&&(U=new i_(s,T,_,r),c.push(U)),U}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),_.destroy()}}function A(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:b,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:D}}function a_(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function o_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,f,x,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:p,groupOrder:f,renderOrder:u.renderOrder,z:x,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=p,g.groupOrder=f,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function o(u,d,p,f,x,m){let g=a(u,d,p,f,x,m);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):e.push(g)}function l(u,d,p,f,x,m){let g=a(u,d,p,f,x,m);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||o_),n.length>1&&n.sort(d||dp),i.length>1&&i.sort(d||dp)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function l_(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new fp,s.set(n,[a])):i>=r.length?(a=new fp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function c_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new at};break;case"SpotLight":e={position:new L,direction:new L,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function h_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function d_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function f_(s,t){let e=new c_,n=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,a=new jt,o=new jt;function l(h,u){let d=0,p=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let x=0,m=0,g=0,y=0,v=0,b=0,E=0,M=0,A=0,D=0,_=0;h.sort(d_);let T=u===!0?Math.PI:1;for(let B=0,Q=h.length;B<Q;B++){let k=h[B],F=k.color,G=k.intensity,w=k.distance,I=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)d+=F.r*G*T,p+=F.g*G*T,f+=F.b*G*T;else if(k.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(k.sh.coefficients[z],G);_++}else if(k.isDirectionalLight){let z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity*T),k.castShadow){let H=k.shadow,j=n.get(k);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[x]=j,i.directionalShadowMap[x]=I,i.directionalShadowMatrix[x]=k.shadow.matrix,b++}i.directional[x]=z,x++}else if(k.isSpotLight){let z=e.get(k);z.position.setFromMatrixPosition(k.matrixWorld),z.color.copy(F).multiplyScalar(G*T),z.distance=w,z.coneCos=Math.cos(k.angle),z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),z.decay=k.decay,i.spot[g]=z;let H=k.shadow;if(k.map&&(i.spotLightMap[A]=k.map,A++,H.updateMatrices(k),k.castShadow&&D++),i.spotLightMatrix[g]=H.matrix,k.castShadow){let j=n.get(k);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=I,M++}g++}else if(k.isRectAreaLight){let z=e.get(k);z.color.copy(F).multiplyScalar(G),z.halfWidth.set(k.width*.5,0,0),z.halfHeight.set(0,k.height*.5,0),i.rectArea[y]=z,y++}else if(k.isPointLight){let z=e.get(k);if(z.color.copy(k.color).multiplyScalar(k.intensity*T),z.distance=k.distance,z.decay=k.decay,k.castShadow){let H=k.shadow,j=n.get(k);j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=k.shadow.matrix,E++}i.point[m]=z,m++}else if(k.isHemisphereLight){let z=e.get(k);z.skyColor.copy(k.color).multiplyScalar(G*T),z.groundColor.copy(k.groundColor).multiplyScalar(G*T),i.hemi[v]=z,v++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==v||U.numDirectionalShadows!==b||U.numPointShadows!==E||U.numSpotShadows!==M||U.numSpotMaps!==A||U.numLightProbes!==_)&&(i.directional.length=x,i.spot.length=g,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+A-D,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=_,U.directionalLength=x,U.pointLength=m,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=v,U.numDirectionalShadows=b,U.numPointShadows=E,U.numSpotShadows=M,U.numSpotMaps=A,U.numLightProbes=_,i.version=u_++)}function c(h,u){let d=0,p=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let b=h[y];if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:i}}function pp(s,t){let e=new f_(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p_(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new pp(s,t),e.set(r,[l])):a>=o.length?(l=new pp(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}function x_(s,t,e){let n=new ao,i=new Rt,r=new Rt,a=new Me,o=new er({depthPacking:po}),l=new iu,c={},h=e.maxTextureSize,u={[ws]:vn,[vn]:ws,[hn]:hn},d=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new oe;f.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cp;let g=this.type;this.render=function(M,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let _=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Ei),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let Q=g!==$i&&this.type===$i,k=g===$i&&this.type!==$i;for(let F=0,G=M.length;F<G;F++){let w=M[F],I=w.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",w,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let z=I.getFrameExtents();if(i.multiply(z),r.copy(I.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,I.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,I.mapSize.y=r.y)),I.map===null||Q===!0||k===!0){let j=this.type!==$i?{minFilter:ln,magFilter:ln}:{};I.map!==null&&I.map.dispose(),I.map=new Ke(i.x,i.y,j),I.map.texture.name=w.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();let H=I.getViewportCount();for(let j=0;j<H;j++){let q=I.getViewport(j);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),B.viewport(a),I.updateMatrices(w,j),n=I.getFrustum(),b(A,D,I.camera,w,this.type)}I.isPointLightShadow!==!0&&this.type===$i&&y(I,D),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(_,T,U)};function y(M,A){let D=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ke(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,D,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,D,p,x,null)}function v(M,A,D,_){let T=null,U=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)T=U;else if(T=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=T.uuid,Q=A.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let F=k[Q];F===void 0&&(F=T.clone(),k[Q]=F,A.addEventListener("dispose",E)),T=F}if(T.visible=A.visible,T.wireframe=A.wireframe,_===$i?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=s.properties.get(T);B.light=D}return T}function b(M,A,D,_,T){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===$i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let Q=t.update(M),k=M.material;if(Array.isArray(k)){let F=Q.groups;for(let G=0,w=F.length;G<w;G++){let I=F[G],z=k[I.materialIndex];if(z&&z.visible){let H=v(M,z,_,T);M.onBeforeShadow(s,M,A,D,Q,H,I),s.renderBufferDirect(D,null,Q,H,M,I),M.onAfterShadow(s,M,A,D,Q,H,I)}}}else if(k.visible){let F=v(M,k,_,T);M.onBeforeShadow(s,M,A,D,Q,F,null),s.renderBufferDirect(D,null,Q,F,M,null),M.onAfterShadow(s,M,A,D,Q,F,null)}}let B=M.children;for(let Q=0,k=B.length;Q<k;Q++)b(B[Q],A,D,_,T)}function E(M){M.target.removeEventListener("dispose",E);for(let D in c){let _=c[D],T=M.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}function v_(s,t,e){let n=e.isWebGL2;function i(){let N=!1,_t=new Me,Mt=null,Xt=new Me(0,0,0,0);return{setMask:function(Bt){Mt!==Bt&&!N&&(s.colorMask(Bt,Bt,Bt,Bt),Mt=Bt)},setLocked:function(Bt){N=Bt},setClear:function(Bt,Ee,Te,Qe,_n){_n===!0&&(Bt*=Qe,Ee*=Qe,Te*=Qe),_t.set(Bt,Ee,Te,Qe),Xt.equals(_t)===!1&&(s.clearColor(Bt,Ee,Te,Qe),Xt.copy(_t))},reset:function(){N=!1,Mt=null,Xt.set(-1,0,0,0)}}}function r(){let N=!1,_t=null,Mt=null,Xt=null;return{setTest:function(Bt){Bt?ut(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Bt){_t!==Bt&&!N&&(s.depthMask(Bt),_t=Bt)},setFunc:function(Bt){if(Mt!==Bt){switch(Bt){case Wg:s.depthFunc(s.NEVER);break;case Xg:s.depthFunc(s.ALWAYS);break;case qg:s.depthFunc(s.LESS);break;case Al:s.depthFunc(s.LEQUAL);break;case jg:s.depthFunc(s.EQUAL);break;case Yg:s.depthFunc(s.GEQUAL);break;case wu:s.depthFunc(s.GREATER);break;case $g:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Bt}},setLocked:function(Bt){N=Bt},setClear:function(Bt){Xt!==Bt&&(s.clearDepth(Bt),Xt=Bt)},reset:function(){N=!1,_t=null,Mt=null,Xt=null}}}function a(){let N=!1,_t=null,Mt=null,Xt=null,Bt=null,Ee=null,Te=null,Qe=null,_n=null;return{setTest:function(Ae){N||(Ae?ut(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Ae){_t!==Ae&&!N&&(s.stencilMask(Ae),_t=Ae)},setFunc:function(Ae,Mn,gi){(Mt!==Ae||Xt!==Mn||Bt!==gi)&&(s.stencilFunc(Ae,Mn,gi),Mt=Ae,Xt=Mn,Bt=gi)},setOp:function(Ae,Mn,gi){(Ee!==Ae||Te!==Mn||Qe!==gi)&&(s.stencilOp(Ae,Mn,gi),Ee=Ae,Te=Mn,Qe=gi)},setLocked:function(Ae){N=Ae},setClear:function(Ae){_n!==Ae&&(s.clearStencil(Ae),_n=Ae)},reset:function(){N=!1,_t=null,Mt=null,Xt=null,Bt=null,Ee=null,Te=null,Qe=null,_n=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},f=new WeakMap,x=[],m=null,g=!1,y=null,v=null,b=null,E=null,M=null,A=null,D=null,_=new at(0,0,0),T=0,U=!1,B=null,Q=null,k=null,F=null,G=null,w=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=z>=2);let j=null,q={},O=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),pt=new Me().fromArray(O),wt=new Me().fromArray(tt);function K(N,_t,Mt,Xt){let Bt=new Uint8Array(4),Ee=s.createTexture();s.bindTexture(N,Ee),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Te=0;Te<Mt;Te++)n&&(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)?s.texImage3D(_t,0,s.RGBA,1,1,Xt,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(_t+Te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Ee}let ht={};ht[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ht[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ut(s.DEPTH_TEST),l.setFunc(Al),Ft(!1),P(Yd),ut(s.CULL_FACE),kt(Ei);function ut(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function bt(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function Ct(N,_t){return p[N]!==_t?(s.bindFramebuffer(N,_t),p[N]=_t,n&&(N===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=_t),N===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=_t)),!0):!1}function W(N,_t){let Mt=x,Xt=!1;if(N)if(Mt=f.get(_t),Mt===void 0&&(Mt=[],f.set(_t,Mt)),N.isWebGLMultipleRenderTargets){let Bt=N.texture;if(Mt.length!==Bt.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let Ee=0,Te=Bt.length;Ee<Te;Ee++)Mt[Ee]=s.COLOR_ATTACHMENT0+Ee;Mt.length=Bt.length,Xt=!0}}else Mt[0]!==s.COLOR_ATTACHMENT0&&(Mt[0]=s.COLOR_ATTACHMENT0,Xt=!0);else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,Xt=!0);Xt&&(e.isWebGL2?s.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function Ue(N){return m!==N?(s.useProgram(N),m=N,!0):!1}let Pt={[Ks]:s.FUNC_ADD,[Cg]:s.FUNC_SUBTRACT,[Pg]:s.FUNC_REVERSE_SUBTRACT};if(n)Pt[Zd]=s.MIN,Pt[Jd]=s.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Pt[Zd]=N.MIN_EXT,Pt[Jd]=N.MAX_EXT)}let Ht={[kg]:s.ZERO,[Lg]:s.ONE,[Ig]:s.SRC_COLOR,[Oh]:s.SRC_ALPHA,[Og]:s.SRC_ALPHA_SATURATE,[zg]:s.DST_COLOR,[Ug]:s.DST_ALPHA,[Dg]:s.ONE_MINUS_SRC_COLOR,[Bh]:s.ONE_MINUS_SRC_ALPHA,[Fg]:s.ONE_MINUS_DST_COLOR,[Ng]:s.ONE_MINUS_DST_ALPHA,[Bg]:s.CONSTANT_COLOR,[Hg]:s.ONE_MINUS_CONSTANT_COLOR,[Vg]:s.CONSTANT_ALPHA,[Gg]:s.ONE_MINUS_CONSTANT_ALPHA};function kt(N,_t,Mt,Xt,Bt,Ee,Te,Qe,_n,Ae){if(N===Ei){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(ut(s.BLEND),g=!0),N!==Rg){if(N!==y||Ae!==U){if((v!==Ks||M!==Ks)&&(s.blendEquation(s.FUNC_ADD),v=Ks,M=Ks),Ae)switch(N){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.ONE,s.ONE);break;case $d:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $d:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,E=null,A=null,D=null,_.set(0,0,0),T=0,y=N,U=Ae}return}Bt=Bt||_t,Ee=Ee||Mt,Te=Te||Xt,(_t!==v||Bt!==M)&&(s.blendEquationSeparate(Pt[_t],Pt[Bt]),v=_t,M=Bt),(Mt!==b||Xt!==E||Ee!==A||Te!==D)&&(s.blendFuncSeparate(Ht[Mt],Ht[Xt],Ht[Ee],Ht[Te]),b=Mt,E=Xt,A=Ee,D=Te),(Qe.equals(_)===!1||_n!==T)&&(s.blendColor(Qe.r,Qe.g,Qe.b,_n),_.copy(Qe),T=_n),y=N,U=!1}function ae(N,_t){N.side===hn?bt(s.CULL_FACE):ut(s.CULL_FACE);let Mt=N.side===vn;_t&&(Mt=!Mt),Ft(Mt),N.blending===_s&&N.transparent===!1?kt(Ei):kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let Xt=N.stencilWrite;c.setTest(Xt),Xt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),X(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(N){B!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),B=N)}function P(N){N!==Tg?(ut(s.CULL_FACE),N!==Q&&(N===Yd?s.cullFace(s.BACK):N===Ag?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),Q=N}function S(N){N!==k&&(I&&s.lineWidth(N),k=N)}function X(N,_t,Mt){N?(ut(s.POLYGON_OFFSET_FILL),(F!==_t||G!==Mt)&&(s.polygonOffset(_t,Mt),F=_t,G=Mt)):bt(s.POLYGON_OFFSET_FILL)}function st(N){N?ut(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function ot(N){N===void 0&&(N=s.TEXTURE0+w-1),j!==N&&(s.activeTexture(N),j=N)}function lt(N,_t,Mt){Mt===void 0&&(j===null?Mt=s.TEXTURE0+w-1:Mt=j);let Xt=q[Mt];Xt===void 0&&(Xt={type:void 0,texture:void 0},q[Mt]=Xt),(Xt.type!==N||Xt.texture!==_t)&&(j!==Mt&&(s.activeTexture(Mt),j=Mt),s.bindTexture(N,_t||ht[N]),Xt.type=N,Xt.texture=_t)}function It(){let N=q[j];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){pt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),pt.copy(N))}function de(N){wt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),wt.copy(N))}function ze(N,_t){let Mt=u.get(_t);Mt===void 0&&(Mt=new WeakMap,u.set(_t,Mt));let Xt=Mt.get(N);Xt===void 0&&(Xt=s.getUniformBlockIndex(_t,N.name),Mt.set(N,Xt))}function ne(N,_t){let Xt=u.get(_t).get(N);h.get(_t)!==Xt&&(s.uniformBlockBinding(_t,Xt,N.__bindingPointIndex),h.set(_t,Xt))}function mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},j=null,q={},p={},f=new WeakMap,x=[],m=null,g=!1,y=null,v=null,b=null,E=null,M=null,A=null,D=null,_=new at(0,0,0),T=0,U=!1,B=null,Q=null,k=null,F=null,G=null,pt.set(0,0,s.canvas.width,s.canvas.height),wt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:ut,disable:bt,bindFramebuffer:Ct,drawBuffers:W,useProgram:Ue,setBlending:kt,setMaterial:ae,setFlipSided:Ft,setCullFace:P,setLineWidth:S,setPolygonOffset:X,setScissorTest:st,activeTexture:ot,bindTexture:lt,unbindTexture:It,compressedTexImage2D:nt,compressedTexImage3D:yt,texImage2D:Nt,texImage3D:St,updateUBOMapping:ze,uniformBlockBinding:ne,texStorage2D:te,texStorage3D:Ot,texSubImage2D:xt,texSubImage3D:$t,compressedTexSubImage2D:ct,compressedTexSubImage3D:ve,scissor:Wt,viewport:de,reset:mt}}function b_(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,S){return p?new OffscreenCanvas(P,S):Nl("canvas")}function x(P,S,X,st){let ot=1;if((P.width>st||P.height>st)&&(ot=st/Math.max(P.width,P.height)),ot<1||S===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let lt=S?Ul:Math.floor,It=lt(ot*P.width),nt=lt(ot*P.height);u===void 0&&(u=f(It,nt));let yt=X?f(It,nt):u;return yt.width=It,yt.height=nt,yt.getContext("2d").drawImage(P,0,0,It,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+It+"x"+nt+")."),yt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function m(P){return qh(P.width)&&qh(P.height)}function g(P){return o?!1:P.wrapS!==On||P.wrapT!==On||P.minFilter!==ln&&P.minFilter!==cn}function y(P,S){return P.generateMipmaps&&S&&P.minFilter!==ln&&P.minFilter!==cn}function v(P){s.generateMipmap(P)}function b(P,S,X,st,ot=!1){if(o===!1)return S;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=S;if(S===s.RED&&(X===s.FLOAT&&(lt=s.R32F),X===s.HALF_FLOAT&&(lt=s.R16F),X===s.UNSIGNED_BYTE&&(lt=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(lt=s.R8UI),X===s.UNSIGNED_SHORT&&(lt=s.R16UI),X===s.UNSIGNED_INT&&(lt=s.R32UI),X===s.BYTE&&(lt=s.R8I),X===s.SHORT&&(lt=s.R16I),X===s.INT&&(lt=s.R32I)),S===s.RG&&(X===s.FLOAT&&(lt=s.RG32F),X===s.HALF_FLOAT&&(lt=s.RG16F),X===s.UNSIGNED_BYTE&&(lt=s.RG8)),S===s.RGBA){let It=ot?Pl:xe.getTransfer(st);X===s.FLOAT&&(lt=s.RGBA32F),X===s.HALF_FLOAT&&(lt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(lt=It===_e?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function E(P,S,X){return y(P,X)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function M(P){return P===ln||P===Qd||P===oh?s.NEAREST:s.LINEAR}function A(P){let S=P.target;S.removeEventListener("dispose",A),_(S),S.isVideoTexture&&h.delete(S)}function D(P){let S=P.target;S.removeEventListener("dispose",D),U(S)}function _(P){let S=n.get(P);if(S.__webglInit===void 0)return;let X=P.source,st=d.get(X);if(st){let ot=st[S.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&T(P),Object.keys(st).length===0&&d.delete(X)}n.remove(P)}function T(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let X=P.source,st=d.get(X);delete st[S.__cacheKey],a.memory.textures--}function U(P){let S=P.texture,X=n.get(P),st=n.get(S);if(st.__webglTexture!==void 0&&(s.deleteTexture(st.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(X.__webglFramebuffer[ot]))for(let lt=0;lt<X.__webglFramebuffer[ot].length;lt++)s.deleteFramebuffer(X.__webglFramebuffer[ot][lt]);else s.deleteFramebuffer(X.__webglFramebuffer[ot]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[ot])}else{if(Array.isArray(X.__webglFramebuffer))for(let ot=0;ot<X.__webglFramebuffer.length;ot++)s.deleteFramebuffer(X.__webglFramebuffer[ot]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ot=0;ot<X.__webglColorRenderbuffer.length;ot++)X.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[ot]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ot=0,lt=S.length;ot<lt;ot++){let It=n.get(S[ot]);It.__webglTexture&&(s.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(S[ot])}n.remove(S),n.remove(P)}let B=0;function Q(){B=0}function k(){let P=B;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),B+=1,P}function F(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function G(P,S){let X=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(X,P,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function w(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){pt(X,P,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function I(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){pt(X,P,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function z(P,S){let X=n.get(P);if(P.version>0&&X.__version!==P.version){wt(X,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let H={[Gh]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[Wh]:s.MIRRORED_REPEAT},j={[ln]:s.NEAREST,[Qd]:s.NEAREST_MIPMAP_NEAREST,[oh]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[Qg]:s.LINEAR_MIPMAP_NEAREST,[io]:s.LINEAR_MIPMAP_LINEAR},q={[cx]:s.NEVER,[mx]:s.ALWAYS,[hx]:s.LESS,[Gp]:s.LEQUAL,[ux]:s.EQUAL,[px]:s.GEQUAL,[dx]:s.GREATER,[fx]:s.NOTEQUAL};function O(P,S,X){if(X?(s.texParameteri(P,s.TEXTURE_WRAP_S,H[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,H[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,H[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,j[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,j[S.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==On||S.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,M(S.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==ln&&S.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let st=t.get("EXT_texture_filter_anisotropic");if(S.magFilter===ln||S.minFilter!==oh&&S.minFilter!==io||S.type===ys&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===un&&t.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function tt(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));let st=S.source,ot=d.get(st);ot===void 0&&(ot={},d.set(st,ot));let lt=F(S);if(lt!==P.__cacheKey){ot[lt]===void 0&&(ot[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[lt].usedTimes++;let It=ot[P.__cacheKey];It!==void 0&&(ot[P.__cacheKey].usedTimes--,It.usedTimes===0&&T(S)),P.__cacheKey=lt,P.__webglTexture=ot[lt].texture}return X}function pt(P,S,X){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);let ot=tt(P,S),lt=S.source;e.bindTexture(st,P.__webglTexture,s.TEXTURE0+X);let It=n.get(lt);if(lt.version!==It.__version||ot===!0){e.activeTexture(s.TEXTURE0+X);let nt=xe.getPrimaries(xe.workingColorSpace),yt=S.colorSpace===Kn?null:xe.getPrimaries(S.colorSpace),xt=S.colorSpace===Kn||nt===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let $t=g(S)&&m(S.image)===!1,ct=x(S.image,$t,!1,i.maxTextureSize);ct=Ft(S,ct);let ve=m(ct)||o,te=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type),Nt=b(S.internalFormat,te,Ot,S.colorSpace,S.isVideoTexture);O(st,S,ve);let St,Wt=S.mipmaps,de=o&&S.isVideoTexture!==!0&&Nt!==Fp,ze=It.__version===void 0||ot===!0,ne=E(S,ct,ve);if(S.isDepthTexture)Nt=s.DEPTH_COMPONENT,o?S.type===ys?Nt=s.DEPTH_COMPONENT32F:S.type===bs?Nt=s.DEPTH_COMPONENT24:S.type===Js?Nt=s.DEPTH24_STENCIL8:Nt=s.DEPTH_COMPONENT16:S.type===ys&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Qs&&Nt===s.DEPTH_COMPONENT&&S.type!==Ru&&S.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=bs,Ot=r.convert(S.type)),S.format===na&&Nt===s.DEPTH_COMPONENT&&(Nt=s.DEPTH_STENCIL,S.type!==Js&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Js,Ot=r.convert(S.type))),ze&&(de?e.texStorage2D(s.TEXTURE_2D,1,Nt,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Nt,ct.width,ct.height,0,te,Ot,null));else if(S.isDataTexture)if(Wt.length>0&&ve){de&&ze&&e.texStorage2D(s.TEXTURE_2D,ne,Nt,Wt[0].width,Wt[0].height);for(let mt=0,N=Wt.length;mt<N;mt++)St=Wt[mt],de?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,St.width,St.height,te,Ot,St.data):e.texImage2D(s.TEXTURE_2D,mt,Nt,St.width,St.height,0,te,Ot,St.data);S.generateMipmaps=!1}else de?(ze&&e.texStorage2D(s.TEXTURE_2D,ne,Nt,ct.width,ct.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,te,Ot,ct.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,ct.width,ct.height,0,te,Ot,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){de&&ze&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Nt,Wt[0].width,Wt[0].height,ct.depth);for(let mt=0,N=Wt.length;mt<N;mt++)St=Wt[mt],S.format!==ci?te!==null?de?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,St.width,St.height,ct.depth,te,St.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,Nt,St.width,St.height,ct.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,St.width,St.height,ct.depth,te,Ot,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,Nt,St.width,St.height,ct.depth,0,te,Ot,St.data)}else{de&&ze&&e.texStorage2D(s.TEXTURE_2D,ne,Nt,Wt[0].width,Wt[0].height);for(let mt=0,N=Wt.length;mt<N;mt++)St=Wt[mt],S.format!==ci?te!==null?de?e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,St.width,St.height,te,St.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,Nt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,St.width,St.height,te,Ot,St.data):e.texImage2D(s.TEXTURE_2D,mt,Nt,St.width,St.height,0,te,Ot,St.data)}else if(S.isDataArrayTexture)de?(ze&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Nt,ct.width,ct.height,ct.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,te,Ot,ct.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,ct.width,ct.height,ct.depth,0,te,Ot,ct.data);else if(S.isData3DTexture)de?(ze&&e.texStorage3D(s.TEXTURE_3D,ne,Nt,ct.width,ct.height,ct.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,te,Ot,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,ct.width,ct.height,ct.depth,0,te,Ot,ct.data);else if(S.isFramebufferTexture){if(ze)if(de)e.texStorage2D(s.TEXTURE_2D,ne,Nt,ct.width,ct.height);else{let mt=ct.width,N=ct.height;for(let _t=0;_t<ne;_t++)e.texImage2D(s.TEXTURE_2D,_t,Nt,mt,N,0,te,Ot,null),mt>>=1,N>>=1}}else if(Wt.length>0&&ve){de&&ze&&e.texStorage2D(s.TEXTURE_2D,ne,Nt,Wt[0].width,Wt[0].height);for(let mt=0,N=Wt.length;mt<N;mt++)St=Wt[mt],de?e.texSubImage2D(s.TEXTURE_2D,mt,0,0,te,Ot,St):e.texImage2D(s.TEXTURE_2D,mt,Nt,te,Ot,St);S.generateMipmaps=!1}else de?(ze&&e.texStorage2D(s.TEXTURE_2D,ne,Nt,ct.width,ct.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,te,Ot,ct)):e.texImage2D(s.TEXTURE_2D,0,Nt,te,Ot,ct);y(S,ve)&&v(st),It.__version=lt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function wt(P,S,X){if(S.image.length!==6)return;let st=tt(P,S),ot=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);let lt=n.get(ot);if(ot.version!==lt.__version||st===!0){e.activeTexture(s.TEXTURE0+X);let It=xe.getPrimaries(xe.workingColorSpace),nt=S.colorSpace===Kn?null:xe.getPrimaries(S.colorSpace),yt=S.colorSpace===Kn||It===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,$t=S.image[0]&&S.image[0].isDataTexture,ct=[];for(let mt=0;mt<6;mt++)!xt&&!$t?ct[mt]=x(S.image[mt],!1,!0,i.maxCubemapSize):ct[mt]=$t?S.image[mt].image:S.image[mt],ct[mt]=Ft(S,ct[mt]);let ve=ct[0],te=m(ve)||o,Ot=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),St=b(S.internalFormat,Ot,Nt,S.colorSpace),Wt=o&&S.isVideoTexture!==!0,de=lt.__version===void 0||st===!0,ze=E(S,ve,te);O(s.TEXTURE_CUBE_MAP,S,te);let ne;if(xt){Wt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ze,St,ve.width,ve.height);for(let mt=0;mt<6;mt++){ne=ct[mt].mipmaps;for(let N=0;N<ne.length;N++){let _t=ne[N];S.format!==ci?Ot!==null?Wt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N,0,0,_t.width,_t.height,Ot,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N,St,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N,0,0,_t.width,_t.height,Ot,Nt,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N,St,_t.width,_t.height,0,Ot,Nt,_t.data)}}}else{ne=S.mipmaps,Wt&&de&&(ne.length>0&&ze++,e.texStorage2D(s.TEXTURE_CUBE_MAP,ze,St,ct[0].width,ct[0].height));for(let mt=0;mt<6;mt++)if($t){Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ct[mt].width,ct[mt].height,Ot,Nt,ct[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,St,ct[mt].width,ct[mt].height,0,Ot,Nt,ct[mt].data);for(let N=0;N<ne.length;N++){let Mt=ne[N].image[mt].image;Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N+1,0,0,Mt.width,Mt.height,Ot,Nt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N+1,St,Mt.width,Mt.height,0,Ot,Nt,Mt.data)}}else{Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ot,Nt,ct[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,St,Ot,Nt,ct[mt]);for(let N=0;N<ne.length;N++){let _t=ne[N];Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N+1,0,0,Ot,Nt,_t.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,N+1,St,Ot,Nt,_t.image[mt])}}}y(S,te)&&v(s.TEXTURE_CUBE_MAP),lt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,X,st,ot,lt){let It=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),yt=b(X.internalFormat,It,nt,X.colorSpace);if(!n.get(S).__hasExternalTextures){let $t=Math.max(1,S.width>>lt),ct=Math.max(1,S.height>>lt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,lt,yt,$t,ct,S.depth,0,It,nt,null):e.texImage2D(ot,lt,yt,$t,ct,0,It,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),kt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ot,n.get(X).__webglTexture,0,Ht(S)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ot,n.get(X).__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(P,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer&&!S.stencilBuffer){let st=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||kt(S)){let ot=S.depthTexture;ot&&ot.isDepthTexture&&(ot.type===ys?st=s.DEPTH_COMPONENT32F:ot.type===bs&&(st=s.DEPTH_COMPONENT24));let lt=Ht(S);kt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,st,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,st,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,st,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(S.depthBuffer&&S.stencilBuffer){let st=Ht(S);X&&kt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,s.DEPTH24_STENCIL8,S.width,S.height):kt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{let st=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ot=0;ot<st.length;ot++){let lt=st[ot],It=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),yt=b(lt.internalFormat,It,nt,lt.colorSpace),xt=Ht(S);X&&kt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,yt,S.width,S.height):kt(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,yt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,yt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let st=n.get(S.depthTexture).__webglTexture,ot=Ht(S);if(S.depthTexture.format===Qs)kt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(S.depthTexture.format===na)kt(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function bt(P){let S=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,P)}else if(X){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]=s.createRenderbuffer(),ht(S.__webglDepthbuffer[st],P,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),ht(S.__webglDepthbuffer,P,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(P,S,X){let st=n.get(P);S!==void 0&&K(st.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&bt(P)}function W(P){let S=P.texture,X=n.get(P),st=n.get(S);P.addEventListener("dispose",D),P.isWebGLMultipleRenderTargets!==!0&&(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,a.memory.textures++);let ot=P.isWebGLCubeRenderTarget===!0,lt=P.isWebGLMultipleRenderTargets===!0,It=m(P)||o;if(ot){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)X.__webglFramebuffer[nt][yt]=s.createFramebuffer()}else X.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)X.__webglFramebuffer[nt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(lt)if(i.drawBuffers){let nt=P.texture;for(let yt=0,xt=nt.length;yt<xt;yt++){let $t=n.get(nt[yt]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&kt(P)===!1){let nt=lt?S:[S];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<nt.length;yt++){let xt=nt[yt];X.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);let $t=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),ve=b(xt.internalFormat,$t,ct,xt.colorSpace,P.isXRRenderTarget===!0),te=Ht(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ve,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),O(s.TEXTURE_CUBE_MAP,S,It);for(let nt=0;nt<6;nt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)K(X.__webglFramebuffer[nt][yt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,yt);else K(X.__webglFramebuffer[nt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(S,It)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let nt=P.texture;for(let yt=0,xt=nt.length;yt<xt;yt++){let $t=nt[yt],ct=n.get($t);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),O(s.TEXTURE_2D,$t,It),K(X.__webglFramebuffer,P,$t,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),y($t,It)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?nt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(nt,st.__webglTexture),O(nt,S,It),o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)K(X.__webglFramebuffer[yt],P,S,s.COLOR_ATTACHMENT0,nt,yt);else K(X.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,nt,0);y(S,It)&&v(nt),e.unbindTexture()}P.depthBuffer&&bt(P)}function Ue(P){let S=m(P)||o,X=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let st=0,ot=X.length;st<ot;st++){let lt=X[st];if(y(lt,S)){let It=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,nt=n.get(lt).__webglTexture;e.bindTexture(It,nt),v(It),e.unbindTexture()}}}function Pt(P){if(o&&P.samples>0&&kt(P)===!1){let S=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],X=P.width,st=P.height,ot=s.COLOR_BUFFER_BIT,lt=[],It=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=n.get(P),yt=P.isWebGLMultipleRenderTargets===!0;if(yt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){lt.push(s.COLOR_ATTACHMENT0+xt),P.depthBuffer&&lt.push(It);let $t=nt.__ignoreDepthValues!==void 0?nt.__ignoreDepthValues:!1;if($t===!1&&(P.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),yt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,nt.__webglColorRenderbuffer[xt]),$t===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[It]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[It])),yt){let ct=n.get(S[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,ot,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,nt.__webglColorRenderbuffer[xt]);let $t=n.get(S[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}}function Ht(P){return Math.min(i.maxSamples,P.samples)}function kt(P){let S=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ae(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Ft(P,S){let X=P.colorSpace,st=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Xh||X!==Ji&&X!==Kn&&(xe.getTransfer(X)===_e?o===!1?t.has("EXT_sRGB")===!0&&st===ci?(P.format=Xh,P.minFilter=cn,P.generateMipmaps=!1):S=zl.sRGBToLinear(S):(st!==ci||ot!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}this.allocateTextureUnit=k,this.resetTextureUnits=Q,this.setTexture2D=G,this.setTexture2DArray=w,this.setTexture3D=I,this.setTextureCube=z,this.rebindTextures=Ct,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=kt}function y_(s,t,e){let n=e.isWebGL2;function i(r,a=Kn){let o,l=xe.getTransfer(a);if(r===Ti)return s.UNSIGNED_BYTE;if(r===Ip)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Dp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===tx)return s.BYTE;if(r===ex)return s.SHORT;if(r===Ru)return s.UNSIGNED_SHORT;if(r===Lp)return s.INT;if(r===bs)return s.UNSIGNED_INT;if(r===ys)return s.FLOAT;if(r===un)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===nx)return s.ALPHA;if(r===ci)return s.RGBA;if(r===ix)return s.LUMINANCE;if(r===sx)return s.LUMINANCE_ALPHA;if(r===Qs)return s.DEPTH_COMPONENT;if(r===na)return s.DEPTH_STENCIL;if(r===Xh)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===fo)return s.RED;if(r===Up)return s.RED_INTEGER;if(r===rx)return s.RG;if(r===Np)return s.RG_INTEGER;if(r===zp)return s.RGBA_INTEGER;if(r===lh||r===ch||r===hh||r===uh)if(l===_e)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===lh)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ch)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===uh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===lh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ch)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hh)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===uh)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===tf||r===ef||r===nf||r===sf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===tf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ef)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===sf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===rf||r===af)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===rf)return l===_e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===af)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===of||r===lf||r===cf||r===hf||r===uf||r===df||r===ff||r===pf||r===mf||r===gf||r===xf||r===vf||r===bf||r===yf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===of)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===hf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===df)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ff)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===pf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===mf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===gf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===xf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yf)return l===_e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===dh||r===_f||r===Mf)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===dh)return l===_e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_f)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ax||r===wf||r===Sf||r===Ef)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===dh)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Sf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ef)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Js?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}function M_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,v,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*v,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function w_(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let b=v.program;n.uniformBlockBinding(y,b)}function c(y,v){let b=i[y.id];b===void 0&&(f(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function h(y){let v=u();y.__bindingPointIndex=v;let b=s.createBuffer(),E=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,E,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],b=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let M=0,A=b.length;M<A;M++){let D=Array.isArray(b[M])?b[M]:[b[M]];for(let _=0,T=D.length;_<T;_++){let U=D[_];if(p(U,M,_,E)===!0){let B=U.__offset,Q=Array.isArray(U.value)?U.value:[U.value],k=0;for(let F=0;F<Q.length;F++){let G=Q[F],w=x(G);typeof G=="number"||typeof G=="boolean"?(U.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,B+k,U.__data)):G.isMatrix3?(U.__data[0]=G.elements[0],U.__data[1]=G.elements[1],U.__data[2]=G.elements[2],U.__data[3]=0,U.__data[4]=G.elements[3],U.__data[5]=G.elements[4],U.__data[6]=G.elements[5],U.__data[7]=0,U.__data[8]=G.elements[6],U.__data[9]=G.elements[7],U.__data[10]=G.elements[8],U.__data[11]=0):(G.toArray(U.__data,k),k+=w.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,v,b,E){let M=y.value,A=v+"_"+b;if(E[A]===void 0)return typeof M=="number"||typeof M=="boolean"?E[A]=M:E[A]=M.clone(),!0;{let D=E[A];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return E[A]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function f(y){let v=y.uniforms,b=0,E=16;for(let A=0,D=v.length;A<D;A++){let _=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,U=_.length;T<U;T++){let B=_[T],Q=Array.isArray(B.value)?B.value:[B.value];for(let k=0,F=Q.length;k<F;k++){let G=Q[k],w=x(G),I=b%E;I!==0&&E-I<w.boundary&&(b+=E-I),B.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=w.storage}}}let M=b%E;return M>0&&(b+=E-M),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}function wp(s,t,e,n,i,r,a){let o=lu.distanceSqToPoint(s);if(o<e){let l=new L;lu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}function Tl(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function E_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ap(){return(typeof performance>"u"?Date:performance).now()}function Rp(s,t){return s.distance-t.distance}function Mu(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)Mu(i[r],t,e,!0)}}var Tg,Yd,Ag,Cp,ho,$i,ws,vn,hn,Ei,_s,Qr,$d,Kd,Rg,Ks,Cg,Pg,Zd,Jd,kg,Lg,Ig,Dg,Oh,Bh,Ug,Ng,zg,Fg,Og,Bg,Hg,Vg,Gg,Wg,Xg,qg,Al,jg,Yg,wu,$g,Pp,Kg,Zg,Ms,Su,Eu,Tu,uo,Jg,Au,kp,ta,ea,Hh,Vh,Jl,Gh,On,Wh,ln,Qd,oh,cn,Qg,io,Ti,tx,ex,Ru,Lp,bs,ys,un,Ip,Dp,Js,nx,ci,ix,sx,Qs,na,fo,Up,rx,Np,zp,lh,ch,hh,uh,tf,ef,nf,sf,Fp,rf,af,of,lf,cf,hf,uf,df,ff,pf,mf,gf,xf,vf,bf,yf,dh,_f,Mf,ax,wf,Sf,Ef,Rl,Cl,fh,Tf,Af,Rf,Op,tr,ox,po,Bp,lx,Kn,$e,Ji,Cu,Ql,Pl,_e,kl,Ll,wi,Hp,Vp,Il,cx,hx,ux,Gp,dx,fx,px,mx,Cf,Wp,Pf,Xh,Zi,Dl,Ss,mn,kf,Qa,so,sn,Rt,se,ph,Lf,If,Df,tl,kx,xe,kr,zl,Lx,Fl,Ix,Bn,Me,jh,Ke,Ol,Yh,Ai,L,xh,Uf,Qi,Wi,ri,el,Lr,Ir,Dr,ps,ms,Xs,qa,nl,il,qs,Dx,ja,bh,hi,Xi,yh,sl,gs,_h,rl,Mh,ia,jt,Ur,ai,Ux,Nx,xs,al,zn,Nf,zf,sa,ro,zx,Ff,Nr,qi,ol,Ya,Fx,Ox,Of,Bf,Hf,Bx,Hx,fe,oi,ji,wh,Yi,zr,Fr,Vf,Sh,Eh,Th,ll,Yr,qp,vs,cl,at,gn,Vx,ts,be,Ki,tc,Ge,hl,me,Bl,Hl,Zt,qx,$n,Rh,Or,Fn,$a,nn,oe,Gf,js,ul,Wf,Br,Hr,Vr,Ch,dl,fl,pl,ml,Xf,qf,jf,gl,xl,zt,es,Jn,$x,Kx,ge,Vl,We,Gr,Wr,$h,Gl,Kh,Ph,Zx,Jx,li,Ys,bl,ao,Re,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,vv,bv,yv,_v,Mv,wv,Sv,Ev,Tv,Av,Rv,Cv,Pv,kv,Lv,Iv,Dv,Uv,Nv,zv,Fv,Ov,Bv,Hv,Vv,Gv,Wv,Xv,qv,jv,Yv,$v,Kv,Zv,Jv,Qv,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,d1,f1,p1,m1,g1,x1,v1,b1,y1,_1,M1,w1,S1,E1,T1,A1,R1,C1,P1,k1,L1,I1,D1,U1,N1,z1,F1,O1,B1,H1,V1,G1,W1,X1,q1,j1,Y1,$1,K1,Z1,J1,Q1,tb,eb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,xb,vb,bb,yb,_b,Mb,wb,Sb,Eb,Tb,Ab,Rb,Cb,Pb,kb,Lb,Qt,gt,Si,yl,aa,$r,Yf,Zs,kh,$f,Lh,Ih,Dh,$s,Xr,Kf,Wl,Xl,$p,Kp,Zp,Jp,Qp,tp,ep,np,ip,sp,Zh,Jh,Qh,Uh,Jr,zy,Fy,jy,Yy,Ky,s_,eu,nu,u_,er,iu,m_,g_,su,Cn,__,no,ru,nr,au,oa,la,ca,ns,qr,mp,Ml,gp,S_,Ka,Za,Ce,is,xp,vp,bp,Nh,wl,ql,yp,_p,ir,jl,ou,Mp,lu,Sl,El,Yl,$l,ha,cu,Es,Zn,oo,Kl,we,ua,hu,uu,du,ui,sr,fu,pu,mu,lo,rr,gu,xu,T_,vu,co,da,zh,Sp,Ep,Zl,Tp,Ja,Fh,bu,ar,yu,fa,pa,Lu,A_,Iu,R_,C_,P_,k_,L_,I_,D_,_u,Le,Gw,ma,Se=Ut(()=>{Tg=0,Yd=1,Ag=2,Cp=1,ho=2,$i=3,ws=0,vn=1,hn=2,Ei=0,_s=1,Qr=2,$d=3,Kd=4,Rg=5,Ks=100,Cg=101,Pg=102,Zd=103,Jd=104,kg=200,Lg=201,Ig=202,Dg=203,Oh=204,Bh=205,Ug=206,Ng=207,zg=208,Fg=209,Og=210,Bg=211,Hg=212,Vg=213,Gg=214,Wg=0,Xg=1,qg=2,Al=3,jg=4,Yg=5,wu=6,$g=7,Pp=0,Kg=1,Zg=2,Ms=0,Su=1,Eu=2,Tu=3,uo=4,Jg=5,Au=6,kp=300,ta=301,ea=302,Hh=303,Vh=304,Jl=306,Gh=1e3,On=1001,Wh=1002,ln=1003,Qd=1004,oh=1005,cn=1006,Qg=1007,io=1008,Ti=1009,tx=1010,ex=1011,Ru=1012,Lp=1013,bs=1014,ys=1015,un=1016,Ip=1017,Dp=1018,Js=1020,nx=1021,ci=1023,ix=1024,sx=1025,Qs=1026,na=1027,fo=1028,Up=1029,rx=1030,Np=1031,zp=1033,lh=33776,ch=33777,hh=33778,uh=33779,tf=35840,ef=35841,nf=35842,sf=35843,Fp=36196,rf=37492,af=37496,of=37808,lf=37809,cf=37810,hf=37811,uf=37812,df=37813,ff=37814,pf=37815,mf=37816,gf=37817,xf=37818,vf=37819,bf=37820,yf=37821,dh=36492,_f=36494,Mf=36495,ax=36283,wf=36284,Sf=36285,Ef=36286,Rl=2300,Cl=2301,fh=2302,Tf=2400,Af=2401,Rf=2402,Op=3e3,tr=3001,ox=3200,po=3201,Bp=0,lx=1,Kn="",$e="srgb",Ji="srgb-linear",Cu="display-p3",Ql="display-p3-linear",Pl="linear",_e="srgb",kl="rec709",Ll="p3",wi=7680,Hp=7681,Vp=517,Il=519,cx=512,hx=513,ux=514,Gp=515,dx=516,fx=517,px=518,mx=519,Cf=35044,Wp=35048,Pf="300 es",Xh=1035,Zi=2e3,Dl=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,Qa=Math.PI/180,so=180/Math.PI;sn={DEG2RAD:Qa,RAD2DEG:so,generateUUID:ga,clamp:xn,euclideanModulo:Pu,mapLinear:gx,inverseLerp:xx,lerp:to,damp:vx,pingpong:bx,smoothstep:yx,smootherstep:_x,randInt:Mx,randFloat:wx,randFloatSpread:Sx,seededRandom:Ex,degToRad:Tx,radToDeg:Ax,isPowerOfTwo:qh,ceilPowerOfTwo:Rx,floorPowerOfTwo:Ul,setQuaternionFromProperEuler:Cx,normalize:An,denormalize:jr},Rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],y=i[1],v=i[4],b=i[7],E=i[2],M=i[5],A=i[8];return r[0]=a*x+o*y+l*E,r[3]=a*m+o*v+l*M,r[6]=a*g+o*b+l*A,r[1]=c*x+h*y+u*E,r[4]=c*m+h*v+u*M,r[7]=c*g+h*b+u*A,r[2]=d*x+p*y+f*E,r[5]=d*m+p*v+f*M,r[8]=d*g+p*b+f*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ph.makeScale(t,e)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new se;Lf={};If=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Df=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),tl={[Ji]:{transfer:Pl,primaries:kl,toReference:s=>s,fromReference:s=>s},[$e]:{transfer:_e,primaries:kl,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ql]:{transfer:Pl,primaries:Ll,toReference:s=>s.applyMatrix3(Df),fromReference:s=>s.applyMatrix3(If)},[Cu]:{transfer:_e,primaries:Ll,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Df),fromReference:s=>s.applyMatrix3(If).convertLinearToSRGB()}},kx=new Set([Ji,Ql]),xe={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!kx.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=tl[t].toReference,i=tl[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return tl[s].primaries},getTransfer:function(s){return s===Kn?Pl:tl[s].transfer}};zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{kr===void 0&&(kr=Nl("canvas")),kr.width=t.width,kr.height=t.height;let n=kr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=kr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Zr(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zr(e[n]/255)*255):e[n]=Zr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lx=0,Fl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ga(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(gh(i[a].image)):r.push(gh(i[a]))}else r=gh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};Ix=0,Bn=class s extends Ss{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=On,i=On,r=cn,a=io,o=ci,l=Ti,c=s.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=ga(),this.name="",this.source=new Fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===tr?$e:Kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gh:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Wh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gh:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Wh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$e?tr:Op}set encoding(t){eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===tr?$e:Kn}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=kp;Bn.DEFAULT_ANISOTROPY=1;Me=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(p+1)/2,E=(g+1)/2,M=(h+d)/4,A=(u+x)/4,D=(f+m)/4;return v>b&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=M/n,r=A/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=M/i,r=D/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=D/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(eo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===tr?$e:Kn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Bn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ol=class extends Bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yh=class extends Bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ai=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let E=Math.sqrt(v),M=Math.atan2(E,g*y);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let b=o*y;if(l=l*m+d*b,c=c*m+p*b,h=h*m+f*b,u=u*m+x*b,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new L,Uf=new Ai,Qi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qa),nl.subVectors(this.max,qa),Lr.subVectors(t.a,qa),Ir.subVectors(t.b,qa),Dr.subVectors(t.c,qa),ps.subVectors(Ir,Lr),ms.subVectors(Dr,Ir),Xs.subVectors(Lr,Dr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Xs.z,Xs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Xs.z,0,-Xs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Xs.y,Xs.x,0];return!vh(e,Lr,Ir,Dr,nl)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,Lr,Ir,Dr,nl))?!1:(il.crossVectors(ps,ms),e=[il.x,il.y,il.z],vh(e,Lr,Ir,Dr,nl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,el=new Qi,Lr=new L,Ir=new L,Dr=new L,ps=new L,ms=new L,Xs=new L,qa=new L,nl=new L,il=new L,qs=new L;Dx=new Qi,ja=new L,bh=new L,hi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dx.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ja.subVectors(t,this.center);let e=ja.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ja,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ja.copy(t.center).add(bh)),this.expandByPoint(ja.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new L,yh=new L,sl=new L,gs=new L,_h=new L,rl=new L,Mh=new L,ia=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yh.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sl),o=gs.dot(this.direction),l=-gs.dot(sl),c=gs.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yh).addScaledVector(sl,d),p}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,i,r){_h.subVectors(e,t),rl.subVectors(n,t),Mh.crossVectors(_h,rl);let a=this.direction.dot(Mh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gs.subVectors(this.origin,t);let l=o*this.direction.dot(rl.crossVectors(gs,rl));if(l<0)return null;let c=o*this.direction.dot(_h.cross(gs));if(c<0||l+c>a)return null;let h=-o*gs.dot(Mh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ux,t,Nx)}lookAt(t,e,n){let i=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),xs.crossVectors(n,zn),xs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),xs.crossVectors(n,zn)),xs.normalize(),al.crossVectors(zn,xs),i[0]=xs.x,i[4]=al.x,i[8]=zn.x,i[1]=xs.y,i[5]=al.y,i[9]=zn.y,i[2]=xs.z,i[6]=al.z,i[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],b=n[11],E=n[15],M=i[0],A=i[4],D=i[8],_=i[12],T=i[1],U=i[5],B=i[9],Q=i[13],k=i[2],F=i[6],G=i[10],w=i[14],I=i[3],z=i[7],H=i[11],j=i[15];return r[0]=a*M+o*T+l*k+c*I,r[4]=a*A+o*U+l*F+c*z,r[8]=a*D+o*B+l*G+c*H,r[12]=a*_+o*Q+l*w+c*j,r[1]=h*M+u*T+d*k+p*I,r[5]=h*A+u*U+d*F+p*z,r[9]=h*D+u*B+d*G+p*H,r[13]=h*_+u*Q+d*w+p*j,r[2]=f*M+x*T+m*k+g*I,r[6]=f*A+x*U+m*F+g*z,r[10]=f*D+x*B+m*G+g*H,r[14]=f*_+x*Q+m*w+g*j,r[3]=y*M+v*T+b*k+E*I,r[7]=y*A+v*U+b*F+E*z,r[11]=y*D+v*B+b*G+E*H,r[15]=y*_+v*Q+b*w+E*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15];return f*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],y=u*m*c-x*d*c+x*l*p-o*m*p-u*l*g+o*d*g,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,b=h*x*c-f*u*c+f*o*p-a*x*p-h*o*g+a*u*g,E=f*u*l-h*x*l-f*o*d+a*x*d+h*o*m-a*u*m,M=e*y+n*v+i*b+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=y*A,t[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*g-n*d*g)*A,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*g+n*l*g)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*A,t[4]=v*A,t[5]=(h*m*r-f*d*r+f*i*p-e*m*p-h*i*g+e*d*g)*A,t[6]=(f*l*r-a*m*r-f*i*c+e*m*c+a*i*g-e*l*g)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*p+e*l*p)*A,t[8]=b*A,t[9]=(f*u*r-h*x*r-f*n*p+e*x*p+h*n*g-e*u*g)*A,t[10]=(a*x*r-f*o*r+f*n*c-e*x*c-a*n*g+e*o*g)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*A,t[12]=E*A,t[13]=(h*x*i-f*u*i+f*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(f*o*i-a*x*i-f*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,m=a*u,g=o*u,y=l*c,v=l*h,b=l*u,E=n.x,M=n.y,A=n.z;return i[0]=(1-(x+g))*E,i[1]=(p+b)*E,i[2]=(f-v)*E,i[3]=0,i[4]=(p-b)*M,i[5]=(1-(d+g))*M,i[6]=(m+y)*M,i[7]=0,i[8]=(f+v)*A,i[9]=(m-y)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ur.set(i[0],i[1],i[2]).length(),a=Ur.set(i[4],i[5],i[6]).length(),o=Ur.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],ai.copy(this);let c=1/r,h=1/a,u=1/o;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Zi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,f;if(o===Zi)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===Dl)p=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Zi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,p=(n+i)*h,f,x;if(o===Zi)f=(a+r)*u,x=-2*u;else if(o===Dl)f=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ur=new L,ai=new jt,Ux=new L(0,0,0),Nx=new L(1,1,1),xs=new L,al=new L,zn=new L,Nf=new jt,zf=new Ai,sa=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sa.DEFAULT_ORDER="XYZ";ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zx=0,Ff=new L,Nr=new Ai,qi=new jt,ol=new L,Ya=new L,Fx=new L,Ox=new Ai,Of=new L(1,0,0),Bf=new L(0,1,0),Hf=new L(0,0,1),Bx={type:"added"},Hx={type:"removed"},fe=class s extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new sa,n=new Ai,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new se}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(Bf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(Bf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ol.copy(t):ol.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ya,ol,this.up):qi.lookAt(ol,Ya,this.up),this.quaternion.setFromRotationMatrix(qi),i&&(qi.extractRotation(i.matrixWorld),Nr.setFromRotationMatrix(qi),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Bx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hx)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,t,Fx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};fe.DEFAULT_UP=new L(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;oi=new L,ji=new L,wh=new L,Yi=new L,zr=new L,Fr=new L,Vf=new L,Sh=new L,Eh=new L,Th=new L,ll=!1,Yr=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),oi.subVectors(t,e),i.cross(oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){oi.subVectors(i,e),ji.subVectors(n,e),wh.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(ji),l=oi.dot(wh),c=ji.dot(ji),h=ji.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getUV(t,e,n,i,r,a,o,l){return ll===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ll=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static isFrontFacing(t,e,n,i){return oi.subVectors(n,e),ji.subVectors(t,e),oi.cross(ji).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),oi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return ll===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ll=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;zr.subVectors(i,n),Fr.subVectors(r,n),Sh.subVectors(t,n);let l=zr.dot(Sh),c=Fr.dot(Sh);if(l<=0&&c<=0)return e.copy(n);Eh.subVectors(t,i);let h=zr.dot(Eh),u=Fr.dot(Eh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(zr,a);Th.subVectors(t,r);let p=zr.dot(Th),f=Fr.dot(Th);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Fr,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Vf.subVectors(r,i),o=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(Vf,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(zr,a).addScaledVector(Fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},cl={h:0,s:0,l:0};at=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Pu(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ah(a,r,t+1/3),this.g=Ah(a,r,t),this.b=Ah(a,r,t-1/3)}return xe.toWorkingColorSpace(this,i),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}copyLinearToSRGB(t){return this.r=mh(t.r),this.g=mh(t.g),this.b=mh(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return xe.fromWorkingColorSpace(gn.copy(this),t),Math.round(xn(gn.r*255,0,255))*65536+Math.round(xn(gn.g*255,0,255))*256+Math.round(xn(gn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=$e){xe.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(cl);let n=to(vs.h,cl.h,e),i=to(vs.s,cl.s,e),r=to(vs.l,cl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new at;at.NAMES=qp;Vx=0,ts=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ga(),this.name="",this.type="Material",this.blending=_s,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==ws&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oh&&(n.blendSrc=this.blendSrc),this.blendDst!==Bh&&(n.blendDst=this.blendDst),this.blendEquation!==Ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Al&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},be=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ki=Gx();tc={toHalfFloat:Wx,fromHalfFloat:Xx},Ge=new L,hl=new Rt,me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ys,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hl.fromBufferAttribute(this,e),hl.applyMatrix3(t),this.setXY(e,hl.x,hl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=jr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=An(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),i=An(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=An(e,this.array),n=An(n,this.array),i=An(i,this.array),r=An(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cf&&(t.usage=this.usage),t}},Bl=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Hl=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Zt=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},qx=0,$n=new jt,Rh=new fe,Or=new L,Fn=new Qi,$a=new Qi,nn=new L,oe=class s extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xp(t)?Hl:Bl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Fn.min,$a.min),Fn.expandByPoint(nn),nn.addVectors(Fn.max,$a.max),Fn.expandByPoint(nn)):(Fn.expandByPoint($a.min),Fn.expandByPoint($a.max))}Fn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Or.fromBufferAttribute(t,c),nn.add(Or)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<o;T++)c[T]=new L,h[T]=new L;let u=new L,d=new L,p=new L,f=new Rt,x=new Rt,m=new Rt,g=new L,y=new L;function v(T,U,B){u.fromArray(i,T*3),d.fromArray(i,U*3),p.fromArray(i,B*3),f.fromArray(a,T*2),x.fromArray(a,U*2),m.fromArray(a,B*2),d.sub(u),p.sub(u),x.sub(f),m.sub(f);let Q=1/(x.x*m.y-m.x*x.y);isFinite(Q)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(Q),y.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(Q),c[T].add(g),c[U].add(g),c[B].add(g),h[T].add(y),h[U].add(y),h[B].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let T=0,U=b.length;T<U;++T){let B=b[T],Q=B.start,k=B.count;for(let F=Q,G=Q+k;F<G;F+=3)v(n[F+0],n[F+1],n[F+2])}let E=new L,M=new L,A=new L,D=new L;function _(T){A.fromArray(r,T*3),D.copy(A);let U=c[T];E.copy(U),E.sub(A.multiplyScalar(A.dot(U))).normalize(),M.crossVectors(D,U);let Q=M.dot(h[T])<0?-1:1;l[T*4]=E.x,l[T*4+1]=E.y,l[T*4+2]=E.z,l[T*4+3]=Q}for(let T=0,U=b.length;T<U;++T){let B=b[T],Q=B.start,k=B.count;for(let F=Q,G=Q+k;F<G;F+=3)_(n[F+0]),_(n[F+1]),_(n[F+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new me(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new jt,js=new ia,ul=new hi,Wf=new L,Br=new L,Hr=new L,Vr=new L,Ch=new L,dl=new L,fl=new Rt,pl=new Rt,ml=new Rt,Xf=new L,qf=new L,jf=new L,gl=new L,xl=new L,zt=class extends fe{constructor(t=new oe,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ch.fromBufferAttribute(u,t),a?dl.addScaledVector(Ch,h):dl.addScaledVector(Ch.sub(e),h))}e.add(dl)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(ul.containsPoint(js.origin)===!1&&(js.intersectSphere(ul,Wf)===null||js.origin.distanceToSquared(Wf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),js.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,E=v;b<E;b+=3){let M=o.getX(b),A=o.getX(b+1),D=o.getX(b+2);i=vl(this,g,t,n,c,h,u,M,A,D),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let y=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);i=vl(this,a,t,n,c,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,E=v;b<E;b+=3){let M=b,A=b+1,D=b+2;i=vl(this,g,t,n,c,h,u,M,A,D),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let y=m,v=m+1,b=m+2;i=vl(this,a,t,n,c,h,u,y,v,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};es=class s extends oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function f(x,m,g,y,v,b,E,M,A,D,_){let T=b/A,U=E/D,B=b/2,Q=E/2,k=M/2,F=A+1,G=D+1,w=0,I=0,z=new L;for(let H=0;H<G;H++){let j=H*U-Q;for(let q=0;q<F;q++){let O=q*T-B;z[x]=O*y,z[m]=j*v,z[g]=k,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=M>0?1:-1,h.push(z.x,z.y,z.z),u.push(q/A),u.push(1-H/D),w+=1}}for(let H=0;H<D;H++)for(let j=0;j<A;j++){let q=d+j+F*H,O=d+j+F*(H+1),tt=d+(j+1)+F*(H+1),pt=d+(j+1)+F*H;l.push(q,O,pt),l.push(O,tt,pt),I+=6}o.addGroup(p,I,_),p+=I,d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Jn={clone:ra,merge:Rn},$x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$x,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ra(t.uniforms),this.uniformsGroups=Yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vl=class extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},We=class extends Vl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Wr=1,$h=class extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new We(Gr,Wr,t,e);i.layers=this.layers,this.add(i);let r=new We(Gr,Wr,t,e);r.layers=this.layers,this.add(r);let a=new We(Gr,Wr,t,e);a.layers=this.layers,this.add(a);let o=new We(Gr,Wr,t,e);o.layers=this.layers,this.add(o);let l=new We(Gr,Wr,t,e);l.layers=this.layers,this.add(l);let c=new We(Gr,Wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Gl=class extends Bn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ta,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kh=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(eo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===tr?$e:Kn),this.texture=new Gl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new es(5,5,5),r=new ge({name:"CubemapFromEquirect",uniforms:ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ei});r.uniforms.tEquirect.value=e;let a=new zt(i,r),o=e.minFilter;return e.minFilter===io&&(e.minFilter=cn),new $h(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ph=new L,Zx=new L,Jx=new se,li=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ph.subVectors(n,e).cross(Zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ph),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jx.getNormalMatrix(t),i=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new hi,bl=new L,ao=class{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,a=new li){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],x=i[10],m=i[11],g=i[12],y=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,m-p,b-g).normalize(),n[1].setComponents(l+r,d+c,m+p,b+g).normalize(),n[2].setComponents(l+a,d+h,m+f,b+y).normalize(),n[3].setComponents(l-a,d-h,m-f,b-y).normalize(),n[4].setComponents(l-o,d-u,m-x,b-v).normalize(),e===Zi)n[5].setComponents(l+o,d+u,m+x,b+v).normalize();else if(e===Dl)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bl.x=i.normal.x>0?t.max.x:t.min.x,bl.y=i.normal.y>0?t.max.y:t.min.y,bl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Re=class s extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let v=0;v<c;v++){let b=v*u-r;f.push(b,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let v=y+c*g,b=y+c*(g+1),E=y+1+c*(g+1),M=y+1+c*g;p.push(v,b,M),p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,wv=`#define PI 3.141592653589793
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
} // validated`,Sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ev=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",kv=`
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
}`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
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
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Qv=`struct PhysicalMaterial {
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
}`,t1=`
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,o1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h1=`#if defined( USE_POINTS_UV )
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
#endif`,u1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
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
#endif`,g1=`#ifdef USE_MORPHTARGETS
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
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,H1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tb=`uniform sampler2D t2D;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`#include <common>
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
}`,ab=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,lb=`#define DISTANCE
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`uniform float scale;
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#define LAMBERT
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
}`,gb=`#define LAMBERT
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
}`,xb=`#define MATCAP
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
}`,vb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,yb=`#define NORMAL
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
}`,_b=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,wb=`#define STANDARD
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
}`,Sb=`#define STANDARD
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
}`,Eb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,kb=`uniform float rotation;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:tv,alphahash_pars_fragment:ev,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:av,aomap_pars_fragment:ov,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:dv,iridescence_fragment:fv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:vv,color_fragment:bv,color_pars_fragment:yv,color_pars_vertex:_v,color_vertex:Mv,common:wv,cube_uv_reflection_fragment:Sv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Pv,colorspace_pars_fragment:kv,envmap_fragment:Lv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Dv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:jv,envmap_vertex:Nv,fog_vertex:zv,fog_pars_vertex:Fv,fog_fragment:Ov,fog_pars_fragment:Bv,gradientmap_pars_fragment:Hv,lightmap_fragment:Vv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Wv,lights_lambert_pars_fragment:Xv,lights_pars_begin:qv,lights_toon_fragment:Yv,lights_toon_pars_fragment:$v,lights_phong_fragment:Kv,lights_phong_pars_fragment:Zv,lights_physical_fragment:Jv,lights_physical_pars_fragment:Qv,lights_fragment_begin:t1,lights_fragment_maps:e1,lights_fragment_end:n1,logdepthbuf_fragment:i1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:a1,map_fragment:o1,map_pars_fragment:l1,map_particle_fragment:c1,map_particle_pars_fragment:h1,metalnessmap_fragment:u1,metalnessmap_pars_fragment:d1,morphcolor_vertex:f1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:x1,normal_fragment_maps:v1,normal_pars_fragment:b1,normal_pars_vertex:y1,normal_vertex:_1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:E1,iridescence_pars_fragment:T1,opaque_fragment:A1,packing:R1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:k1,dithering_pars_fragment:L1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:U1,shadowmap_pars_vertex:N1,shadowmap_vertex:z1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:H1,skinnormal_vertex:V1,specularmap_fragment:G1,specularmap_pars_fragment:W1,tonemapping_fragment:X1,tonemapping_pars_fragment:q1,transmission_fragment:j1,transmission_pars_fragment:Y1,uv_pars_fragment:$1,uv_pars_vertex:K1,uv_vertex:Z1,worldpos_vertex:J1,background_vert:Q1,background_frag:tb,backgroundCube_vert:eb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:sb,depth_vert:rb,depth_frag:ab,distanceRGBA_vert:ob,distanceRGBA_frag:lb,equirect_vert:cb,equirect_frag:hb,linedashed_vert:ub,linedashed_frag:db,meshbasic_vert:fb,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:xb,meshmatcap_frag:vb,meshnormal_vert:bb,meshnormal_frag:yb,meshphong_vert:_b,meshphong_frag:Mb,meshphysical_vert:wb,meshphysical_frag:Sb,meshtoon_vert:Eb,meshtoon_frag:Tb,points_vert:Ab,points_frag:Rb,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:kb,sprite_frag:Lb},gt={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Si={basic:{uniforms:Rn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Rn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new at(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Rn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Rn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Rn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new at(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Rn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Rn([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Rn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Rn([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Rn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Rn([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Rn([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Rn([gt.lights,gt.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Si.physical={uniforms:Rn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};yl={r:0,b:0,g:0};aa=class extends Vl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$r=4,Yf=[.125,.215,.35,.446,.526,.582],Zs=20,kh=new aa,$f=new at,Lh=null,Ih=0,Dh=0,$s=(1+Math.sqrt(5))/2,Xr=1/$s,Kf=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,$s,Xr),new L(0,$s,-Xr),new L(Xr,0,$s),new L(-Xr,0,$s),new L($s,Xr,0),new L(-$s,Xr,0)],Wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lh,Ih,Dh),t.scissorTest=!1,_l(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ta||t.mapping===ea?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:un,format:ci,colorSpace:Ji,depthBuffer:!1},i=Zf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(r)),this._blurMaterial=Bb(r,t,e)}return i}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,kh)}_sceneToCubeUV(t,e,n,i){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($f),h.toneMapping=Ms,h.autoClear=!1;let p=new be({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),f=new zt(new es,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy($f),x=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;_l(i,y*v,g>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ta||t.mapping===ea;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;_l(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,kh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Kf[(i-1)%Kf.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new zt(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zs-1),x=r/f,m=isFinite(r)?1+Math.floor(h*x):Zs;m>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zs}`);let g=[],y=0;for(let A=0;A<Zs;++A){let D=A/x,_=Math.exp(-D*D/2);g.push(_),A===0?y+=_:A<m&&(y+=2*_)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=f,d.mipInt.value=v-n;let b=this._sizeLods[i],E=3*b*(i>v-$r?i-v+$r:0),M=4*(this._cubeSize-b);_l(e,E,M,3*b,2*b),l.setRenderTarget(e),l.render(u,kh)}};Xl=class extends Bn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Qs,h!==Qs&&h!==na)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qs&&(n=bs),n===void 0&&h===na&&(n=Js),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$p=new Bn,Kp=new Xl(1,1);Kp.compareFunction=Gp;Zp=new Ol,Jp=new Yh,Qp=new Gl,tp=[],ep=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Ny(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};zy=37297,Fy=0;jy=/^[ \t]*#include +<([\w\d./]+)>/gm;Yy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s_=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};u_=0;er=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},iu=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;su=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Cn=class extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ru=class extends Ss{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=e.getContextAttributes(),m=null,g=null,y=[],v=[],b=new Rt,E=null,M=new We;M.layers.enable(1),M.viewport=new Me;let A=new We;A.layers.enable(2),A.viewport=new Me;let D=[M,A],_=new su;_.layers.enable(1),_.layers.enable(2);let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let tt=y[O];return tt===void 0&&(tt=new no,y[O]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(O){let tt=y[O];return tt===void 0&&(tt=new no,y[O]=tt),tt.getGripSpace()},this.getHand=function(O){let tt=y[O];return tt===void 0&&(tt=new no,y[O]=tt),tt.getHandSpace()};function B(O){let tt=v.indexOf(O.inputSource);if(tt===-1)return;let pt=y[tt];pt!==void 0&&(pt.update(O.inputSource,O.frame,c||a),pt.dispatchEvent({type:O.type,data:O.inputSource}))}function Q(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",k);for(let O=0;O<y.length;O++){let tt=v[O];tt!==null&&(v[O]=null,y[O].disconnect(tt))}T=null,U=null,t.setRenderTarget(m),p=null,d=null,u=null,i=null,g=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Ke(p.framebufferWidth,p.framebufferHeight,{format:ci,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let tt=null,pt=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=x.stencil?na:Qs,pt=x.stencil?Js:bs);let K={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(K),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new Ke(d.textureWidth,d.textureHeight,{format:ci,type:Ti,depthTexture:new Xl(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ht=t.properties.get(g);ht.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function k(O){for(let tt=0;tt<O.removed.length;tt++){let pt=O.removed[tt],wt=v.indexOf(pt);wt>=0&&(v[wt]=null,y[wt].disconnect(pt))}for(let tt=0;tt<O.added.length;tt++){let pt=O.added[tt],wt=v.indexOf(pt);if(wt===-1){for(let ht=0;ht<y.length;ht++)if(ht>=v.length){v.push(pt),wt=ht;break}else if(v[ht]===null){v[ht]=pt,wt=ht;break}if(wt===-1)break}let K=y[wt];K&&K.connect(pt)}}let F=new L,G=new L;function w(O,tt,pt){F.setFromMatrixPosition(tt.matrixWorld),G.setFromMatrixPosition(pt.matrixWorld);let wt=F.distanceTo(G),K=tt.projectionMatrix.elements,ht=pt.projectionMatrix.elements,ut=K[14]/(K[10]-1),bt=K[14]/(K[10]+1),Ct=(K[9]+1)/K[5],W=(K[9]-1)/K[5],Ue=(K[8]-1)/K[0],Pt=(ht[8]+1)/ht[0],Ht=ut*Ue,kt=ut*Pt,ae=wt/(-Ue+Pt),Ft=ae*-Ue;tt.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Ft),O.translateZ(ae),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();let P=ut+ae,S=bt+ae,X=Ht-Ft,st=kt+(wt-Ft),ot=Ct*bt/S*P,lt=W*bt/S*P;O.projectionMatrix.makePerspective(X,st,ot,lt,P,S),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function I(O,tt){tt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(tt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;_.near=A.near=M.near=O.near,_.far=A.far=M.far=O.far,(T!==_.near||U!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,U=_.far);let tt=O.parent,pt=_.cameras;I(_,tt);for(let wt=0;wt<pt.length;wt++)I(pt[wt],tt);pt.length===2?w(_,M,A):_.projectionMatrix.copy(M.projectionMatrix),z(O,_,tt)};function z(O,tt,pt){pt===null?O.matrix.copy(tt.matrixWorld):(O.matrix.copy(pt.matrixWorld),O.matrix.invert(),O.matrix.multiply(tt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(tt.projectionMatrix),O.projectionMatrixInverse.copy(tt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=so*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)};let H=null;function j(O,tt){if(h=tt.getViewerPose(c||a),f=tt,h!==null){let pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(g,p.framebuffer),t.setRenderTarget(g));let wt=!1;pt.length!==_.cameras.length&&(_.cameras.length=0,wt=!0);for(let K=0;K<pt.length;K++){let ht=pt[K],ut=null;if(p!==null)ut=p.getViewport(ht);else{let Ct=u.getViewSubImage(d,ht);ut=Ct.viewport,K===0&&(t.setRenderTargetTextures(g,Ct.colorTexture,d.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(g))}let bt=D[K];bt===void 0&&(bt=new We,bt.layers.enable(K),bt.viewport=new Me,D[K]=bt),bt.matrix.fromArray(ht.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(ht.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(ut.x,ut.y,ut.width,ut.height),K===0&&(_.matrix.copy(bt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),wt===!0&&_.cameras.push(bt)}}for(let pt=0;pt<y.length;pt++){let wt=v[pt],K=y[pt];wt!==null&&K!==void 0&&K.update(wt,tt,c||a)}H&&H(O,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),f=null}let q=new Yp;q.setAnimationLoop(j),this.setAnimationLoop=function(O){H=O},this.dispose=function(){}}};nr=class{constructor(t={}){let{canvas:e=Px(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),f=new Int32Array(4),x=null,m=null,g=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this._useLegacyLights=!1,this.toneMapping=Ms,this.toneMappingExposure=1;let v=this,b=!1,E=0,M=0,A=null,D=-1,_=null,T=new Me,U=new Me,B=null,Q=new at(0),k=0,F=e.width,G=e.height,w=1,I=null,z=null,H=new Me(0,0,F,G),j=new Me(0,0,F,G),q=!1,O=new ao,tt=!1,pt=!1,wt=null,K=new jt,ht=new Rt,ut=new L,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ct(){return A===null?w:1}let W=n;function Ue(C,V){for(let $=0;$<C.length;$++){let Z=C[$],Y=e.getContext(Z,V);if(Y!==null)return Y}return null}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",_t,!1),W===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),W=Ue(V,C),W===null)throw Ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Pt,Ht,kt,ae,Ft,P,S,X,st,ot,lt,It,nt,yt,xt,$t,ct,ve,te,Ot,Nt,St,Wt,de;function ze(){Pt=new Vb(W),Ht=new Nb(W,Pt,t),Pt.init(Ht),St=new y_(W,Pt,Ht),kt=new v_(W,Pt,Ht),ae=new Xb(W),Ft=new a_,P=new b_(W,Pt,kt,Ft,Ht,St,ae),S=new Fb(v),X=new Hb(v),st=new Qx(W,Ht),Wt=new Db(W,Pt,st,Ht),ot=new Gb(W,st,ae,Wt),lt=new $b(W,ot,st,ae),te=new Yb(W,Ht,P),$t=new zb(Ft),It=new r_(v,S,X,Pt,Ht,Wt,$t),nt=new M_(v,Ft),yt=new l_,xt=new p_(Pt,Ht),ve=new Ib(v,S,X,kt,lt,d,l),ct=new x_(v,lt,Ht),de=new w_(W,ae,Ht,kt),Ot=new Ub(W,Pt,ae,Ht),Nt=new Wb(W,Pt,ae,Ht),ae.programs=It.programs,v.capabilities=Ht,v.extensions=Pt,v.properties=Ft,v.renderLists=yt,v.shadowMap=ct,v.state=kt,v.info=ae}ze();let ne=new ru(v,W);this.xr=ne,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return w},this.setPixelRatio=function(C){C!==void 0&&(w=C,this.setSize(F,G,!1))},this.getSize=function(C){return C.set(F,G)},this.setSize=function(C,V,$=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,G=V,e.width=Math.floor(C*w),e.height=Math.floor(V*w),$===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(F*w,G*w).floor()},this.setDrawingBufferSize=function(C,V,$){F=C,G=V,w=$,e.width=Math.floor(C*$),e.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,V,$,Z){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,V,$,Z),kt.viewport(T.copy(H).multiplyScalar(w).floor())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,V,$,Z){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,V,$,Z),kt.scissor(U.copy(j).multiplyScalar(w).floor())},this.getScissorTest=function(){return q},this.setScissorTest=function(C){kt.setScissorTest(q=C)},this.setOpaqueSort=function(C){I=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(C=!0,V=!0,$=!0){let Z=0;if(C){let Y=!1;if(A!==null){let Tt=A.texture.format;Y=Tt===zp||Tt===Np||Tt===Up}if(Y){let Tt=A.texture.type,Dt=Tt===Ti||Tt===bs||Tt===Ru||Tt===Js||Tt===Ip||Tt===Dp,Vt=ve.getClearColor(),qt=ve.getClearAlpha(),ee=Vt.r,Kt=Vt.g,Jt=Vt.b;Dt?(p[0]=ee,p[1]=Kt,p[2]=Jt,p[3]=qt,W.clearBufferuiv(W.COLOR,0,p)):(f[0]=ee,f[1]=Kt,f[2]=Jt,f[3]=qt,W.clearBufferiv(W.COLOR,0,f))}else Z|=W.COLOR_BUFFER_BIT}V&&(Z|=W.DEPTH_BUFFER_BIT),$&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),yt.dispose(),xt.dispose(),Ft.dispose(),S.dispose(),X.dispose(),lt.dispose(),Wt.dispose(),de.dispose(),It.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",_n),ne.removeEventListener("sessionend",Ae),wt&&(wt.dispose(),wt=null),Mn.stop()};function mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=ae.autoReset,V=ct.enabled,$=ct.autoUpdate,Z=ct.needsUpdate,Y=ct.type;ze(),ae.autoReset=C,ct.enabled=V,ct.autoUpdate=$,ct.needsUpdate=Z,ct.type=Y}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Mt(C){let V=C.target;V.removeEventListener("dispose",Mt),Xt(V)}function Xt(C){Bt(C),Ft.remove(C)}function Bt(C){let V=Ft.get(C).programs;V!==void 0&&(V.forEach(function($){It.releaseProgram($)}),C.isShaderMaterial&&It.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,Z,Y,Tt){V===null&&(V=bt);let Dt=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=W0(C,V,$,Z,Y);kt.setMaterial(Z,Dt);let qt=$.index,ee=1;if(Z.wireframe===!0){if(qt=ot.getWireframeAttribute($),qt===void 0)return;ee=2}let Kt=$.drawRange,Jt=$.attributes.position,Oe=Kt.start*ee,Ln=(Kt.start+Kt.count)*ee;Tt!==null&&(Oe=Math.max(Oe,Tt.start*ee),Ln=Math.min(Ln,(Tt.start+Tt.count)*ee)),qt!==null?(Oe=Math.max(Oe,0),Ln=Math.min(Ln,qt.count)):Jt!=null&&(Oe=Math.max(Oe,0),Ln=Math.min(Ln,Jt.count));let tn=Ln-Oe;if(tn<0||tn===1/0)return;Wt.setup(Y,Z,Vt,$,qt);let Oi,Ne=Ot;if(qt!==null&&(Oi=st.get(qt),Ne=Nt,Ne.setIndex(Oi)),Y.isMesh)Z.wireframe===!0?(kt.setLineWidth(Z.wireframeLinewidth*Ct()),Ne.setMode(W.LINES)):Ne.setMode(W.TRIANGLES);else if(Y.isLine){let ie=Z.linewidth;ie===void 0&&(ie=1),kt.setLineWidth(ie*Ct()),Y.isLineSegments?Ne.setMode(W.LINES):Y.isLineLoop?Ne.setMode(W.LINE_LOOP):Ne.setMode(W.LINE_STRIP)}else Y.isPoints?Ne.setMode(W.POINTS):Y.isSprite&&Ne.setMode(W.TRIANGLES);if(Y.isBatchedMesh)Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Ne.renderInstances(Oe,tn,Y.count);else if($.isInstancedBufferGeometry){let ie=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nc=Math.min($.instanceCount,ie);Ne.renderInstances(Oe,tn,Nc)}else Ne.render(Oe,tn)};function Ee(C,V,$){C.transparent===!0&&C.side===hn&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,Io(C,V,$),C.side=ws,C.needsUpdate=!0,Io(C,V,$),C.side=hn):Io(C,V,$)}this.compile=function(C,V,$=null){$===null&&($=C),m=xt.get($),m.init(),y.push(m),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==$&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(v._useLegacyLights);let Z=new Set;return C.traverse(function(Y){let Tt=Y.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let Vt=Tt[Dt];Ee(Vt,$,Y),Z.add(Vt)}else Ee(Tt,$,Y),Z.add(Tt)}),y.pop(),m=null,Z},this.compileAsync=function(C,V,$=null){let Z=this.compile(C,V,$);return new Promise(Y=>{function Tt(){if(Z.forEach(function(Dt){Ft.get(Dt).currentProgram.isReady()&&Z.delete(Dt)}),Z.size===0){Y(C);return}setTimeout(Tt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Te=null;function Qe(C){Te&&Te(C)}function _n(){Mn.stop()}function Ae(){Mn.start()}let Mn=new Yp;Mn.setAnimationLoop(Qe),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){Te=C,ne.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},ne.addEventListener("sessionstart",_n),ne.addEventListener("sessionend",Ae),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,V,A),m=xt.get(C,y.length),m.init(),y.push(m),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O.setFromProjectionMatrix(K),pt=this.localClippingEnabled,tt=$t.init(this.clippingPlanes,pt),x=yt.get(C,g.length),x.init(),g.push(x),gi(C,V,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(I,z),this.info.render.frame++,tt===!0&&$t.beginShadows();let $=m.state.shadowsArray;if(ct.render($,C,V),tt===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),ve.render(x,C),m.setupLights(v._useLegacyLights),V.isArrayCamera){let Z=V.cameras;for(let Y=0,Tt=Z.length;Y<Tt;Y++){let Dt=Z[Y];_d(x,C,Dt,Dt.viewport)}}else _d(x,C,V);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,V),Wt.resetDefaultState(),D=-1,_=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function gi(C,V,$,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||O.intersectsSprite(C)){Z&&ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let Dt=lt.update(C),Vt=C.material;Vt.visible&&x.push(C,Dt,Vt,$,ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||O.intersectsObject(C))){let Dt=lt.update(C),Vt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ut.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ut.copy(Dt.boundingSphere.center)),ut.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(Vt)){let qt=Dt.groups;for(let ee=0,Kt=qt.length;ee<Kt;ee++){let Jt=qt[ee],Oe=Vt[Jt.materialIndex];Oe&&Oe.visible&&x.push(C,Dt,Oe,$,ut.z,Jt)}}else Vt.visible&&x.push(C,Dt,Vt,$,ut.z,null)}}let Tt=C.children;for(let Dt=0,Vt=Tt.length;Dt<Vt;Dt++)gi(Tt[Dt],V,$,Z)}function _d(C,V,$,Z){let Y=C.opaque,Tt=C.transmissive,Dt=C.transparent;m.setupLightsView($),tt===!0&&$t.setGlobalState(v.clippingPlanes,$),Tt.length>0&&G0(Y,Tt,V,$),Z&&kt.viewport(T.copy(Z)),Y.length>0&&Lo(Y,V,$),Tt.length>0&&Lo(Tt,V,$),Dt.length>0&&Lo(Dt,V,$),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function G0(C,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Tt=Ht.isWebGL2;wt===null&&(wt=new Ke(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")?un:Ti,minFilter:io,samples:Tt?4:0})),v.getDrawingBufferSize(ht),Tt?wt.setSize(ht.x,ht.y):wt.setSize(Ul(ht.x),Ul(ht.y));let Dt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(Q),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let Vt=v.toneMapping;v.toneMapping=Ms,Lo(C,$,Z),P.updateMultisampleRenderTarget(wt),P.updateRenderTargetMipmap(wt);let qt=!1;for(let ee=0,Kt=V.length;ee<Kt;ee++){let Jt=V[ee],Oe=Jt.object,Ln=Jt.geometry,tn=Jt.material,Oi=Jt.group;if(tn.side===hn&&Oe.layers.test(Z.layers)){let Ne=tn.side;tn.side=vn,tn.needsUpdate=!0,Md(Oe,$,Z,Ln,tn,Oi),tn.side=Ne,tn.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(wt),P.updateRenderTargetMipmap(wt)),v.setRenderTarget(Dt),v.setClearColor(Q,k),v.toneMapping=Vt}function Lo(C,V,$){let Z=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Tt=C.length;Y<Tt;Y++){let Dt=C[Y],Vt=Dt.object,qt=Dt.geometry,ee=Z===null?Dt.material:Z,Kt=Dt.group;Vt.layers.test($.layers)&&Md(Vt,V,$,qt,ee,Kt)}}function Md(C,V,$,Z,Y,Tt){C.onBeforeRender(v,V,$,Z,Y,Tt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(v,V,$,Z,C,Tt),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,v.renderBufferDirect($,V,Z,Y,C,Tt),Y.side=ws,Y.needsUpdate=!0,v.renderBufferDirect($,V,Z,Y,C,Tt),Y.side=hn):v.renderBufferDirect($,V,Z,Y,C,Tt),C.onAfterRender(v,V,$,Z,Y,Tt)}function Io(C,V,$){V.isScene!==!0&&(V=bt);let Z=Ft.get(C),Y=m.state.lights,Tt=m.state.shadowsArray,Dt=Y.state.version,Vt=It.getParameters(C,Y.state,Tt,V,$),qt=It.getProgramCacheKey(Vt),ee=Z.programs;Z.environment=C.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(C.isMeshStandardMaterial?X:S).get(C.envMap||Z.environment),ee===void 0&&(C.addEventListener("dispose",Mt),ee=new Map,Z.programs=ee);let Kt=ee.get(qt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===Dt)return Sd(C,Vt),Kt}else Vt.uniforms=It.getUniforms(C),C.onBuild($,Vt,v),C.onBeforeCompile(Vt,v),Kt=It.acquireProgram(Vt,qt),ee.set(qt,Kt),Z.uniforms=Vt.uniforms;let Jt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Jt.clippingPlanes=$t.uniform),Sd(C,Vt),Z.needsLights=q0(C),Z.lightsStateVersion=Dt,Z.needsLights&&(Jt.ambientLightColor.value=Y.state.ambient,Jt.lightProbe.value=Y.state.probe,Jt.directionalLights.value=Y.state.directional,Jt.directionalLightShadows.value=Y.state.directionalShadow,Jt.spotLights.value=Y.state.spot,Jt.spotLightShadows.value=Y.state.spotShadow,Jt.rectAreaLights.value=Y.state.rectArea,Jt.ltc_1.value=Y.state.rectAreaLTC1,Jt.ltc_2.value=Y.state.rectAreaLTC2,Jt.pointLights.value=Y.state.point,Jt.pointLightShadows.value=Y.state.pointShadow,Jt.hemisphereLights.value=Y.state.hemi,Jt.directionalShadowMap.value=Y.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Jt.spotShadowMap.value=Y.state.spotShadowMap,Jt.spotLightMatrix.value=Y.state.spotLightMatrix,Jt.spotLightMap.value=Y.state.spotLightMap,Jt.pointShadowMap.value=Y.state.pointShadowMap,Jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function wd(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Jr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Sd(C,V){let $=Ft.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function W0(C,V,$,Z,Y){V.isScene!==!0&&(V=bt),P.resetTextureUnits();let Tt=V.fog,Dt=Z.isMeshStandardMaterial?V.environment:null,Vt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ji,qt=(Z.isMeshStandardMaterial?X:S).get(Z.envMap||Dt),ee=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Jt=!!$.morphAttributes.position,Oe=!!$.morphAttributes.normal,Ln=!!$.morphAttributes.color,tn=Ms;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(tn=v.toneMapping);let Oi=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ne=Oi!==void 0?Oi.length:0,ie=Ft.get(Z),Nc=m.state.lights;if(tt===!0&&(pt===!0||C!==_)){let qn=C===_&&Z.id===D;$t.setState(Z,C,qn)}let Fe=!1;Z.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Nc.state.version||ie.outputColorSpace!==Vt||Y.isBatchedMesh&&ie.batching===!1||!Y.isBatchedMesh&&ie.batching===!0||Y.isInstancedMesh&&ie.instancing===!1||!Y.isInstancedMesh&&ie.instancing===!0||Y.isSkinnedMesh&&ie.skinning===!1||!Y.isSkinnedMesh&&ie.skinning===!0||Y.isInstancedMesh&&ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ie.instancingColor===!1&&Y.instanceColor!==null||ie.envMap!==qt||Z.fog===!0&&ie.fog!==Tt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==$t.numPlanes||ie.numIntersection!==$t.numIntersection)||ie.vertexAlphas!==ee||ie.vertexTangents!==Kt||ie.morphTargets!==Jt||ie.morphNormals!==Oe||ie.morphColors!==Ln||ie.toneMapping!==tn||Ht.isWebGL2===!0&&ie.morphTargetsCount!==Ne)&&(Fe=!0):(Fe=!0,ie.__version=Z.version);let Us=ie.currentProgram;Fe===!0&&(Us=Io(Z,V,Y));let Ed=!1,Ia=!1,zc=!1,fn=Us.getUniforms(),Ns=ie.uniforms;if(kt.useProgram(Us.program)&&(Ed=!0,Ia=!0,zc=!0),Z.id!==D&&(D=Z.id,Ia=!0),Ed||_!==C){fn.setValue(W,"projectionMatrix",C.projectionMatrix),fn.setValue(W,"viewMatrix",C.matrixWorldInverse);let qn=fn.map.cameraPosition;qn!==void 0&&qn.setValue(W,ut.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&fn.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&fn.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Ia=!0,zc=!0)}if(Y.isSkinnedMesh){fn.setOptional(W,Y,"bindMatrix"),fn.setOptional(W,Y,"bindMatrixInverse");let qn=Y.skeleton;qn&&(Ht.floatVertexTextures?(qn.boneTexture===null&&qn.computeBoneTexture(),fn.setValue(W,"boneTexture",qn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(fn.setOptional(W,Y,"batchingTexture"),fn.setValue(W,"batchingTexture",Y._matricesTexture,P));let Fc=$.morphAttributes;if((Fc.position!==void 0||Fc.normal!==void 0||Fc.color!==void 0&&Ht.isWebGL2===!0)&&te.update(Y,$,Us),(Ia||ie.receiveShadow!==Y.receiveShadow)&&(ie.receiveShadow=Y.receiveShadow,fn.setValue(W,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ns.envMap.value=qt,Ns.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),Ia&&(fn.setValue(W,"toneMappingExposure",v.toneMappingExposure),ie.needsLights&&X0(Ns,zc),Tt&&Z.fog===!0&&nt.refreshFogUniforms(Ns,Tt),nt.refreshMaterialUniforms(Ns,Z,w,G,wt),Jr.upload(W,wd(ie),Ns,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jr.upload(W,wd(ie),Ns,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&fn.setValue(W,"center",Y.center),fn.setValue(W,"modelViewMatrix",Y.modelViewMatrix),fn.setValue(W,"normalMatrix",Y.normalMatrix),fn.setValue(W,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let qn=Z.uniformsGroups;for(let Oc=0,j0=qn.length;Oc<j0;Oc++)if(Ht.isWebGL2){let Td=qn[Oc];de.update(Td,Us),de.bind(Td,Us)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Us}function X0(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function q0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,V,$){Ft.get(C.texture).__webglTexture=V,Ft.get(C.depthTexture).__webglTexture=$;let Z=Ft.get(C);Z.__hasExternalTextures=!0,Z.__hasExternalTextures&&(Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,V){let $=Ft.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,$=0){A=C,E=V,M=$;let Z=!0,Y=null,Tt=!1,Dt=!1;if(C){let qt=Ft.get(C);qt.__useDefaultFramebuffer!==void 0?(kt.bindFramebuffer(W.FRAMEBUFFER,null),Z=!1):qt.__webglFramebuffer===void 0?P.setupRenderTarget(C):qt.__hasExternalTextures&&P.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);let ee=C.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Dt=!0);let Kt=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?Y=Kt[V][$]:Y=Kt[V],Tt=!0):Ht.isWebGL2&&C.samples>0&&P.useMultisampledRTT(C)===!1?Y=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?Y=Kt[$]:Y=Kt,T.copy(C.viewport),U.copy(C.scissor),B=C.scissorTest}else T.copy(H).multiplyScalar(w).floor(),U.copy(j).multiplyScalar(w).floor(),B=q;if(kt.bindFramebuffer(W.FRAMEBUFFER,Y)&&Ht.drawBuffers&&Z&&kt.drawBuffers(C,Y),kt.viewport(T),kt.scissor(U),kt.setScissorTest(B),Tt){let qt=Ft.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,qt.__webglTexture,$)}else if(Dt){let qt=Ft.get(C.texture),ee=V||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.__webglTexture,$||0,ee)}D=-1},this.readRenderTargetPixels=function(C,V,$,Z,Y,Tt,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Vt=Vt[Dt]),Vt){kt.bindFramebuffer(W.FRAMEBUFFER,Vt);try{let qt=C.texture,ee=qt.format,Kt=qt.type;if(ee!==ci&&St.convert(ee)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=Kt===un&&(Pt.has("EXT_color_buffer_half_float")||Ht.isWebGL2&&Pt.has("EXT_color_buffer_float"));if(Kt!==Ti&&St.convert(Kt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===ys&&(Ht.isWebGL2||Pt.has("OES_texture_float")||Pt.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&$>=0&&$<=C.height-Y&&W.readPixels(V,$,Z,Y,St.convert(ee),St.convert(Kt),Tt)}finally{let qt=A!==null?Ft.get(A).__webglFramebuffer:null;kt.bindFramebuffer(W.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(C,V,$=0){let Z=Math.pow(2,-$),Y=Math.floor(V.image.width*Z),Tt=Math.floor(V.image.height*Z);P.setTexture2D(V,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,C.x,C.y,Y,Tt),kt.unbindTexture()},this.copyTextureToTexture=function(C,V,$,Z=0){let Y=V.image.width,Tt=V.image.height,Dt=St.convert($.format),Vt=St.convert($.type);P.setTexture2D($,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment),V.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Z,C.x,C.y,Y,Tt,Dt,Vt,V.image.data):V.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Z,C.x,C.y,V.mipmaps[0].width,V.mipmaps[0].height,Dt,V.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,Z,C.x,C.y,Dt,Vt,V.image),Z===0&&$.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(C,V,$,Z,Y=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Tt=C.max.x-C.min.x+1,Dt=C.max.y-C.min.y+1,Vt=C.max.z-C.min.z+1,qt=St.convert(Z.format),ee=St.convert(Z.type),Kt;if(Z.isData3DTexture)P.setTexture3D(Z,0),Kt=W.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)P.setTexture2DArray(Z,0),Kt=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let Jt=W.getParameter(W.UNPACK_ROW_LENGTH),Oe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Ln=W.getParameter(W.UNPACK_SKIP_PIXELS),tn=W.getParameter(W.UNPACK_SKIP_ROWS),Oi=W.getParameter(W.UNPACK_SKIP_IMAGES),Ne=$.isCompressedTexture?$.mipmaps[Y]:$.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,Ne.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ne.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,C.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,C.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,C.min.z),$.isDataTexture||$.isData3DTexture?W.texSubImage3D(Kt,Y,V.x,V.y,V.z,Tt,Dt,Vt,qt,ee,Ne.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Kt,Y,V.x,V.y,V.z,Tt,Dt,Vt,qt,Ne.data)):W.texSubImage3D(Kt,Y,V.x,V.y,V.z,Tt,Dt,Vt,qt,ee,Ne),W.pixelStorei(W.UNPACK_ROW_LENGTH,Jt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Oe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ln),W.pixelStorei(W.UNPACK_SKIP_ROWS,tn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Oi),Y===0&&Z.generateMipmaps&&W.generateMipmap(Kt),kt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),kt.unbindTexture()},this.resetState=function(){E=0,M=0,A=null,kt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cu?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Ql?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$e?tr:Op}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===tr?$e:Ji}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},au=class extends nr{};au.prototype.isWebGL1Renderer=!0;oa=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},la=class extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},ca=class extends Bn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ln,h=ln,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=class extends me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new jt,mp=new jt,Ml=[],gp=new Qi,S_=new jt,Ka=new zt,Za=new hi,Ce=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,S_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),gp.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qr),Za.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qr),mp.multiplyMatrices(n,qr),Ka.matrixWorld=mp,Ka.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},is=class extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xp=new L,vp=new L,bp=new jt,Nh=new ia,wl=new hi,ql=class extends fe{constructor(t=new oe,e=new is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)xp.fromBufferAttribute(e,i-1),vp.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xp.distanceTo(vp);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;bp.copy(i).invert(),Nh.copy(t.ray).applyMatrix4(bp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new L,h=new L,u=new L,d=new L,p=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let g=Math.max(0,a.start),y=Math.min(f.count,a.start+a.count);for(let v=g,b=y-1;v<b;v+=p){let E=f.getX(v),M=f.getX(v+1);if(c.fromBufferAttribute(m,E),h.fromBufferAttribute(m,M),Nh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(d);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let v=g,b=y-1;v<b;v+=p){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Nh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let M=t.ray.origin.distanceTo(d);M<t.near||M>t.far||e.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},yp=new L,_p=new L,ir=class extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)yp.fromBufferAttribute(e,i),_p.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yp.distanceTo(_p);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jl=class extends ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ou=class extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mp=new jt,lu=new ia,Sl=new hi,El=new L,Yl=class extends fe{constructor(t=new oe,e=new ou){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(i),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;Mp.copy(i).invert(),lu.copy(t.ray).applyMatrix4(Mp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,x=p;f<x;f++){let m=c.getX(f);El.fromBufferAttribute(u,m),wp(El,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,x=p;f<x;f++)El.fromBufferAttribute(u,f),wp(El,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$l=class extends Bn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ha=class s extends oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function y(){let b=new L,E=new L,M=0,A=(e-t)/n;for(let D=0;D<=r;D++){let _=[],T=D/r,U=T*(e-t)+t;for(let B=0;B<=i;B++){let Q=B/i,k=Q*l+o,F=Math.sin(k),G=Math.cos(k);E.x=U*F,E.y=-T*n+m,E.z=U*G,u.push(E.x,E.y,E.z),b.set(F,A,G).normalize(),d.push(b.x,b.y,b.z),p.push(Q,1-T),_.push(f++)}x.push(_)}for(let D=0;D<i;D++)for(let _=0;_<r;_++){let T=x[_][D],U=x[_+1][D],B=x[_+1][D+1],Q=x[_][D+1];h.push(T,U,Q),h.push(U,B,Q),M+=6}c.addGroup(g,M,0),g+=M}function v(b){let E=f,M=new Rt,A=new L,D=0,_=b===!0?t:e,T=b===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),f++;let U=f;for(let B=0;B<=i;B++){let k=B/i*l+o,F=Math.cos(k),G=Math.sin(k);A.x=_*G,A.y=m*T,A.z=_*F,u.push(A.x,A.y,A.z),d.push(0,T,0),M.x=F*.5+.5,M.y=G*.5*T+.5,p.push(M.x,M.y),f++}for(let B=0;B<i;B++){let Q=E+B,k=U+B;b===!0?h.push(k,k+1,Q):h.push(k+1,k,Q),D+=3}c.addGroup(g,D,b===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cu=class s extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new L,b=new L,E=new L;for(let M=0;M<e.length;M+=3)p(e[M+0],v),p(e[M+1],b),p(e[M+2],E),l(v,b,E,y)}function l(y,v,b,E){let M=E+1,A=[];for(let D=0;D<=M;D++){A[D]=[];let _=y.clone().lerp(b,D/M),T=v.clone().lerp(b,D/M),U=M-D;for(let B=0;B<=U;B++)B===0&&D===M?A[D][B]=_:A[D][B]=_.clone().lerp(T,B/U)}for(let D=0;D<M;D++)for(let _=0;_<2*(M-D)-1;_++){let T=Math.floor(_/2);_%2===0?(d(A[D][T+1]),d(A[D+1][T]),d(A[D][T])):(d(A[D][T+1]),d(A[D+1][T+1]),d(A[D+1][T]))}}function c(y){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(b,1-E)}f(),u()}function u(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],E=a[y+4],M=Math.max(v,b,E),A=Math.min(v,b,E);M>.9&&A<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,v){let b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function f(){let y=new L,v=new L,b=new L,E=new L,M=new Rt,A=new Rt,D=new Rt;for(let _=0,T=0;_<r.length;_+=9,T+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),M.set(a[T+0],a[T+1]),A.set(a[T+2],a[T+3]),D.set(a[T+4],a[T+5]),E.copy(y).add(v).add(b).divideScalar(3);let U=m(E);x(M,T+0,y,U),x(A,T+2,v,U),x(D,T+4,b,U)}}function x(y,v,b,E){E<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Es=class s extends cu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Zn=class s extends oe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new L,f=new Rt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,b=y+n+1,E=y+n+2,M=y+1;o.push(v,b,M),o.push(b,E,M)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},oo=class s extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,b=0;g===0&&a===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let E=0;E<=e;E++){let M=E/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+b,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],b=h[g][y],E=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&p.push(v,b,M),(g!==n-1||l<Math.PI)&&p.push(b,E,M)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Kl=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bp,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ua=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hu=class extends ua{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tf,endingEnd:Tf}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Af:r=t,o=2*e-n;break;case Rf:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Af:a=t,l=2*n-e;break;case Rf:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*x+.5*f,b=p*m-p*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+v*a[l+E]+b*a[u+E];return r}},uu=class extends ua{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},du=class extends ua{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ui=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tl(e,this.TimeBufferType),this.values=Tl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tl(t.times,Array),values:Tl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rl:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case fh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&E_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fh,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Cl;sr=class extends ui{};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Rl;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;fu=class extends ui{};fu.prototype.ValueTypeName="color";pu=class extends ui{};pu.prototype.ValueTypeName="number";mu=class extends ua{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},lo=class extends ui{InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.DefaultInterpolation=Cl;lo.prototype.InterpolantFactoryMethodSmooth=void 0;rr=class extends ui{};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Rl;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;gu=class extends ui{};gu.prototype.ValueTypeName="vector";xu=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},T_=new xu,vu=class{constructor(t){this.manager=t!==void 0?t:T_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";co=class extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},da=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zh=new jt,Sp=new L,Ep=new L,Zl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),Ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ep),e.updateMatrixWorld(),zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tp=new jt,Ja=new L,Fh=new L,bu=class extends Zl{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ja.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ja),Fh.copy(n.position),Fh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fh),n.updateMatrixWorld(),i.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tp)}},ar=class extends co{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yu=class extends Zl{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},pa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ap(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ap();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Lu="\\[\\]\\.:\\/",A_=new RegExp("["+Lu+"]","g"),Iu="[^"+Lu+"]",R_="[^"+Lu.replace("\\.","")+"]",C_=/((?:WC+[\/:])*)/.source.replace("WC",Iu),P_=/(WCOD+)?/.source.replace("WCOD",R_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),L_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),I_=new RegExp("^"+C_+P_+k_+L_+"$"),D_=["material","materials","bones","map"],_u=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A_,"")}static parseTrackName(t){let e=I_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);D_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=_u;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Gw=new Float32Array(1),ma=class{constructor(t,e,n=0,i=1/0){this.ray=new ia(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Mu(t,this,n,e),n.sort(Rp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Mu(t[i],this,n,e);return n.sort(Rp),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});var U_,he,Ts=Ut(()=>{"use strict";U_={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},he=U_});var va,nc=Ut(()=>{"use strict";va=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`});function tm(s=360){let t=new Re(Sn,Sn,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new at(he.grassLush),dry:new at(he.grassDry),olive:new at(he.grassOlive),earth:new at(he.earth),sand:new at(he.sand),wet:new at(he.wetSand),rock:new at(he.rock),rockD:new at(he.rockDark),path:new at(he.path)},a=new at,o=new at;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),p=At(u,d);e.setY(h,p);let f=jn(u,d),x=wn.fbm(u*.045+30,d*.045-10,3)*.5+.5,m=wn.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,le(.3,.8,m)),a.lerp(r.dry,le(.45,.78,x)*.62),a.lerp(r.earth,le(5.5,10,p)*.5);let g=Math.max(le(.55,1.05,f),le(10,15,p)*.8);o.copy(r.rock).lerp(r.rockD,je(wn.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,g);let y=cs(u,d);a.lerp(r.path,y*.85*(1-g));let v=(1-le(.55,1.35,p))*le(-.6,0,p);a.lerp(r.sand,v);let b=1-le(-.9,.12,p);a.lerp(r.wet,b*.9),Un(u,d)&&a.lerp(r.earth,(1-le(-.3,.8,p))*.6);let E=.88+.12*je(f*-1.2+1,0,1);a.multiplyScalar(E*(.94+.12*wn.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new me(i,3)),t.computeVertexNormals();let l=new we({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTide=ce.tide,h.uniforms.uTime=ce.time,h.uniforms.uCloud=ce.cloudAmount,h.uniforms.uWind=ce.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec2 uTide; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${va}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)};let c=new zt(t,l);return c.receiveShadow=!0,c}function em(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*Sn,a=(n/(s-1)-.5)*Sn;t[n*s+i]=tc.toHalfFloat(At(r,a))}let e=new ca(t,s,s,fo,un);return e.minFilter=e.magFilter=cn,e.wrapS=e.wrapT=On,e.needsUpdate=!0,e}var ce,Ri=Ut(()=>{"use strict";Se();Be();Ts();Hs();nc();ce={time:{value:0},tide:{value:new Rt},sunDir:{value:new L(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new Rt(.6,.25)}}});function R(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return im.set(a,o,l),nm.setFromEuler(im),sm.set(s,t,e),rm.set(n,i,r),new jt().compose(sm,nm,rm)}function Ci(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=ce.time,i.uniforms.uWind=ce.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function am(s,t){let e=new er({depthPacking:po});return Ci(e,s,t),e}var Yt,Qw,nm,im,sm,rm,it,et,pe,Gt,As=Ut(()=>{"use strict";Se();Ri();Yt=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new jt;this.v=new L;this.c=new at}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=x=>{var g;let m=(g=this.ex)[x]??(g[x]=[]);for(;m.length<o;)m.push(0);return m},[c,h,u,d]=i.grad??[0,1,1,1],p=i.jitter??0;for(let x=0;x<a.count;x++){if(this.v.fromBufferAttribute(a,x),p){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,b=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,E=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*p,this.v.y+=(b-Math.floor(b)-.5)*p,this.v.z+=(E-Math.floor(E)-.5)*p}let m=sn.clamp((this.v.y-c)/(h-c||1),0,1),g=(u+(d-u)*m)*(i.shade??1),y=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),y)for(let v in y)l(v).push(y[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*g,this.c.g*g,this.c.b*g),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let f=this.pos.length/3;for(let x in this.ex)for(;this.ex[x].length<f;)this.ex[x].push(0);r.dispose()}build(){let t=new oe;t.setAttribute("position",new Zt(this.pos,3)),t.setAttribute("color",new Zt(this.col,3));for(let e in this.ex)t.setAttribute(e,new Zt(this.ex[e],1));return t.computeVertexNormals(),t}},Qw=new jt,nm=new Ai,im=new sa,sm=new L,rm=new L;it=(s,t,e)=>{let n=new es(s,t,e);return n.translate(0,t/2,0),n},et=(s,t,e,n=8)=>{let i=new ha(s,t,e,n);return i.translate(0,e/2,0),i},pe=(s,t,e=8)=>et(.001,s,t,e),Gt=(s=1,t=1)=>new Es(s,t)});function om(s,t){let e=new Ie,n=t?2127744:13193517;for(let[i,r,a]of[[15,-2.8,1.4],[18.8,-3.6,1],[15.6,-6.8,1],[19,-7.2,1.28],[20.6,1,1.15],[22,-4,.82]])e.house(i,2.91,r,a,n,s.folk);if(s.folk===2&&e.house(13.4,2.93,-6,.76,n,2),s.previous===!1&&s.trust!==50)for(let i=0;i<4;i++)e.beam(15+i*.6,2.96,9,.44,.5+i%2*.5,.48,7627602);for(let i=0;i<8;i++)e.beam(17+i*.45,2.97,6,.36,.19+Math.sin(i)*.07,5,i%2?11896633:15316299);for(let i of[3.4,8.6]){e.beam(18.5,3.35,i,4.2,.1,.12);for(let r=0;r<4;r++)e.beam(16.6+r*1.25,2.97,i,.11,.73,.11)}return e.mesh()}function ic(){let s=new Ie;s.beam(0,0,0,2.65,.3,2.25),s.house(0,.27,0,1.13,10047799,2);for(let t=0;t<3;t++)s.beam(-1+t*.7,.15,1.22,.55,.56,.52,Hn);return s.mesh()}function ba(s){let t=new Ie;t.add(et(1.5,1.07,.62,8),R(0,-.17,0,1,1,.48),mo),t.add(et(1.29,1.29,.1,8),R(0,.43,0,1,1,.48),Hn),t.beam(.16,.42,0,.09,2.78,.09);for(let e=0;e<10;e++){let n=1.42-e*.125;t.beam(.1-n/2,.83+.196*e,Math.sin(e*.32)*.19,n,.21,.08,e%4===0?s:Pi)}return t.beam(.4,2.9,0,.62,.31,.06,s),t.mesh()}function lm(){let s=new Ie;s.beam(0,.33,0,1.75,.41,.88);for(let t of[-.46,.46]){s.beam(t,.75,0,.75,.49,.79,Hn);for(let e of[-.48,.48])s.add(et(.34,.34,.12,9),R(t,.34,e,1,1,1,Math.PI/2),4205604)}return s.mesh()}function Du(s){let t=new Ie,e=s?3.25:1.88,n=s?1.62:2.5;for(let i=-13;i<=13;i++)if(t.beam(i,e-.25,0,.99,.25,n,i%2?12027988:13475178),i%2===0)for(let r of[-n/2,n/2])t.beam(i,-1,r,.23,e+1.65,.23,s?mo:9995375);for(let i of[-n/2,n/2])t.beam(0,e+.5,i,26,.14,.12);return t.mesh()}function cm(){let s=new Ie;for(let t=0;t<15;t++)s.beam(6.6+t*.44,2.91,6,.42,.18,1.94,t%2?12551766:13737064);for(let t=0;t<4;t++)for(let e of[5,7])s.beam(6.7+t*1.9,-1,e,.25,4.5,.25);return s.beam(7.5,3,6,.8,.69,.8,Hn),s.mesh()}function sc(){let s=new Ie;s.add(Gt(1,1),R(0,.6,0,3.4,2.85,3.1),7433052);for(let t=0;t<5;t++)s.add(et(1.16-t*.1,1.26-t*.1,1.1,10),R(0,2.75+t*1.1,0),t%2?12533795:Pi);return s.add(et(1.18,1.18,.27,12),R(0,8.25,0),mo),s.add(pe(1.14,1.04,10),R(0,9.73,0),2648164),s.beam(0,10.6,0,.07,1.6,.07),s.beam(.62,11.5,0,1.25,.56,.05,12793376),s.mesh()}var mo,Hn,Pi,Ie,Uu=Ut(()=>{"use strict";Se();As();mo=7881775,Hn=15185768,Pi=16770748,Ie=class extends Yt{beam(t,e,n,i,r,a,o=mo,l=0){this.add(it(i,r,a),R(t,e,n,1,1,1,0,0,l),o)}mesh(){let t=new zt(this.build(),new we({vertexColors:!0,flatShading:!0,roughness:.88}));return t.castShadow=t.receiveShadow=!0,t}house(t,e,n,i,r,a){if(a===1){this.add(et(1.05*i,1.22*i,1.1*i,10),R(t,e,n),Pi),this.add(pe(1.43*i,1.36*i,10),R(t,e+i,n),r),this.beam(t,e,n+1.15*i,.62*i,1.1*i,.18,mo),this.beam(t,e+2.25*i,n,.08,.8,.08),this.beam(t+.34,e+2.77*i,n,.65,.25,.06,r);return}if(a===3){for(let o of[-.85,.85])for(let l of[-.7,.7])this.beam(t+o*i,e-2,n+l*i,.18,2+i,.18);e+=.8*i,this.beam(t,e,n,2.6*i,.18,2.2*i)}this.beam(t,e,n,2*i,1.62*i,1.7*i,Pi),this.beam(t,e,n+.86*i,.52*i,1.07*i,.1);for(let o of[-1,1])this.beam(t+o*.69*i,e+.68*i,n+.86*i,.37*i,.54*i,.12,3297618),this.beam(t+o*.98*i,e,n+.86*i,.09,1.6*i,.12);this.beam(t,e+1.41*i,n,2.35*i,.17,2*i),a===0?(this.beam(t,e+1.55*i,n,2.45*i,.22,2.1*i,r),this.beam(t,e+1.75*i,n,1.54*i,.59*i,1.21*i,Pi),this.beam(t,e+2.29*i,n,1.84*i,.19,1.51*i,r)):(this.add(pe(1.66*i,1.27*i,4),R(t,e+1.5*i,n,1,1,.91,0,.785),r),this.beam(t+.58*i,e+1.65*i,n-.29*i,.32*i,1.02*i,.32*i,10120530))}}});var or,Nu=Ut(()=>{Se();or=class s extends zt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new We;let n=this,i=e.color!==void 0?new at(e.color):new at(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||s.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new li,u=new L,d=new L,p=new L,f=new jt,x=new L(0,0,-1),m=new Me,g=new L,y=new L,v=new Me,b=new jt,E=this.camera,M=new Ke(r,a,{samples:c,type:un}),A=new ge({name:l.name!==void 0?l.name:"unspecified",uniforms:Jn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=M.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=b,this.material=A,this.onBeforeRender=function(D,_,T){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(T.matrixWorld),f.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(f),g.subVectors(d,p),g.dot(u)>0)return;g.reflect(u).negate(),g.add(d),f.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(f),x.add(p),y.subVectors(d,x),y.reflect(u).negate(),y.add(d),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(f),E.up.reflect(u),E.lookAt(y),E.far=T.far,E.updateMatrixWorld(),E.projectionMatrix.copy(T.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(E.projectionMatrix),b.multiply(E.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=E.projectionMatrix;v.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],v.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],v.z=-1,v.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(v)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-o,U.elements[14]=m.w,n.visible=!1;let B=D.getRenderTarget(),Q=D.xr.enabled,k=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(M),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(_,E),D.xr.enabled=Q,D.shadowMap.autoUpdate=k,D.setRenderTarget(B);let F=T.viewport;F!==void 0&&D.state.viewport(F),n.visible=!0},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),n.material.dispose()}}};or.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function hm(s,t){let e=new Re(100,84,300,252),n=new me(new Float32Array(e.attributes.position.count),1);e.setAttribute("bed",n);let i={uniforms:{color:{value:null},textureMatrix:{value:new jt},tDiffuse:{value:null},clock:{value:0},reflected:{value:1},forecast:{value:0},light:{value:1}},vertexShader:`
    uniform mat4 textureMatrix;
    attribute float bed;
    varying vec4 mirror;
    varying vec2 p;
    varying float depth;
    void main(){
      p=position.xy;
      mirror=textureMatrix*vec4(position,1.);
      depth=modelMatrix[3].y-bed;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform float clock, reflected, forecast, light;
    uniform sampler2D tDiffuse;
    varying vec4 mirror;
    varying vec2 p;
    varying float depth;
    float wave(vec2 q){
      return sin(q.y*4.+sin(q.x*1.7+clock)+clock*1.8)
        +0.6*sin(q.x*3.1+q.y*7.1-clock*2.7)+0.4*sin(q.y*13.+q.x*2.1+clock);
    }
    void main(){
      float w=wave(p);
      float d=max(0.,depth+.065*w);
      float foam=1.-smoothstep(.06,.27,d);
      foam+=.62*smoothstep(.86,1.,sin(d*14.-clock*2.+w))*(1.-smoothstep(.1,.8,d));
      vec3 sea=mix(vec3(.09,.64,.53),vec3(.012,.19,.26),smoothstep(.05,3.8,d));
      if(reflected>.5){
        vec2 uv=mirror.xy/mirror.w+vec2(.004,.012)*w;
        sea=mix(sea,texture2D(tDiffuse,uv).rgb,.29);
      }
      vec3 c=sea*(.94+.08*w)+vec3(.73,.88,.79)*foam;
      c+=vec3(1.,.94,.76)*smoothstep(1.58,1.96,w)*(.2+.8*exp(-abs(p.x+2.)*.23));
      c*=light;
      float alpha=1.;
      if(forecast>.5){
        if(depth>2.65) discard;
        c=depth<.19 ? vec3(1.,.84,.32) : vec3(.07,.82,.96);
        alpha=depth<.19 ? .98 : .28+.2*step(.6,sin((p.x+p.y)*6.));
      }
      gl_FragColor=vec4(c,alpha);
      #include <colorspace_fragment>
    }`},r=new or(e,{textureWidth:768,textureHeight:512,multisample:0,shader:i});function a(c){let h=new ge({...i,uniforms:Jn.clone(i.uniforms),transparent:c,depthWrite:!c});return h.uniforms.reflected.value=0,h.uniforms.forecast.value=Number(c),new zt(e,h)}let o=a(!1),l=a(!0);for(let c of[o,r,l])c.rotation.x=-Math.PI/2,s.add(c);return{dispose(){r.dispose()},rebuild(){for(let c=0;c<n.count;c++)n.setX(c,t.attributes.position.getY(c));n.needsUpdate=!0},update(c,h,u,d,p){r.visible=d,o.visible=!d,l.visible=u>h,l.position.y=u,o.position.y=r.position.y=h;let f=(d?r:o).material.uniforms;f.clock.value=c,f.light.value=p}}}var um=Ut(()=>{"use strict";Se();Nu()});function dm(s,t){let e=new nr({canvas:s,antialias:!0});e.shadowMap.type=ho;let n=new la,i=new We(39,1,.5,180);n.background=new at(10934234),n.fog=new oa(13427410,.0058);let r=new fa(16770746,2.25),a=new da(16775663,14861465,1.65);r.position.set(-28,40,-11),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-36,right:36,top:31,bottom:-31,near:1,far:100}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.035,r.shadow.bias=-15e-5,n.add(r,a);let o=ni(t.seed),l=new Bi(t.seed),c=new Re(100,84,300,252);c.rotateX(-Math.PI/2);let h=c.attributes.position,u=new me(new Float32Array(h.count*3),3);c.setAttribute("color",u);let d={value:0},p={value:0},f=new we({vertexColors:!0,flatShading:!0});f.onBeforeCompile=K=>{K.uniforms.seconds=d,K.uniforms.rain=p,K.vertexShader=`varying vec3 land;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),K.fragmentShader=`varying vec3 land; uniform float seconds,rain;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float cloud=sin(land.x*.17+seconds*.29+sin(land.z*.3))+sin(land.z*.22-seconds*.21);
      diffuseColor.rgb*=1.-.22*smoothstep(.35,1.67,cloud)-rain*.14;
      if(abs(land.z)<1.2 && abs(abs(land.z)-.49)<.13) diffuseColor.rgb*=mix(vec3(.75),vec3(.39,.66,.85),rain);`)};let x=new zt(c,f);x.receiveShadow=!0,n.add(x);let m=hm(n,c),g=-1;function y(K,ht){let ut=Math.abs(K),bt=Math.abs(ht),Ct=l.n2(.07*K,.13*ht)*1.58+Math.sin(ht*.39)*1.33,W=le(8.8,13.4,ut+Ct*le(7,14,bt)),Ue=le(21,32,Math.hypot(K,ht))*(3.7+3.4*l.fbm(K*.065,ht*.057)),Pt=-2.6+W*(5.6+Ue);return bt<2.1&&(Pt=Math.max(Pt,.62+(3-.62)*le(10,14,ut)-le(1,2.1,bt)*2.65)),ut>8.3&&ut<12.5&&Math.abs(ht-3)<2&&(Pt=Math.max(Pt,1.02)),g&(K<0?1:2)&&ut<15&&(Pt-=4.3*(1-le(.53,1.45,Math.abs(ht-10)))*(1-le(13,15,ut))),Pt}function v(){let K=new at;for(let ht=0;ht<h.count;ht++){let ut=h.getX(ht),bt=h.getZ(ht),Ct=y(ut,bt);h.setY(ht,Ct);let W=l.fbm(.17*ut,.17*bt,3);K.setHex(Math.abs(bt)<1.1&&Math.abs(ut)<20?14989433:Ct<.35?10265465:Ct<2.25?15781256:Ct>5.5?8749932:W<-.13?7705668:W<.24?9677389:11975002),K.multiplyScalar(.94+W*.22+l.n2(ut*2,bt*2)*.034),u.setXYZ(ht,K.r,K.g,K.b)}h.needsUpdate=u.needsUpdate=!0,c.computeVertexNormals(),m.rebuild()}g=0,v();let b=new Ie,E=new Ie;b.add(et(.14,.26,1.65),R(),6505516);for(let K=0;K<3;K++)b.add(pe(1.37-K*.25,2.37,8),R(0,.77+K*.96,0),[1988670,3240520,4752455][K]);let M=new we({vertexColors:!0,flatShading:!0});Ci(M,5,.36);let A=new Ce(b.build(),M,750),D=0;for(let K=0;K<1300;K++){let ht=o()*82-41,ut=o()*60-34,bt=y(ht,ut);if(Math.abs(ht)<15||Math.abs(ht)<23&&ut>-10&&ut<10||bt<2.75||D>=750)continue;let Ct=.48+o()*.98;A.setMatrixAt(D,R(ht,bt-.22,ut,Ct,Ct,Ct,0,o()*6)),A.setColorAt(D++,new at().setRGB(.81+o()*.66,.74+o()*.48,.6+o()*.5))}A.count=D,A.castShadow=A.receiveShadow=!0,n.add(A);for(let K=0;K<500;K++){let ht=o()*67-34,ut=(o()>.5?1:-1)*(8+o()*5),bt=y(ut,ht),Ct=.21+o()*.96;Math.abs(ht)<8||Math.abs(ht-10)<1.8||bt<-.51||bt>2.95||E.add(Gt(1,0),R(ut,bt,ht,Ct,Ct*.94,Ct*1.14,0,Ct*7),o()<.6?11049080:7694679)}n.add(E.mesh());let _=sc(),T=new zt(et(.74,.74,1.21,10),new be({color:16770732}));_.position.set(-3.4,0,-12),T.position.set(-3.4,8.52,-12);let U=new ar(16760922,0,20);U.position.set(-3.4,9,-11),n.add(_,T,U);let B=[Du(!1),Du(!0)];n.add(...B);let Q=t.towns.map((K,ht)=>{let ut=new Cn;ut.scale.x=ht?1:-1,n.add(ut);let bt=cm(),Ct=ic(),W=ba(ht?1281958:13978926),Ue=lm(),Pt=ba(Hn),Ht=new Ie,kt=new Ie,ae=new Ie,Ft=new Ie;for(let nt of[9.13,11.06])for(let yt of[1.98,4])Ht.beam(nt,-1,yt,.23,4.2,.23);for(let nt=0;nt<12;nt++)kt.beam(15.23,3+nt%4*.25,2.3+Math.floor(nt/4)*.33,2,.22,.29,nt%2?10902570:13009474);for(let nt of[-1,1])for(let yt of[-1,1])ae.beam(nt,0,yt,.15,3,.15,Hn);for(let nt=0;nt<4;nt++)ae.beam(0,.44+nt*.51,1.03,2.45,.16,.12);Ft.add(et(.155,.28,.67,7),R(),ht?811377:11088420),Ft.add(Gt(.22,0),R(0,.84,0),Pi),Ft.add(pe(.34,.24,7),R(0,.95,0),Hn);let P=Array.from({length:6},()=>Ft.mesh()),S=Ht.mesh(),X=kt.mesh(),st=ae.mesh(),ot=new ar(16753982,0,8);ot.position.set(16,4.6,-.6);let lt=new Ie;for(let nt of[14.03,15.97])lt.beam(nt,K.folk===3?5.1:4.03,-1.49,.46,.59,.1);let It=new zt(lt.build(),new be({color:16762987}));return ut.add(om(K,ht),bt,Ct,W,Ue,Pt,S,X,st,...P,ot,It),{pier:bt,store:Ct,ship:W,wagon:Ue,fisher:Pt,stilts:S,stack:X,work:st,walkers:P,glow:ot,lit:It}}),k=new Float32Array(720*6);for(let K=0;K<k.length;K+=6){let ht=o()*76-38,ut=o()*28,bt=o()*46-23;k.set([ht,ut,bt,ht+.13,ut-.68,bt],K)}let F=new oe;F.setAttribute("position",new me(k,3));let G=new ir(F,new is({color:13891583,transparent:!0,opacity:.46})),w=new Cn,I=new Cn;for(let K=0;K<8;K++){let ht=new Ie;for(let Ct of[-1,1])ht.beam(.3*Ct,0,0,.68,.069,.17,Pi,.29*Ct);let ut=ht.mesh();ut.position.set(K*1.13,Math.sin(K),Math.abs(K-4)*1.04),w.add(ut);let bt=new zt(Gt(.48,0),new be({color:16774361,transparent:!0,opacity:.24,depthWrite:!1}));I.add(bt)}n.add(w,I,G);let z=1,H=0,j=0,q=!1,O="";s.onwheel=K=>{K.preventDefault(),z=je(z*Math.exp(-K.deltaY*.001),.86,2.9)},s.onpointerdown=K=>{s.setPointerCapture(K.pointerId),q=!0},s.onlostpointercapture=()=>q=!1,s.onpointermove=K=>{q&&(H=je(H-K.movementX*.05/z,-18,18),j=je(j-K.movementY*.05/z,-10,11))},s.ondblclick=()=>{z=1,H=j=0};let tt=!!e.extensions.get("EXT_color_buffer_float");function pt(K,ht,ut){let bt=new L(K,ht,ut).project(i);return[(1+bt.x)*innerWidth/2,(1-bt.y)*innerHeight/2]}function wt(K,ht,ut,bt,Ct,W,Ue){let Pt=[innerWidth,innerHeight,Ct].join();O!==Pt&&(O=Pt,e.setPixelRatio(Math.min(devicePixelRatio,[1,1.35,1.8][Ct])),e.setSize(innerWidth,innerHeight,!1),e.shadowMap.enabled=Ct>0,i.aspect=innerWidth/innerHeight);let Ht=Math.max(59,76/i.aspect)/z;i.position.set(H,2+.69*Ht,j+.724*Ht),i.lookAt(H,2,j),i.setViewOffset(innerWidth,innerHeight,Ue&&innerWidth>850?-innerWidth*.15:0,Ue?0:innerHeight*.05,innerWidth,innerHeight);let kt=Number(K.towns[0].done[4])+2*Number(K.towns[1].done[4]);kt!==g&&(g=kt,v());let ae=K.sec,Ft=Bs(K),P=Ft>0&&Ft-ae<=60,S=P&&Ft-ae<=15||K.tide>0&&ae-(K.tide===2?540:K.tideAt)<45,X=le(290,580,ae),st=W?0:ht;d.value=ce.time.value=st,p.value=Number(S);let ot=P&&!W?le(0,15,15-(Ft-ae-ut)):0,lt=N_[K.tide]+ot*.48;m.update(st,lt,bt?Ft===540?2.52:1.52:0,Ct===2&&tt,1-X*.48-Number(S)*.24),r.intensity=2.19-X*1.42-Number(S)*.62,a.intensity=1.62-X*.52,a.color.setRGB(1-X*.58,.97-X*.39,1),r.color.setRGB(1,.83-X*.39,.64-X*.34),r.position.x=-28+ae*.083,U.intensity=P?120+70*Math.cos(st*5):X*52,T.material.color.setHex(P?16748566:16774335),G.visible=S&&!W&&Ct>0,G.position.y=-(st*18%12),w.visible=!W,w.position.set(-5+Math.sin(st*.26)*6,6+(P?4:0),Math.cos(st*.26)*9-6),I.visible=!W&&Ct>0,I.children.forEach((nt,yt)=>{let xt=(st*.41+yt*.23)%1;nt.position.set((yt%2?1:-1)*19.38+xt*1.77,5.4+xt*3.1,-3.96),nt.scale.setScalar(.36+.92*xt),nt.material.opacity=.34*(1-xt)});let It=In(K);return B[1].visible=It==="H\xF6gbro",B[0].visible=!B[1].visible&&K.towns.some(nt=>nt.done[2]),Q.forEach((nt,yt)=>{let xt=K.towns[yt],$t=xt.work<0?0:1-(xt.ready-ae-ut)/Os(xt,xt.work);nt.pier.visible=xt.done[0],nt.stilts.visible=(xt.done[5]||xt.done[2])&&!xt.done[6]&&!xt.lost,nt.stack.scale.y=je(xt.wood/100,.06,1.8),nt.stack.position.y=3*(1-nt.stack.scale.y),nt.fisher.visible=xt.done[1],nt.fisher.position.set(4+Math.sin(st*.4),lt+.15,11+Math.cos(st*.34)),nt.fisher.rotation.z=Math.sin(st*2)*.043,nt.store.scale.y=xt.lost?.27:1;let ct=xt.done[6]?1:xt.work===6?$t:0,te=gr(xt)&&!xt.lost?3.14:1.04+ct*2;nt.store.position.set(10+ct*4.3,te,3+ct*3.5),nt.work.visible=xt.work>=0,nt.work.scale.y=.21+$t*.89,nt.work.position.set(xt.work===0?8:xt.work===4?12:10,xt.work===0?lt:Math.max(lt,1),xt.work===0?6:xt.work===4?10:xt.work===2||xt.work===3?0:3),nt.lit.visible=X>.44&&xt.folk!==1,nt.glow.intensity=X*25,nt.walkers.forEach((St,Wt)=>{let de=(st*.086+Wt/6)%1;St.position.set(16.85+Math.cos(de*Math.PI*2)*2.36,3+.051*Math.sin(st*13+Wt),.4+Math.sin(de*Math.PI*2)*1.42)});let Ot=K.freight.find(St=>St.from===yt),Nt=Ot?.route==="F\xE4rja"||Ot?.route==="Kanal";if(nt.ship.visible=!!Ot&&Nt,nt.wagon.visible=!!Ot&&!Nt,Ot){let St=(ae+ut-Ot.sent)/16,Wt=(1-2*St)*14;nt.wagon.position.set(Wt,B[1].visible?3.26:Math.max(B[0].visible?1.89:0,y(Wt,0)),yt?.5:-.5),nt.ship.position.set((1-2*St)*6.45,lt+.14,yt?5:7),nt.ship.rotation.z=Math.sin(st*2)*.058}}),e.render(n,i),Q.map((nt,yt)=>pt((yt?1:-1)*nt.store.position.x,nt.store.position.y+3.55,nt.store.position.z))}return{draw:wt,dispose(){n.traverse(K=>{(K instanceof zt||K instanceof ir)&&(K.geometry.dispose(),K.material.dispose(),K instanceof Ce&&K.dispose())}),m.dispose(),r.shadow.dispose(),e.dispose()}}}var N_,fm=Ut(()=>{"use strict";Se();Hs();As();Ri();xr();Uu();um();N_=[0,1.52,2.52]});var pm,mm=Ut(()=>{"use strict";pm=`
#coast{--gold:#ffda8b;--mint:#89edd7;--glass:linear-gradient(135deg,#102f33fa,#10272df7);font:14px/1.45 system-ui;color:#fffbeb;font-variant-numeric:tabular-nums}
#coast [hidden]{display:none!important}
#coast canvas{position:fixed;inset:0;width:100%;height:100%;cursor:grab;touch-action:none}
#coast canvas:active{cursor:grabbing}
#coast button,#coast select{color:inherit;background:#f8f2d50d;border:1px solid #d5f9e630;font:600 13px system-ui;padding:9px 12px;border-radius:6px;cursor:pointer}
#coast select{background:#1e4144;max-width:100%}
#coast button:hover:not(:disabled),#coast button:focus-visible,#coast select:focus-visible{background:#346361;outline:1px solid var(--mint);outline-offset:1px}
#coast button.on{background:#19594e;color:#b8ffdf;border-color:#76d8ad}
#coast button:disabled{opacity:.52;cursor:default}
#coast button.primary{background:linear-gradient(#ffdf9a,#edb85e);color:#32220f;font-size:16px;border-color:#ffe796;padding:12px 20px}
#coast button.primary:hover{background:#ffedc3}
#coast .glass{background:var(--glass);box-shadow:0 10px 32px #07181a52,inset 0 0 0 1px #ffdfa949;border-radius:13px}
#coast .veil{position:fixed;inset:0;display:grid;align-items:center;background:linear-gradient(90deg,#091b23b0,transparent 71%);padding:clamp(12px,4vw,70px);overflow:auto}
#coast .sheet{width:min(440px,100%);padding:clamp(18px,2.4vw,34px);display:grid;gap:14px}
#coast .row{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#coast .split{justify-content:space-between}
#coast .kicker{color:var(--gold);font-size:11px;font-weight:750;letter-spacing:.21em;text-transform:uppercase}
#coast h1,#coast h2,#coast h3{margin:0;color:#ffedc4;font:normal 40px/1.09 Georgia,serif}
#coast h2{font-size:26px}
#coast h3{font-size:21px}
#coast p{margin:0;color:#d4e4dd}
#coast small{color:#b5cec8;font-size:12px}
#coast .modes{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
#coast .rule{padding:10px 0;border-block:1px solid #e8dfb434}
#coast .bar{position:fixed;inset:10px 12px auto;display:flex;align-items:center;gap:10px;justify-content:space-between;padding:9px 14px;flex-wrap:wrap}
#coast .bar button{padding:7px 10px}
#coast .ticker{position:fixed;left:50%;transform:translateX(-50%);top:81px;background:#10292dee;text-align:center;padding:8px 18px;border:1px solid #f9dfa372;border-radius:8px;max-width:94%;width:max-content;box-shadow:0 5px 16px #13211d38}
#coast .alert{color:#ffdc91}
#coast .docks{position:fixed;bottom:10px;left:12px;right:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:end;pointer-events:none}
#coast .dock{padding:11px 14px;pointer-events:auto}
#coast .stats{font-size:13px;color:#ffefbe}
#coast .commands{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}
#coast .commands button{position:relative;padding:6px 1px;line-height:1.15;font-size:12px}
#coast .commands small{display:block;color:#dbddc7;font-weight:400;font-size:11px;margin-top:4px}
#coast .commands button[aria-disabled=true]{color:#a7b6af;background:#001d2138}
#coast .commands button.done{color:#8cecc3}
#coast .commands button.offer{border-color:var(--gold);color:var(--gold)}
#coast .status{color:var(--mint);margin-top:5px;font-size:13px}
#coast .tag{position:fixed;transform:translate(-50%,-100%);background:#193433ef;color:#a6f1cc;border-radius:6px;padding:4px 9px;pointer-events:none;white-space:nowrap;box-shadow:0 3px 12px #0003;font-weight:600;font-size:12px}
#coast .tag.danger{background:#702e20;color:#fff4cb}
#coast .caption{position:fixed;right:20px;bottom:16px;background:#142b2aca;padding:5px 12px;border-radius:6px;color:#e3ede3}
#coast .report{margin:auto;width:min(670px,100%)}
#coast .log{max-height:27vh;overflow:auto;line-height:1.85}
#coast .log time{display:inline-block;width:55px;color:var(--gold)}
#coast .maprow{display:flex;gap:8px;flex-wrap:wrap}
#coast figure{margin:0;flex:1;min-width:110px;text-align:center}
#coast svg{display:block;width:100%;border-radius:5px}
#coast .record{color:var(--mint)}
@media(max-width:1050px){#coast .ticker{top:112px}#coast .commands{grid-template-columns:repeat(4,1fr)}#coast .bar{gap:4px}#coast .dock{padding:8px}}
@media(max-width:760px){#coast .docks{grid-template-columns:1fr;max-height:43vh;overflow:auto;pointer-events:auto;gap:5px}#coast .bar{padding:6px;gap:3px}#coast .bar button{font-size:11px;padding:5px 7px}#coast .bar h3,#coast .caption{display:none}#coast .ticker{top:127px;font-size:12px}#coast .sheet{margin:auto}#coast .commands{grid-template-columns:repeat(4,1fr)}#coast .tag{font-size:10px}}
@media(max-height:570px){#coast .docks{max-height:39vh;overflow:auto;pointer-events:auto}#coast .ticker{display:none}}
`});var H_={};function ur(s){try{return localStorage.getItem("coast.1."+s)}catch{return null}}function vo(s,t){try{return localStorage.setItem("coast.1."+s,t),!0}catch{return!1}}function zu(s){if(Bu.has(s))return Bu.get(s);try{let t=JSON.parse(ur("chapter"+s)??"null");if(t&&t.chapter===s-1&&t.saved.length===2&&t.trust.length===2&&t.trust.every(Number.isFinite)&&typeof t.route=="string"&&Tn[t.folk])return t}catch{}}function ki(s,t=0,e=.52){if(!bo||ya)return;let n=bo,i=n.currentTime,r=n.createOscillator(),a=n.createGain(),o=n.createStereoPanner();r.frequency.value=s,o.pan.value=t,a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.09,i+.013),a.gain.exponentialRampToValueAtTime(1e-4,i+e),r.connect(a).connect(o).connect(n.destination),r.start(),r.stop(i+e)}function _m(){return'<div class="row"><button id="quality"></button><button id="calm"></button><button id="mute"></button></div>'}function Mm(){function s(){Lt("quality").textContent="Grafik \xB7 "+["L\xE5g","Medel","H\xF6g"][xo],Lt("calm").textContent=go?"Lugn r\xF6relse":"Full r\xF6relse",Lt("mute").textContent=ya?"Ljud av":"Ljud p\xE5"}Lt("quality").onclick=()=>{xo=(xo+1)%3,vo("quality",String(xo)),s()},Lt("calm").onclick=()=>{go=!go,vo("calm",String(+go)),s()},Lt("mute").onclick=()=>{ya=!ya,vo("mute",String(+ya)),s(),ki(650)},s()}function F_(){rc?.dispose();try{rc=dm(z_,rt)}catch(s){rc=void 0,console.error(s),Lt("caption").textContent="3D saknas. \xD6ppna spelet i en webbl\xE4sare med WebGL."}}function hr(){rs=!1,ti=!1,Li=wa=!1,cr=0,Lt("shade").hidden=!1,Lt("playing").hidden=!0,Lt("caption").hidden=!1,Lt("sheet").classList.remove("report");let s=lr==="weekly",t=lr==="solo";t||(Qn=0);let e=t?zu(Qn):void 0;e&&(Fu=e.folk),rt=Hc(lr,Qn,Fu,e);let n=rt.towns[0].folk;Lt("sheet").innerHTML=`
    <div class="row split"><span class="kicker">Skiftet \xB7 Kustlandet</span><button id="classic">\u2190 Grundspelet</button></div>
    <h1>${s?"Veckans kust":Do[Qn]}</h1>
    <p>${["Om sex minuter hamnar v\xE4gen mellan byarna under vatten. Bygg en kaj i Salthamn eller samla virke till en vall.","En generation senare kr\xE4ver saltjorden mer mat. R\xE4dda b\xE5da lagren.","Barnbarnen tar \xF6ver. En andra flod vid 9:00 bryter igenom vallen."][Qn]}</p>
    <div class="modes">${Object.entries(xm).map(([i,r])=>'<button data-mode="'+i+'" class="'+(i===lr?"on":"")+'">'+r+"</button>").join("")}</div>
    ${t?`<select id="chapter" aria-label="Kapitel">${Do.map((i,r)=>"<option "+(Qn===r?"selected ":"")+(r&&!zu(r)?"disabled":"")+' value="'+r+'">'+(r+1)+" \xB7 "+i+(r&&!zu(r)?" \xB7 l\xE5st":"")+"</option>").join("")}</select>`:""}
    <div><div class="row split"><select aria-label="Folk" id="people" ${s||e?"disabled":""}>${Tn.map((i,r)=>"<option "+(r===n?"selected":"")+">"+i.name+"</option>").join("")}</select><small>${Ad[n]}</small></div></div>
    <div class="rule"><b class="alert">Flod ${ss(rt.tideAt)}${s||Qn===2?" och 9:00":""} \xB7 10 min</b>
    <p>${lr==="duel"?"Flest po\xE4ng vinner. Bybor, mat, f\xF6rtroende och handel r\xE4knas. B\xE5da spelar samma folk.":lr==="coop"?"R\xE4dda b\xE5da byarna tillsammans p\xE5 samma dator.":"Du styr Salthamn. Datorn styr H\xF6jden."}</p>
    <small>${t||s?"V\xE4lj vad byn ska samla och bygg sedan ett skydd.":"Spelare 1 anv\xE4nder v\xE4nster panel och 1\u20139, 0, Q, W. Spelare 2 anv\xE4nder h\xF6ger panel och musen."}
    ${e?"Senast via "+bm(e.route.toLowerCase())+". R\xE4ddade lager ger 30 extra mat. F\xF6rtroendet f\xF6ljer med.":""}
    ${s?"Kust #"+rt.week+" \xB7 Lokalt rekord "+Gu()+" po\xE4ng. Skydda b\xE5da lagren.":""}</small></div>
    <button id="start" class="primary">B\xF6rja spela &nbsp; \u2192</button>${_m()}`,Lt("classic").onclick=()=>{location.search=""},document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>{lr=i.dataset.mode,hr()}),t&&(Lt("chapter").onchange=i=>{Qn=Number(i.target.value),hr()}),Lt("people").onchange=i=>{Fu=i.target.selectedIndex,hr()},Lt("start").onclick=()=>{yo=!1,_a=[],Ma=[],Sm()},Mm(),F_()}function _o(s){return s===1&&(rt.mode==="solo"||rt.mode==="weekly")}function Sm(){try{!bo&&window.AudioContext&&(bo=new AudioContext)}catch{ya=!0}bo?.resume().catch(()=>{}),rs=!0,ti=!1,Li=wa=!1,cr=0,wo=1,Hu=performance.now(),Rs=0,Lt("playing").hidden=!1,Lt("shade").hidden=Lt("caption").hidden=!0,Lt("title").textContent=(rt.mode==="solo"?Do[rt.chapter]:xm[rt.mode])+(yo?" \xB7 \xD6vning":""),rt.sec||Pn(rt,"V\xE4gen \xE4r \xF6ppen"),Lt("docks").innerHTML=xi.map((s,t)=>`<section class="glass dock">
    <div class="row split"><h3>${s} <small>${_o(t)?"Dator":t?"2 \xB7 Mus":"1 \xB7 Tangenter"}</small></h3><span class="stats" id="stat${t}"></span></div>
    <div class="status" id="state${t}"></div><small id="deal${t}"></small>
    ${_o(t)?'<div class="rule" id="plan"></div><small id="goalText"></small>':'<div class="commands">'+Fs.map((e,n)=>'<button id="c'+t+"a"+n+'">'+e+"<small></small></button>").join("")+"</div>"}
  </section>`).join(""),rt.towns.forEach((s,t)=>{_o(t)||Fs.forEach((e,n)=>{let i=Lt("c"+t+"a"+n);i.onclick=()=>Em(t,n),i.onpointerenter=()=>Vu(i.title,3200),i.onpointerleave=()=>{Rs=0,ac()}})}),Ii(),ki(554)}function Em(s,t){if(!rs||rt.end||!Lt("shade").hidden||_o(s))return;let e=Uo(rt,s,t);if(!zs(rt,s,t)){Vu(e),ki(135,0,.24);return}Vu(xi[s]+" \xB7 "+Fs[t]+" \xB7 "+vm[t]),ki(430+18*t,s?.7:-.7,.32),Ii()}function Vu(s,t=2600){ym=s,Rs=performance.now()+t,ac()}function Wu(){return rt.mode==="duel"?"H\xF6gst po\xE4ng vid matchens slut vinner.":"Minst 20 inv\xE5nare och mat i varje by. H\xE5ll leden \xF6ppen vid slutet. H\xF6gst 100 s avbrott och "+No(rt)+" f\xF6rlorade lager. Minst 4 leveranser efter floden."}function ac(){let s=Bs(rt),t=rt.log[rt.log.length-1],e=!In(rt),n=ti?"Paus \xB7 du kan fortfarande ge order":e?"Leden bruten! Bygg kajer, kanal eller h\xF6gbro.":Mo||(t&&rt.sec-t.at<8&&rt.sec>8?t.text:rt.sec<90?"Bygg en kaj eller v\xE4lj Virke f\xF6r en vall. H\xE5ll mellanslag f\xF6r vattenlinjen.":rt.sec<rt.tideAt&&rt.mode!=="duel"&&rt.towns[0].promise<2?"Fyr\xF6n erbjuder hj\xE4lp \xB7 ge ett l\xF6fte och leverera f\xF6re floden.":rt.mode==="duel"?"Po\xE4ng \xB7 "+ei(rt,0)+" mot "+ei(rt,1):rt.sec<rt.tideAt?"Skydda lagret med vall, p\xE5lhus eller flytt. H\xE5ll leden \xF6ppen efter floden.":"Efter floden \xB7 "+rt.rescued+"/4 leveranser \xB7 "+rt.broken+"/100 s avbrott \xB7 "+rt.lostStores+"/"+No(rt)+" lager f\xF6rlorade");Lt("hintline").textContent=performance.now()<Rs?ym:n,Lt("hintline").style.top=Lt("top").getBoundingClientRect().bottom+7+"px"}function Ii(){let s=Bs(rt),t=Rd(rt),e=xi.filter((n,i)=>t.shortages[i]);Mo=s&&s-rt.sec<=60?"Flod om "+(s-rt.sec)+" s \xB7 "+(t.route?"Prognos \xB7 "+t.route:"Leden bryts"):"",e.length&&(Mo+=(Mo?" \xB7 ":"")+"Matbrist inom 1 min i "+e.join(" och ")),Lt("clock").textContent=ss(rt.sec)+" / 10:00"+(ti?" \xB7 Paus":""),Lt("sea").textContent=s?(s===540?"Stormflod":"Flod")+" om "+ss(s-rt.sec):"H\xF6gvatten",Lt("traffic").textContent=(In(rt)||"Avbrott")+" \xB7 "+(rt.freight.length?rt.freight.length+" p\xE5 v\xE4g":rt.nextShipment+16<=Da?"avg\xE5ng "+ss(rt.nextShipment):"sista turen"),Lt("speed").textContent=wo+"\xD7",Lt("pause").textContent=ti?"Forts\xE4tt":"Pausa",Lt("forecast").disabled=!s,Lt("forecast").classList.toggle("on",wa||Li),Lt("forecast").title="H\xE5ll mellanslag f\xF6r att se var n\xE4sta flod n\xE5r",rt.towns.forEach((n,i)=>{let r=Ua(rt,i),a=n.promise;if(Lt("stat"+i).textContent=n.people+" bybor \xB7 "+n.food+" mat \xB7 "+n.wood+" virke",Lt("state"+i).textContent=Tn[n.folk].name+" \xB7 "+(n.work>=0?an[n.work].title+" klar om "+(n.ready-rt.sec)+" s":"Samlar \xB7 "+Fs[n.focus])+" \xB7 "+(n.lost?"Lager f\xF6rlorat":gr(n)?"Lager s\xE4kert":"Lager hotat"),Lt("deal"+i).textContent=rt.mode==="duel"?"Po\xE4ng "+ei(rt,i):"F\xF6rtroende "+n.trust+" \xB7 "+(a===2?"Avtal uppfyllt":a===3?"Brutet l\xF6fte":rt.sec<90?"Grannen h\xF6r av sig 1:30":rt.sec>=rt.tideAt?"Avtal st\xE4ngt":r.name+" \xB7 "+(a?"Lovat ":"")+r.amount+" "+r.resource+" mot "+r.reward),_o(i)){Lt("plan").textContent="H\xF6jden \xB7 "+(n.done[0]?"Kaj klar":"Bygger kaj f\xF6rst")+" \xB7 "+n.deliveries+" leveranser mottagna",Lt("goalText").textContent=Wu();return}Fs.forEach((o,l)=>{let c=Lt("c"+i+"a"+l),h=l-3,u=Uo(rt,i,l),d=i?"":wm[l].toUpperCase()+" \xB7 ";c.className=l===n.focus?"on":n.done[h]?"done":!u&&l>=10?"offer":"",c.setAttribute("aria-disabled",String(!!u)),c.title=vm[l]+(an[h]?" "+Os(n,h)+" s.":"")+(u?" "+u+".":""),c.querySelector("small").textContent=d+(l<3?["+10","+8","\xD72"][l]:an[h]?n.done[h]?"\u2713 klar":n.work===h?n.ready-rt.sec+" s":mr(n,h)+" virke":a===2?"\u2713":l===10?"Avtal":r.amount+" "+r.resource)})}),ac()}function Xu(){ti=!ti,Rs=0,Ii()}function Tm(){ti=!0,Li=!1,Ii(),Lt("shade").hidden=!1,Lt("sheet").innerHTML=`<h2>Paus</h2><p>${Wu()}</p><p>Byarna skickar mat var tjugonde sekund om det finns minst 18 mat kvar. Matbrist kostar tv\xE5 bybor per sk\xF6rd.</p>
  <small>1\u20139, 0, Q, W styr Salthamn. Musen styr valfri spelarby. P pausar. H\xE5ll mellanslag f\xF6r prognos. Zooma med hjulet och dra kartan. Dubbelklick \xE5terst\xE4ller kameran.</small>
  ${_m()}<button id="resume" class="primary">Forts\xE4tt</button><button id="exit">Avsluta till kustmenyn</button>`,Lt("resume").onclick=()=>{Lt("shade").hidden=!0,Xu()},Lt("exit").onclick=()=>{confirm("Avsluta den p\xE5g\xE5ende matchen?")&&hr()},Mm()}function Gu(){return Number(ur("best"+rt.week))||0}function Ou(s,t){let e=t.tide?46:32,n=In(t);return`<figure><svg viewBox="0 0 160 60" aria-label="${s}"><rect width="160" height="60" fill="#69945f"/>
  <rect x="${80-e}" width="${2*e}" height="60" fill="#238b98"/>
  <path d="M25 31H135" stroke="${n?"#fadd9b":"#9ed0d2"}" stroke-width="${n?5:1}" stroke-dasharray="${!n||n==="F\xE4rja"||n==="Kanal"?"7 3":"none"}"/>
  ${t.towns.map((i,r)=>'<circle cx="'+(r?135:25)+'" cy="31" r="10" fill="'+(i.lost?"#994325":"#ffeba0")+'"/>').join("")}</svg>
  <small>${s} \xB7 ${n||"Avbrott"}</small></figure>`}function O_(){rs=!1,ti=!0,Lt("playing").hidden=!0;let s=rt.winner===0&&rt.mode!=="duel",t=s&&rt.mode==="solo"&&Qn<2,e=ei(rt,0)+ei(rt,1)-rt.broken*2,n="";s&&rt.mode==="weekly"&&!yo&&(e>Gu()&&!vo("best"+rt.week,String(e))?n="Rekordet kunde inte sparas.":n="Veckans kust \xB7 "+e+" po\xE4ng \xB7 lokalt rekord "+Gu()),t&&Bu.set(Qn+1,Vc(rt)),t&&!vo("chapter"+(Qn+1),JSON.stringify(Vc(rt)))&&(n="Kunde inte spara kapitlet lokalt."),ki(s?880:147,0,1.8),Lt("shade").hidden=!1,Lt("sheet").classList.add("report"),Lt("sheet").innerHTML=`<span class="kicker">Kustkr\xF6nika \xB7 ${ss(rt.sec)} ${yo?"\xB7 \xD6vning":""}</span>
    <h1>${rt.end}</h1>
    <p>${rt.towns.map((i,r)=>xi[r]+" \xB7 "+i.people+" bybor \xB7 "+i.food+" mat \xB7 "+ei(rt,r)+" po\xE4ng").join("<br>")}</p>
    <div class="maprow">${_a.map((i,r)=>Ou(ss(i.sec),i)+(Ma[r]?Ou(ss(Ma[r].sec),Ma[r]):"")).join("")}${Ou("Slut",rt)}</div>
    <p>${rt.lostStores} f\xF6rlorade lager \xB7 ${rt.interrupted} avbrott i trafiken \xB7 ${rt.broken} s utan led \xB7 ${rt.rescued} leveranser efter floden</p>
    ${s?"":"<small>"+Wu()+"</small>"}
    <div class="log rule">${rt.log.map(i=>"<div><time>"+ss(i.at)+"</time>"+bm(i.text)+" \xB7 "+i.people+" bybor</div>").join("")}</div>
    <span class="record">${n}</span>
    <div class="row">${t?'<button class="primary" id="next">N\xE4sta kapitel</button>':""}
    ${_a.map((i,r)=>'<button id="retry'+r+'">Spela fr\xE5n '+ss(i.sec)+"</button>").join("")}
    <button id="home">Kustmeny</button></div>`,t&&(Lt("next").onclick=()=>{Qn++,hr()}),_a.forEach((i,r)=>Lt("retry"+r).onclick=()=>{rt=structuredClone(i),yo=!0,_a.length=r+1,Ma.length=r,Lt("sheet").classList.remove("report"),Sm()}),Lt("home").onclick=hr}function B_(){let s=In(rt),t=Bs(rt);Gc(rt),t&&rt.sec===t-60&&(_a.push(structuredClone(rt)),ki(732,-.56,2),ki(1098,-.52,1.5)),t&&rt.sec===t&&Ma.push(structuredClone(rt)),s&&!In(rt)?(ki(130,0,2),ki(148,0,1.5)):rt.freight.length&&rt.freight[0].sent===rt.sec&&ki(440,rt.freight[0].from?.75:-.75,.41),rt.end&&O_()}function Am(s){let t=Math.max(0,Math.min(.25,(s-Hu)/1e3));if(Hu=s,ti||(gm+=t),rs&&!ti&&(cr+=t*wo,cr>=1)){for(;cr>=1&&!rt.end;)cr--,B_();Ii()}Rs&&s>=Rs&&(Rs=0,ac());let e=Bs(rt),n=rs&&!!e&&(wa||Li||e-rt.sec<=40),i=rc?.draw(rt,gm,Math.min(cr,1),n,xo,go,!rs&&!rt.end);rt.towns.forEach((r,a)=>{let o=Lt("marker"+a);if(o.hidden=!i||!n,i&&n){let l=gr(r);o.style.left=i[a][0]+"px",o.style.top=i[a][1]+"px",o.classList.toggle("danger",!l),o.textContent=r.lost?"\xD7 F\xF6rlorat":l?"\u2713 Skyddat":"! Lager i fara"}}),requestAnimationFrame(Am)}var Lt,z_,ss,xm,vm,Bu,bm,rt,rc,lr,Qn,Fu,rs,ti,wa,Li,go,xo,ya,bo,cr,gm,wo,Hu,ym,Rs,yo,_a,Ma,wm,Mo,Rm=Ut(()=>{"use strict";_i();xr();fm();mm();document.title="Skiftet \xB7 Den sista f\xE4rjan";document.body.innerHTML=`<main id="coast"><style>${pm}</style>
<canvas id="sund" aria-label="Kusten med Salthamn till v\xE4nster och H\xF6jden till h\xF6ger"></canvas>
<section id="playing" hidden>
  <div id="marker0" class="tag"></div><div id="marker1" class="tag"></div>
  <header class="glass bar" id="top">
    <div><h3 id="title"></h3><div id="clock"></div></div>
    <div><b class="alert" id="sea"></b><div id="traffic"></div></div>
    <div class="row"><button id="forecast">Vattenlinje</button><button id="pause">Pausa</button>
    <button id="speed">1\xD7</button><button id="settings">Meny</button></div>
  </header>
  <div class="ticker" id="hintline" role="status"></div>
  <div class="docks" id="docks"></div>
</section>
<div class="veil" id="shade"><section class="sheet glass" id="sheet"></section></div>
<small class="caption" id="caption">Dra f\xF6r att flytta \xB7 hjul f\xF6r zoom \xB7 dubbelklick \xE5terst\xE4ller</small>
</main>`;Lt=s=>document.getElementById(s),z_=Lt("sund"),ss=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0"),xm={solo:"Kampanj",coop:"Samarbete",duel:"Duell",weekly:"Veckans kust"},vm=["Sk\xF6rda 10 mat och 1 virke var tionde sekund.","Sk\xF6rda 8 virke och 1 mat var tionde sekund.","Sk\xF6rda 4 mat och 3 virke. Skicka dubbel last mot 5 extra virke.",...an.map(s=>s.tip),"H\xE5ll l\xF6ftet f\xF6re floden f\xF6r l\xE4gre priser. Ett brutet l\xF6fte h\xF6jer priserna.","L\xE4mna varan till grannen nu. F\xF6rtroendet \xF6kar med 30."];Bu=new Map;bm=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),rt=Hc("solo"),lr="solo",Qn=0,Fu=0,rs=!1,ti=!1,wa=!1,Li=!1,go=ur("calm")===null?matchMedia("(prefers-reduced-motion: reduce)").matches:ur("calm")==="1",xo=ur("quality")===null?1:Math.min(2,Math.max(0,Number(ur("quality"))||0)),ya=ur("mute")==="1",cr=0,gm=0,wo=1,Hu=performance.now(),ym="",Rs=0,yo=!1,_a=[],Ma=[];wm="1234567890qw";Mo="";Lt("pause").onclick=Xu;Lt("speed").onclick=()=>{wo={1:3,3:10,10:30,30:1}[wo],Ii()};Lt("forecast").onclick=()=>{wa=!wa,Ii()};Lt("settings").onclick=Tm;window.addEventListener("keydown",s=>{if(!rs||rt.end||s.ctrlKey||s.altKey||s.metaKey)return;if(s.key==="Escape"){s.repeat||(Lt("shade").hidden?Tm():Lt("resume")?.click());return}if(!Lt("shade").hidden)return;if(s.code==="Space"){s.preventDefault(),Li||(Li=!0,Ii());return}if(s.repeat)return;s.key.toLowerCase()==="p"&&Xu();let t=wm.indexOf(s.key.toLowerCase());t>=0&&Em(0,t)});window.addEventListener("keyup",s=>{s.code==="Space"&&Li&&(Li=!1,Ii())});document.addEventListener("visibilitychange",()=>{document.hidden&&rs&&!rt.end&&(ti=!0,Li=!1,Ii())});hr();requestAnimationFrame(Am)});var oc,qu=Ut(()=>{oc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Vn,V_,ju,G_,Cs,Sa=Ut(()=>{Se();Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V_=new aa(-1,1,1,-1,0,1),ju=class extends oe{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},G_=new ju,Cs=class{constructor(t){this._mesh=new zt(G_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,V_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ea,Yu=Ut(()=>{Se();Sa();Ea=class extends Vn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var So,lc,$u=Ut(()=>{Sa();So=class extends Vn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},lc=class extends Vn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var cc,Cm=Ut(()=>{Se();qu();Yu();$u();$u();cc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ea(oc),this.copyPass.material.blending=Ei,this.clock=new pa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}So!==void 0&&(a instanceof So?n=!0:a instanceof lc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var hc,Pm=Ut(()=>{Se();Sa();hc=class extends Vn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new at}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}});var km,Lm=Ut(()=>{Se();km={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Ta,Im=Ut(()=>{Se();Sa();qu();Lm();Ta=class s extends Vn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new at(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ke(r,a,{type:un});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ke(r,a,{type:un});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=km;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ge({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=oc;this.copyUniforms=Jn.clone(h.uniforms),this.blendMaterial=new ge({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new at,this.oldClearAlpha=1,this.basic=new be,this.fsQuad=new Cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ge({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ta.BlurDirectionX=new Rt(1,0);Ta.BlurDirectionY=new Rt(0,1)});var Dm,Um=Ut(()=>{Dm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var uc,Nm=Ut(()=>{Se();Sa();Um();uc=class extends Vn{constructor(){super();let t=Dm;this.uniforms=Jn.clone(t.uniforms),this.material=new Kl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Su?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Au&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function W_(s,t){if(t instanceof Map)return{entriesMap:[...t]};if(ArrayBuffer.isView(t)){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n="";for(let i=0;i<e.length;i+=8192)n+=String.fromCharCode(...e.subarray(i,i+8192));return{vector:t.constructor.name,data:btoa(n)}}return t}function X_(s,t){if(t?.entriesMap)return new Map(t.entriesMap);if(t?.vector&&Object.prototype.hasOwnProperty.call(zm,t.vector)){let e=zm[t.vector];return new e(Uint8Array.from(atob(t.data),n=>n.charCodeAt(0)).buffer)}return t}function Di(s,t=[]){return Object.fromEntries(Object.entries(s).filter(([e])=>e!=="sim"&&!t.includes(e)))}function Om(s){return JSON.stringify({v:Eo,n:s.grid.n,hash:s.hash(),core:Di(s,Fm),blocked:s.grid.blocked,water:s.grid.water,harbor:Di(s.harbor),eco:Di(s.eco,["events"]),combat:Di(s.combat),fog:Di(s.fog,["offs"]),research:Di(s.research),villages:Di(s.villages),skifte:Di(s.skifte,["base","water","changed"]),ais:s.ais.map(t=>Di(t))},W_)}function as(s,t,e=[]){for(let n of Object.keys(Di(s,e))){if(!Object.prototype.hasOwnProperty.call(t,n))throw new Error("Sparfilen saknar "+n);Reflect.set(s,n,t[n])}}function Bm(s,t){let e=JSON.parse(t,X_);if(e.v!==Eo||s.n!==e.n||e.blocked?.length!==s.n**2||!Number.isSafeInteger(e.core.cap)||e.core.cap<1||e.core.cap>1e6||e.core.count>e.core.cap||!Array.isArray(e.ais))throw new Error("Ogiltig sparfil");let n=new Cr(s,e.core.cap);as(n,e.core,Fm),n.grid.blocked=e.blocked,n.grid.water=e.water,e.harbor&&as(n.harbor,e.harbor),as(n.eco,e.eco,["events"]),as(n.combat,e.combat),as(n.fog,e.fog,["offs"]),as(n.research,e.research),as(n.villages,e.villages),as(n.skifte,e.skifte,["base","water","changed"]),n.skifte.restoreWater();for(let i of e.ais){let r=new Vi(n,i.team,i.cfg);as(r,i),n.ais.push(r)}if(n.invalidateFlows(),n.hash()!==e.hash)throw new Error("Sparfilens tillst\xE5nd st\xE4mmer inte");return e.harbor||n.harbor.setup(),n}var Eo,zm,Fm,Hm=Ut(()=>{"use strict";ds();Ga();Eo=5,zm={Uint8Array,Int8Array,Uint16Array,Int32Array};Fm=["harbor","eco","combat","grid","fog","research","ais","skifte","villages","log","head","next","near","flows","flowOrder","stats"]});var Ku=Ut(()=>{"use strict";ds();eh();Ga();Yn();_i();Be();Tr();$o();Qc();Wa();Zc();Hm();xr();Sr()});var Zu,He,To=Ut(()=>{"use strict";Zu=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null;this.musicOn=!0;this.mood=0;this.mTimer=null;this.mStep=0;this.mGain=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}setMusic(t){this.musicOn=t,this.mGain&&(this.mGain.gain.value=t?.55:0)}setMood(t){this.mood=t}startMusic(){if(!this.ctx||this.mTimer!==null)return;let t=this.ctx;this.mGain=t.createGain(),this.mGain.gain.value=this.musicOn?.55:0,this.mGain.connect(this.master);let e=[0,3,5,7,10,12,7,5],n=[0,1,5,6,7,3,1,0],i=[0,-2,3,1,-5,0,-2,-5],r=(o,l,c,h,u=0)=>{let d=t.currentTime+u,p=t.createOscillator(),f=t.createGain();p.type=c,p.frequency.value=o,this.env(f,d,.35,l,h),p.connect(f),f.connect(this.mGain),p.start(d),p.stop(d+l+.5)},a=()=>{if(!this.ctx||!this.musicOn||this.muted)return;let o=this.mood,l=o===2?i:o===1?n:e,c=o===2?98:o===1?110:123.47,h=this.mStep++,u=l[(h*3+(h>>2))%l.length],d=c*Math.pow(2,(u+(o===0&&h%8===7,12))/12);r(d,o===1?1.4:2.6,o===2?"sawtooth":"triangle",o===2?.05:.08),h%4===0&&(r(c/2,7,"sine",.16),r(c*.75,7,"sine",.07,.1)),o===1&&h%2===0&&this.tone(c,c*.9,.18,"square",.03)};a(),this.mTimer=window.setInterval(a,1900)}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},He=new Zu});function Vm(s){dn.uHeight.value=s;let t=new Re(Sn*1.6,Sn*1.6,1,1);t.rotateX(-Math.PI/2);let e=new ge({uniforms:dn,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight, uMirror;
      uniform mat4 uProjection;
      uniform float uRain, uReflect;
      ${va}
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
        g *= 1.0+uRain*0.68;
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
        if(uReflect>.5){
          vec4 uvw=uProjection*vec4(vWP.x,-vWP.z,0.,1.);
          vec2 uvR=uvw.xy/uvw.w+g*vec2(.023,.055);
          vec3 mirror=texture2D(uMirror,clamp(uvR,.001,.999)).rgb;
          col=mix(col,mirror,clamp(.19+fres*.28,.19,.4));
        }
        col*=1.-uRain*.18;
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
      }`});e.toneMapped=!0;let n=new zt(t,e);return n.position.y=0,n.renderOrder=2,n}function Gm(s,t,e){let n=!!e.extensions.get("EXT_color_buffer_float"),i=new or(new Re(Sn*1.6,Sn*1.6),{textureWidth:640,textureHeight:448,multisample:0});i.rotation.x=-Math.PI/2,i.renderOrder=-50;let r=i.material;r.colorWrite=!1,r.depthWrite=!1,dn.uProjection.value=r.uniforms.textureMatrix.value,dn.uMirror.value=i.getRenderTarget().texture;let a=i.onBeforeRender;return i.onBeforeRender=function(...o){t.visible=!1;try{a.apply(i,o)}finally{t.visible=!0}},s.add(i),o=>{i.visible=n&&o,i.position.y=t.position.y,dn.uReflect.value=Number(i.visible)}}var dn,dc=Ut(()=>{"use strict";Se();Nu();Be();Ts();Ri();nc();dn={uRain:{value:0},uReflect:{value:0},uMirror:{value:null},uProjection:{value:new jt},uTime:ce.time,uSun:ce.sunDir,uShallow:{value:new at(he.waterShallow)},uDeep:{value:new at(he.waterDeep)},uFoam:{value:new at(he.foam)},uSkyH:{value:new at(12572904)},uSkyZ:{value:new at(4884168)},uSunCol:{value:new at(16773328)},uFogCol:{value:new at(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:Sn},uLight:{value:1},uSea:{value:0}}});function q_(s){let t=new Ie;for(let e=0;e<20;e++)if(t.beam(-5+e*.48,-.22,0,.457,.22,2.1,e%2?12089154:15119986),e%4===0)for(let n of[-1,1])t.beam(-5+e*.48,-6,n,.22,6.42,.22);for(let e=0;e<4;e++)t.beam(-3.3+e%2*.75,0,e<2?.48:-.32,.68,.62,.7,e%2?Hn:10310696);return t.beam(-4,-.14,-1,.12,3.8,.12),t.beam(-3.38,2.87,-1,1.22,.74,.07,s),t.beam(-3.38,3.15,-.95,1.22,.12,.04,Pi),t.mesh()}function j_(){let s=new Ie;for(let t=0;t<15;t++)s.beam(0,-.29,-3.15+t*.45,3,.29,.43,t%2?10709310:14856040);for(let t of[-1.5,1.5]){for(let e of[-3,-1,1,3])s.beam(t,-6,e,.19,6.76,.19);s.beam(t,.63,0,.14,.15,6.33,Hn)}return s.mesh()}function Wm(s){let t=new Cn,e=s?11553061:2459529,n=q_(e),i=ic(),r=ba(e),a=ba(Hn),o=j_(),l=new Ie,c=new Ie,h=new Ie;for(let b=0;b<11;b++)l.beam(1.7,-3,b*.42,.63,6.14,.4,b%2?11179380:14271128);for(let b of[-1,1])for(let E of[-.9,.9])c.beam(b,-6,E,.22,6.12,.22),h.beam(b,0,E,.14,3.5,.14);for(let b=0;b<5;b++)h.beam(0,.35+b*.55,.95,2.2,.15,.13,Hn);let u=l.mesh(),d=c.mesh(),p=h.mesh(),f=new zt(new Zn(1.6,1.76,48),new be({color:16770723,transparent:!0,opacity:.93,depthWrite:!1,side:hn}));f.rotation.x=-Math.PI/2;let x=sc(),m=new zt(et(.74,.74,1.23,10),new be({color:16773047})),g=new Cn;g.add(x,m),m.position.y=8.5,g.scale.setScalar(.68);let y=new ar(16764006,0,13);g.add(y),y.position.set(.9,9,0);let v=new zt(new Zn(.87,1,36),new be({color:14024701,transparent:!0,opacity:.65,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.scale.set(2,.92,1),t.add(n,i,r,a,o,u,d,p,f,g,v),{group:t,pier:n,home:i,ship:r,fish:a,span:o,levee:u,stilts:d,work:p,ring:f,island:g,lamp:m,beacon:y,wake:v}}function Xm(s,t,e,n){let i=[Wm(0),Wm(1)];i.forEach(u=>s.add(u.group));let r=ni(89),a=new Float32Array(1500*6);for(let u=0;u<a.length;u+=6){let d=r()*88-44,p=r()*48,f=r()*70-35;a.set([d,p,f,d+.22,p-.95,f],u)}let o=new oe;o.setAttribute("position",new me(a,3));let l=new ir(o,new is({color:14284031,transparent:!0,opacity:.34,depthWrite:!1}));l.frustumCulled=!1,s.add(l);let c=new Set;function h(u){let d=e.geometry.attributes.position,p=(g,y)=>Math.abs(y-u.z)<1.53&&g>u.x-14&&g<u.x+9.5;for(let g=0;g<d.count;g++)p(d.getX(g),d.getZ(g))&&d.setY(g,-4.2);d.needsUpdate=!0,e.geometry.computeVertexNormals();let f=dn.uHeight.value,x=f.image.data,m=f.image.width;for(let g=0;g<m;g++){let y=(g/(m-1)-.5)*Sn;if(!(Math.abs(y-u.z)>2))for(let v=0;v<m;v++)p((v/(m-1)-.5)*Sn,y)&&(x[g*m+v]=tc.toHalfFloat(-4.2))}f.needsUpdate=!0}return(u,d,p)=>{let f=t.sim,x=f.skifte,m=p?0:ce.time.value,g=x.revealed(0)&&x.pending.variant!==1,v=(g?x.pending.at-f.tick:9999)<=300||x.lastDone>=0&&f.tick-x.lastDone<500&&x.variants[x.stage-1]!==1;ce.cloudAmount.value=v?1:g?.77:.5,dn.uRain.value=v?1:0,l.visible=v&&!d&&!p,l.position.set(n.position.x*.47+t.rc.target.x*.53,-(m*17%18),n.position.z*.47+t.rc.target.z*.53),i.forEach((b,E)=>{let M=f.harbor.ports[E];if(!M||!t.started){b.group.visible=!1;return}if(M.done[4]&&!c.has(E)&&(h(M),c.add(E)),b.group.visible=E===0||f.fog.at(0,M.x+3,M.z)===2,!b.group.visible)return;b.group.position.set(M.x,0,M.z);let A=Math.max(2.4,u+.55);b.ring.visible=!E&&!M.done[0],b.ring.position.set(1,Math.max(1.55,u+.15),0),b.pier.visible=M.done[0],b.pier.position.set(0,A,-2.5),b.span.visible=M.done[3],b.span.position.set(6,Math.max(3,u+.45),0),b.levee.visible=M.done[2],b.levee.position.z=1.5,b.home.visible=b.stilts.visible=M.done[0];let D=M.work<0?0:1-(M.ready-f.tick)/(20*Mr(f,E,M.work)),T=3.45+(M.done[6]?1:M.work===6?D:0)*5;b.home.position.set(T,Math.max(M.done[5]?3.3:A,At(M.x+T,M.z+3.45)+.18),3.45),b.stilts.position.copy(b.home.position),b.work.visible=M.work>=0,b.work.position.set(M.work===3?6:M.work===4?8:1,A,M.work===0?-2.5:0),b.work.scale.y=.18+.86*D,b.island.position.set(-13,Math.max(-.55,u-.4),-2),b.lamp.material.color.setHex(g?16755497:16773051),b.beacon.intensity=g?66+Math.sin(m*5)*37:9;let U=Gs(M,x.sea);b.ship.visible=M.done[0]&&!!M.cargo;let B=M.travel?M.journey/M.travel:0,Q=M.done[4]?3.6:-3;b.ship.position.set(Q-(Q+10.8)*Math.sin(B*Math.PI),u+.23+Math.sin(m*2)*.055,0),b.ship.rotation.y=B<.5?Math.PI:0,b.ship.rotation.z=Math.sin(m*2)*.043,b.fish.visible=M.done[1],b.fish.scale.setScalar(.78),b.fish.position.set(-6.9+Math.sin(m*.31),u+.2,4.7+Math.sin(m*.43)*.74),b.wake.visible=b.ship.visible&&!U&&!p&&!d,b.wake.position.set(b.ship.position.x+(B<.5?.6:-.6),u+.09,0),b.wake.material.opacity=.4+Math.sin(m*4)*.17})}}var qm=Ut(()=>{"use strict";Se();Uu();As();Ri();dc();Be();Hs();Sr()});function jm(s){let t=u=>document.getElementById(u),e=t("harborPanel"),n=t("harborToggle");e.innerHTML=`
 <div class="phRow"><span class="phLabel">V\xE4stkusten</span><button id="leavePort" aria-label="St\xE4ng hamn">\xD7</button></div>
 <div class="phRow"><h2>Salthamn</h2><button id="seePort">Visa kaj</button><button id="seeBase">Till basen</button></div>
 <div class="phInfo"><b id="phState"></b><div id="phShipment"></div><progress id="phProgress" max="1" value="0"></progress><small id="phStats"></small></div>
 <div class="phLabel">Bygg vid kusten</div>
 <div class="phGrid" id="phBuild"></div>
 <div id="phPartner"></div>
 <div class="phGrid" id="phTrade"></div>
 <div class="phGrid" id="phOrders"></div>
 <p id="phHelp" aria-live="polite"></p>
 <div class="phRow"><small id="phDefense">Tv\xE5 fler soldater \xE4n motst\xE5ndaren inom tio rutor stoppar trafiken i deras hamn.</small><button id="seeRival">Fiendens hamn</button></div>`;let i=t("phHelp"),r=t("phProgress"),a=-1,o=-1,l=jc.map((u,d)=>{let p=document.createElement("button");return p.innerHTML=u+"<small></small>",p.onclick=()=>{let f=s.sim,x=f.harbor.reason(0,d);if(x){i.textContent=x+". "+Yc[d];return}!s.started||s.paused||f.winner>=0||(f.command({type:"harbor",ids:[],kind:d}),He.click())},p.onpointerenter=p.onfocus=()=>{a=d,o=-1},p.onpointerleave=p.onblur=()=>{a=-1,o=-1},t(d<7?"phBuild":d<9?"phTrade":"phOrders").append(p),p});function c(u){let d=s.sim.harbor.ports[u];d&&s.rc.focus(d.x+1,d.z+1,-.77,42)}t("seePort").onclick=()=>c(0),t("seeRival").onclick=()=>c(1),t("seeBase").onclick=()=>{let u=s.sim.eco.startSites[0];u&&s.rc.focus(u.x,u.z,0,52)},t("leavePort").onclick=()=>e.hidden=!0,n.onclick=()=>{e.hidden=!e.hidden,e.hidden||(t("tracks").hidden=!0,t("skpop").style.display=t("panel").style.display="none",o=-1)},t("gear").addEventListener("click",()=>e.hidden=!0),t("skbtn").addEventListener("click",()=>e.hidden=!0),window.addEventListener("keydown",u=>{!s.started||s.paused||s.sim.winner>=0||u.altKey||u.ctrlKey||u.metaKey||u.repeat||u.code==="KeyJ"&&n.click()});let h=-1;return()=>{let u=s.sim,d=u.harbor.ports[0];if(n.hidden=!s.started||!d||u.winner>=0,n.hidden){e.hidden=!0;return}if(h!==u.tick){h=u.tick;let y=Gs(d,u.skifte.sea);n.textContent=d.blocked?"Blockad!":d.done[0]&&y&&d.work!==6?"Hamn !":d.work>=0?"Hamn \xB7 "+Math.ceil((d.ready-u.tick)/20)+" s":"Hamn",n.classList.toggle("phDanger",d.done[0]&&!!y&&d.work!==6)}if(e.hidden||o===u.tick)return;o=u.tick;let p=Gs(d,u.skifte.sea),f=d.work>=0,x=u.skifte.revealed(0)?u.skifte.pending.variant:-1,m=x===0?wr(d,u.skifte.sea+1.5)?"H\xF6gvatten p\xE5 v\xE4g \xB7 lagret \xE4r skyddat":"H\xF6gvatten p\xE5 v\xE4g \xB7 skydda lagret":x===1&&!d.done[4]&&u.skifte.sea<1.2?"L\xE5gvatten p\xE5 v\xE4g \xB7 gr\xE4v kanal":"",g=Math.max(0,Math.ceil((d.ready-u.tick)/20));t("phState").textContent=f?an[d.work].title+" \xB7 "+g+" s kvar":p||"Farleden \xF6ppen",t("phShipment").textContent=d.work===0?"Kajbygget p\xE5g\xE5r. Varje tur kostar 10 mat.":d.done[0]?d.cargo?d.amount+(d.cargo===1?" virke":" malm")+(p?" \xB7 v\xE4ntar":" om "+Math.ceil((d.travel-d.journey)/20)+" s"):d.order?u.eco.res[0]<10?"10 mat beh\xF6vs f\xF6r n\xE4sta tur":"F\xF6rbereder n\xE4sta tur":"Handeln \xE4r pausad":"Bygg kajen f\xF6r att \xF6ppna leden till Fyr\xF6n.",r.value=f?1-(d.ready-u.tick)/(20*Mr(u,0,d.work)):d.cargo?d.journey/d.travel:0,t("phStats").textContent=d.deliveries+(d.deliveries===1?" last \xB7 ":" laster \xB7 ")+d.fish+" mat fr\xE5n fiske \xB7 "+Math.floor(d.blockadeTicks/20)+" s blockad",t("phPartner").textContent=$c[0]+" \xB7 F\xF6rtroende "+d.trust+" \xB7 "+["Erbjud 60 mat","Hj\xE4lp inom "+Math.max(0,Math.ceil((d.deadline-u.tick)/20))+" s","L\xF6ftet uppfyllt","Brutet l\xF6fte"][d.pledge],l.forEach((y,v)=>{let b=u.harbor.reason(0,v);y.classList.toggle("phDone",!!d.done[v]),y.classList.toggle("phActive",v>=9&&d.order===(v===11?0:v-8)),y.setAttribute("aria-disabled",String(!!b)),y.title=(b?b+". ":"")+Yc[v],y.querySelector("small").textContent=v<7?d.done[v]?"\u2713 Klar":d.work===v?g+" s":_r(u,0,v)+" virke \xB7 "+Mr(u,0,v)+" s":v===7?"90 s":v===8?"60 mat":v===11?"Fiske kvar":"+ "+Kc(d,v-8)+" / tur"}),i.textContent=a>=0?l[a].title:m||(d.last&&u.tick-d.lastTick<180?d.last:"Varje tur kostar 10 mat. V\xE4lj virke eller malm f\xF6r n\xE4sta last.")}}var Ym=Ut(()=>{"use strict";Sr();xr();To()});var Ui,fc,zS,Y_,Aa,pc,$m=Ut(()=>{"use strict";Se();Ri();dc();nc();Hs();Ui=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),fc=[Ui(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),Ui(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),Ui(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),Ui(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),Ui(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),Ui(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),Ui(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),Ui(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),Ui(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),Ui(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],zS=new at,Y_=new at,Aa=(s,t,e,n)=>s.setHex(t).lerp(Y_.setHex(e),n),pc=class{constructor(t){this.sun=new fa(16777215,3);this.hemi=new da(16777215,5592388,1);this.fog=new oa(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new L;this.exposure=1.05;this.uni={uZen:{value:new at},uHor:{value:new at},uSunDir:ce.sunDir,uSunCol:{value:new at},uTime:ce.time,uCloud:ce.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new oo(900,48,24),n=new ge({uniforms:this.uni,side:vn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${va}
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
        }`});this.sky=new zt(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<fc.length-2&&e>fc[n+1].h;)n++;let i=fc[n],r=fc[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let f=(e-5.5)/14;o=4+Math.sin(f*Math.PI)*56,l=Dn(-100,100,f)}else{let x=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(x*Math.PI)*40,l=Dn(80,-80,x)}let c=sn.degToRad(o),h=sn.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),ce.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;Aa(this.sun.color,i.sun,r.sun,a),this.sun.intensity=Dn(i.sunI,r.sunI,a),Aa(this.hemi.color,i.sky,r.sky,a),Aa(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=Dn(i.hemiI,r.hemiI,a)*.95,Aa(this.uni.uZen.value,i.zen,r.zen,a),Aa(this.uni.uHor.value,i.hor,r.hor,a),Aa(this.fog.color,i.fog,r.fog,a),this.fog.density=Dn(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=Dn(i.expo,r.expo,a),ce.cloudAmount.value=Dn(i.cloud,r.cloud,a);let d=u?0:1,p=e<12?1-sn.smoothstep(e,5.6,7.4):sn.smoothstep(e,18.2,20.2);this.glow=Math.max(d,p),this.uni.uNight.value=this.glow,dn.uSkyH.value.copy(this.uni.uHor.value),dn.uSkyZ.value.copy(this.uni.uZen.value),dn.uSunCol.value.copy(this.sun.color),dn.uFogCol.value.copy(this.fog.color),dn.uFogDen.value=this.fog.density,dn.uLight.value=sn.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}}});function $_(){let s=new Yt;s.add(et(.12,.2,.9,6),R(),5913894,{grad:[0,.9,.6,1]});let n=he.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(Gt(1,1),R(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(pe(.2,.9,6),R(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function K_(){let s=new Yt,t=7231032;return s.add(et(.2,.3,1.2,6),R(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(et(.12,.2,1.4,6),R(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(et(.1,.17,1.1,5),R(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(Gt(1,1),R(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function Z_(){let s=new Yt,t=6965806;return s.add(et(.18,.3,3.6,7),R(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(et(.1,.15,1.3,5),R(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(Gt(1,1),R(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function J_(){let s=new Yt;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(Gt(1,1),R(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function Q_(s){let t=new Yt,e=ni(s),n=Gt(1,1);return t.add(n,R(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function tM(){let s=new Yt;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new oe,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new me(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,R(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function Zm(s,t,e,n,i={}){let r=new we({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Ci(r,e,n);let a=new Ce(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=am(e,n)),a.frustumCulled=!1,a}function Jm(s,t){let e=new Cn;e.name="props";let n=new fe,i=new at,r=Er(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(F,G,w,I,z,H=0)=>{let j=Zm(F,G.length,I,z);return G.forEach((q,O)=>{let tt=At(q.x,q.z)+H-.05;n.position.set(q.x,tt,q.z),n.rotation.set(0,q.rot,0),n.scale.set(q.s*(.9+q.tint*.2),q.s*(.9+(1-q.tint)*.25),q.s*(.9+q.tint*.2)),n.updateMatrix(),j.setMatrixAt(O,n.matrix),i.setHex(Km(w)).multiplyScalar(.86+q.tint*.3),j.setColorAt(O,i),eM.push({x:q.x,z:q.z,r:1.2*q.s})}),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),e.add(j),j},p=d($_(),a,[16777215],5.3,.22),f=d(K_(),o,he.treeOlive,3.6,.16),x=d(Z_(),l,he.treePine,6.2,.2),m=d(J_(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),g={cyp:p,oli:f,pin:x,bus:m},y=new jt().makeScale(0,0,0),v=(F,G)=>{let w=g[F];w&&(w.setMatrixAt(G,y),w.instanceMatrix.needsUpdate=!0)},b=[he.rock,he.rockDark,11708820,9077880];for(let F=0;F<3;F++){let G=h.filter((I,z)=>z%3===F),w=Zm(Q_(11+F*7),G.length,1,0,{roughness:.96});G.forEach((I,z)=>{n.position.set(I.x,At(I.x,I.z)-I.s*.12,I.z),n.rotation.set(kn(-.1,.1),I.rot,kn(-.1,.1)),n.scale.set(I.s,I.s*kn(.7,1.1),I.s*kn(.85,1.2)),n.updateMatrix(),w.setMatrixAt(z,n.matrix),i.setHex(Km(b)).multiplyScalar(kn(.85,1.12)),w.setColorAt(z,i)}),w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),e.add(w)}let E=tM(),M=new we({vertexColors:!0,roughness:1});Ci(M,1,.5);let A=new Ce(E,M,t);A.receiveShadow=!1,A.castShadow=!1,A.frustumCulled=!1;let D=0;for(let F=0;F<t*5&&D<t;F++){let G=kn(-72,72),w=kn(-72,72),I=At(G,w);if(I<1.05||br(G,w,0)||Un(G,w,0)||jn(G,w)>.7||cs(G,w)>.3&&mc()<.9)continue;let z=wn.fbm(G*.09+2,w*.09-5,2)*.5+.5;if(mc()>z*1.3)continue;let H=kn(.32,.7)*(.7+z*.6);n.position.set(G,I-.02,w),n.rotation.set(0,kn(0,6.28),0),n.scale.set(H*1.3,H,H*1.3),n.updateMatrix(),A.setMatrixAt(D,n.matrix);let j=le(.42,.72,wn.fbm(G*.045+30,w*.045-10,3)*.5+.5);i.setHex(he.grassLush).lerp(new at(he.grassDry),j).multiplyScalar(kn(.85,1.25)),A.setColorAt(D,i),D++}A.count=D,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),e.add(A);let _=new Yt;_.add(new Es(.07,0),R(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),_.add(et(.012,.012,.28,3),R(),5799994);let T=new we({vertexColors:!0,roughness:.7});Ci(T,.36,.5);let U=1800,B=new Ce(_.build(),T,U);B.frustumCulled=!1;let Q=[15979322,16249832,11561680,15231578,15769648],k=0;for(let F=0;F<U*6&&k<U;F++){let G=kn(-Ye,Ye),w=kn(-Ye,Ye),I=At(G,w);if(I<1.2||I>7||br(G,w,0)||Un(G,w)||cs(G,w)>.2||jn(G,w)>.6)continue;let z=wn.fbm(G*.15+5,w*.15-8,2);if(z<.12)continue;n.position.set(G,I-.02,w),n.rotation.set(0,kn(0,6),0);let H=kn(.8,1.5);n.scale.set(H,H,H),n.updateMatrix(),B.setMatrixAt(k,n.matrix),i.setHex(Q[Math.floor(z*40)%Q.length]),B.setColorAt(k,i),k++}return B.count=k,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),e.add(B),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function Qm(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new $l(t),r=new Re(2,2);r.rotateX(-Math.PI/2);let a=new be({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Ce(r,a,s.length),l=new fe;return s.forEach((c,h)=>{l.position.set(c.x,At(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var mc,kn,Km,eM,t0=Ut(()=>{"use strict";Se();As();Be();Tr();Ts();mc=ni(77),kn=(s,t)=>s+(t-s)*mc(),Km=s=>s[Math.floor(mc()*s.length)];eM=[]});function n0(s,t){Ju.A.setHex(s),Ju.B.setHex(t)}function di(s){let t=new we({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=ce.time,e.uniforms.uTeam={value:Ju[s]},e.uniforms.uNight=td.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}function Ps(s,t,e,n,i,r,a=0){s.add(it(i+.3,r+.18,.16),R(t,e,n,1,1,1,0,a,0),vt.timberDark),s.add(it(i,r,.2),R(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function Ni(s,t,e,n,i,r,a=0){s.add(it(i+.14,r+.14,.1),R(t,e-.07,n,1,1,1,0,a,0),vt.timberDark),s.add(it(i,r,.14),R(t,e,n+.01,1,1,1,0,a,0),14263882,xc)}function dr(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(et(.09,.09,a,6),R(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),vt.timber,{grad:[0,a,.6,1]})}}function Qu(s,t,e,n,i,r=.35){s.add(it(t+.3,r,.28),R(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(it(t+.3,r,.28),R(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(it(.28,r,e),R(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(it(.28,r,e),R(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function e0(s,t,e,n,i){s.add(it(.9*i,.25*i,.4*i),R(t,e,n),vt.stone,{grad:[0,.25*i,.8,1.1]}),s.add(pe(.16*i,1*i,6),R(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),vt.stone,{grad:[0,1*i,.85,1.2]}),s.add(pe(.16*i,1*i,6),R(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),vt.stone,{grad:[0,1*i,.85,1.2]})}function sM(s,t,e,n,i){s.add(et(.34,.34,.2,8),R(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(et(.42,.28,i,10),R(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(et(.5,.42,.28,10),R(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(it(1.1,.22,1.1),R(t,e+.48+i,n),vt.stone,{grad:[0,.22,.85,1.1]})}function Ao(s,t,e,n,i,r,a=0){s.add(et(.07,.09,i,6),R(t,e,n,1,1,1,0,a,0),vt.timberDark,{grad:[0,i,.6,1]}),s.add(Gt(.16,0),R(t,e+i+.1,n),vt.bronze);let o=new Re(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function vc(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let p=u*(r/2)*(1-d/l),f=u*(r/2)*(1-(d+1)/l),x=h(p),m=h(f),g=new oe,y=u>0?[-i/2,x,p,i/2,x,p,i/2,m,f,-i/2,x,p,i/2,m,f,-i/2,m,f]:[-i/2,x,p,i/2,m,f,i/2,x,p,-i/2,x,p,-i/2,m,f,i/2,m,f];g.setAttribute("position",new Zt(y,3)),s.add(g,R(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new oe,p=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new Zt(p,3)),s.add(d,R(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function rM(s){let t=new Yt,e=vt.wall;t.add(it(13,.7,10),R(0,-.5,0),vt.stone,{grad:[-.5,.2,.7,1.05]}),t.add(it(12,.4,9),R(0,.2,0),vt.stone,{grad:[.2,.6,.85,1.1]}),t.add(it(5.2,.2,1.1),R(0,0,5.4),vt.stone,{grad:[0,.2,.8,1]}),t.add(it(5,.2,.8),R(0,.2,4.95),vt.stone,{grad:[0,.2,.9,1.1]}),t.add(it(8.4,.5,6.2),R(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(it(8,3,5.8),R(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(it(8.1,.45,5.9),R(0,3.15,-.4),8947848,{...os}),dr(t,8,3.55,2.55,14,0,.7),dr(t,8,3.55,-3.35,14,0,.7),t.add(it(8.6,.25,6.4),R(0,4,-.4),vt.timber,{grad:[4,4.25,.7,1]}),Qu(t,8.4,6.2,4.25,e,.5),t.add(it(4.6,2.1,3.8),R(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(it(4.7,.3,3.9),R(.3,6.35,-1.2,1,1,1),vt.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;vc(t,a,l,o,n,i,r,vt.roofClay,8),t.add(et(.12,.12,n+.8,6),R(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),vt.timber),e0(t,a-2.7,l+r-.1,o,1.1),e0(t,a+2.7,l+r-.1,o,1.1),t.add(et(.45,.55,.8,8),R(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(it(7.4,.2,2.6),R(0,.6,3.25),vt.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])sM(t,c,.8,3.7,2.35);t.add(it(7.6,.35,2.4),R(0,4.1,3.2),vt.timber,{grad:[4.1,4.45,.7,1]}),t.add(it(7.7,.5,.3),R(0,4.4,4.45),8947848,{...os}),t.add(it(7.6,.18,2.5),R(0,4.45,3.2),vt.roofClay,{grad:[4.45,4.65,.8,1.1]}),Ps(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])Ni(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])Ni(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(it(3.2,2.3,4.4),R(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(it(3.4,.22,4.6),R(c*5.6,2.9,-.8),vt.timber,{grad:[2.9,3.12,.7,1]}),Qu(t,3.2,4.4,3.12,e,.38),dr(t,3.2,2.7,1.45,5,0,.5),Ni(t,c*5.6,1.6,1.42,.5,.7);Ao(t,-5.9,.5,4.6,6.2,2.2),Ao(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(et(.22,.36,.7,8),R(c,.2,5.9),vt.bronze,{grad:[0,.7,.7,1.2]}),t.add(Gt(.2,0),R(c,1,5.9),16747050,{...xc});return t.build()}function Ro(s,t){let e=new Yt,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=iM(n(4)),l=(s-1)%5;if(e.add(it(i+.3,.55,r+.3),R(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(et(c,c+.08,a+.3,12),R(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(pe(c+.55,2.1,12),R(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(et(.1,.1,.5,5),R(0,.3+a+2,0),vt.timberDark),Ps(e,0,.3,c+.02,.85,1.55),Ni(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(it(c,u,h),R(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(it(c+.2,.2,h+.2),R(0,.3+u,0),vt.timber,{grad:[0,.2,.7,1]}),Qu(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(it(c+.25,.14,h+.25),R(0,.3+u,0),vt.timber),vc(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(it(.4,1.2,.4),R(c*.28,.3+u+.6,-h*.15),vt.stone)}dr(e,c,u-.05,h/2,5,0,.45),dr(e,c,u-.05,-h/2,5,0,.45),Ps(e,-c*.18,.3,h/2+.02,.85,1.55),Ni(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&Ni(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&Ni(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(it(.5,.2,.5),R(-c*.18,.3,h/2+.55),vt.stone),l===0&&(n(6)>.5?(e.add(it(c*.55,1.4,h*.6),R(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(it(c*.62,.18,h*.68),R(-c*.12,2.1+u,-h*.1),vt.timber),Ni(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(et(.3,.38,.6,8),R(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(et(.12,.3,.2,8),R(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(it(.6,.38*(c+1),.5),R(i/2+.35,.3,-r*.35+c*.5),vt.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(et(.05,.06,1.7,5),R(-i/2-.9,.2,r*.35),vt.timberDark),e.add(et(.05,.06,1.7,5),R(-i/2-.9,.2,-r*.1),vt.timberDark),e.add(et(.04,.04,r*.5,5),R(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),vt.timber);let c=new Re(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,R(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new Re(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,R(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),vt.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(et(.2,.3,.55,8),R(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(et(.16,.22,.4,8),R(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function ed(){let s=new Yt;s.add(it(8.6,.3,6.4),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(et(.2,.24,3,7),R(r,.2,a),vt.timber,{grad:[.2,3.2,.65,1.05]});s.add(it(8.8,.22,.4),R(0,3.15,2.8),vt.timberDark),s.add(it(8.8,.22,.4),R(0,3.15,-2.8),vt.timberDark);let t=9.6,e=7,n=2.3;vc(s,0,3.2,0,t,e,n,13214810,12),s.add(it(9.8,.2,.5),R(0,3.2+n-.05,0),6965802),s.add(it(9.7,.4,.2),R(0,2.7,3.2),8947848,{...os});let i=(r,a,o,l)=>{s.add(et(.2*o,.35*o,.45*o,8),R(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(Gt(1,1),R(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(et(.12*o,.17*o,.35*o,8),R(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(Gt(1,1),R(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(it(.9,.7,.9),R(1.6+r*1,.2,1.4),vt.timber,{grad:[.2,.9,.7,1.05]});return s.add(it(1.1,.7,1.1),R(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(it(1.8,.2,1.1),R(-1.2,.55,1.4),vt.timber),s.add(et(.45,.45,.12,12),R(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),vt.timberDark),s.add(et(.45,.45,.12,12),R(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),vt.timberDark),s.build()}function gc(s){let t=new Yt,e=9,n=7;t.add(it(e+.8,.14,n+.8),R(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(it(e,.22,n/i*.55),R(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(pe(.1,h,4),R(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(et(.07,.09,.8,5),R(a,0,o),vt.timber);t.add(et(.05,.07,1.9,5),R(e/2-1.3,0,.5),vt.timber),t.add(et(.04,.04,1.2,5),R(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),vt.timber),t.add(Gt(.22,1),R(e/2-1.3,2,.5),14272928),t.add(pe(.34,.3,6),R(e/2-1.3,2.15,.5),6965802);let r=new Re(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,R(e/2-1.3,1.45,.5),vt.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function nd(s){let t=new Yt;t.add(it(12.4,.5,6.6),R(0,-.2,0),vt.stone,{grad:[-.2,.3,.7,1.05]}),t.add(it(11.4,2.5,4.4),R(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(it(11.5,.4,4.5),R(0,2.2,-.8),8947848,{...os}),dr(t,11.4,2.7,1.43,16,0,.6),dr(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;vc(t,0,2.8,-.8,e,n,i,vt.roofClay,8),t.add(et(.1,.1,e+.6,6),R((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),vt.timber),Ps(t,0,.3,1.43,1.9,2),Ps(t,-4,.3,1.43,1.4,1.8),Ps(t,4,.3,1.43,1.4,1.8),Ni(t,-2,1.5,1.45,.45,.6),Ni(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(it(.12,1.1,.12),R(a,.2,2.5),vt.timberDark),t.add(it(1,.1,.1),R(a+.5,.9,2.5),vt.timberDark),t.add(et(.025,.025,2.4,4),R(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(pe(.06,.22,4),R(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(et(.5,.5,.1,14),R(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...os}),t.add(Gt(.14,0),R(-3.6+r*2.4,1.3,1.62),vt.bronze);t.add(et(3.2,3.2,.1,24),R(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(et(.12,.14,1.9,6),R(r,0,6.4),vt.timber),t.add(it(.9,.12,.12),R(r,1.3,6.4),vt.timber),t.add(Gt(.2,0),R(r,1.85,6.4),13087364);return Ao(t,5.6,0,3.1,5.2,1.8),t.build()}function id(s){let t=new Yt;t.add(et(2.6,2.9,.6,10),R(0,-.3,0),vt.stone,{grad:[0,.6,.7,1.1]}),t.add(et(1.7,2.2,6.4,10),R(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(et(1.75,1.75,.5,10),R(0,3.7,0),8947848,{...os}),t.add(et(2.35,1.75,.6,10),R(0,6.5,0),vt.timber,{grad:[6.5,7.1,.7,1]}),t.add(et(2.4,2.4,.22,10),R(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(it(.7,.8,.5),R(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}Ps(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(it(.2,.7,.35),R(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...xc});return t.add(et(.07,.09,4,6),R(0,7,0),vt.timberDark),Ao(t,0,7,0,4.2,2),t.build()}function aM(){let s=new Yt,t=15;s.add(it(t,.22,1.9),R(-t/2+1,.55,0),vt.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(it(.02,.01,1.92),R(-t+1+e*(t/28),.77,0),vt.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(et(.13,.15,2.6,6),R(-t+1.3+e*2.2,-1.6,n),vt.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(et(.2,.2,.5,8),R(-t+3+e*4,.77,1.2),6965802);return s.add(it(1,.6,.8),R(-3.8,.77,-.6),vt.timber),s.add(it(.9,.5,.7),R(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(et(.18,.28,.55,8),R(-6.1,.77,-.5),10834735),s.add(et(.18,.28,.55,8),R(-6.5,.77,.3),9652266),s.build()}function i0(s){let t=new Yt,e=9,n=14,i=new oe,r=[],a=[],o=[],l=v=>{let b=v/n,E=(b-.5)*e,M=1.35*Math.pow(Math.sin(Math.PI*(.06+b*.88)),.6),A=.9+1.6*Math.pow(Math.abs(b-.5)*2,3.2)*(b<.5?.8:1.15),D=-.5+.35*Math.pow(Math.abs(b-.5)*2,2.2);return{x:E,beam:M,sheer:A,keel:D}},c=(v,b,E)=>[v,b,E],h=(v,b,E,M,A)=>{r.push(...v,...b,...E);for(let D=0;D<3;D++)a.push(M.r,M.g,M.b),o.push(A)},u=new at(9067058),d=new at(5913122),p=new at(8947848);for(let v=0;v<n;v++){let b=l(v),E=l(v+1);for(let M of[-1,1]){let A=c(b.x,b.keel,0),D=c(E.x,E.keel,0),_=c(b.x,(b.keel+b.sheer)*.4,M*b.beam),T=c(E.x,(E.keel+E.sheer)*.4,M*E.beam),U=c(b.x,b.sheer,M*b.beam*.92),B=c(E.x,E.sheer,M*E.beam*.92),Q=c(b.x,b.sheer-.34,M*b.beam*.97),k=c(E.x,E.sheer-.34,M*E.beam*.97);M>0?(h(A,D,T,d,0),h(A,T,_,d,0),h(_,T,k,u,0),h(_,k,Q,u,0),h(Q,k,B,p,1),h(Q,B,U,p,1)):(h(A,T,D,d,0),h(A,_,T,d,0),h(_,k,T,u,0),h(_,Q,k,u,0),h(Q,B,k,p,1),h(Q,U,B,p,1))}}i.setAttribute("position",new Zt(r,3)),i.setAttribute("color",new Zt(a,3)),i.setAttribute("aTeam",new Zt(o,1));let f=i.attributes.position;for(let v=0;v<f.count;v+=3);i.computeVertexNormals(),t.add(it(e*.78,.12,1.9),R(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(it(.12,.2,2.5),R(-3+v*1.5,.82,0),vt.timber);let x=v=>{t.add(et(.11,.17,2.2,6),R(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),vt.timber),t.add(Gt(.3,0),R(v*(e/2+.7),3,0),vt.bronze)};x(1),x(-1),t.add(et(.12,.17,6.6,7),R(.4,.6,0),vt.timberDark,{grad:[.6,7.2,.7,1]}),t.add(et(.07,.07,4.6,6),R(2.7,6,0,1,1,1,0,0,Math.PI/2),vt.timber),t.add(et(.07,.07,4.6,6),R(2.7,2.8,0,1,1,1,0,0,Math.PI/2),vt.timber);let m=new Re(4.3,3.1,10,6);m.translate(0,1.55,0),t.add(m,R(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,b)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(b/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let b of[-1,1])t.add(et(.035,.035,2.3,4),R(-2.2+v*1.4,.8,b*1.1,1,1,1,b*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(et(.2,.3,.55,8),R(-1.8+v*.5,.64,.4),10834735);let g=t.build();return oM([i,g])}function oM(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new oe,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new me(a,r))}return e}function s0(s){let t=di("A"),e=di("B"),n={},i=(a,o,l,c,h,u,d)=>{let p=new zt(o,l);return p.castShadow=!0,p.receiveShadow=!0,p.position.set(c,d??At(c,h),h),p.rotation.y=u,s.add(p),n[a]=p,p},r=a=>yi(a);return i("hearth",rM("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,Ro(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",ed(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",gc(1),(()=>{let a=di("A");return Ci(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",gc(2),(()=>{let a=di("A");return Ci(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",nd("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",id("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",aM(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}function r0(){let s=new Yt;s.add(et(3,3.1,.2,14),R(0,-.1,0),10718054,{grad:[-.1,.1,.8,1]}),s.add(et(2.6,2.7,1.5,14),R(0,.1,0),14733992,{grad:[.1,1.6,.75,1.1]}),s.add(pe(2.9,2.2,14),R(0,1.6,0),13811600,{grad:[1.6,3.8,.7,1.15]}),s.add(et(2.72,2.72,.3,14),R(0,1,0),8947848,{...os}),s.add(et(.05,.07,1.6,5),R(0,3.7,0),vt.timberDark),Ao(s,0,3.8,0,1.4,1.2),Ps(s,0,.1,2.62,1.1,1.2);for(let t=0;t<3;t++)s.add(it(.7,.5,.6),R(2.2+t*.1,.1+t*.45,-1.8,1,1,1,0,.3*t,0),vt.timber);for(let t=0;t<6;t++){let e=t*1.05;s.add(et(.05,.05,1.2,4),R(Math.cos(e)*3.3,0,Math.sin(e)*3.3,1,1,1,0,0,0),vt.timberDark)}return s.build()}function a0(){let s=new Yt;s.add(it(7.4,.3,6.2),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[t,e]of[[-3.2,2.5],[3.2,2.5],[-3.2,-2.5],[3.2,-2.5]])s.add(et(.16,.2,3.2,6),R(t,.2,e),vt.timber,{grad:[.2,3.4,.65,1.05]});for(let t=0;t<8;t++)s.add(it(.92,.1,6.4),R(-3.2+t*.92,3.3+t%2*.02,0,1,1,1,0,0,(t%2,0)),t%2?15260864:8010394,{grad:[3.3,3.45,.9,1.1]});s.add(it(7.5,.4,.2),R(0,3,3.1),8947848,{...os}),s.add(it(5.6,.9,1),R(0,.2,-1.9),vt.timber,{grad:[.2,1.1,.7,1.05]});for(let t=0;t<5;t++)s.add(et(.2,.34,.45,8),R(-2.4+t*1.1,1.1,-1.9),t%2?11557167:10243626,{grad:[1.1,1.55,.7,1.2]});s.add(et(.04,.04,1.5,4),R(2.4,.2,1.3),vt.timberDark),s.add(it(1.2,.05,.05),R(2.4,1.7,1.3),vt.bronze),s.add(et(.25,.25,.04,10),R(1.85,1.35,1.3),vt.bronze),s.add(et(.25,.25,.04,10),R(2.95,1.35,1.3),vt.bronze);for(let t=0;t<3;t++)s.add(et(.3,.3,1,8),R(-2.8+t*.7,.2,1.5,1,1,1,Math.PI/2,.2*t,0),[6965898,14263882,4885114][t],{grad:[.2,1.2,.8,1.15]});return s.build()}function o0(){let s=new Yt;s.add(et(1.3,1.5,.5,8),R(0,-.1,0),9407104,{grad:[-.1,.4,.8,1]}),s.add(et(.7,1,4.2,8),R(0,.4,0),14736587,{grad:[.4,4.6,.7,1.1]});for(let t of[1.4,2.6])s.add(et(.74,.74,.3,8),R(0,t,0),3828354,{grad:[t,t+.3,.9,1]});return s.add(et(1,.8,.3,8),R(0,4.6,0),6969928),s.add(et(.9,.5,.5,8),R(0,4.9,0),8947848,{...os}),s.add(Gt(.55,1),R(0,5.5,0),16756800,{...xc}),s.build()}var td,Ju,vt,nM,iM,os,xc,Ra=Ut(()=>{"use strict";Se();As();Be();Ts();Ri();td={uNight:{value:0}},Ju={A:new at(he.teamA),B:new at(he.teamB)};vt=he,nM=new at(vt.wall),iM=s=>nM.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),os={extra:{aTeam:1}},xc={extra:{aGlow:1}}});function l0(s,t,e){let n=document.createElement("pre");n.style.cssText="position:fixed;z-index:90;top:10px;left:10px;padding:14px;background:#10292dee;color:white;font:14px/1.6 monospace",document.body.append(n);let i=["Grafiktest \xB7 "+innerWidth+" \xD7 "+innerHeight+" CSS-pixlar","Enheter  Niv\xE5   Snitt   p50    p95 (ms)"],r=["low","med","high"],a=[],o=-1,l=0;t.edge=t.introOn=!1;function c(){if(o++,o===6){n.textContent=i.join(`
`)+`
M\xE4tning klar`;let u=document.createElement("button");u.textContent="Till spelet",u.onclick=()=>location.search="",n.append("  ",u);return}let h=o<3?150:400;for(;s.count<h;){let u=s.count;s.add({type:["worker","holder","slinger","runner"][u%4],team:u%2?"B":"A",x:(u%20-10)*1.44,z:19+Math.floor(u/20)*1.25,mode:"walk",yaw:u%2?1:-1,seed:u*.71,speed:1.75,route:[],loop:!1})}e(r[o%3]),a.length=0,l=performance.now(),n.textContent=i.join(`
`)+`
M\xE4ter `+(o+1)+" av 6"}return c(),h=>{if(o===6)return;let u=(performance.now()-l)/1e3,d=Math.max(0,u-1.5)*Math.PI*.5;if(t.target.set(7*Math.cos(d),2.5,31+6*Math.sin(d)),t.dest.copy(t.target),u<1.5||(a.push(h*1e3),u<5.5))return;a.sort((x,m)=>x-m);let p=a.length,f=[a.reduce((x,m)=>x+m)/p,a[Math.floor(p*.5)],a[Math.floor(p*.95)]];i.push(s.count+"      "+r[o%3].padEnd(6)+f.map(x=>x.toFixed(1).padStart(6)).join(" ")),c()}}var c0=Ut(()=>{"use strict"});function sd(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=ce.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${lM}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function Gn(s,t,e,n=.16,i=0){s.add(Gt(n,1),R(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(Gt(.035,0),R(0,t-.01,i+n*.95),3810328)}function fi(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(et(i*.8,i,.6,6),R(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(et(i*.95,i*1.15,.3,6),R(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(it(.12,.06,.24),R(r*.11,0,.05),4862752,{extra:{aPart:a}})}function pi(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(et(.045,.06,.5,6),R(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(Gt(.06,0),R(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(et(.065,.075,.2,6),R(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}function mi(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(et(e*.85,e*.7,n-.62,8),R(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(et(e*.74,e*.74,.07,8),R(0,.78,0,1,1,.7),r),i&&s.add(et(e*.72,e*1.05,i,9),R(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function cM(){let s=new Yt,t=13209443;return fi(s,13281146,0,!0),mi(s,14930856,.28,1.1,.22),pi(s,t,14008977),Gn(s,1.27,t),s.add(et(.3,.3,.025,12),R(0,1.4,0),14730090),s.add(pe(.16,.14,8),R(0,1.4,0),13676629),s.add(Gt(.2,1),R(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(it(.5,.06,.34),R(0,1.05,-.12),8947848,{extra:Xe}),s.add(et(.02,.025,.95,5),R(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(it(.3,.06,.1),R(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function hM(){let s=new Yt,t=12156244;return fi(s,12556906,Pe.bronze,!0,.085),mi(s,15326659,.34,1.14,.2),s.add(it(.66,.1,.38),R(0,.62,0),8947848,{extra:Xe,grad:[.62,.72,1,1]}),s.add(et(.3,.26,.38,8),R(0,.78,0,1,1,.72),Pe.bronze,{grad:[.78,1.16,.75,1.3]}),pi(s,t,15326659),Gn(s,1.3,t,.15),s.add(Gt(.2,1),R(0,1.34,0,1,.85,1),Pe.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(it(.05,.2,.42),R(0,1.5,-.02),8947848,{extra:Xe}),s.add(it(.05,.16,.12),R(.17,1.22,.06),Pe.bronze),s.add(it(.05,.16,.12),R(-.17,1.22,.06),Pe.bronze),s.add(et(.44,.44,.07,16),R(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(et(.46,.46,.05,16),R(.4,.64,.1,1,1,1,Math.PI/2,0,0),Pe.bronze,{extra:{aPart:3}}),s.add(Gt(.1,1),R(.4,1.06,.2,1,1,.5),Pe.bronze,{extra:{aPart:3}}),s.add(et(.022,.026,2.3,5),R(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(pe(.065,.3,5),R(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function uM(){let s=new Yt,t=14726284;return fi(s,13217920,0,!0,.065),mi(s,13809798,.25,1.08,.17),s.add(it(.5,.07,.34),R(0,.62,0),8947848,{extra:Xe,grad:[.62,.7,1,1]}),pi(s,t,13809798),Gn(s,1.24,t,.145),s.add(et(.155,.155,.05,10),R(0,1.27,0),8947848,{extra:Xe}),s.add(Gt(.16,1),R(0,1.33,-.02,1,.5,1),3810328),s.add(Gt(.12,1),R(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(Gt(.04,0),R(.2,.84,.1),10131088),s.add(et(.012,.012,.8,4),R(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(Gt(.045,0),R(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(it(.07,.1,.05),R(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function dM(){let s=new Yt,t=14263418;fi(s,10123858,0,!0,.07),mi(s,9402966,.25,1.08,.12,4862752),s.add(it(.5,.07,.32),R(0,.9,0),8947848,{extra:Xe,grad:[.9,.97,1,1]}),pi(s,t,9402966),Gn(s,1.24,t,.145),s.add(Gt(.165,1),R(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(it(.04,.22,.04),R(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:Xe}),s.add(et(.27,.27,.05,12),R(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(Gt(.07,1),R(.36,1.05,.18,1,1,.5),Pe.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(et(.016,.018,1.5,4),R(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(pe(.045,.2,4),R(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function fM(){let s=new Yt,t=12156244;fi(s,12556906,Pe.bronze,!0,.09),mi(s,15326659,.36,1.16,.24),s.add(et(.36,.3,.42,8),R(0,.78,0,1,1,.74),Pe.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(it(.7,.1,.4),R(0,.62,0),8947848,{extra:Xe,grad:[.62,.72,1,1]}),pi(s,t,Pe.bronze),Gn(s,1.32,t,.155),s.add(Gt(.21,1),R(0,1.36,0,1,.9,1),Pe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(it(.08,.32,.5),R(0,1.5,-.02),8947848,{extra:Xe}),s.add(it(.06,.12,.62),R(0,1.8,-.04),8947848,{extra:Xe});let e=new Re(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Xe});let n=e.clone();return n.rotateY(Math.PI),s.add(n,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Xe}),s.add(et(.38,.38,.06,16),R(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(et(.4,.4,.045,16),R(.42,.7,.1,1,1,1,Math.PI/2,0,0),Pe.bronze,{extra:{aPart:3}}),s.add(it(.07,1,.025),R(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(it(.2,.04,.05),R(-.3,.07,.24),Pe.bronze,{extra:{aPart:4}}),s.build()}function pM(){let s=new Yt,t=12156244;return fi(s,9075292,Pe.bronze,!0,.1),mi(s,12166266,.4,1.12,.12),s.add(it(.8,.12,.45),R(0,.66,0),8947848,{extra:Xe,grad:[.62,.78,1,1]}),pi(s,t,9075292),Gn(s,1.3,t,.16),s.add(Gt(.2,1),R(0,1.34,0,1,.75,1),6965802,{grad:[1.2,1.5,.8,1.2]}),s.add(et(.14,.16,2.1,7),R(0,1.05,0,1,1,1,Math.PI/2,0,0),8018486,{extra:{aPart:0}}),s.add(pe(.2,.35,6),R(0,1.05,1.2,1,1,1,Math.PI/2,0,0),Pe.bronze),s.add(et(.2,.2,.06,8),R(0,1.05,.5,1,1,1,Math.PI/2,0,0),Pe.bronze),s.build()}function mM(){let s=new Yt,t=14263418;s.add(it(.5,.5,1.5),R(0,.55,0),8016432,{grad:[.55,1.05,.8,1.1],jitter:.02}),s.add(it(.4,.55,.4),R(0,.95,.75,1,1,1,-.5,0,0),8016432),s.add(it(.26,.3,.5),R(0,1.2,1.05,1,1,1,-.3,0,0),6964262),s.add(it(.54,.06,.8),R(0,1.05,-.05),8947848,{extra:Xe});for(let[e,n,i]of[[.18,.55,1],[-.18,.55,2],[.18,-.55,2],[-.18,-.55,1]])s.add(et(.06,.08,.65,5),R(e,0,n),5913120,{extra:{aPart:i}});return s.add(it(.08,.5,.1),R(0,.85,-.78,1,1,1,.5,0,0),2759184),s.add(et(.13,.12,.5,6),R(0,1,-.05),13217920),Gn(s,1.62,t,.13,-.05),s.add(et(.015,.015,1.5,4),R(.28,.9,0,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(pe(.04,.2,4),R(.28,2.35,.1),13813671,{extra:{aPart:4}}),s.build()}function gM(){let s=new Yt,t=13209443;return fi(s,5917290,0,!0,.07),mi(s,6965898,.28,1.1,.2,14263882),s.add(it(.55,.07,.34),R(0,.9,0),8947848,{extra:Xe}),pi(s,t,6965898),Gn(s,1.25,t,.145),s.add(Gt(.16,1),R(0,1.3,0,1,.7,1),14263882,{grad:[1.2,1.45,.8,1.2]}),s.add(Gt(.1,1),R(-.2,.7,.1),14271594,{jitter:.02}),s.add(it(.06,.7,.03),R(-.3,.1,.12,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(it(.2,.04,.05),R(-.3,.75,.12),Pe.bronze,{extra:{aPart:4}}),s.build()}function xM(){let s=new Yt,t=14726284;return fi(s,3824234,0,!0,.065),mi(s,4881034,.27,1.12,.3),s.add(it(.5,.06,.32),R(0,.92,0),8947848,{extra:Xe}),pi(s,t,4881034),Gn(s,1.27,t,.145),s.add(pe(.2,.45,7),R(0,1.35,-.02),2771546),s.add(et(.02,.025,2.3,5),R(-.3,-.3,.1,1,1,1,.04,0,0),6965802,{extra:{aPart:4}}),s.add(Gt(.12,1),R(-.3,2,.2),8376575,{extra:{aPart:4,aTeam:0}}),s.add(it(.5,.7,.04),R(0,.55,-.2,1,1,1,.1,0,0),5933722),s.build()}function vM(){let s=new Yt,t=12156244;return fi(s,10127978,Pe.bronze,!0,.095),mi(s,14273706,.38,1.14,.22),s.add(et(.38,.32,.46,8),R(0,.78,0,1,1,.76),Pe.bronze,{grad:[.78,1.24,.75,1.35]}),s.add(it(.72,.1,.42),R(0,.62,0),8947848,{extra:Xe,grad:[.62,.72,1,1]}),pi(s,t,Pe.bronze),Gn(s,1.32,t,.155),s.add(Gt(.22,1),R(0,1.37,0,1,.95,1),Pe.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(it(.62,.95,.07),R(.38,.35,.16),16777215,{extra:{aPart:3,aTeam:1}}),s.add(it(.66,.99,.05),R(.38,.33,.12),Pe.bronze,{extra:{aPart:3}}),s.add(et(.02,.025,2,5),R(-.3,-.1,.1,1,1,1,.06,0,0),9071162,{extra:{aPart:4}}),s.add(pe(.05,.28,4),R(-.3,1.9,.22),13813671,{extra:{aPart:4}}),s.build()}function bM(){let s=new Yt,t=14263418;s.add(it(.46,.46,1.4),R(0,.55,0),12096614,{grad:[.55,1,.8,1.1],jitter:.02}),s.add(it(.38,.52,.38),R(0,.95,.7,1,1,1,-.5,0,0),12096614),s.add(it(.24,.28,.46),R(0,1.18,.98,1,1,1,-.3,0,0),10518354),s.add(it(.5,.06,.74),R(0,1.02,-.05),8947848,{extra:Xe});for(let[e,n,i]of[[.17,.5,1],[-.17,.5,2],[.17,-.5,2],[-.17,-.5,1]])s.add(et(.055,.075,.62,5),R(e,0,n),6965802,{extra:{aPart:i}});return s.add(et(.12,.11,.46,6),R(0,.98,-.05),5933642),Gn(s,1.58,t,.125,-.05),s.add(pe(.1,.35,5),R(0,1.72,-.05),15788752),s.add(et(.015,.02,1.2,4),R(-.3,.9,.15,1,1,1,0,0,0),6961690,{extra:{aPart:4}}),s.add(it(.04,.9,.04),R(.28,1,0,1,1,1,.1,0,.3),9071162,{extra:{aPart:4}}),s.build()}function yM(){let s=new Yt,t=13209443;return fi(s,3811914,Pe.bronze,!0,.09),mi(s,4860522,.36,1.14,.2,14263882),s.add(it(.7,.1,.4),R(0,.9,0),8947848,{extra:Xe}),s.add(et(.36,.3,.4,8),R(0,.8,0,1,1,.74),14263882,{grad:[.8,1.2,.75,1.3]}),pi(s,t,4860522),Gn(s,1.3,t,.15),s.add(Gt(.18,1),R(0,1.35,0,1,.8,1),2759226,{grad:[1.2,1.5,.8,1.2]}),s.add(Gt(.07,0),R(0,1.52,0),14263882),s.add(it(.1,1.15,.03),R(-.3,0,.2,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(it(.28,.05,.06),R(-.3,.12,.2),14263882,{extra:{aPart:4}}),s.build()}function _M(){let s=new Yt,t=14726284;return fi(s,3824234,Pe.bronze,!0,.09),mi(s,4881034,.36,1.14,.26),s.add(it(.7,.1,.4),R(0,.62,0),8947848,{extra:Xe}),s.add(et(.35,.3,.42,8),R(0,.8,0,1,1,.74),6982292,{grad:[.8,1.2,.75,1.3]}),pi(s,t,4881034),Gn(s,1.3,t,.15),s.add(pe(.2,.4,7),R(0,1.36,-.02),2771546),s.add(Gt(.3,1),R(.4,.75,.15,.4,1.4,1),16777215,{extra:{aPart:3,aTeam:1}}),s.add(et(.035,.04,1.3,5),R(-.3,-.05,.1,1,1,1,.1,0,0),5913120,{extra:{aPart:4}}),s.add(Gt(.16,1),R(-.3,1.25,.2),8030868,{extra:{aPart:4}}),s.build()}function SM(){let s=new be({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:wu,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:Vp,stencilFail:wi,stencilZFail:wi,stencilZPass:wi});sd(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}function d0(s,t,e){if(bc.A.setHex(s),bc.B.setHex(t),e)for(let n of e.agents){let i=e.meshes[n.type],r=bc[n.team];i.tcol.setXYZ(n.slot,r.r,r.g,r.b),i.tcol.needsUpdate=!0}}var h0,Pe,lM,Xe,MM,wM,rd,bc,u0,Ca,ad=Ut(()=>{"use strict";Se();As();Ri();Ts();Be();h0=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],Pe=he,lM=`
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
`;Xe={aTeam:1};MM={worker:cM,holder:hM,slinger:uM,runner:dM,chief:fM,breaker:pM,rider:mM,hireling:gM,stormer:xM,guard:vM,archer:bM,bodyguard:yM,wavebreaker:_M},wM={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28,breaker:1.2,rider:1.1,hireling:.98,stormer:1,guard:1.1,archer:1.1,bodyguard:1.08,wavebreaker:1.08},rd=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=MM[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new Zt(new Float32Array(r),1));let a=new we({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:Il,stencilZPass:Hp});sd(a,!0,!0),this.mesh=new Ce(i,a,e),this.anim=new ns(new Float32Array(e*4),4),this.anim.setUsage(Wp),this.tcol=new ns(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new er({depthPacking:po});sd(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Ce(i,SM(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};bc={A:new at(he.teamA),B:new at(he.teamB)};u0={idle:0,walk:1,work:2,fight:3},Ca=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new fe;this.meshes={};for(let n of h0)this.meshes[n]=new rd(n,n==="chief"?40:n==="worker"||n==="holder"||n==="slinger"||n==="runner"?e:Math.max(320,e),t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:wM[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,u0[n.mode],1,Math.random());let i=bc[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}release(t){let e=this.agents.indexOf(t);if(e<0)return;this.agents.splice(e,1);let n=this.meshes[t.type],i=--n.n;if(t.slot!==i){let r=this.agents.find(a=>a.type===t.type&&a.slot===i);r.slot=t.slot,n.tcol.copyAt(t.slot,n.tcol,i),n.anim.copyAt(t.slot,n.anim,i),n.tcol.needsUpdate=!0}n.mesh.count=n.xray.count=n.n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=At(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,u0[e.mode],r,n.anim.getW(e.slot))}for(let e of h0){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}}});function yc(s){let t=new oe,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new me(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new me(e,4)),t.boundingSphere=new hi(s.origin.clone(),200);let n=new ge({transparent:!0,depthWrite:!1,blending:s.additive?Qr:_s,uniforms:{uTime:ce.time,uWind:ce.wind,uNight:Pa.uNight,uPx:Pa.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new at(s.color0)},uC1:{value:new at(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new Yl(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function f0(s){let t=yi("hearth"),e=(r,a,o)=>new L(r,a,o),n=[],i=(r,a,o,l=1)=>yc({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=yi(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(yc({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(yc({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(yc({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var Pa,_c,p0=Ut(()=>{"use strict";Se();Ri();Be();Pa={uNight:{value:0},uPx:{value:1}};_c=class{constructor(t,e=14){this.d=new fe;this.n=e;let n=new oe,i=new Float32Array([0,0,.5,0,0,-.35,1,0,-.05,0,0,.5,-1,0,-.05,0,0,-.35,0,0,.5,0,.06,-.4,0,-.1,-.05]);n.setAttribute("position",new me(i,3)),n.setAttribute("color",new me(new Float32Array([1,1,1,.8,.82,.86,.9,.92,.95,1,1,1,.9,.92,.95,.8,.82,.86,1,1,1,.95,.95,.95,.85,.85,.85]),3)),n.computeVertexNormals();let r=new we({vertexColors:!0,roughness:.9,side:hn});r.onBeforeCompile=a=>{a.uniforms.uTime=ce.time,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float ph = instanceMatrix[3][0]*0.7 + instanceMatrix[3][2]*0.4;
          transformed.y += sin(uTime*7.0 + ph)*abs(position.x)*0.55 + (position.x != 0.0 ? 0.0 : 0.0);`)},this.mesh=new Ce(n,r,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,t.add(this.mesh)}update(t){for(let e=0;e<this.n;e++){let n=e*1.7,i=14+e%5*6,r=.18+e%3*.05,a=-48+Math.sin(e)*10,o=-10+e*11%40-10,l=t*r*(e%2?1:-1)+n,c=a+Math.cos(l)*i,h=o+Math.sin(l)*i*.7,u=18+e%4*2.5+Math.sin(t*.5+n)*1.2,d=-Math.sin(l)*(e%2?1:-1),p=Math.cos(l)*.7*(e%2?1:-1);this.d.position.set(c,u,h),this.d.rotation.set(0,Math.atan2(d,p)+Math.PI,Math.sin(t*.7+n)*.35),this.d.scale.setScalar(.5+e%3*.08),this.d.updateMatrix(),this.mesh.setMatrixAt(e,this.d.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}});var Mc,m0=Ut(()=>{"use strict";Se();Be();Hs();Mc=class{constructor(t){this.el=t;this.target=new L(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new L(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.rpend=null;this.wasDrag=!1;this.lx=0;this.ly=0;this.mouse=new Rt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new ma;this.cam=new We(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===2&&(this.rpend={x:e.clientX,y:e.clientY},this.wasDrag=!1),e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag&&(this.el.style.cursor=""),this.drag=!1,this.rpend=null}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.rpend&&!this.drag&&Math.hypot(e.clientX-this.rpend.x,e.clientY-this.rpend.y)>7&&(this.drag=!0,this.wasDrag=!0,this.lx=e.clientX,this.ly=e.clientY,this.introOn=!1,this.el.style.cursor="grabbing"),this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=je(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}focus(t,e,n,i){this.moveTo(t,e),this.tYaw=this.yaw+Math.atan2(Math.sin(n-this.yaw),Math.cos(n-this.yaw)),this.tDist=i}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new L;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(At(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=je(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=je(this.tDist*(1+t*1.2),14,120)),this.tT.x=je(this.tT.x,-Ye,Ye),this.tT.z=je(this.tT.z,-Ye,Ye);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),p=d*d*(3-2*d),f=new L(-58,22,30),x=new L(this.tT.x,0,this.tT.z);this.target.set(sn.lerp(-28,this.tT.x,p),2.5,sn.lerp(14,this.tT.z,p)),this.yaw=sn.lerp(-.7,this.tYaw,p),this.dist=sn.lerp(28,this.tDist,p),this.pitch=sn.lerp(.5,.92,p),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=At(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}}});var wc,g0=Ut(()=>{"use strict";Se();Ra();Be();_i();wc=class{constructor(t,e){this.v=t;this.scene=e;this.flags=[];this.rings=[];this.built=!1;this.mat=di("A");this.ray=new L}build(){if(this.built)return;let t=this.v.sim.villages;t.list.length&&(this.built=!0,t.list.forEach((e,n)=>{for(let o=0;o<3;o++){let l=o*2.1+n,c=3.2+o%2*.8,h=new zt(Ro(n+o,"A"),this.mat);h.scale.setScalar(.62),h.position.set(e.x+Math.cos(l)*c,At(e.x+Math.cos(l)*c,e.z+Math.sin(l)*c)-.05,e.z+Math.sin(l)*c),h.rotation.y=-l+1.2,h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let i=new zt(new ha(.07,.09,4.6,6),new we({color:4862752}));i.position.set(e.x,At(e.x,e.z)+2.3,e.z),i.castShadow=!0,this.scene.add(i);let r=new zt(new es(1.6,.9,.06),new we({color:8947848,emissive:2236962}));r.position.set(e.x+.85,At(e.x,e.z)+4,e.z),this.scene.add(r),this.flags.push(r);let a=new zt(new Zn(4.6,5,40,1,0,.01),new be({color:16777215,transparent:!0,opacity:.8,side:hn,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e.x,At(e.x,e.z)+.15,e.z),a.renderOrder=3,this.scene.add(a),this.rings.push(a)}))}update(){if(!this.built)return;let t=this.v.sim.villages,e=this.v.folks;t.list.forEach((n,i)=>{let r=n.owner<0?8947848:new at(Tn[e[n.owner]].color).multiplyScalar(n.owner===1&&e[0]===e[1]?.55:1).getHex(),a=this.flags[i].material;a.color.setHex(r),a.emissive.setHex(r).multiplyScalar(.25);let o=Math.max(.02,n.trust/100),l=this.rings[i].geometry,c=Math.round(o*40);(this.rings[i].userData.key??-1)!==c&&(this.rings[i].userData.key=c,l.dispose(),this.rings[i].geometry=new Zn(4.6,5,40,1,0,Math.PI*2*o)),this.rings[i].material.color.setHex(r),this.rings[i].visible=n.owner>=0&&this.v.sim.fog.at(0,n.x,n.z)>0})}pick(t,e){if(!this.built)return-1;let n=-1,i=46;return this.v.sim.villages.list.forEach((r,a)=>{if(this.ray.set(r.x,At(r.x,r.z)+2,r.z).project(this.v.rc.cam),this.ray.z>1)return;let o=Math.hypot((this.ray.x*.5+.5)*innerWidth-t,(-this.ray.y*.5+.5)*innerHeight-e);o<i&&(i=o,n=a)}),n}}});var x0,qe,v0,b0,Sc,y0=Ut(()=>{"use strict";Se();Ra();As();Be();Yn();To();$o();x0=Xo,qe=s=>document.getElementById(s),v0=s=>s.map((t,e)=>t?`${t} ${si[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",b0={KeyH:J.house,KeyL:J.store,KeyG:J.field,KeyK:J.barracks,KeyY:J.tower,KeyB:J.camp,KeyV:J.market,KeyN:J.beacon},Sc=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.selVillage=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=di("A");this.matB=di("B");this.ray=new ma;this.houseN=3;this.groveIdx=new Map;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this.growing=new Map;this.solTap={t:0,idle:!1};this._rb="";let r=t.sim.eco;this.nStatic=yr.length+2,this.statics=yr.map(m=>n[m.id]),this.meshes=this.statics.slice();let a=new Yt;for(let m=0;m<6;m++){let g=m*1.05;a.add(Gt(.1,1),R(Math.cos(g)*.36,.55+m%2*.22,Math.sin(g)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(m=>m.kind==="bus").length,c=r.nodes.filter(m=>m.kind==="ore").length;this.berries=new Ce(o,new we({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new Yt;for(let m=0;m<5;m++){let g=m*1.3;h.add(pe(.34,1.3+m%3*.35,5),R(Math.cos(g)*.7,.2,Math.sin(g)*.7,1,1,1,.15*m,g,.2),16777215,{})}this.ores=new Ce(h.build(),new we({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+6*Mi);let u=new Yt;for(let m=0;m<7;m++){let g=m*.9;u.add(pe(.07,1.5+m%3*.4,4),R(Math.cos(g)*.4,.7,Math.sin(g)*.4,1,1,1,.12*(m%3-1),g,.1),16777215,{})}this.reeds=new Ce(u.build(),new we({color:9224282,roughness:.8,flatShading:!0}),14*Mi),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new Yt;for(let m=0;m<4;m++){let g=m*1.6;d.add(pe(.9,2.6-m%2*.5,7),R(Math.cos(g)*.9,.2,Math.sin(g)*.9),16777215,{})}this.groves=new Ce(d.build(),new we({color:4161338,roughness:.9,flatShading:!0}),10*Mi),this.groves.count=0,this.groves.frustumCulled=!1,this.groves.castShadow=!0,e.add(this.groves);let p=new fe,f=0,x=0;r.nodes.forEach((m,g)=>{m.kind==="bus"?(p.position.set(m.x,At(m.x,m.z),m.z),p.scale.setScalar(1.15),p.rotation.set(0,g,0),p.updateMatrix(),this.berries.setMatrixAt(f,p.matrix),this.berryIdx.set(g,f++)):m.kind==="ore"&&(p.position.set(m.x,At(m.x,m.z)+.1,m.z),p.scale.setScalar(Math.max(.8,m.reach*.3)),p.rotation.set(0,g*2,0),p.updateMatrix(),this.ores.setMatrixAt(x,p.matrix),this.oreIdx.set(g,x++))}),this.oreN=x,this.berries.count=f,this.ores.count=x;for(let m of[this.berries,this.ores])m.frustumCulled=!1,m.castShadow=!0,m.instanceMatrix.needsUpdate=!0,e.add(m);this.outline=new jl(new oe().setAttribute("position",new Zt(new Float32Array(12),3)),new is({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===J.house?Ro(e,"A"):t===J.store?ed():t===J.field?gc(e):t===J.tower?id("A"):t===J.camp?r0():t===J.market?a0():t===J.beacon?o0():nd("A")}groundH(t,e,n,i){return Math.max(At(t,e),At(t-n,e-i),At(t+n,e-i),At(t-n,e+i),At(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new zt(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===J.field?.02:.1),i.z),i.kind===J.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==J.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(Wo[r.kind]+" klar"),He.build())}this.growGroves(t),this.toastT-=t,this.toastT<0&&(qe("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,At(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}restoreNodes(t){this.v.sim.eco.nodes.forEach((e,n)=>{n>=t&&e.alive&&this.addNode(n),n<t&&!e.alive&&this.nodeGone(n,e)});for(let e of this.v.sim.eco.buildings)e.dead&&this.collapse.set(e.id,1)}nodeGone(t,e){if(this.growing.delete(t),e.kind==="reed"){let n=this.reedIdx.get(t);n!==void 0&&(this.reeds.setMatrixAt(n,new jt().makeScale(0,0,0)),this.reeds.instanceMatrix.needsUpdate=!0)}else if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new jt().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new jt().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else if(e.kind==="sapl"){let n=this.groveIdx.get(t);n!==void 0&&(this.groves.setMatrixAt(n,new jt().makeScale(0,0,0)),this.groves.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&e.idx>=0&&this.hideProp(e.kind,e.idx)}growGroves(t){if(!this.growing.size)return;let e=new fe;for(let[n,i]of this.growing){let r=this.v.sim.eco.nodes[n],a=Math.min(1,i+t/6);e.position.set(r.x,At(r.x,r.z),r.z),e.rotation.set(0,n,0),e.scale.setScalar(.1+a*1.05),e.updateMatrix(),this.groves.setMatrixAt(this.groveIdx.get(n),e.matrix),a>=1?this.growing.delete(n):this.growing.set(n,a)}this.groves.instanceMatrix.needsUpdate=!0}addNode(t){let e=this.v.sim.eco.nodes[t],n=new fe;if(n.position.set(e.x,e.kind==="ore"?At(e.x,e.z)+.1:At(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="sapl"){n.scale.setScalar(.1),n.position.y=At(e.x,e.z),n.updateMatrix();let i=this.groves.count++;this.groves.setMatrixAt(i,n.matrix),this.groveIdx.set(t,i),this.growing.set(t,0)}else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=ih[t.node??0];t.text==="warn"&&He.horn(),t.text==="done"&&(He.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"&&e.revealed(0)?this.toast(`Skifte ${nh[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=qe("skbtn"),r=qe("skban"),a=qe("skpop"),o=qe("science"),l=t.research.available(0);o.hidden=!this.v.started||!e.level[0]||t.winner>=0,o.textContent=l?"Forskning +"+l:"Forskning",t.winner>=0&&(qe("tracks").hidden=!0);let c=e.cost(0),h=f=>["Mat","Virke","Malm"].map((x,m)=>f[m]?`${f[m]} ${x}`:"").filter(Boolean).join(" + "),u=e.level[0]===e.stage&&!e.pending&&e.stage<Mi,d=e.level[0]<e.stage&&e.follow[0]<0,p=e.pending&&t.folk[0]!==1&&e.pending.team!==0&&e.pending.at-t.tick>600;if(e.pending&&p)r.style.display="block",r.innerHTML="<b>N\xE5got r\xF6r sig i v\xE4rlden</b><br><small>St\xE4ppvandrarna hade sett det komma. Du f\xE5r veta mer om en stund.</small>";else if(e.pending){let f=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${ih[e.pending.variant]}</b> om ${f} s<br><small>${e.pending.variant===2?"Storm: skogen rycks upp och nya lundar v\xE4xer.":e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(e.pending?.variant===0&&!p){let f=n.buildings.filter(x=>!x.dead&&x.team===0&&e.threatened(0,x.x,x.z));r.innerHTML+="<br>Hotade byggnader p\xE5 minikartan \xB7 "+f.length}if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=Mi||!u&&!d&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",!c){i.style.display="none",a.style.display="none";return}if(u)i.textContent=`Skifte ${nh[e.stage]}`,i.title=c?h(c):"",i.classList.add("go");else if(d){let f=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=f>0?`Eftersken: halv kostnad ${f} s`:"L\xE4r Skiftet",i.title=c?h(c):"",i.classList.toggle("go",f>0)}else i.style.display="none";!u&&!d&&(a.style.display="none")}bindSkifte(){let t=qe("skpop");qe("skbtn").addEventListener("click",()=>{qe("tracks").hidden=!0;let e=this.v.sim,n=e.skifte;if(n.level[0]<n.stage){e.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0);if(!i)return;let r=[0,1,2].every(c=>e.eco.res[c]>=i[c]),a=(c,h,u)=>`<button data-v="${c}" class="${r?"":"no"}"><b>${h}</b>${u}<br><small>${["Mat","Virke","Malm"].map((d,p)=>i[p]?i[p]+" "+d:"").filter(Boolean).join(" + ")}</small></button>`,o=e.folk[0]===3?a(2,"Storm","Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar v\xE4xer p\xE5 \xF6ppna platser. Havet st\xE5r still."):"",l=e.eco.buildings.filter(c=>!c.dead&&c.team===0&&n.threatened(0,c.x,c.z));t.innerHTML=a(0,"V\xE5tt \xB7 "+l.length+(l.length===1?" hotad byggnad":" hotade byggnader"),"Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar.")+o,t.style.display=t.style.display==="flex"?"none":"flex",t.onmouseleave=()=>{this.v.preview=-1},t.querySelectorAll("button").forEach(c=>{c.onmouseenter=c.onfocus=()=>{this.v.preview=Number(c.dataset.v)}}),t.querySelectorAll("button").forEach(c=>c.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}e.command({type:"shift",ids:[],kind:parseInt(c.dataset.v,10),team:0}),t.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&He.err();let e=qe("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new L,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,At(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new Rt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===J.field&&!1||a.kind===J.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.selVillage=-1,this.refresh(!0)}selectVillage(t){this.selVillage=t,this.selBld=-1,this.refresh(!0)}startPlace(t){if(this.v.amoveMode=!1,this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new zt(this.geoFor(t,1),new be({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===J.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new Rt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=Ar[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast(this.v.sim.eco.canPlace(this.placing,this.ghostPos.x,this.ghostPos.z,0)??"V\xE4lj en plats p\xE5 marken"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i,r=!1){let a=this.v,o=a.sim,l=[...a.selected];if(this.placing)return this.cancelPlace(),!0;if(!l.length&&this.selBld>=0){let d=o.eco.buildings[this.selBld];if(!d||!o.eco.trainable(d).length)return!0;let p=this.nodeAt(t,e);return o.command({type:"rally",ids:[],bld:d.id,x:n,z:i,node:p}),a.flash(p>=0?o.eco.nodes[p].x:n,p>=0?o.eco.nodes[p].z:i),!0}let c=l.filter(d=>o.type[d]===0);if(!c.length)return!1;let h=this.buildingAt(t,e);if(h>=0){let d=o.eco.buildings[h];if(d.team===0&&!d.done){o.command({type:"assist",append:r,ids:c,bld:h});let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}}let u=this.nodeAt(t,e);if(u>=0){o.command({type:"gather",append:r,ids:c,node:u});let d=o.eco.nodes[u];a.flash(d.x,d.z);let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=qe("tip");if(this.v.amoveMode){n.style.display="none",this.v.canvas.style.cursor="crosshair";return}if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="sapl"?"Ny lund":r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${si[Math.min(2,r.type)]} kvar`;let o=[...this.v.selected].some(l=>this.v.sim.type[l]===0);o&&(n.textContent+=" \xB7 H\xF6gerklicka f\xF6r att samla"),this.v.canvas.style.cursor=o?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"&&!(!this.v.started||this.v.paused||this.v.sim.winner>=0)){if(t.code in b0&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)){let e=b0[t.code];Ha[e]!==void 0&&Ha[e]!==this.v.sim.folk[0]?this.toast("Det \xE4r inte ditt folks byggnad"):this.startPlace(e)}if(t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=this.v.sim.eco.trainable(e)[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),t.code==="Comma"&&this.selectSoldiers(!0),(t.code==="Slash"||t.code==="Minus"||t.code==="NumpadSubtract")&&this.selectSoldiers(!1),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),qe("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="feed"?this.v.sim.command({type:"feed",ids:[],kind:i}):n==="trade"?this.v.sim.command({type:"trade",ids:[],kind:i}):n==="pack"?this.v.sim.command({type:"pack",ids:[],tbld:this.selBld}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),qe("idle").addEventListener("click",()=>this.selectIdle()),qe("idlesol").addEventListener("click",()=>this.selectSoldiers(!0)),qe("allsol").addEventListener("click",()=>this.selectSoldiers(!1))}soldiers(t){let e=this.v.sim,n=e.combat,i=[];for(let r=0;r<e.count;r++)e.team[r]===0&&n.alive[r]&&e.type[r]!==0&&(!t||e.ord[r]===0&&n.tgt[r]<0&&n.tgtB[r]<0)&&i.push(r);return i}selectSoldiers(t){let e=this.soldiers(t);if(!e.length){this.toast(t?"Inga lediga soldater":"Inga soldater");return}this.v.setSelection(e),this.selBld=-1;let n=performance.now();if(t||this.solTap.idle===t&&n-this.solTap.t<450){let i=this.v.centre(e);i&&this.v.rc.moveTo(i.x,i.z)}this.solTap={t:n,idle:t},this.toast(`${e.length} ${t?"lediga soldater":"soldater"} valda. H\xF6gerklicka d\xE4r de ska g\xE5.`)}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${si[0]} <b>${e.res[0]}</b></span><span class="r r1">${si[1]} <b>${e.res[1]}</b></span><span class="r r2">${si[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(qe("resvals").innerHTML=o,this._rb=o),this.skHud();let l=qe("idle");l.innerHTML=`Lediga arbetare ${i} <kbd>.</kbd>`,l.classList.toggle("on",i>0);let c=this.soldiers(!0).length,h=this.soldiers(!1).length,u=qe("idlesol");u.innerHTML=`Lediga soldater ${c} <kbd>,</kbd>`,u.classList.toggle("on",c>0),qe("allsol").innerHTML=`Alla soldater ${h} <kbd>-</kbd>`,this.v.selected.size&&this.selBld>=0&&(this.selBld=-1),e.buildings[this.selBld]?.dead&&(this.selBld=-1);let d=this.selBld>=0?e.buildings[this.selBld]:null,p=[...this.v.selected].some(y=>n.type[y]===0),f=n.villages,x=this.selVillage>=0?f.list[this.selVillage]:null,m=JSON.stringify([x?[x.owner,x.trust>>2,e.res[0]>=60]:0,f.on?f.held(0)*3+f.held(1):0,this.v.selSig(),this.selBld,d?[d.prog*20/Math.max(1,d.total)|0,d.queue,d.timer/20|0,d.done]:0,p?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(y=>y>=0?1:0),this.afford(d)]);if(!t&&m===this.sig)return;this.sig=m;let g=qe("selpanel");if(x&&!d){let y=x.owner===0,v=x.owner===1;g.innerHTML=`<div class="tot">${x.name} (by)</div><div class="bar"><i style="width:${x.trust|0}%"></i></div><div class="sub">Trohet ${x.trust|0} %. ${y?"Du f\xF6rs\xF6rjer byn: 20 Mat per minut.":v?"Datorn f\xF6rs\xF6rjer byn. Plundra den med soldater f\xF6r att skaka trohet.":"Ingen f\xF6rs\xF6rjer byn."} F\xF6rbundsseger: h\xE5ll tre byar med minst 50 % trohet i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${y||e.res[0]>=60?"":'class="no"'}>${y?"Sl\xE4pp byn":"F\xF6rs\xF6rj byn <small>60 Mat + 20 Mat/min</small>"}</button></div>`;return}if(d){let y=`<div class="tot">${Wo[d.kind]}${d.team?" (fiende)":""}</div>`;if(!d.done)y+=`<div class="bar"><i style="width:${100*d.prog/d.total|0}%"></i></div><div class="sub">Byggs ${100*d.prog/d.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let v=this.v.sim.eco.trainable(d);if(v.length){y+='<div class="btns">';for(let b of v){let E=b===3&&!n.skifte.level[0],M=!E&&this.canAfford(on[b]);y+=`<button data-a="train" data-n="${b}" ${M?"":'class="no"'}>${x0[b]}<small>${E?"Kr\xE4ver Skifte I":v0(on[b])+" \xB7 "+Ba[b]/20+" s"}</small></button>`}y+="</div>",d.queue.length&&(y+='<div class="chips">',d.queue.forEach((b,E)=>{y+=`<span class="chip" data-a="cancel" data-n="${E}" title="Avbryt">${x0[b]}${E===0?" "+Math.ceil(d.timer/20)+" s":""} \u2715</span>`}),y+="</div>"),y+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else d.kind===J.house?y+='<div class="sub">Ger +'+(8+2*n.research.levels[0][1])+" i folkgr\xE4ns.</div>":d.kind===J.store?y+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':d.kind===J.field?y+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>':d.kind===J.tower&&(y+='<div class="sub">Skjuter mot fiender inom 12 meter.</div>')}d.done&&(y+=this.folkExtra(d)),g.innerHTML=y;return}this.v.renderUnitPanel(g,p?this.buildMenu():"")}folkExtra(t){let e="";if(t.kind===J.camp&&t.team===0&&(e+='<div class="btns"><button data-a="pack">Packa l\xE4gret <small>50 Virke tillbaka</small></button></div><div class="sub">+4 i folkgr\xE4ns, arbetare l\xE4mnar h\xE4r. Packa och bygg om d\xE4r du beh\xF6ver.</div>'),t.kind===J.market&&t.team===0){e+='<div class="sub">V\xE4xla 100 mot 75 (25 % f\xF6rlust). Hyrlingar kostar Malm och f\xF6rsvinner efter 5 min.</div><div class="btns">';for(let n=0;n<3;n++)for(let i=0;i<3;i++)n!==i&&(e+=`<button data-a="trade" data-n="${n*3+i}" ${this.v.sim.eco.res[n]>=100?"":'class="no"'}>100 ${si[n]} \u2192 75 ${si[i]}</button>`);e+="</div>"}return e}afford(t){return[this.canAfford(Nn[1]),this.canAfford(Nn[2]),this.canAfford(Nn[3]),this.canAfford(Nn[4]),t?on.map((e,n)=>this.canAfford(on[n])?1:0):0,[0,1,2].map(e=>this.v.sim.eco.res[e]>=100?1:0)]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){let t=[[J.house,"H"],[J.store,"L"],[J.field,"G"],[J.barracks,"K"]],e=this.v.sim.folk[0];return t.push(e===0?[J.tower,"Y"]:e===1?[J.camp,"B"]:e===2?[J.market,"V"]:[J.beacon,"N"]),'<div class="btns build">'+t.map(([n,i])=>`<button data-a="build" data-n="${n}" ${this.canAfford(Nn[n])?"":'class="no"'}>${Wo[n]} <kbd>${i}</kbd><small>${v0(Nn[n])} \xB7 ${Vo[n]/20} s</small></button>`).join("")+"</div>"}}});var Ec,Tc,_0=Ut(()=>{"use strict";Se();Be();_i();_i();Ec=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new ca(this.data,i,i,fo,Ti),this.tex.minFilter=cn,this.tex.magFilter=cn,this.tex.needsUpdate=!0,this.mat=new ge({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new jt},uCamW:{value:new jt},uCam:{value:new L},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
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
        }`}),this.mesh=new zt(new Re(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},Tc=class{constructor(t,e){this.v=t;this.tr=[];this.d=new fe;let n=new Re(1,1),i=900;this.fill=new ns(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new ge({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Ce(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new Es(.1,0),o=new be({color:14209208});for(let l=0;l<40;l++){let c=new zt(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new L,b:new L,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,p)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(p,.13*Math.max(1,p/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=Qo[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,p=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,p)!==2||l(d,At(d,p)+(h===4?2.5:1.85)*e,p,u/Qo[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=hs[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,At(c.x,c.z)+5,c.z,c.hp/hs[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}}});var od,EM,ye,zi,M0=Ut(()=>{"use strict";Se();Ku();ad();Ra();g0();Be();ls();Ts();y0();_0();Yn();Ga();To();_i();Yn();Wa();od=Xo,EM=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],ye=s=>document.getElementById(s),zi=class s{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.formation=0;this.preview=-1;this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=ye("selbox");this.down=null;this.boxing=!1;this.mini=ye("mini");this.miniDrag=!1;this.tmp=new L;this.d=new fe;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.speed=1;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.league=!1;this.goalT=0;this.altKeep=!1;this.rdown=null;this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.forecastKey="";this.forecastCanvas=document.createElement("canvas");this.sim=new Cr(th(),1200),this.sim.setupMatch(),this.crowd=new Ca(t,500);let a=[new at(he.teamA),new at(he.teamB)],o=new Zn(.34,.54,20);o.rotateX(-Math.PI/2);let l=new be({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Ce(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new Zn(.58,.72,24);c.rotateX(-Math.PI/2);let h=new be({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Ce(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new Zn(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new zt(u,new be({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new Sc(this,t,i,r),this.vv=new wc(this,t),this.fogV=new Ec(this,t,e.cam),this.cv=new Tc(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){if(!t.combat.alive[e]){this.agents[e]=null;continue}let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:EM[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:ah[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[p,f]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),x=this.addUnit(d,u,p,f);x>=0&&o.push(x)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new L(e.wx(t),At(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new L(e.x,At(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(t=!1){if(!this.started||this.sim.winner>=0)return!1;try{let e={v:Eo,map:ke,seed:window.__seed,level:this.level,persona:this.persona,state:Om(this.sim)};return localStorage.setItem(t?"skiftet.auto5":"skiftet.manual5",JSON.stringify(e)),!0}catch{return!1}}static hasSave(t=!1){try{return!!localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5")}catch{return!1}}load(t=!1){try{let e=localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5");if(!e)throw new Error("Ingen sparfil");let n=JSON.parse(e);if(n.v!==Eo||!Number.isInteger(n.seed)||![0,1].includes(n.map))throw new Error("Version");if(this.started||n.map!==ke||n.seed!==window.__seed){location.href=location.pathname+"?seed="+n.seed+(n.map?"&map=1":"")+"&load="+(t?"auto":"manual");return}let i=Bm(th(),n.state),r=this.sim.eco.nodes.length;this.sim=i,this.level=n.level,this.persona=n.persona,this.folks=i.folk.slice(),this.applyColors(),this.camp=i.scn?.idx??-1,this.league=i.villages.on,this.league&&this.vv.build(),this.ecoV.restoreNodes(r),this.started=!0,ye("menu").style.display="none",this.ecoV.toast("Partiet laddat")}catch{ye("saveError").textContent="Kunde inte l\xE4sa sparfilen. Prova den andra sparplatsen."}}tips(){let t=this.sim.eco,e=this.sim,n=ye("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0];if(e.scn&&en[e.scn.idx].goal==="harbor"){let f=e.harbor.ports[0];n.style.display="block",ye("showMe").hidden=!1,ye("showMe").onclick=()=>{ye("harborPanel").hidden&&ye("harborToggle").click(),ye("seePort").click()},ye("tip2txt").textContent=f?.work===0?"Kajbygget p\xE5g\xE5r. Beh\xE5ll 60 mat till Fyr\xF6n.":f?.done[0]?f.pledge!==2?"V\xE4lj Ge l\xF6fte och sedan Skicka hj\xE4lp i Hamn.":!f.done[2]&&!f.done[5]&&!f.done[6]?"Skydda hamnen med en vall, p\xE5lhus eller Flytta lager.":"H\xE5ll leden \xF6ppen. F\xF6rsvara hamnen och l\xE4mna mat till f\xE4rjan.":"\xD6ppna Hamn i resursraden. Bygg en kaj f\xF6r att b\xF6rja handla med Fyr\xF6n.";return}let h=e.progress,u=[["Markera en arbetare och h\xF6gerklicka p\xE5 ett tr\xE4d eller en \xE5ker. Visa p\xE5 kartan v\xE4ljer en arbetare \xE5t dig.",h.gathered,-1],["Markera Hj\xE4rtat, tryck T och v\xE4nta tills din nya arbetare \xE4r klar.",h.trained[0]>0,J.hearth,"[data-a=train]"],["Markera en arbetare. Tryck H och klicka p\xE5 gr\xF6n mark. V\xE4nta tills huset \xE4r klart.",h.built[J.house]>0,-1,'[data-a=build][data-n="1"]']];for(this.camp===0?u.push(["Markera en arbetare. Tryck L och bygg ett lager n\xE4ra skogen.",h.built[J.store]>0,-1,'[data-a=build][data-n="2"]'],["Tr\xE4na fler arbetare vid Hj\xE4rtat med T tills du har 24 inv\xE5nare. Skicka arbetare till \xE5krarna om maten tar slut.",i>=24,J.hearth,"[data-a=train]"]):u.push(["Tryck K med en arbetare vald. Bygg en ny kasern f\xF6r att kunna tr\xE4na fler samtidigt.",h.built[J.barracks]>0,-1,'[data-a=build][data-n="4"]'],["Markera kasernen och tr\xE4na en soldat. V\xE4nta tills den \xE4r klar.",h.trained[1]>0,J.barracks,"[data-a=train]"],["V\xE4lj Alla soldater. Tryck C och klicka en bit fr\xE5n byn f\xF6r anfallsmarsch.",h.marched,void 0,"#allsol"],...this.league?[["Klicka p\xE5 en neutral by och v\xE4lj F\xF6rs\xF6rj byn. Samla 60 mat f\xF6rst.",e.villages.list.some(f=>f.owner===0),-2,"[data-a=feed]"]]:[],["V\xE4lj ett Skifte. H\xE5ll pekaren \xF6ver V\xE5tt eller Torrt f\xF6r att se prognosen p\xE5 minikartan. V\xE4nta tills Skiftet \xE4r klart.",e.skifte.level[0]>0,void 0,"#skbtn"],["V\xE4lj din f\xF6rsta forskningsinriktning. Varje nytt Skifte ger ytterligare ett val.",e.research.levels[0].some(f=>f>0),void 0,"#science"]);this.tutIdx<u.length&&u[this.tutIdx][1];)this.tutIdx++;document.querySelectorAll(".guide").forEach(f=>f.classList.remove("guide"));let d=ye("showMe");if(d.hidden=!0,this.tutIdx<u.length&&(this.camp===0||e.tick<1200*25)){let[f,,x,m]=u[this.tutIdx];n.style.display="block",ye("tip2txt").textContent="Steg "+(this.tutIdx+1)+" av "+u.length+" \xB7 "+f,m&&document.querySelector(m)?.classList.add("guide"),d.hidden=x===void 0,d.onclick=()=>{if(x===-1){let g=e.team.findIndex((y,v)=>!y&&!!e.combat.alive[v]&&!e.type[v]&&t.job[v]<4);g>=0&&(this.setSelection([g]),this.rc.moveTo(e.wx(g),e.wz(g)))}else if(x===-2){let g=e.villages.list.findIndex(y=>y.owner<0);if(g>=0){let y=e.villages.list[g];this.setSelection([]),this.ecoV.selectVillage(g),this.rc.moveTo(y.x,y.z)}}else{let g=t.buildings.find(y=>y.team===0&&y.kind===x&&y.done&&!y.dead);g&&(this.setSelection([]),this.ecoV.selectBld(g.id),this.rc.moveTo(g.x,g.z))}};return}let p="";if(e.tick<1800&&!h.gathered?p="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?p=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga arbetare uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:h.trained[0]?i+3>=r?p="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?p="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?p="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(p="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):p="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!p||c.dead){n.style.display="none";return}n.style.display="block",ye("tip2txt").textContent=p}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}enableLeague(){this.league=!0,this.sim.villages.on=!0,this.sim.villages.setup(),this.vv.build()}applyColors(){let t=Tn[this.folks[0]].color,e=Tn[this.folks[1]].color;this.folks[0]===this.folks[1]&&(e=new at(e).multiplyScalar(.55).getHex()),d0(t,e,this.crowd),n0(t,e)}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice(),this.applyColors(),this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new Vi(this.sim,1,Ws(t,e))),ye("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+Tn[this.folks[0]].name+", datorn \xE4r "+Ws(t,e).name+" ("+Tn[this.folks[1]].name+")")}startMission(t,e=!0){this.camp=t;let n=en[t],i=Nd(this.sim,t);this.level=n.level,this.persona=n.persona,this.folks=this.sim.folk.slice(),n.league&&(this.league=!0,this.vv.build()),this.applyColors(),this.sim.ais.push(new Vi(this.sim,1,i)),this.started=!0,ye("menu").style.display="none",e&&(ye("brieftitle").textContent=`Uppdrag ${t+1} av ${en.length}: ${n.name}`,ye("briefbody").innerHTML=n.intro.map(r=>`<p>${r}</p>`).join("")+`<p class="goal">M\xE5l: ${n.goalText}</p><p class="sub">${n.tip}</p>`,ye("brief").style.display="flex",this.paused=!0,ye("briefgo").onclick=()=>{ye("brief").style.display="none",this.paused=!1})}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0&&en[this.camp].goal!=="harbor")try{localStorage.setItem("skiftet.camp",String(Math.max(s.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?He.win():He.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);ye("overtitle").textContent=t?"Seger":"Nederlag",ye("overtitle").className=t?"win":"lose";let r=this.sim.reason,a=r==="sj\xF6handel"?"Du h\xF6ll l\xF6ftet till Fyr\xF6n och tryggade leden":r==="l\xF6ftesbrott"?"L\xF6ftet till Fyr\xF6n br\xF6ts":r==="hamnbas"?"Du f\xF6rlorade Hj\xE4rtat":r==="f\xF6rbund"?t?"Byarna skrev under f\xF6rbundet":"Datorn samlade byarna i ett f\xF6rbund":r==="\xF6verlevde"?"Du h\xF6ll ut och Skiftet gick \xF6ver":r==="h\xF6vding"?"H\xF6vdingen f\xF6ll och riket f\xF6ll med honom":r==="handledning"?"Byn klarar vintern":t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll";ye("overtxt").textContent=`${a} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let o=ye("nextm");o.style.display=t&&this.camp>=0&&this.camp+1<en.length?"inline-block":"none",ye("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused||this.over)&&(t=0),this.started&&!this.over&&(this.saveT+=t,this.tipsT+=t,this.saveT>=30&&(this.saveT=0,this.save(!0)||this.ecoV.toast("Kunde inte autospara. Kontrollera ledigt utrymme.")),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25)*this.speed;let n=0,i=1/Xa;for(;this.acc>=i&&n<20&&this.sim.winner<0;)this.sim.step(),this.acc-=i,n++;n===20&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=sn.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?He.shot():He.hit())}if(l.kind==="destroyed"&&He.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&He.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.groups=this.groups.map(h=>h.filter(u=>u!==l.unit)),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1;if(!h&&(c.vis??1)<.02){this.crowd.release(c),this.agents[l]=null;continue}let u=(a.px[l]+(a.x[l]-a.px[l])*r)/ft,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/ft,p=a.team[l]===0||a.fog.at(0,u,d)===2,f=h&&p?1:0;c.vis=c.vis??1,c.vis+=(f-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5,h&&a.harbor.bridge(u,d)&&(c.sink=At(u,d)-Math.max(3,a.skifte.sea+.45));let x=a.x[l]-a.px[l],m=a.z[l]-a.pz[l],g=x*x+m*m>4,y=h&&!g&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?g?"walk":y?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(x,m)/ft*Xa),g?c.targetYaw=Math.atan2(x,m):y&&(c.targetYaw=a.combat.face[l]/1e3)}if(this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.goalT-=t,this.goalT<=0){this.goalT=.5;let l=Fd(this.sim),c=ye("goal");c.textContent=l,c.style.display=l&&this.started?"block":"none"}this.vv.update(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*Xa;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/ft,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/ft,h=At(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),At(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1),this.ecoV.selVillage=-1;for(let n of t)this.sim.team[n]===0&&this.sim.combat.alive[n]&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let p=0;p<this.sim.count;p++)this.sim.team[p]!==0||!this.visible(p)||this.screenOf(p,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(p);let d=u.filter(p=>this.sim.type[p]!==0);this.setSelection(d.length&&!this.altKeep?d:u,r)}command(t,e,n=!1){if(!this.selected.size&&this.ecoV.selBld<0)return;let i=this.rc.groundAt(new Rt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!i)return;let r=[...this.selected].filter(a=>this.sim.type[a]!==0&&this.sim.combat.alive[a]);if(r.length){let a=this.pick(t,e);if(a>=0&&this.sim.team[a]!==0){this.sim.command({type:"attack",append:n,ids:r,target:a}),this.flash(this.sim.wx(a),this.sim.wz(a));return}let o=this.ecoV.buildingAt(t,e),l=o>=0?this.sim.eco.buildings[o]:null;if(l&&l.team!==0&&!l.dead&&this.sim.fog.at(0,l.x,l.z)>0){this.sim.command({type:"attack",append:n,ids:r,tbld:o}),this.flash(l.x,l.z);return}}this.ecoV.context(t,e,i.x,i.z,n)||this.moveTo(i.x,i.z,n)}flash(t,e){this.marker.position.set(t,At(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e,n=!1){this.selected.size&&(this.sim.command({type:"move",append:n,formation:this.formation,ids:[...this.selected].sort((i,r)=>i-r),x:t,z:e}),this.marker.position.set(t,At(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new Rt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",append:n.shiftKey,formation:this.formation,ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&(this.rdown={x:n.clientX,y:n.clientY})}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===2&&this.rdown){let i=this.rdown;this.rdown=null,!this.rc.wasDrag&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=7&&this.command(n.clientX,n.clientY,n.shiftKey);return}if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.altKeep=n.altKey,this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&this.sim.team[this.lastTap.id]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.vv.pick(n.clientX,n.clientY);if(o>=0){this.setSelection([]),this.ecoV.selectVillage(o),this.lastTap={t:a,id:r};return}let l=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);l>=0&&this.sim.eco.buildings[l].team===0?(this.setSelection([]),this.ecoV.selectBld(l)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(!this.started||this.paused||this.over||n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>this.sim.combat.alive[l]);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.ecoV.cancelPlace(),this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*Ye*1.15,z:(a-.5)*2*Ye*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z,n.shiftKey):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=od.map(()=>0);for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga. Shift + h\xF6gerklick k\xF6ar n\xE4sta order. En ruta \xF6ver b\xE5de arbetare och soldater v\xE4ljer bara soldaterna (h\xE5ll Alt f\xF6r alla).<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 , lediga soldater \xB7 . lediga arbetare \xB7 - alla soldater \xB7 Ctrl+1..9 grupper \xB7 h\xE5ll h\xF6ger och dra f\xF6r att flytta kartan \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<od.length;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${od[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);if(i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,r){let a=document.createElement("button"),o=["Kompakt","Linje","Utspridd"];a.textContent=o[this.formation],a.title="V\xE4xla formation f\xF6r n\xE4sta marsch",a.onclick=()=>{this.formation=(this.formation+1)%o.length,a.textContent=o[this.formation]},t.querySelector(".cmd").append(a)}t.querySelectorAll(".cmd button[data-k]").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=Ye*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=At(l,c),u,d,p;if(h<.15){let x=Math.min(1,-h/3);u=34-14*x,d=96-30*x,p=120-25*x}else if(Un(l,c,-3.5))u=40,d=100,p=118;else{let x=Math.min(1,(h-.5)/12);u=128+70*x,d=140+20*x-30*x*x,p=78+90*x;let m=(At(l-1.5,c-1.5)-At(l+1.5,c+1.5))*10;u+=m,d+=m,p+=m}let f=(a*180+o)*4;i.data[f]=u,i.data[f+1]=d,i.data[f+2]=p,i.data[f+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=yi(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-vi+n)*r:0,(-vi+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){if(this.shiftPulse=10,matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=ye("skflash");e.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",e.style.opacity="1",setTimeout(()=>{e.style.opacity="0"},2600)}projectForecast(t,e){let{grid:n,skifte:i}=this.sim;this.projected||(this.projected=new zt(new oe,new be({transparent:!0,opacity:.48,depthWrite:!1,side:hn})),this.scene.add(this.projected));let r=[];t.forEach((a,o)=>{if(!a)return;let l=n.ox+o%n.n,c=n.oz+Math.floor(o/n.n);for(let[h,u]of[[0,0],[0,1],[1,1],[1,1],[1,0],[0,0]])r.push(l+h,Math.max(At(l+h,c+u),i.sea)+.18,c+u)}),this.projected.geometry.dispose(),this.projected.geometry=new oe,this.projected.geometry.setAttribute("position",new Zt(r,3)),this.projected.material.color.setHex(e?16761943:3202559)}drawForecast(t,e,n){let i=this.sim,r=i.skifte,a=r.revealed(0)?r.pending.variant:ye("skpop").style.display==="flex"?this.preview:-1,o=e/(n*2),l=d=>(d+n)*o,c=i.eco.startSites[1];if(c&&!i.fog.at(0,c.x,c.z)&&(t.strokeStyle="#ff9274",t.lineWidth=2,t.strokeRect(l(c.x)-4,l(c.z)-4,8,8)),this.projected&&(this.projected.visible=a===0||a===1),a!==0&&a!==1)return;let h=r.stage+"/"+r.sea+"/"+a,u=i.grid;if(h!==this.forecastKey){this.forecastKey=h;let d=this.forecastCanvas;d.width=d.height=u.n;let p=d.getContext("2d");p.fillStyle=a===0?"#3ccfffcc":"#f7d06bd9";let f=r.forecast(a);this.projectForecast(f,a),f.forEach((x,m)=>{x&&p.fillRect(m%u.n,Math.floor(m/u.n),1,1)})}t.drawImage(this.forecastCanvas,l(u.ox),l(u.oz),u.n*o,u.n*o),t.strokeStyle="#ff563f",t.lineWidth=2;for(let d of i.eco.buildings)!d.dead&&!d.team&&r.threatened(a,d.x,d.z)&&(t.beginPath(),t.arc(l(d.x),l(d.z),5,0,2*Math.PI),t.stroke())}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=Ye*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.dead||o.team&&!r.fog.at(0,o.x,o.z)||o.kind===J.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===J.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);for(let o of this.sim.villages.on?this.sim.villages.list:[])t.beginPath(),t.arc(i(o.x),i(o.z),4,0,6.3),t.fillStyle=o.owner<0?"#999":"#"+Tn[this.folks[o.owner]].color.toString(16).padStart(6,"0"),t.fill(),t.strokeStyle="#fff",t.lineWidth=1,t.stroke();this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),this.drawForecast(t,e,n);for(let[o,l]of r.harbor.ports.entries()){let c=i(l.x),h=i(l.z);t.save(),t.strokeStyle=o?"#ff8b79":"#83f0d7",t.lineWidth=1.6,t.beginPath(),t.moveTo(c-4,h-3),t.lineTo(c,h+3),t.lineTo(c+4,h-3),t.stroke(),t.beginPath(),t.moveTo(c,h-5),t.lineTo(c,h+3),t.stroke(),!o&&l.blocked&&(t.strokeStyle="#ff4f32",t.beginPath(),t.arc(c,h,7,0,Math.PI*2),t.stroke()),!o&&l.done[0]&&(t.beginPath(),t.setLineDash([2,2]),t.moveTo(c,h),t.lineTo(i(l.x-13),h),t.stroke()),t.restore()}t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new Rt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}}});var H0={};$0(H0,{mapSeed:()=>Ds});function DM(){let s=De.getDrawingBufferSize(new Rt),t=new Ke(s.x,s.y,{type:un,samples:4,stencilBuffer:!0});Xn=new cc(De,t),Xn.addPass(new hc(yn,ue.cam)),Xn.addPass(w0),Xn.addPass(C0),Xn.addPass(new uc),Xn.setSize(innerWidth,innerHeight),Xn.setPixelRatio(De.getPixelRatio()),w0.resolution.set(s.x/2,s.y/2)}function Is(s){Wn=s;let t=devicePixelRatio||1;De.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;De.shadowMap.enabled=e>0,bn.sun.castShadow=e>0,e>0&&(bn.sun.shadow.mapSize.set(e,e),bn.sun.shadow.map?.dispose(),bn.sun.shadow.map=null,bn.sun.shadow.bias=-4e-4,bn.sun.shadow.normalBias=.05,bn.sun.shadow.radius=s==="high"?3:2),yn.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),xd.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(Xn||DM(),Xn.setPixelRatio(De.getPixelRatio()),Xn.setSize(innerWidth,innerHeight)),Pa.uPx.value=De.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(Fi?"auto":s)))}function P0(){De.setSize(innerWidth,innerHeight,!1),ue.resize(innerWidth,innerHeight),Xn?.setSize(innerWidth,innerHeight),C0.uniforms.uRes.value.set(innerWidth*De.getPixelRatio(),innerHeight*De.getPixelRatio()),Pa.uPx.value=De.getPixelRatio()*innerHeight/1e3}function La(s){Ls=(s%24+24)%24,bn.update(Ls),dt("hour").value=String(Ls);let t=Math.floor(Ls),e=Math.floor((Ls-t)*60);dt("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),De.toneMappingExposure=bn.exposure}function Uc(){fr.length=0,Dc=1,k0=performance.now(),L0("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function L0(s,t=!0){dt("card").style.display="block",dt("cardtxt").textContent=s,dt("cardcopy").textContent="Kopiera",dt("cardcopy").style.display=t?"inline-block":"none",dt("cardclose").style.display=t?"inline-block":"none";let e=dt("res");e.style.display="block",e.textContent=s}function NM(){Dc=0;let s=[...fr].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=fr.reduce((o,l)=>o+l,0)/fr.length,n=De.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet \xB7 m\xE4tning
GPU: ${r}
Kvalitet: ${Fi?"auto ("+Wn+")":Wn}
Uppl\xF6sning: ${De.domElement.width}x${De.domElement.height}
Enheter: ${ko.count+Et.crowd.count}
Bildrutor: ${fr.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;L0(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:fr.length,quality:Wn,units:ko.count+Et.crowd.count,w:De.domElement.width,h:De.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}function I0(){let s=zM.getDelta(),t=Math.min(s,.1);ce.time.value+=t,Pc&&La(Ls+t*.35),Pa.uNight.value=bn.glow,td.uNight.value=bn.glow,ks+=(Et.sim.skifte.sea-ks)*(window.__seaSnap?1:Math.min(1,t*.35)),gd.position.y=ks,dn.uSea.value=ks;let e=Et.sim.skifte,n=e.pending,i=n?.variant===0&&e.revealed(0);ce.tide.value.set(ks,i?Math.max(0,1-(n.at-Et.sim.tick)/1200):0),fd?.(s),ue.update(t,ce.time.value),ko.update(t),fd||(Et.fogV.on=Et.started,Et.update(t,ue.dist),kM(ks,Wn==="low",dd.matches),LM()),IM(Wn==="high"&&Et.started&&ue.target.x<5);let r=ce.time.value;ld.mesh.visible=Wn!=="low"&&!dd.matches,ld.mesh.visible&&ld.update(r+ce.tide.value.y*6),Cc.position.y=ks+.3+Math.sin(r*1.1)*.06,Cc.rotation.z=Math.sin(r*.9)*.025,Cc.rotation.x=Math.sin(r*.7+1)*.02;let a=r*.012,o=-66+Math.cos(a)*12,l=Math.sin(a)*44;cd.position.set(o,ks+.3+Math.sin(r*1.3)*.07,l),cd.rotation.set(Math.sin(r*.8)*.02,Math.atan2(-Math.cos(a)*44,- -Math.sin(a)*12*-1),Math.sin(r*1)*.045),cd.rotation.y=-Math.atan2(Math.cos(a)*44,-Math.sin(a)*12)+0;let c=sn.clamp(ue.dist*.95+16,34,100),h=bn.sun.shadow.camera;if(h.left=-c,h.right=c,h.top=c,h.bottom=-c,h.near=10,h.far=340,h.updateProjectionMatrix(),bn.follow(ue.target,2*c/Math.max(512,bn.sun.shadow.mapSize.x)),De.toneMappingExposure=bn.exposure,Xn&&Wn==="high"?Xn.render(t):De.render(yn,ue.cam),Co+=s,Ac++,Co>.5&&(UM.textContent=`${(Ac/Co).toFixed(0)} fps \xB7 ${(Co/Ac*1e3).toFixed(1)} ms \xB7 ${Wn}${Fi?" (auto)":""}`,Co=0,Ac=0),Dc&&(fr.push(s*1e3),performance.now()-k0>1e4&&NM()),Fi&&!ue.introOn&&(kc+=s,ud+=s,hd++,kc>3)){let u=ud/hd*1e3;kc=0,ud=0,hd=0,u>30&&Wn!=="low"?(S0=!0,Is(Wn==="high"?"med":"low")):u<9&&Wn!=="high"&&!S0&&Is(Wn==="low"?"med":"high")}E0+=s,E0>22&&(dt("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(I0)}function Po(s){dt("saveStatus").textContent="",Et.paused=s,FM.style.display=s?"flex":"none"}var Ve,ka,TM,Ds,pd,De,yn,ue,bn,md,AM,T0,gd,xd,RM,A0,yT,ld,dd,CM,PM,R0,Cc,cd,ko,Et,kM,LM,IM,pr,Wn,Fi,w0,C0,Xn,dt,UM,Lc,Pc,Ls,fr,Dc,k0,S0,zM,Co,Ac,kc,hd,ud,E0,_T,ks,vd,D0,Rc,fd,bd,U0,Ic,N0,yd,FM,z0,F0,O0,B0,V0=Ut(()=>{"use strict";Se();Cm();Pm();Im();Yu();Nm();Ri();Ku();To();qm();Ym();dc();$m();t0();Ra();Ra();c0();ad();p0();m0();Be();Tr();ls();Be();Ts();M0();Ve=new URLSearchParams(location.search),ka=parseInt(Ve.get("camp")??"-1",10),TM=ka>=0&&en[ka]?en[ka].seed:parseInt(Ve.get("seed")??"",10)||7,Ds=Xc(TM);Jc();window.__seed=Ds;pd=document.getElementById("c"),De=new nr({canvas:pd,antialias:!0,stencil:!0,powerPreference:"high-performance"});De.outputColorSpace=$e;De.toneMapping=uo;De.shadowMap.enabled=!0;De.shadowMap.type=ho;yn=new la,ue=new Mc(pd),bn=new pc(yn),md=parseFloat(Ve.get("t")??"16.4");bn.update(md);AM=performance.now(),T0=tm(360);yn.add(T0);gd=Vm(em(512));yn.add(gd);xd=Jm(yn,16e3),RM=s0(yn),A0=[...xd.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=yi(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;A0.push({x:t.x,z:t.z,r:e,a:.5})}yn.add(Qm(A0));yT=f0(yn),ld=new _c(yn,12),dd=matchMedia("(prefers-reduced-motion: reduce)"),CM=di("A"),PM=i0("A"),R0=()=>{let s=new zt(PM,CM);return s.castShadow=!0,s.receiveShadow=!0,yn.add(s),s},Cc=R0();Cc.position.set(-45.5,.3,13.2);cd=R0(),ko=new Ca(yn,120),Et=new zi(yn,ue,pd,RM.objects,xd.hide),kM=Xm(yn,Et,T0,ue.cam),LM=jm(Et),IM=Gm(yn,gd,De),pr=null,Wn="high",Fi=!0,w0=new Ta(new Rt(512,512),.34,.65,1),C0=new Ea({uniforms:{tDiffuse:{value:null},uRes:{value:new Rt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),Xn=null;addEventListener("resize",P0);dt=s=>document.getElementById(s),UM=dt("fps"),Lc=dt("panel"),Pc=!1,Ls=md;dt("gear").onclick=()=>{Lc.style.display=Lc.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{if(s.code==="F3"&&(dt("fps").style.display=dt("fps").style.display==="none"?"block":"none"),!(!Et.started||Et.sim.winner>=0||s.repeat||dt("brief").style.display==="flex")){if(s.code==="KeyP"){Po(!Et.paused);return}s.code==="Escape"&&(Et.paused?Po(!1):dt("harborPanel").hidden?dt("tracks").hidden?dt("skpop").style.display==="flex"?dt("skpop").style.display="none":Et.ecoV.placing?Et.ecoV.cancelPlace():Et.amoveMode?(Et.amoveMode=!1,Et.canvas.style.cursor="",Et.ecoV.toast("Anfallsmarsch avbruten")):Lc.style.display==="block"?Lc.style.display="none":Po(!0):dt("tracks").hidden=!0:dt("harborPanel").hidden=!0)}});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(Fi=!0,kc=0,Is("med")):(Fi=!1,Is(t))});dt("hour").oninput=s=>{Ls=parseFloat(s.target.value),La(Ls)};dt("play").onclick=()=>{Pc=!Pc,dt("play").classList.toggle("on",Pc)};dt("goldn").onclick=()=>La(17.6);dt("night").onclick=()=>La(22.5);dt("edge").onclick=()=>{ue.edge=!ue.edge,dt("edge").classList.toggle("on",ue.edge)};dt("intro").onclick=()=>{ue.intro=0,ue.introOn=!0};dt("stress").onclick=()=>{pr||(pr=Et.stress(400),ue.introOn=!1)};fr=[],Dc=0,k0=0;dt("bench").onclick=Uc;dt("benchbtn").onclick=Uc;dt("cardclose").onclick=()=>{dt("card").style.display="none"};dt("cardcopy").onclick=()=>{navigator.clipboard?.writeText(dt("cardtxt").textContent??"").then(()=>{dt("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!Dc&&Uc()});S0=!1,zM=new pa,Co=0,Ac=0,kc=0,hd=0,ud=0,E0=0,_T=new L,ks=0;vd=dt("folk");Tn.forEach((s,t)=>vd.add(new Option(s.name,String(t))));D0=()=>{dt("folkinfo").textContent=Tn[vd.selectedIndex].info};vd.onchange=D0;D0();dt("seaLearn").onclick=()=>{location.search="?start=1&camp="+en.findIndex(s=>s.goal==="harbor")};dt("speedGame").onclick=()=>{Et.speed=Et.speed===4?1:Et.speed*2,dt("speedGame").textContent=Et.speed+"\xD7"};dt("learn").onclick=()=>{location.href=location.pathname+"?start=1&camp=0"};dt("science").onclick=()=>{dt("harborPanel").hidden=!0;let s=dt("tracks"),t=Et.sim.research;if(!s.hidden){s.hidden=!0;return}dt("skpop").style.display="none",s.textContent="Ett permanent val per inl\xE4rt Skifte. Tv\xE5 steg per inriktning.",Fa.forEach((e,n)=>{let i=t.levels[0][n],r=document.createElement("button");r.disabled=i>=2||!t.available(0),r.textContent=e.title+" \xB7 "+i+"/2";let a=document.createElement("small");a.textContent=e.effects[i]??"F\xE4rdigforskat",r.append(a),r.onclick=()=>{Et.sim.command({type:"research",ids:[],kind:n}),s.hidden=!0},s.append(r)}),s.hidden=!1};Rc=Ve.get("q");Rc==="low"||Rc==="med"||Rc==="high"?(Fi=!1,Is(Rc)):(Fi=!0,Is("med"));La(md);P0();ue.introOn=!dd.matches&&Ve.get("intro")!=="0";Ve.get("measure")==="1"&&!["start","load","stress"].some(s=>Ve.has(s))&&(Fi=!1,dt("menu").style.display="none",Et.fogV.on=!1,Et.fogV.update(),fd=l0(ko,ue,Is));Ve.get("start")&&ka>=0&&en[ka]?Et.startMission(ka,!Ve.get("nobrief")):Ve.get("start")&&(Ve.get("league")&&Et.enableLeague(),Et.start(parseInt(Ve.get("ai")??"1",10),parseInt(Ve.get("p")??"0",10),parseInt(Ve.get("f")??"0",10),parseInt(Ve.get("of")??"-1",10)));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>{dt("leaguechk").checked&&Et.enableLeague(),Et.start(parseInt(s.dataset.lv,10),parseInt(dt("persona").value,10),parseInt(dt("folk").value,10))});bd=ke?"&map=1":"";dt("mapsize").value=String(ke);dt("mapsize").onchange=()=>{location.href=location.pathname+"?seed="+Ds+(dt("mapsize").value==="1"?"&map=1":"")};dt("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s+bd};dt("seedtxt").textContent="Karta "+Ds;U0=()=>{let s=Et.save()?"Partiet sparat":"Kunde inte spara. Kontrollera ledigt utrymme.";dt("saveStatus").textContent=s,Et.ecoV.toast(s)};dt("savebtn").onclick=U0;dt("loadbtn").onclick=()=>{zi.hasSave()||zi.hasSave(!0)?Et.load(!zi.hasSave()):Et.ecoV.toast("Inget sparat parti")};Ve.has("load")&&Et.load(Ve.get("load")==="auto");zi.hasSave()&&(dt("contbtn").style.display="inline-block",dt("contbtn").onclick=()=>Et.load());zi.hasSave(!0)&&(dt("autoBtn").hidden=!1,dt("autoBtn").onclick=()=>Et.load(!0));try{localStorage.getItem("skiftet.save")&&(dt("saveError").textContent="En \xE4ldre sparfil finns kvar. Den kr\xE4ver f\xF6reg\xE5ende spelversion.")}catch{dt("saveError").textContent="Webbl\xE4saren till\xE5ter inte lokala sparfiler."}dt("tipx").onclick=()=>{Et.tipOff=!0,document.querySelectorAll(".guide").forEach(s=>s.classList.remove("guide")),dt("tip2").style.display="none"};dt("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+Et.level+"&p="+Et.persona+"&f="+Et.folks[0]+"&of="+Et.folks[1]+"&seed="+Ds+bd+(Et.camp>=0?"&camp="+Et.camp:"")+(Et.league&&Et.camp<0?"&league=1":"")};Ve.get("stress")&&(pr=Et.stress(parseInt(Ve.get("stress"),10)));if(Ve.get("cam")){let[s,t,e,n]=Ve.get("cam").split(",").map(Number);ue.target.set(s,2.5,t),ue.tT.set(s,2.5,t),ue.dist=ue.tDist=e,n!==void 0&&(ue.yaw=ue.tYaw=n),ue.introOn=!1}setTimeout(()=>{dt("loading").style.opacity="0",setTimeout(()=>dt("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-AM;window.__setHour=La;window.__runBench=Uc;window.__setQ=s=>{Fi=!1,Is(s)};window.__crowd=ko;window.__cam=(s,t,e,n)=>{ue.target.set(s,2.5,t),ue.tT.set(s,2.5,t),ue.dist=ue.tDist=e,ue.yaw=ue.tYaw=n,ue.introOn=!1};window.__stressPos=()=>pr;window.__stress=s=>(pr||(pr=Et.stress(s)),pr);window.__view=Et;window.__bot=(s,t)=>{Et.sim.ais.push(new Vi(Et.sim,0,Ws(s,t)))};I0();addEventListener("pointerdown",()=>{He.init(),He.startMusic(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&He.click()},!0);Ic=dt("vol"),N0=dt("mute"),yd=()=>{let s=!1;try{s=localStorage.getItem("skiftet.mute")==="1"}catch{}He.set(parseFloat(Ic.value),s),N0.textContent=s?"Ljud av":"Ljud p\xE5"};try{Ic.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}Ic.oninput=()=>{try{localStorage.setItem("skiftet.vol",Ic.value)}catch{}yd()};N0.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}yd()};yd();FM=dt("pausemenu");window.__setPause=Po;z0=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+Et.level+"&p="+Et.persona+"&f="+Et.folks[0]+"&of="+Et.folks[1]+"&seed="+Ds+bd+(Et.camp>=0?"&camp="+Et.camp:"")+(Et.league&&Et.camp<0?"&league=1":""))},F0=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+Ds)};dt("pm-resume").onclick=()=>Po(!1);dt("pm-restart").onclick=z0;dt("pm-new").onclick=F0;dt("pm-save").onclick=U0;dt("restartbtn").onclick=z0;dt("newbtn").onclick=F0;dt("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+Ds};{let s=zi.campDone(),t=dt("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+en.map((e,n)=>`<button data-c="${n}" ${n>s&&e.goal!=="harbor"?'disabled style="opacity:.4"':""} style="margin:2px">${n+1}. ${e.name}</button>`).join(""),t.querySelectorAll("button").forEach(e=>e.onclick=()=>{let n=parseInt(e.dataset.c,10);n>s&&en[n].goal!=="harbor"||(location.href=location.pathname+`?start=1&camp=${n}`)}),dt("nextm").onclick=()=>{location.href=location.pathname+`?start=1&camp=${Et.camp+1}`}}O0=dt("music"),B0=()=>{let s=!0;try{s=localStorage.getItem("skiftet.music")!=="0"}catch{}He.setMusic(s),O0.textContent=s?"Musik p\xE5":"Musik av"};O0.onclick=()=>{try{localStorage.setItem("skiftet.music",localStorage.getItem("skiftet.music")==="0"?"1":"0")}catch{}B0()};B0();setInterval(()=>{if(!Et.started)return;let s=Et.sim,t=0;if(s.skifte.pending)t=2;else for(let e of s.eco.buildings)if(!(e.team!==0||e.dead||e.kind===3)){for(let n=0;n<s.count&&t===0;n++)s.team[n]===1&&s.combat.alive[n]&&s.type[n]!==0&&Math.abs(s.x[n]/256-e.x)<24&&Math.abs(s.z[n]/256-e.z)<24&&(t=1);if(t)break}He.setMood(t)},1e3)});new URLSearchParams(location.search).has("coast")?Promise.resolve().then(()=>(Rm(),H_)):(document.getElementById("coastLaunch").onclick=()=>{location.search="?coast=1"},Promise.resolve().then(()=>(V0(),H0)));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
