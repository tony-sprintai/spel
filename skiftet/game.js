"use strict";(()=>{var C0=Object.defineProperty;var Nt=(s,t)=>()=>(s&&(t=s(s=0)),t);var P0=(s,t)=>{for(var e in t)C0(s,e,{get:t[e],enumerable:!0})};var Ma,wo,Rc=Nt(()=>{"use strict";Ma=[{title:"Ekonomi",effects:["+2 i b\xE4rf\xF6rm\xE5ga","+4 i b\xE4rf\xF6rm\xE5ga totalt"]},{title:"Samh\xE4lle",effects:["+2 folk per hus och snabbare trohet","+4 folk per hus och \xE4nnu snabbare trohet"]},{title:"Anpassning",effects:["10 % billigare Skiften","20 % billigare Skiften totalt"]}],wo=class{constructor(t){this.sim=t;this.levels=[[0,0,0],[0,0,0]]}available(t){return this.sim.skifte.level[t]-this.levels[t].reduce((e,n)=>e+n,0)}choose(t,e){!Number.isInteger(e)||!Ma[e]||!this.levels[t]||this.available(t)<1||this.levels[t][e]>=2||(this.levels[t][e]++,this.sim.eco.msg(Ma[e].title+" \xB7 "+Ma[e].effects[this.levels[t][e]-1],t))}}});var Ce,di,So,ld,Di,cd,rs=Nt(()=>{"use strict";Ce=(globalThis.__MAP|0)===1?1:0,di=Ce?104:80,So=di*2,ld=Ce?98:70,Di=Ce?112:95,cd=Ce?21e3:14e3});function Ni(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var k0,wa,Cc,Ui,We,Rn,oe,cr=Nt(()=>{"use strict";k0=.5*(Math.sqrt(3)-1),wa=(3-Math.sqrt(3))/6,Cc=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],Ui=class{constructor(t=1){this.perm=new Uint8Array(512);let e=Ni(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=(t+e)*k0,i=Math.floor(t+n),r=Math.floor(e+n),a=(i+r)*wa,o=t-(i-a),l=e-(r-a),c=o>l?1:0,h=o>l?0:1,u=o-c+wa,d=l-h+wa,p=o-1+2*wa,f=l-1+2*wa,x=i&255,m=r&255,g=this.perm,b=0,v=.5-o*o-l*l;if(v>0){let y=Cc[g[x+g[m]]&7];v*=v,b+=v*v*(y[0]*o+y[1]*l)}if(v=.5-u*u-d*d,v>0){let y=Cc[g[x+c+g[m+h]]&7];v*=v,b+=v*v*(y[0]*u+y[1]*d)}if(v=.5-p*p-f*f,v>0){let y=Cc[g[x+1+g[m+1]]&7];v*=v,b+=v*v*(y[0]*p+y[1]*f)}return 70*b}fbm(t,e,n=4,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.n2(t*o,e*o),c+=a,a*=r,o*=i;return l/c}},We=(s,t,e)=>s<t?t:s>e?e:s,Rn=(s,t,e)=>s+(t-s)*e,oe=(s,t,e)=>{let n=We((e-s)/(t-s),0,1);return n*n*(3-2*n)}});function I0(s){return-36+11*Math.sin(s*.045+1.3)+5*Math.sin(s*.11+.4)+4*vn.n2(s*.03,3.1)}function At(s,t){let e=I0(t),n=s-e,i=Math.max(Math.abs(s),Math.abs(t)),r=oe(112,86,i),a=oe(6,46,n),o=vn.fbm(s*.028+4,t*.028-2,4)*5.2+hr.fbm(s*.09,t*.09,3)*.9,l=Math.pow(Math.max(0,1-Math.abs(vn.n2(s*.02+9,t*.02+1))),3)*6*oe(-6,-44,t),c=oe(-30,-62,t)*11*(.55+.45*hr.n2(s*.045,t*.045)),h=2.3+o*a+l*a+c*a,u=Math.hypot(s-ud.x,(t-ud.z)*1.15),d=1-oe(24,46,u);h=Rn(h,2.5+.35*hr.n2(s*.08,t*.08),d);let p=Math.hypot(s-Ds.x,t-Ds.z);h-=4.2*Math.exp(-(p*p)/(Ds.r*Ds.r*.75))*(1-oe(0,1,0));let f;if(n<0)f=-(.9+We(-n*.11,0,5.5))+hr.n2(s*.05,t*.05)*.2;else{let x=oe(0,9,n);f=Rn(-.9+n*.16,h,x),n<5.5&&(f=Math.max(f,-.9+n*.22))}return Rn(-4.5,f,r)}function Bn(s,t){let n=At(s+.6,t)-At(s-.6,t),i=At(s,t+.6)-At(s,t-.6);return Math.hypot(n,i)/(2*.6)}function as(s,t){let e=1e9;for(let i of L0)for(let r=0;r<i.length-1;r++){let[a,o]=i[r],[l,c]=i[r+1],h=l-a,u=c-o,d=s-a,p=t-o,f=We((h*d+u*p)/(h*h+u*u),0,1);e=Math.min(e,Math.hypot(s-(a+h*f),t-(o+u*f)))}let n=hr.n2(s*.5,t*.5)*.35;return 1-oe(.9+n,1.9+n,e)}function mi(s){let t=$n.find(e=>e.id===s);if(!t)throw new Error(s);return t}function ur(s,t,e=0){for(let n of $n)if(Math.hypot(s-n.x,t-n.z)<n.r+e)return!0;return!1}function Eo(s,t,e=0,n){for(let i of dr){if(n&&i.id!==n)continue;let r=mi(i.id),a=s-r.x,o=t-r.z;if(i.r){if(Math.hypot(a,o)<i.r+e)return!0;continue}let l=Math.cos(r.rot),c=Math.sin(r.rot),h=a*l-o*c,u=a*c+o*l;if(Math.abs(h)<i.hw+e&&Math.abs(u-i.cz)<i.hd+e)return!0}return!1}function Cn(s,t,e=0){return Math.hypot(s-Ds.x,t-Ds.z)<Ds.r+3+e}function dd(){let s=So,t=-di,e=new Uint8Array(s*s);for(let p=0;p<s;p++)for(let f=0;f<s;f++){let x=t+f+.5,m=t+p+.5;e[p*s+f]=At(x,m)>=.25&&Bn(x,m)<=.9&&!Cn(x,m,-1.5)?1:0}let n=new Uint8Array(s*s),i=Math.floor(4-t),a=[Math.floor(12-t)*s+i];n[a[0]]=1;for(let p=0;p<a.length;p++){let f=a[p],x=f%s,m=f/s|0;for(let g=0;g<4;g++){let b=x+[1,-1,0,0][g],v=m+[0,0,1,-1][g];if(b<0||v<0||b>=s||v>=s)continue;let y=v*s+b;n[y]||!e[y]||(n[y]=1,a.push(y))}}let o=null,l=-1e9,c=di-18,h=Ce?80:44,u=Ce?135:90,d=Ce?108:62;for(let p=-c;p<=c;p+=3)for(let f=-c;f<=c;f+=3){let x=Math.hypot(f-4,p);if(x<h||x>u)continue;let m=!0,g=0;for(let v=0;v<16&&m;v++)for(let y of[6,12,17]){let T=f+Math.cos(v*.3927)*y,S=p+Math.sin(v*.3927)*y,A=Math.floor(S-t)*s+Math.floor(T-t);if(!e[A]||!n[A]){m=!1;break}g+=Bn(T,S)}if(!m||At(f,p)<1.2)continue;let b=Math.min(x,Ce?120:70)-g*2-Math.abs(x-d)*.2;b>l&&(l=b,o={x:f,z:p})}return o}function Pc(s){for(let t=0;t<40;t++){let e=s+t*131;vn=new Ui(e),hr=new Ui(19+(e-7)*13),hd=e;let n=$n.findIndex(i=>i.id==="enemy");if(n>=0&&$n.splice(n,1),fi=dd(),fi)return $n.push({id:"enemy",x:fi.x,z:fi.z,rot:0,r:20}),e}return hd}var pi,cn,vn,hr,hd,ud,Ds,L0,$n,dr,fi,Xe=Nt(()=>{"use strict";cr();rs();pi=240,cn=ld,vn=new Ui(7),hr=new Ui(19),hd=7,ud={x:2,z:2};Ds={x:34,z:24,r:9};L0=[[[4,8],[2,14],[-1,16]],[[4,8],[-4,8],[-12,5],[-21,6],[-30,9]],[[4,8],[12,6],[20,2],[24,-4]],[[-4,8],[-8,0],[-10,-8]],[[12,6],[18,12],[22,8]],[[20,2],[30,-8],[32,-14]],[[2,14],[-6,17],[-14,19]],[[4,8],[3,2],[5,-6],[8,-14],[14,-22]]];$n=[{id:"hearth",x:4,z:0,rot:0,r:8},{id:"house1",x:-8,z:-6,rot:.4,r:3.4},{id:"house2",x:-13,z:3,rot:-.3,r:3.4},{id:"house3",x:-6,z:12,rot:.9,r:3.4},{id:"house4",x:13,z:-9,rot:-.5,r:3.4},{id:"house5",x:-18,z:-5,rot:.2,r:3.4},{id:"store",x:-1,z:17,rot:.1,r:5},{id:"field1",x:17,z:13,rot:.15,r:6},{id:"field2",x:25,z:7,rot:-.1,r:6},{id:"barracks",x:24,z:-7,rot:-.4,r:6},{id:"tower",x:32,z:-15,rot:0,r:3.5},{id:"pier",x:-32,z:9,rot:0,r:8},{id:"smith",x:-14,z:16,rot:.5,r:4}];dr=[{id:"hearth",hw:6.6,hd:5.2,cz:.2},{id:"house1",hw:2.3,hd:2.2,cz:0},{id:"house2",hw:2.3,hd:2.2,cz:0},{id:"house3",hw:2.3,hd:2.2,cz:0},{id:"house4",hw:2.3,hd:2.2,cz:0},{id:"house5",hw:2.3,hd:2.2,cz:0},{id:"store",hw:4.4,hd:3.3,cz:0},{id:"barracks",hw:6.3,hd:3.5,cz:-.8},{id:"tower",hw:0,hd:0,cz:0,r:2.9}];fi=dd();fi&&$n.push({id:"enemy",x:fi.x,z:fi.z,rot:0,r:20})});function kc(){Sa=null}function fr(){if(Sa)return Sa;let s=Ni(2025),t=(p,f)=>p+(f-p)*s(),e=p=>p[Math.floor(s()*p.length)],n=[],i=(p,f,x)=>{for(let m of n)if(Math.hypot(m.x-p,m.z-f)<m.r+x)return!1;return!0},r=[],a=[],o=[],l=[],c=[],h=cd;for(let p=0;p<h;p++){let f=t(-Di,Di),x=t(-Di,Di),m=At(f,x);if(m<.95||m>13||ur(f,x,1.4)||Cn(f,x,-1)||as(f,x)>.12||Bn(f,x)>.75)continue;let b=vn.fbm(f*.05+3,x*.05+9,3)*.5+.5,v=Math.hypot(f-2,x-2),y=oe(.5,.72,b)*oe(20,42,v),T=1-oe(1,4.5,m),S=s();if(S<y*.7){let A=s(),D=t(.8,1.35);if(m>5.5||A<.5){let _=1.6*D;i(f,x,_)&&(l.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.4*D,a:.4}))}else if(A<.8){let _=1.3*D;i(f,x,_)&&(a.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:0}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:1.5*D,a:.35}))}else{let _=1.5*D;i(f,x,_)&&(o.push({x:f,z:x,s:D,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:_}),r.push({x:f,z:x,r:2.2*D,a:.35}))}}else if(T>.2&&S<.03+T*.04){let A=t(.9,1.3),D=1.6*A;i(f,x,D)&&(l.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:2}),n.push({x:f,z:x,r:D}),r.push({x:f,z:x,r:2.4*A,a:.4}))}else if(v<40&&S>.985&&m<7){let A=t(.8,1.15),D=1.4*A;i(f,x,D)&&(s()<.5?a.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:0}):o.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:1}),n.push({x:f,z:x,r:D}),r.push({x:f,z:x,r:1.8*A,a:.33}))}else if(S>.9&&b>.4){let A=t(.7,1.4),D=.7*A;i(f,x,D)&&(c.push({x:f,z:x,s:A,rot:t(0,6.28),tint:s(),type:3}),n.push({x:f,z:x,r:D*.7}))}}let u=[];for(let p=0;p<(Ce?13500:9e3)&&u.length<(Ce?640:420);p++){let f=t(-Di-5,Di+5),x=t(-Di-5,Di+5),m=At(f,x);if(m<-.3||ur(f,x,3.2)||Cn(f,x,-3))continue;let g=Bn(f,x);if(!(g>.5||m>8||m>-.2&&m<1.2&&s()<.05||s()<.01)||as(f,x)>.2)continue;let v=(g>.5||m>8)&&s()<.55;u.push({x:f,z:x,s:v?t(1.4,3.4):t(.35,1),rot:t(0,6.28)})}for(let p of u)p.s>.8&&r.push({x:p.x,z:p.z,r:p.s*1.5,a:.3});let d=[...a,...o,...l].map(p=>({x:p.x,z:p.z,r:1.2*p.s}));return Sa={cyp:a,oli:o,pin:l,bus:c,rocks:u,ao:r,trees:d},Sa}var Sa,pr=Nt(()=>{"use strict";rs();Xe();Sa=null});var Kn,bn,gr,ls,hn,D0,U0,To,Z,Co,Ta,Pn,Ao,mr,N0,F0,z0,nn,Ea,Po,O0,B0,PM,H0,Ro,Hn=Nt(()=>{"use strict";Fi();pr();Xe();gi();rs();Kn=["Mat","Virke","Malm"],bn=0,gr=1,ls=2,hn=3,D0=[14,16,18,20],U0=10,To=5,Z={hearth:0,house:1,store:2,field:3,barracks:4,tower:5,camp:6,market:7,beacon:8},Co=["Hj\xE4rta","Hus","Lager","\xC5ker","Kasern","Torn","L\xE4ger","Marknad","Fyr"],Ta={5:0,6:1,7:2,8:3},Pn=[[0,0,0],[0,40,0],[0,60,0],[0,60,0],[0,100,0],[0,100,60],[0,110,0],[0,120,0],[0,100,40]],Ao=[0,500,600,400,1e3,700,600,700,600],mr=[[6.6,5.2],[2.3,2.2],[4.4,3.3],[3,2.5],[6.3,3.5],[2.9,2.9],[3.6,3.2],[3.8,3],[2.4,2.4]],N0=8,F0=20,z0=150,nn=[[50,0,0],[60,40,0],[40,50,0],[70,0,30],[200,0,150],[0,85,50],[100,40,60],[0,0,40],[45,25,35],[60,20,25],[90,30,60],[0,0,85],[40,40,25]],Ea=[300,400,400,440,800,620,510,220,470,510,540,450,440],Po=["Arbetare","H\xE5llare","Kastare","L\xF6pare","H\xF6vding","Murbrytare","Ryttare","Hyrling","Stormb\xE4rare","Pansarvakt","Pilryttare","Livvakt","V\xE5gbrytare"],O0=[[0],[],[],[],[1,2,3],[],[0,1,2],[]],B0=[[[4,5],[4,9]],[[4,6],[6,6],[6,10]],[[7,7],[7,11]],[[4,8],[4,12]]],PM=1200*5,H0=[0,10,17,23,28,32,36,40],Ro=class{constructor(t){this.sim=t;this.nodes=[];this.buildings=[];this.res=new Int32Array(6);this.events=[];this.cells=new Map;this.occupancy=new Uint16Array(this.sim.grid.n**2);this.startSites=[];this.enemy=null;this.jbld=new Int32Array(this.sim.cap);let e=t.cap;this.job=new Uint8Array(e),this.jnode=new Int32Array(e).fill(-1),this.carry=new Uint8Array(e),this.ctype=new Uint8Array(e),this.jtimer=new Uint16Array(e),this.jtry=new Uint8Array(e)}grow(t){this.job=re(this.job,t),this.jnode=re(this.jnode,t,-1),this.carry=re(this.carry,t),this.ctype=re(this.ctype,t),this.jtimer=re(this.jtimer,t),this.jtry=re(this.jtry,t),this.jbld=re(this.jbld,t)}occupied(t){return this.occupancy[t]>0}occupy(t,e){this.cells.set(t,e);for(let n of e)this.occupancy[n]++,this.sim.grid.blocked[n]=1}setupWorld(t,e){let n=fr(),i={x:4,z:0},r=this.findEnemySite();this.enemy=r;let a=(f,x)=>(f.x-x.x)**2+(f.z-x.z)**2,o=f=>r?Math.min(a(f,i),a(f,r)):a(f,i),l=(f,x)=>f.forEach((m,g)=>{o(m)<(Ce?68:55)**2&&this.nodes.push({x:m.x,z:m.z,type:gr,kind:x,idx:g,amt:40,alive:!0,reach:2.7,bld:-1})});l(n.cyp,"cyp"),l(n.oli,"oli"),l(n.pin,"pin"),n.bus.forEach((f,x)=>{o(f)<(Ce?46:38)**2&&this.nodes.push({x:f.x,z:f.z,type:bn,kind:"bus",idx:x,amt:150,alive:!0,reach:1.7,bld:-1})});let c=n.rocks.map((f,x)=>({r:f,idx:x})).filter(f=>f.r.s>1.2),h=f=>c.filter(x=>a(x.r,f)<4900).sort((x,m)=>a(x.r,f)-a(m.r,f)||x.idx-m.idx).slice(0,Ce?10:8),u=new Map;for(let f of h(i))u.set(f.idx,f);if(r)for(let f of h(r))u.set(f.idx,f);let d=[...u.values()].sort((f,x)=>f.idx-x.idx);for(let f of d)this.nodes.push({x:f.r.x,z:f.r.z,type:ls,kind:"ore",idx:f.idx,amt:400,alive:!0,reach:f.r.s*.85+2.2,bld:-1});let p=f=>$n.find(x=>x.id===f);for(let f of dr){let x=p(f.id),m=f.id==="hearth"?0:f.id.startsWith("house")?1:f.id==="store"?2:f.id==="barracks"?4:5,g=f.r??f.hw,b=f.r??f.hd,v=this.sim.grid,y=[],T=Math.ceil(g+b+Math.abs(f.cz)+1);for(let S=Math.floor(x.z-v.oz)-T;S<=x.z-v.oz+T;S++)for(let A=Math.floor(x.x-v.ox)-T;A<=x.x-v.ox+T;A++)A>=0&&S>=0&&A<v.n&&S<v.n&&Eo(v.ox+A+.5,v.oz+S+.5,.1,f.id)&&y.push(S*v.n+A);this.occupy(this.buildings.length,y),this.buildings.push({id:this.buildings.length,kind:m,team:0,x:x.x,z:x.z,c:t(x.rot),s:e(x.rot),hw:g,hd:b,cz:f.cz,prog:1,total:1,done:!0,queue:[],timer:0,rx:x.x,rz:x.z+8,rnode:-1,hp:os[m]})}for(let f of["field1","field2"]){let x=p(f);this.addField(x.x,x.z,!0)}r&&this.buildEnemyBase(r),this.startSites=[0,1].map(f=>{let x=this.buildings.find(m=>m.team===f&&m.kind===Z.hearth);return x&&{x:x.x,z:x.z}});for(let f=0;f<2;f++)this.res[f*3]=250,this.res[f*3+1]=250,this.res[f*3+2]=60}findEnemySite(){return fi}buildEnemyBase(t){for(let n=0;n<14&&!this.buildings.some(i=>i.team===1&&i.kind===0);n+=2)for(let i=0;i<(n?6.3:.1)&&!this.buildings.some(r=>r.team===1&&r.kind===0);i+=.6)this.placeBuilding(0,1,Math.round((t.x+Math.cos(i)*n)*2)/2,Math.round((t.z+Math.sin(i)*n)*2)/2);let e=[2,4,1,1,1,3,3];for(let n of e){let i=!1;for(let r=9;r<30&&!i;r+=2.5)for(let a=0;a<6.3&&!i;a+=.5)i=!!this.placeBuilding(n,1,Math.round((t.x+Math.cos(a)*r)*2)/2,Math.round((t.z+Math.sin(a)*r)*2)/2)}}addField(t,e,n,i=0){let[r,a]=mr[Z.field],o={id:this.buildings.length,kind:Z.field,team:i,x:t,z:e,c:1,s:0,hw:r,hd:a,cz:0,prog:n?1:0,total:Ao[Z.field]*10,done:n,queue:[],timer:0,rx:t,rz:e,rnode:-1,hp:os[Z.field]};return this.buildings.push(o),this.nodes.push({x:t,z:e,type:hn,kind:"field",idx:o.id,amt:1<<28,alive:n,reach:2.2,bld:o.id}),o}popCap(t){let e=F0;for(let n of this.buildings)n.team===t&&n.done&&!n.dead&&n.kind===Z.house?e+=N0+2*this.sim.research.levels[t][1]:n.team===t&&n.done&&!n.dead&&n.kind===Z.camp&&(e+=4);return Math.min(z0,e)}pop(t,e=!0){let n=0,i=this.sim;for(let r=0;r<i.count;r++)i.team[r]===t&&i.combat.alive[r]&&n++;if(e)for(let r of this.buildings)r.team===t&&!r.dead&&(n+=r.queue.length);return n}nodeOfField(t){return this.nodes.findIndex(e=>e.bld===t)}local(t,e,n){let i=e-t.x,r=n-t.z;return{lx:i*t.c-r*t.s,lz:i*t.s+r*t.c-t.cz}}distToBld(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=Math.max(Math.abs(i)-t.hw,0),o=Math.max(Math.abs(r)-t.hd,0);return Math.sqrt(a*a+o*o)}edgePoint(t,e,n){let{lx:i,lz:r}=this.local(t,e,n),a=.9,o=Math.max(-(t.hw+a),Math.min(t.hw+a,i)),l=Math.max(-(t.hd+a),Math.min(t.hd+a,r)),c=o,h=l;Math.abs(i)<=t.hw+a&&Math.abs(r)<=t.hd+a&&(t.hd-Math.abs(r)<t.hw-Math.abs(i)?h=r>=0?t.hd+a:-t.hd-a:c=i>=0?t.hw+a:-t.hw-a);let u=h+t.cz;return{x:t.x+c*t.c+u*t.s,z:t.z-c*t.s+u*t.c}}canPlace(t,e,n,i){let[r,a]=mr[t],o=this.sim,l=o.grid;for(let p of this.buildings){if(p.dead||p.kind===Z.field&&t!==Z.field)continue;let f=Math.abs(e-p.x)-(r+p.hw),x=Math.abs(n-p.z)-(a+p.hd);if(p.c===1&&f<.2&&x<.2||p.c!==1&&Math.hypot(e-p.x,n-p.z)<p.hw+p.hd+Math.max(r,a)*.5)return"N\xE5got st\xE5r i v\xE4gen"}let c=Math.floor(e-r-.2-l.ox),h=Math.floor(e+r+.2-l.ox),u=Math.floor(n-a-.2-l.oz),d=Math.floor(n+a+.2-l.oz);for(let p=u;p<=d;p++)for(let f=c;f<=h;f++)if(f<0||p<0||f>=l.n||p>=l.n||l.blocked[p*l.n+f])return"Marken g\xE5r inte att bygga p\xE5";for(let p=0;p<o.count;p++){if(!o.combat.alive[p])continue;let f=o.x[p]/ut,x=o.z[p]/ut;if(Math.abs(f-e)<r+.5&&Math.abs(x-n)<a+.5)return"N\xE5got st\xE5r i v\xE4gen"}return null}stamp(t){let e=this.sim.grid,n=Math.floor(t.x-t.hw-.2-e.ox),i=Math.floor(t.x+t.hw+.2-e.ox),r=Math.floor(t.z-t.hd-.2-e.oz),a=Math.floor(t.z+t.hd+.2-e.oz),o=[];for(let l=r;l<=a;l++)for(let c=n;c<=i;c++)o.push(l*e.n+c);this.occupy(t.id,o),this.sim.invalidateFlows()}msg(t,e){e===0&&this.events.push({kind:"msg",text:t})}canAfford(t,e){for(let n=0;n<3;n++)if(this.res[t*3+n]<e[n])return n;return-1}pay(t,e,n){for(let i=0;i<3;i++)this.res[t*3+i]-=n*e[i]}clear(t){this.job[t]=0,this.jnode[t]=-1}workers(t){let e=this.sim;return t.filter(n=>n>=0&&n<e.count&&e.type[n]===0).sort((n,i)=>n-i)}gather(t,e,n=!1){let i=this.nodes[e];if(!i||!i.alive)return;let r=this.sim;for(let a of this.workers(t)){if(i.type===hn&&this.fieldCount(e,a)>=To){this.msg("\xC5kern \xE4r full",r.team[a]);continue}n&&r.team[a]===0&&(r.progress.gathered=!0),this.ctype[a]!==i.type&&(this.carry[a]=0),this.ctype[a]=i.type,this.job[a]=1,this.jnode[a]=e,this.jtry[a]=0,this.orderTo(a,i.x,i.z)}}fieldCount(t,e=-1){let n=0;for(let i=0;i<this.sim.count;i++)i!==e&&this.job[i]>=1&&this.job[i]<=3&&this.jnode[i]===t&&n++;return n}orderTo(t,e,n){this.sim.orderMove([t],e,n)}build(t,e,n,i){let r=this.workers(t);if(!r.length)return;let a=this.sim.team[r[0]];if(e<1||e>8)return;if(Ta[e]!==void 0&&Ta[e]!==this.sim.folk[a]){this.msg("Inte ditt folks byggnad",a);return}let o=this.canPlace(e,n,i,a);if(o){this.msg(o,a);return}let l=this.canAfford(a,Pn[e]);if(l>=0){this.msg("F\xF6r lite "+Kn[l],a);return}this.pay(a,Pn[e],1);let c;if(e===Z.field)c=this.addField(n,i,!1,a);else{let[h,u]=mr[e];c={id:this.buildings.length,kind:e,team:a,x:n,z:i,c:1,s:0,hw:h,hd:u,cz:0,prog:0,total:Ao[e]*10,done:!1,queue:[],timer:0,rx:n,rz:i+u+2,rnode:-1,hp:os[e]},this.buildings.push(c),this.stamp(c)}this.assist(r,c.id)}assist(t,e){let n=this.buildings[e];if(!(!n||n.done||n.dead))for(let i of this.workers(t)){this.job[i]=4,this.jnode[i]=e,this.jtry[i]=0;let r=this.edgePoint(n,this.sim.x[i]/ut,this.sim.z[i]/ut);this.orderTo(i,r.x,r.z)}}train(t,e){let n=this.buildings[t];if(!n||!n.done||n.dead||!this.trainable(n).includes(e))return;if(n.queue.length>=5){this.msg("K\xF6n \xE4r full",n.team);return}if(e===3&&this.sim.skifte.level[n.team]<1){this.msg("L\xF6pare kr\xE4ver Skifte I",n.team);return}let i=this.canAfford(n.team,nn[e]);if(i>=0){this.msg("F\xF6r lite "+Kn[i],n.team);return}if(this.pop(n.team)>=this.popCap(n.team)){this.msg("Bygg fler hus",n.team);return}this.pay(n.team,nn[e],1),n.queue.push(e),n.queue.length===1&&(n.timer=Ea[e])}trainable(t){let e=(O0[t.kind]??[]).slice();for(let[n,i]of B0[this.sim.folk[t.team]]??[])n===t.kind&&!e.includes(i)&&e.push(i);return e}trade(t,e){if(this.sim.folk[t]!==2)return;let n=Math.floor(e/3),i=e%3;if(!(n===i||n>2||i>2)){if(!this.buildings.some(r=>r.team===t&&r.kind===Z.market&&r.done&&!r.dead)){this.msg("Du beh\xF6ver en Marknad",t);return}if(this.res[t*3+n]<100){this.msg("F\xF6r lite "+Kn[n],t);return}this.res[t*3+n]-=100,this.res[t*3+i]+=75}}pack(t,e){let n=this.buildings[t];!n||n.dead||n.team!==e||n.kind!==Z.camp||!n.done||(this.destroy(t),this.res[e*3+1]+=50,this.msg("L\xE4gret packat, 50 Virke tillbaka",e))}cancel(t,e){let n=this.buildings[t];!n||e<0||e>=n.queue.length||(this.pay(n.team,nn[n.queue[e]],-1),n.queue.splice(e,1),e===0&&n.queue.length&&(n.timer=Ea[n.queue[0]]))}rally(t,e,n,i){let r=this.buildings[t];r&&(r.rx=e,r.rz=n,r.rnode=i)}nearestNode(t,e,n,i,r){let a=-1,o=i*i;for(let l=0;l<this.nodes.length;l++){let c=this.nodes[l];if(!c.alive||c.type!==t)continue;let h=(c.x-e)**2+(c.z-n)**2;if(h<o||h===o&&a>=0&&l<a){if(t===hn&&this.fieldCount(l,r)>=To)continue;o=h,a=l}}return a}dropoffFor(t,e,n){let i=-1,r=1e18;for(let a of this.buildings){if(a.dead||a.team!==t||!a.done||a.kind!==Z.hearth&&a.kind!==Z.store&&a.kind!==Z.camp)continue;let o=this.distToBld(a,e,n);o<r&&(r=o,i=a.id)}return i}step(){let t=this.sim,e=new Int32Array(this.buildings.length);for(let n=0;n<t.count;n++){if(!t.combat.alive[n])continue;let i=this.job[n];if(!i)continue;let r=t.x[n]/ut,a=t.z[n]/ut;if(i===1){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){let l=o?this.nearestNode(o.type,o.x,o.z,12,n):-1;if(l<0){this.job[n]=(this.carry[n],0),this.jnode[n]=-1,this.carry[n]&&this.toDrop(n);continue}this.jnode[n]=l,o=this.nodes[l],this.orderTo(n,o.x,o.z),this.jtry[n]=0;continue}t.ord[n]===0&&(Math.sqrt((o.x-r)**2+(o.z-a)**2)<=o.reach?(this.job[n]=2,this.jtimer[n]=0):this.jtry[n]++<8?this.orderTo(n,o.x,o.z):this.clear(n))}else if(i===2){let o=this.nodes[this.jnode[n]];if(!o||!o.alive){this.carry[n]?this.toDrop(n):this.job[n]=1;continue}++this.jtimer[n]*this.gatherPct(n)>=D0[o.type]*100&&(this.jtimer[n]=0,this.carry[n]++,this.ctype[n]=o.type===hn?bn:o.type,o.type!==hn&&--o.amt<=0&&(o.alive=!1,this.events.push({kind:"depleted",node:this.jnode[n]})),this.carry[n]>=U0+2*t.research.levels[t.team[n]][0]&&this.toDrop(n))}else if(i===3){let o=this.buildings[this.jbld[n]];if(!o||o.dead){this.toDrop(n);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9){let l=this.ctype[n]===hn?0:this.ctype[n];if(this.res[t.team[n]*3+l]+=this.carry[n],this.carry[n]=0,t.hasNext(n)){this.clear(n);continue}let c=this.nodes[this.jnode[n]];if(this.job[n]=1,this.jtry[n]=0,c&&c.alive)this.orderTo(n,c.x,c.z);else{let h=c?this.nearestNode(c.type,c.x,c.z,12,n):-1;h>=0?(this.jnode[n]=h,this.orderTo(n,this.nodes[h].x,this.nodes[h].z)):this.clear(n)}}else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===4){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}if(t.ord[n]===0)if(this.distToBld(o,r,a)<=1.9)this.job[n]=5;else if(this.jtry[n]++<8){let l=this.edgePoint(o,r,a);this.orderTo(n,l.x,l.z)}else this.clear(n)}else if(i===5){let o=this.buildings[this.jnode[n]];if(!o||o.done||o.dead){this.finishBuilder(n,o);continue}e[o.id]++}}for(let n of this.buildings)if(!n.dead){if(!n.done&&e[n.id]&&(n.prog+=H0[Math.min(e[n.id],7)],n.prog>=n.total)){if(n.done=!0,n.prog=n.total,n.team===0&&t.progress.built[n.kind]++,n.kind===Z.field){let i=this.nodeOfField(n.id);i>=0&&(this.nodes[i].alive=!0)}this.events.push({kind:"built",bld:n.id})}if(n.done&&n.queue.length&&--n.timer<=0){let i=n.queue[0],r=this.spawnAt(n,i);if(r<0){n.timer=1;continue}n.queue.shift(),n.team===0&&t.progress.trained[i===0?0:1]++,n.queue.length&&(n.timer=Ea[n.queue[0]]),r>=0&&(this.events.push({kind:"trained",unit:r,bld:n.id}),n.rnode>=0&&i===0&&this.nodes[n.rnode]?.alive?this.gather([r],n.rnode):(n.rx!==n.x||n.rz!==n.z)&&this.sim.orderMove([r],n.rx,n.rz))}}}gatherPct(t){let e=this.sim,n=e.team[t];if(e.folk[n]===2)return 114;if(e.folk[n]===3)return 116;if(e.folk[n]!==0||e.skifte.sea>.4)return 100;let i=this.buildings.find(o=>o.team===n&&o.kind===Z.hearth&&!o.dead);if(!i)return 100;let r=e.x[t]/ut-i.x,a=e.z[t]/ut-i.z;return r*r+a*a<400?120:100}toDrop(t){let e=this.sim,n=e.x[t]/ut,i=e.z[t]/ut,r=this.dropoffFor(e.team[t],n,i);if(r<0){this.job[t]=0;return}this.job[t]=3,this.jbld[t]=r,this.jtry[t]=0;let a=this.edgePoint(this.buildings[r],n,i);this.orderTo(t,a.x,a.z)}finishBuilder(t,e){if(this.job[t]=0,e&&e.kind===Z.field&&e.done){let n=this.nodeOfField(e.id);n>=0&&this.gather([t],n)}}destroy(t){let e=this.buildings[t];if(!e||e.dead)return;e.dead=!0,e.queue.length=0,e.hp=0;let n=this.sim.grid;if(e.kind!==Z.field){for(let i of this.cells.get(e.id)??[])this.occupancy[i]--,n.blocked[i]=this.occupied(i)||n.terrain?.[i]||n.water?.[i]?1:0;this.cells.delete(e.id),this.sim.invalidateFlows()}else{let i=this.nodeOfField(t);i>=0&&(this.nodes[i].alive=!1)}this.events.push({kind:"destroyed",bld:t})}placeBuilding(t,e,n,i){if(this.canPlace(t,n,i,e))return null;let[r,a]=mr[t],o={id:this.buildings.length,kind:t,team:e,x:n,z:i,c:1,s:0,hw:r,hd:a,cz:0,prog:1,total:1,done:!0,queue:[],timer:0,rx:n,rz:i+a+2,rnode:-1,hp:os[t]};return t===Z.field?(this.buildings.push(o),this.nodes.push({x:n,z:i,type:hn,kind:"field",idx:o.id,amt:1<<28,alive:!0,reach:2.2,bld:o.id}),o):(this.buildings.push(o),this.stamp(o),o)}spawnAt(t,e){let n=this.sim,i=this.edgePoint(t,t.x+t.s*20+0,t.z+t.c*20),r=n.cellOf(i.x,i.z),a=n.freeCell(r.i,r.j),o=n.grid;return o.blocked[a]?-1:n.spawn(e,t.team,o.ox+a%o.n+.5,o.oz+(a/o.n|0)+.5)}autoStart(t){let e=this.sim,n=[];for(let l=0;l<e.count;l++)e.team[l]===t&&e.type[l]===0&&n.push(l);let i=this.buildings.find(l=>l.team===t&&l.kind===Z.hearth);if(!i)return;let r=this.nodes.map((l,c)=>({n:l,k:c})).filter(l=>l.n.kind==="field"&&l.n.alive&&this.buildings[l.n.bld].team===t).sort((l,c)=>(l.n.x-i.x)**2+(l.n.z-i.z)**2-((c.n.x-i.x)**2+(c.n.z-i.z)**2)),a=0;for(let l of r.slice(0,2))this.gather(n.slice(a,a+2),l.k),a+=2;let o=this.nearestNode(gr,i.x,i.z,60,-1);o>=0&&this.gather(n.slice(a),o)}idleWorkers(t){let e=[],n=this.sim;for(let i=0;i<n.count;i++)n.team[i]===t&&n.combat.alive[i]&&n.type[i]===0&&this.job[i]===0&&n.ord[i]===0&&e.push(i);return e}hash(t){for(let e=0;e<6;e++)t(this.res[e]);for(let e of this.buildings)t(e.hp);for(let e of this.nodes)t(e.amt),t(e.alive?1:0);for(let e of this.buildings)t(e.prog),t(e.done?1:0),t(e.queue.length),t(e.timer);for(let e=0;e<this.sim.count;e++)t(this.job[e]),t(this.carry[e]),t(this.jnode[e])}}});var ko,fd=Nt(()=>{"use strict";Fi();gi();Hn();ko=class{constructor(t,e=2){this.sim=t;this.version=0;this.offs=new Map;this.n=t.grid.n,this.state=Array.from({length:e},()=>new Uint8Array(this.n*this.n))}disc(t){let e=this.offs.get(t);if(e)return e;let n=[];for(let i=-t;i<=t;i++)for(let r=-t;r<=t;r++)r*r+i*i<=t*t+1&&n.push(r,i);return e=Int32Array.from(n),this.offs.set(t,e),e}step(){let t=this.sim,e=this.n,n=t.grid;for(let r of this.state)for(let a=0;a<r.length;a++)r[a]===2&&(r[a]=1);let i=(r,a,o,l)=>{let c=this.state[r];if(!c)return;let h=Math.floor(a-n.ox),u=Math.floor(o-n.oz),d=this.disc(l);for(let p=0;p<d.length;p+=2){let f=h+d[p],x=u+d[p+1];f<0||x<0||f>=e||x>=e||(c[x*e+f]=2)}};for(let r=0;r<t.count;r++)t.combat.alive[r]&&i(t.team[r],t.x[r]/ut,t.z[r]/ut,Aa[t.type[r]]);for(let r of t.eco.buildings)!r.dead&&r.done&&r.kind!==Z.field&&i(r.team,r.x,r.z,r.kind===Z.hearth?14:r.kind===Z.tower?13:r.kind===Z.beacon?24:8);this.version++}at(t,e,n){let i=this.sim.grid,r=Math.floor(e-i.ox),a=Math.floor(n-i.oz);return r<0||a<0||r>=this.n||a>=this.n?0:this.state[t][a*this.n+r]}hash(t){for(let e of this.state){let n=0;for(let i=0;i<e.length;i+=7)n=n*3+e[i]|0;t(n)}}}});var pd,V0,G0,W0,X0,Io,Ic=Nt(()=>{"use strict";rs();Fi();Hn();pd=60,V0=3,G0=1200*5,W0=50,X0=["Sandviken","R\xF6dhamn","Korpholmen","Gr\xE4svall","Bryggebo"],Io=class{constructor(t){this.sim=t;this.list=[];this.on=!1;this.timer=[0,0]}setup(){let t=this.sim,e=t.eco,n=t.grid;if(this.list.length)return;let i=e.buildings.find(T=>T.team===0&&T.kind===Z.hearth),r=e.buildings.find(T=>T.team===1&&T.kind===Z.hearth)??i,a=n.n,o=new Uint8Array(a*a),l=[],c=t.cellOf(i.x,i.z-7),h=t.freeCell(c.i,c.j);o[h]=1,l.push(h);for(let T=0;T<l.length;T++){let S=l[T],A=S%a,D=S/a|0;for(let[_,E]of[[1,0],[-1,0],[0,1],[0,-1]]){let N=A+_,H=D+E;if(N<0||H<0||N>=a||H>=a)continue;let J=H*a+N;!o[J]&&!n.blocked[J]&&(o[J]=1,l.push(J))}}let u=(i.x+r.x)/2,d=(i.z+r.z)/2,p=r.x-i.x,f=r.z-i.z,x=Math.hypot(p,f)||1,m=-f/x,g=p/x,b=[[0,0],[1,-.28],[1,.3],[-1,-.2],[-1,.25]],v=Ce?1.45:1,y=[[0,0],[24*v,-.24],[-24*v,.24],[24*v,.24],[-24*v,-.24]];for(let T=0;T<5;T++){let S=!1;for(let A=0;A<64&&!S;A+=2)for(let D=0;D<6.3&&!S;D+=.8){let _=Math.round(u+m*y[T][0]+p*y[T][1]+Math.cos(D)*A)+.5,E=Math.round(d+g*y[T][0]+f*y[T][1]+Math.sin(D)*A)+.5,N=t.cellOf(_,E);if(N.i<3||N.j<3||N.i>=a-3||N.j>=a-3)continue;let H=!0;for(let J=N.j-2;J<=N.j+2&&H;J++)for(let L=N.i-2;L<=N.i+2;L++)if(n.blocked[J*a+L]||!o[J*a+L]){H=!1;break}H&&(this.list.some(J=>Math.hypot(J.x-_,J.z-E)<14)||e.buildings.some(J=>!J.dead&&Math.hypot(J.x-_,J.z-E)<13)||(this.list.push({x:_,z:E,owner:-1,trust:0,name:X0[T]}),S=!0))}}}feed(t,e){let n=this.list[e];if(!n||!this.on)return;let i=this.sim.eco;if(n.owner===t){n.owner=-1,n.trust=Math.min(n.trust,30),i.msg("Du sl\xE4ppte "+n.name,t);return}if(n.owner>=0&&n.trust>40){i.msg(n.name+" \xE4r redan bunden",t);return}if(i.res[t*3]<pd){i.msg("F\xF6r lite Mat (60 beh\xF6vs)",t);return}i.res[t*3]-=pd,n.owner=t,n.trust=25,i.msg(n.name+" f\xF6rs\xF6rjs nu av dig",t)}held(t){let e=0;for(let n of this.list)n.owner===t&&n.trust>=W0&&e++;return e}step(){if(!this.on||!this.list.length)return;let t=this.sim,e=t.eco;if(t.tick%60===0)for(let n of this.list){n.owner>=0&&(e.res[n.owner*3]>=1?(e.res[n.owner*3]-=1,n.trust=Math.min(100,n.trust+2+t.research.levels[n.owner][1])):n.trust-=3);let i=0;for(let r=0;r<t.count;r++)!t.combat.alive[r]||t.type[r]===0||n.owner>=0&&t.team[r]===n.owner||Math.abs(t.x[r]/ut-n.x)<7&&Math.abs(t.z[r]/ut-n.z)<7&&i++;i&&(n.trust-=Math.min(10,3+i)),n.trust<=0&&(n.trust=0,n.owner>=0&&(e.msg(n.name+" f\xF6ll ifr\xE5n",n.owner),n.owner=-1))}for(let n=0;n<2;n++)this.timer[n]=this.held(n)>=V0?this.timer[n]+1:0}winner(){for(let t=0;t<2;t++)if(this.timer[t]>=G0)return t;return-1}hash(t){for(let e of this.list)t(e.owner+1),t(e.trust);t(this.timer[0]),t(this.timer[1])}}});function cs(s,t,e){return At(s,t)<e+.25||Cn(s,t,-1.5+5*e)}function Lc(s=!0){let t=So,e=-di,n=-di,i=new Uint8Array(t*t),r=i.slice();for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=e+h+.5,d=n+c+.5,p=c*t+h;s&&cs(u,d,0)&&(r[p]=1),Bn(u,d)>.9&&(i[p]=1)}let a=fr(),o=(c,h,u)=>{let d=Math.floor(c-u-e),p=Math.floor(c+u-e),f=Math.floor(h-u-n),x=Math.floor(h+u-n);for(let m=f;m<=x;m++)for(let g=d;g<=p;g++){if(g<0||m<0||g>=t||m>=t)continue;let b=e+g+.5,v=n+m+.5;Math.hypot(b-c,v-h)<=u+.5&&(i[m*t+g]=1)}};for(let c of a.trees)o(c.x,c.z,.45);for(let c of a.rocks)c.s>.7&&o(c.x,c.z,c.s*.85);let l=i.slice();for(let c=0;c<i.length;c++)(r[c]||Eo(e+c%t+.5,n+Math.floor(c/t)+.5,.1))&&(i[c]=1);return{n:t,ox:e,oz:n,blocked:i,terrain:l,water:r}}var Dc=Nt(()=>{"use strict";Xe();pr();rs()});var md,xi,Uc,gd,q0,Y0,Nc,j0,Lo,Do=Nt(()=>{"use strict";Fi();Dc();Xe();Hn();md=[[350,250,0],[600,0,400],[900,500,500],[1200,800,700]],xi=4,Uc=["I","II","III","IV"],gd=1200,q0=1e3,Y0=1800,Nc=["V\xE5tt","Torrt","Storm"],j0=[1.5,-1.2,0],Lo=class{constructor(t){this.sim=t;this.diff=null;this.changed=[];this.stage=0;this.level=[0,0];this.variants=[];this.sea=0;this.lastDone=-1e9;this.pending=null;this.follow=[-1,-1];this.initWater=null;this.base=null;this.water=null}restoreWater(){this.initWater&&(this.base=this.sim.grid.terrain??this.sim.grid.blocked.slice(),this.water=this.sim.grid.water??this.initWater.slice())}init(){if(this.base)return;let t=this.sim.grid,e=t.n;this.base=t.terrain??t.blocked.slice(),this.water=new Uint8Array(e*e);for(let n=0;n<e;n++)for(let i=0;i<e;i++)this.water[n*e+i]=cs(t.ox+i+.5,t.oz+n+.5,0)?1:0;this.initWater=this.water.slice()}cost(t){let e=this.cost0(t),n=(this.sim.folk[t]===3?60:100)*(10-this.sim.research.levels[t][2]);return e&&e.map(i=>Math.floor(i*n/1e3))}revealed(t){let e=this.pending;return!!e&&(e.team===t||this.sim.folk[t]===1||e.at-this.sim.tick<=600)}nextSea(t){return Math.max(-2.6,Math.min(3.2,this.sea+j0[t]))}threatened(t,e,n){if(t!==0)return!1;let i=Math.floor(e)+.5,r=Math.floor(n)+.5;return!cs(i,r,this.sea)&&cs(i,r,this.nextSea(t))}forecast(t){let e=this.sim.grid,n=this.nextSea(t),i=new Int8Array(e.n*e.n);for(let r=0;r<i.length;r++){let a=e.ox+r%e.n+.5,o=e.oz+Math.floor(r/e.n)+.5;i[r]=Number(cs(a,o,n))-Number(cs(a,o,this.sea))}return i}cost0(t){let e=this.level[t];if(e>=xi)return null;if(e===this.stage)return this.pending||this.stage>=xi?null:md[this.stage];let n=md[e];return this.sim.tick-this.lastDone<=Y0?n.map(r=>r>>1):n}script(t){this.pending||this.stage>=xi||(this.pending={team:0,variant:t,at:this.sim.tick+gd,all:!0},this.sim.eco.events.push({kind:"shift",text:"warn",node:t,bld:this.stage}))}isLeader(t){return this.level[t]===this.stage&&this.stage<xi&&!this.pending}start(t,e){let n=this.sim.eco,i=this.cost(t);if(!(!i||this.follow[t]>=0)){for(let r=0;r<3;r++)if(n.res[t*3+r]<i[r]){n.msg("F\xF6r lite "+["Mat","Virke","Malm"][[0,1,2].find(a=>n.res[t*3+a]<i[a])],t);return}for(let r=0;r<3;r++)n.res[t*3+r]-=i[r];this.level[t]===this.stage?(this.pending={team:t,variant:e===2&&this.sim.folk[t]===3?2:e===1?1:0,at:this.sim.tick+gd},n.events.push({kind:"shift",text:"warn",node:this.pending.variant,bld:this.stage})):this.follow[t]=this.sim.tick+q0}}step(){let t=this.sim;if(this.pending&&t.tick>=this.pending.at){let e=this.pending;this.pending=null,this.apply(e.variant),this.stage++,e.all?this.level[0]=this.level[1]=this.stage:this.level[e.team]=this.stage,this.lastDone=t.tick,this.variants.push(e.variant),t.eco.events.push({kind:"shift",text:"done",node:e.variant,bld:this.stage})}for(let e=0;e<2;e++)this.follow[e]>=0&&t.tick>=this.follow[e]&&(this.follow[e]=-1,this.level[e]=Math.min(this.stage,this.level[e]+1),t.eco.events.push({kind:"shift",text:"follow",unit:e}))}apply(t){this.init();let e=this.sim,n=e.grid,i=n.n,r=e.eco,a=this.water,o=this.base;if(t===2){this.storm();return}let l=this.nextSea(t),c=new Uint8Array(i*i);for(let f=0;f<i;f++)for(let x=0;x<i;x++)c[f*i+x]=cs(n.ox+x+.5,n.oz+f+.5,l)?1:0;let h=[],u=[];for(let f=0;f<i*i;f++)a[f]!==c[f]&&(c[f]?(n.blocked[f]=1,h.push(f)):!o[f]&&!r.occupied(f)&&(n.blocked[f]=0,u.push(f)));this.diff||(this.diff=new Int8Array(i*i));for(let f=0;f<i*i;f++)this.diff[f]=c[f]===this.initWater[f]?0:c[f]?1:-1;this.changed=[...h,...u].map(f=>({x:n.ox+f%i+.5,z:n.oz+(f/i|0)+.5})),n.water=c,this.water=c,this.sea=l,e.invalidateFlows();for(let f of r.buildings){if(f.dead)continue;let x=e.cellOf(f.x,f.z);x.i>=0&&x.j>=0&&x.i<i&&x.j<i&&c[x.j*i+x.i]&&a[x.j*i+x.i]===0&&r.destroy(f.id)}for(let f=0;f<e.count;f++)if(e.combat.alive[f]&&e.blockedFx(e.x[f],e.z[f])){let x=e.cellOf(e.x[f]/ut,e.z[f]/ut),m=e.freeCell(x.i,x.j);e.x[f]=e.px[f]=(n.ox+m%i+.5)*ut|0,e.z[f]=e.pz[f]=(n.oz+(m/i|0)+.5)*ut|0,e.ord[f]=0,r.clear(f)}r.nodes.forEach((f,x)=>{if(!f.alive||f.kind==="field")return;let m=e.cellOf(f.x,f.z);(m.i>=0&&m.j>=0&&c[m.j*i+m.i]&&!a[m.j*i+m.i]||t===1&&f.kind==="bus"&&f.idx%5<3||t===0&&f.kind==="ore"&&At(f.x,f.z)<l+.9)&&(f.alive=!1,r.events.push({kind:"depleted",node:x}))});let d=(f,x,m,g,b)=>{let v=[];for(let y of f){if(v.length>=m)break;if(!b(y))continue;let T=n.ox+y%i+.5,S=n.oz+(y/i|0)+.5;if(v.some(D=>Math.hypot(D.x-T,D.z-S)<g))continue;v.push({x:T,z:S});let A=x(T,S);r.nodes.push(A),r.events.push({kind:"node",node:r.nodes.length-1})}},p=f=>{let x=0;for(let m of[1,-1,i,-i]){let g=f+m;g>=0&&g<i*i&&!n.blocked[g]&&x++}return x};t===1?d(u,(f,x)=>({x:f,z:x,type:ls,kind:"ore",idx:-1,amt:500,alive:!0,reach:2.4,bld:-1}),6,11,f=>p(f)>=3):d(h,(f,x)=>({x:f,z:x,type:bn,kind:"reed",idx:-1,amt:250,alive:!0,reach:2.6,bld:-1}),14,7,f=>p(f)>=1)}storm(){this.init();let t=this.sim,e=t.grid,n=e.n,i=t.eco;this.changed=[],i.nodes.forEach((l,c)=>{l.alive&&(l.kind==="cyp"||l.kind==="oli"||l.kind==="pin")&&(l.idx*7+c)%5<2&&(l.alive=!1,this.changed.push({x:l.x,z:l.z}),i.events.push({kind:"depleted",node:c}))});let r=i.buildings[0],a=i.buildings.find(l=>l.team===1&&!l.dead)??r,o=0;for(let l=10;l<60&&o<10;l+=5)for(let c=0;c<6.3&&o<10;c+=.7){let h=o%2?a:r,u=Math.round(h.x+Math.cos(c+l)*l)+.5,d=Math.round(h.z+Math.sin(c+l)*l)+.5,p=t.cellOf(u,d);p.i<1||p.j<1||p.i>=n-1||p.j>=n-1||e.blocked[p.j*n+p.i]||i.canPlace(2,u,d,0)||i.nodes.some(f=>f.alive&&Math.hypot(f.x-u,f.z-d)<6)||(i.nodes.push({x:u,z:d,type:1,kind:"sapl",idx:-1,amt:60,alive:!0,reach:2.2,bld:-1}),i.events.push({kind:"node",node:i.nodes.length-1}),this.changed.push({x:u,z:d}),o++)}t.invalidateFlows()}hash(t){t(this.stage),t(this.level[0]*3+this.level[1]),t(Math.round(this.sea*100)),t(this.pending?this.pending.at:0)}}});function Us(s,t){let e={...$0[s],persona:t};return t===1?{...e,name:e.name+" (Bonden)",workers:e.workers+4,wave0:Math.min(e.armyCap??100,e.wave0+4),grace:e.grace+1200}:t===2?{...e,name:e.name+" (Skuggan)",wave0:Math.max(7,e.wave0-5),grace:e.grace-600}:t===3?{...e,name:e.name+" (F\xF6rbundaren)",wave0:e.wave0+3}:{...e,name:e.name+" (Vargen)"}}var $0,zi,Ra=Nt(()=>{"use strict";Fi();Hn();$0=[{name:"L\xE4rling",workers:9,wave0:6,waveGrow:2,grace:1200*8,period:40,barracks:1,armyCap:7},{name:"Ges\xE4ll",workers:20,wave0:16,waveGrow:3,grace:1200*5.5,period:14,barracks:2,armyCap:24},{name:"M\xE4stare",workers:34,wave0:24,waveGrow:6,grace:1200*4,period:6,barracks:3},{name:"Veteran",workers:44,wave0:26,waveGrow:6,grace:1200*4.5,period:4,barracks:5}];zi=class{constructor(t,e,n,i=0){this.sim=t;this.team=e;this.cfg=n;this.waving=!1;this.launched=0;this.phase=0;this.stageT=0;this.stuck=new Map;this.deadlines=new Map;this.sightings=new Map;this.saveCost=[0,0,0];this.saving=!1;this.saveStart=-1;this.saveCool=0;this.oreLack=!1;this.thr=n.wave0+i%4-1,i&&(this.cfg={...n,workers:n.workers+i%3*2-2,grace:n.grace+(i*7%5-2)*400})}persona(){return this.cfg.persona??0}due(t,e){return this.sim.tick<(this.deadlines.get(t)??0)?!1:(this.deadlines.set(t,this.sim.tick+e),!0)}scan(){let t=this.sim;for(let e of t.eco.buildings)e.team===this.team||e.kind===Z.field||t.fog.at(this.team,e.x,e.z)!==2||(e.dead?this.sightings.delete(e.id):this.sightings.set(e.id,{kind:e.kind,x:e.x,z:e.z}));return[...this.sightings.values()]}save(t){let e=this.sim,n=this.team;if(this.saveStart<0&&(this.saveStart=e.tick),e.tick-this.saveStart>1200*6){this.saveStart=-1,this.saveCool=e.tick+1200*3;return}this.saving=!0,this.saveCost=t,this.oreLack=e.eco.res[n*3+2]<t[2]+40}skifte(){if(this.saving=!1,this.oreLack=!1,this.sim.tick<this.saveCool)return;let t=this.sim,e=t.skifte,n=this.team,i=e.cost(n);if(!i||e.follow[n]>=0||t.scn?.shifts.some(d=>!d.done))return;let r=t.eco,a=[0,1,2].every(d=>r.res[n*3+d]>=i[d]+40);if(e.level[n]<e.stage){a?(this.saveStart=-1,this.cmd({type:"shift",ids:[],kind:0})):this.save(i);return}let o=1200*[3.5,7,11,15][e.stage];if(t.tick<o)return;if(!a){this.save(i);return}this.saveStart=-1;let l=r.buildings.filter(d=>d.team===n&&!d.dead&&e.threatened(0,d.x,d.z)),c=[...this.sightings.values()].some(d=>e.threatened(0,d.x,d.z)),h=t.folk[n]===3&&(e.stage===2||r.res[n*3+1]<100),u=!l.length&&(c||e.sea<0&&t.folk[n]!==0);this.cmd({type:"shift",ids:[],kind:h?2:u?0:1})}cmd(t){this.sim.command({...t,ai:!0,team:this.team})}spot(t,e,n){let i=this.sim.eco;for(let r=9;r<34;r+=2.5)for(let a=0;a<6.3;a+=.45){let o=Math.round((e+Math.cos(a)*r)*2)/2,l=Math.round((n+Math.sin(a)*r)*2)/2;if(!i.canPlace(t,o,l,this.team))return{x:o,z:l}}return null}step(){let t=this.sim,e=t.eco,n=this.team,i=this.cfg;if((t.tick+n*3)%i.period!==0)return;if(t.research.available(n)>0){let k=(this.persona()===3&&t.villages.on?[1,0,2]:this.persona()===1?[0,2,1]:[2,0,1]).find(F=>t.research.levels[n][F]<2);k!==void 0&&this.cmd({type:"research",ids:[],kind:k})}this.skifte();let r=e.buildings.find(M=>M.team===n&&M.kind===Z.hearth&&M.done&&!M.dead),a=M=>e.res[n*3+M],o=M=>a(0)>=M[0]&&a(1)>=M[1]&&a(2)>=M[2],l=[],c=[],h=[0,0,0,0],u=[0,0,0,0,0,0,0,0,0,0,0,0,0],d=t.folk[n];for(let M=0;M<t.count;M++)if(!(t.team[M]!==n||!t.combat.alive[M]))if(u[t.type[M]]++,t.type[M]===0){l.push(M);let k=e.job[M];k>=1&&k<=3&&e.jnode[M]>=0&&h[e.nodes[e.jnode[M]].type]++}else c.push(M);let p=l.filter(M=>e.job[M]===0&&t.ord[M]===0),f=e.buildings.filter(M=>M.team===n&&M.kind===Z.barracks&&!M.dead),x=r??f[0],m=x?x.x:0,g=x?x.z:0;for(let M of e.buildings){if(M.team!==n||M.done||M.dead||M.kind===Z.field)continue;let k=this.stuck.get(M.id);if(!k||k.p!==M.prog){this.stuck.set(M.id,{p:M.prog,t:t.tick});continue}if(t.tick-k.t>600&&l.length&&this.due("assist"+M.id,100)){let F=l.slice().sort((z,O)=>Math.hypot(t.x[z]/ut-M.x,t.z[z]/ut-M.z)-Math.hypot(t.x[O]/ut-M.x,t.z[O]/ut-M.z)).slice(0,3);this.cmd({type:"assist",ids:F,bld:M.id})}}let b=e.buildings.some(M=>M.team===n&&!M.done&&!M.dead&&M.kind!==Z.field&&!(this.stuck.has(M.id)&&t.tick-this.stuck.get(M.id).t>1800));r&&l.length+r.queue.length<i.workers&&r.queue.length<2&&!(this.saving&&l.length>=14)&&o(nn[0])&&e.pop(n)<e.popCap(n)&&this.cmd({type:"train",ids:[],bld:r.id,utype:0});let v=e.pop(n)+4>=e.popCap(n)&&e.popCap(n)<150,y=()=>p[0]??l.find(M=>e.job[M]===1||e.job[M]===2);if(!b&&x&&l.length&&!(this.saving&&!v)){if(v&&a(1)>=Pn[Z.house][1]){let M=this.spot(Z.house,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:l.filter(F=>F===k||e.job[F]===2&&Math.hypot(t.x[F]/ut-M.x,t.z[F]/ut-M.z)<20).slice(0,3),kind:Z.house,x:M.x,z:M.z})}else if(f.length<i.barracks&&a(1)>=Pn[Z.barracks][1]+20&&l.length>=8){let M=this.spot(Z.barracks,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:[k,l[l.length-1]],kind:Z.barracks,x:M.x,z:M.z})}}let T=e.buildings.filter(M=>M.team===n&&M.kind===Z.field&&!M.dead).length;if(!b&&!this.saving&&x&&a(1)>=60&&h[bn]+h[hn]>T*To-1&&l.length>=8){let M=this.spot(Z.field,m,g),k=y();M&&k!==void 0&&T<6&&this.cmd({type:"build",ids:[k],kind:Z.field,x:M.x,z:M.z})}let S=e.buildings.filter(M=>M.team===n&&(M.kind===Z.store||M.kind===Z.camp)&&!M.dead).length;if(!b&&!this.saving&&a(1)>=60&&S<4&&l.length>=8){let M=-1,k=15;for(let F of l){let z=e.job[F];if(z<1||z>3)continue;let O=e.nodes[e.jnode[F]];if(!O||O.type===ls)continue;let B=1e9;for(let X of e.buildings)X.team===n&&!X.dead&&X.done&&(X.kind===Z.hearth||X.kind===Z.store||X.kind===Z.camp)&&(B=Math.min(B,e.distToBld(X,O.x,O.z)));B>k&&(k=B,M=e.jnode[F])}if(M>=0){let F=e.nodes[M],z=!1;for(let O=4;O<11&&!z;O+=1.5)for(let B=0;B<6.3&&!z;B+=.5){let X=Math.round((F.x+Math.cos(B)*O)*2)/2,st=Math.round((F.z+Math.sin(B)*O)*2)/2;if(!e.canPlace(d===1?Z.camp:Z.store,X,st,n)){let Y=l.filter(et=>(e.job[et]===1||e.job[et]===2)&&Math.hypot(t.x[et]/ut-F.x,t.z[et]/ut-F.z)<14).slice(0,2);Y.length&&(this.cmd({type:"build",ids:Y,kind:d===1?Z.camp:Z.store,x:X,z:st}),z=!0)}}}}let A=Math.max(1,l.length);if(l.length>=10){for(let M=0;M<3;M++)if(a(M)>250){let k=-1,F=120;for(let z=0;z<3;z++)z!==M&&a(z)<F&&!(z===2&&f.length===0)&&(F=a(z),k=z);if(k>=0){let z=l.filter(B=>{let X=e.job[B];return(X===1||X===2)&&e.jnode[B]>=0&&(e.nodes[e.jnode[B]].type===M||M===0&&e.nodes[e.jnode[B]].type===hn)}).slice(0,2),O=k===0?hn:k===1?gr:ls;for(let B of z){let X=e.nearestNode(O,m,g,70,B);X>=0&&this.cmd({type:"gather",ids:[B],node:X})}}}}let D=this.saving?this.oreLack?[.4,.3,.3]:[.4,.5,.1]:[.6,.28,.12];for(let M of p){let k=bn,F=-9;for(let B of[bn,gr,ls]){if(B===ls&&f.length===0)continue;let X=D[B]*A-(h[B]+(B===bn?h[hn]:0));X>F&&(F=X,k=B)}let z=k===bn?e.nearestNode(hn,m,g,40,M):-1,O=k===bn?e.nearestNode(bn,m,g,45,M):-1;k===bn&&O>=0&&(z<0||h[hn]>h[bn])&&(z=O),k!==bn&&(z=e.nearestNode(k,m,g,70,M)),z<0&&(z=e.nearestNode(gr,m,g,80,M)),z>=0&&(this.cmd({type:"gather",ids:[M],node:z}),h[e.nodes[z].type]++)}let _=t.villages;if(_.on&&x&&this.due("villages",i.period*(this.persona()===3?3:5))&&_.list.filter(k=>k.owner===n).length<(this.persona()===3?5:4)&&a(0)>=200){let k=-1,F=1e9;_.list.forEach((z,O)=>{if(z.owner===n||z.owner>=0&&z.trust>=25)return;let B=Math.hypot(z.x-m,z.z-g);B<F&&(F=B,k=O)}),k>=0&&this.cmd({type:"feed",ids:[],kind:k})}if(x&&!b&&!this.saving){if(d===1&&a(1)>=Pn[Z.camp][1]&&l.length>=8&&!e.buildings.some(M=>M.team===n&&M.kind===Z.camp&&!M.dead)){let M=this.spot(Z.camp,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:[k],kind:Z.camp,x:M.x,z:M.z})}if(d===0&&e.buildings.filter(M=>M.team===n&&M.kind===Z.tower&&!M.dead).length<Math.min(1,Math.floor(t.tick/(1200*3)))&&a(1)>=100&&a(2)>=60){let M=this.spot(Z.tower,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:[k],kind:Z.tower,x:M.x,z:M.z})}if(d===2&&!e.buildings.some(M=>M.team===n&&M.kind===Z.market&&!M.dead)&&a(1)>=140&&l.length>=10){let M=this.spot(Z.market,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:[k],kind:Z.market,x:M.x,z:M.z})}}if(d===2&&this.due("market",400)&&e.buildings.some(M=>M.team===n&&M.kind===Z.market&&M.done&&!M.dead)){let M=0,k=0;for(let z=1;z<3;z++)a(z)>a(M)&&(M=z),a(z)<a(k)&&(k=z);a(M)>=450&&a(k)<130&&M!==k&&this.cmd({type:"trade",ids:[],kind:M*3+k});let F=e.buildings.find(z=>z.team===n&&z.kind===Z.market&&z.done&&!z.dead);F&&F.queue.length<2&&u[11]<4&&c.length>=8&&o(nn[11])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.cmd({type:"train",ids:[],bld:F.id,utype:11}),F&&F.queue.length<2&&u[7]<6&&c.length>=this.thr-8&&o(nn[7])&&e.pop(n)<e.popCap(n)&&t.tick>=i.grace-1200&&this.cmd({type:"train",ids:[],bld:F.id,utype:7})}if(d===1){let M=e.buildings.find(k=>k.team===n&&k.kind===Z.camp&&k.done&&!k.dead);M&&M.queue.length<2&&u[10]<4&&c.length>=8&&o(nn[10])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4&&this.due("camp",100)&&this.cmd({type:"train",ids:[],bld:M.id,utype:10})}if(d===3&&x&&!b&&!this.saving&&t.tick>1200*4&&!e.buildings.some(M=>M.team===n&&M.kind===Z.beacon&&!M.dead)&&a(1)>=130&&a(2)>=50){let M=this.spot(Z.beacon,m,g),k=y();M&&k!==void 0&&this.cmd({type:"build",ids:[k],kind:Z.beacon,x:M.x,z:M.z})}let E=M=>o(M)&&(M!==nn[3]||t.skifte.level[n]>0)&&(!this.saving||[0,1,2].every(k=>M[k]===0||a(k)>=this.saveCost[k]+40));for(let M of f){if(!M.done||M.queue.length>=2||c.length>=(i.armyCap??999))continue;let k=d===0?9:d===3?12:-1;if(k>=0&&u[k]<4&&c.length>=8&&E(nn[k])&&e.pop(n)<e.popCap(n)&&t.tick>1200*4){this.cmd({type:"train",ids:[],bld:M.id,utype:k}),u[k]++;continue}let F=d===0?5:d===1?6:d===3?8:-1,z=F===5?1:F===6?7:5;if(F>=0&&u[F]<z&&c.length>=5&&E(nn[F])&&e.pop(n)<e.popCap(n)&&t.tick>1200*3){this.cmd({type:"train",ids:[],bld:M.id,utype:F}),u[F]++;continue}let O=u[1]*.5<=u[2]*.83?[1,2,3]:[2,1,3];(this.persona()===0||this.persona()===2)&&u[3]<(u[1]+u[2])*.7?O.splice(0,0,...O.splice(O.indexOf(3),1)):u[3]*5>(u[1]+u[2]+3)*1.5&&O.splice(O.indexOf(3),1);for(let B of O)if(E(nn[B])&&e.pop(n)<e.popCap(n)&&(l.length>=Math.min(i.workers,12)||a(0)>250)){this.cmd({type:"train",ids:[],bld:M.id,utype:B}),u[B]++;break}}let N=this.scan(),H=-1,J=e.buildings.filter(M=>M.team===n&&!M.dead&&M.kind!==Z.field);if(J.length){for(let M=0;M<t.count&&H<0;M++)if(!(t.team[M]===n||!t.combat.alive[M]||t.fog.at(n,t.wx(M),t.wz(M))!==2)){for(let k of J)if(Math.hypot(t.x[M]/ut-k.x,t.z[M]/ut-k.z)<18){H=M;break}}}let L=c.filter(M=>t.combat.tgt[M]<0&&t.combat.tgtB[M]<0&&t.ord[M]!==2);if(H>=0){let M=L.filter(k=>!t.combat.amove[k]||t.ord[k]===0);M.length&&this.cmd({type:"move",ids:M,x:t.x[H]/ut,z:t.z[H]/ut,amove:!0});return}if(!N.length&&t.tick>=i.grace&&L.length&&this.due("scout",400)){let M=t.eco.startSites[1-n];if(M){let k=L.filter(O=>!t.ord[O]).sort((O,B)=>+(t.type[B]===3)-+(t.type[O]===3)),F=Math.floor(t.tick/400)*2.4,z=t.fog.at(n,M.x,M.z)?16:0;k.length&&this.cmd({type:"move",ids:k.slice(0,2),x:M.x+Math.cos(F)*z,z:M.z+Math.sin(F)*z,amove:!0})}}if(!this.waving&&c.length>=Math.max(5,this.thr-Math.max(0,Math.floor((t.tick-i.grace)/(1200*2)))*2)&&t.tick>=i.grace&&N.length&&(this.waving=!0,this.phase=0,this.stageT=t.tick,this.launched=c.length,this.thr+=i.waveGrow),this.waving){if(c.length<Math.max(3,this.launched*.3)||!N.length){this.waving=!1,x&&this.cmd({type:"move",ids:c,x:m+4,z:g+4});return}let M=0,k=0;for(let B of c)M+=t.x[B]/ut,k+=t.z[B]/ut;M/=c.length,k/=c.length;let F=N[0],z=1e18;if(t.villages.on){let B=t.villages.list.filter(X=>X.owner>=0&&X.owner!==n&&X.trust>=30).sort((X,st)=>Math.hypot(X.x-M,X.z-k)-Math.hypot(st.x-M,st.z-k))[0];if(B&&(this.persona()===2||t.tick%2400<1500)){let X=L.filter(st=>t.ord[st]===0||!t.combat.amove[st]);X.length&&this.cmd({type:"move",ids:X,x:B.x,z:B.z,amove:!0});return}}for(let B of N){let X=this.persona()===2&&(B.kind===Z.store||B.kind===Z.house||B.kind===Z.market)?900:0,st=(B.x-M)**2+(B.z-k)**2-(B.kind===Z.hearth&&!X?400:0)-X;st<z&&(z=st,F=B)}if(this.phase===0&&x){let B=m-F.x,X=g-F.z,st=Math.hypot(B,X)||1,Y=F.x+B/st*24,et=F.z+X/st*24,mt=0;for(let Et of c)Math.hypot(t.x[Et]/ut-Y,t.z[Et]/ut-et)<11&&mt++;if(mt>=c.length*.8||t.tick-this.stageT>1e3)this.phase=1;else{let Et=c.filter($=>t.combat.tgt[$]<0&&t.combat.tgtB[$]<0&&Math.hypot(t.x[$]/ut-Y,t.z[$]/ut-et)>9);Et.length&&(t.tick-this.stageT)%(i.period*6)<i.period&&this.cmd({type:"move",ids:Et,x:Y,z:et,amove:!0});return}}let O=L.filter(B=>t.ord[B]===0||!t.combat.amove[B]);O.length&&this.cmd({type:"move",ids:O,x:F.x,z:F.z,amove:!0})}}}});function xd(s,t){let e=Vn[t];s.folk=[e.folk,e.opp],s.scn={idx:t,shifts:(e.shifts??[]).map(r=>({tick:Math.round(r.at*1200),variant:r.variant,done:!1})),baseHouses:0,baseStores:0};let n=s.eco;if(e.nodeScale)for(let r of n.nodes)r.type!==3&&(r.amt=Math.max(8,Math.round(r.amt*e.nodeScale)));if(e.startRes)for(let r=0;r<3;r++)n.res[r]=e.startRes[r];if(e.towers){let r=n.buildings.find(o=>o.team===1&&o.kind===Z.hearth),a=0;for(let o=11;o<24&&a<e.towers;o+=1.5)for(let l=.3;l<6.3&&a<e.towers;l+=1.1){let c=Math.round(r.x+Math.cos(l)*o)+.5,h=Math.round(r.z+Math.sin(l)*o)+.5;n.placeBuilding(Z.tower,1,c,h)&&a++}}e.league&&(s.villages.on=!0,s.villages.setup()),s.scn.baseHouses=n.buildings.filter(r=>r.team===0&&r.kind===Z.house&&!r.dead).length,s.scn.baseStores=n.buildings.filter(r=>r.team===0&&r.kind===Z.store&&!r.dead).length;let i=Us(e.level,e.persona);return e.passive?{...i,grace:1200*90,waveGrow:0}:i}function vd(s){let t=s.scn;if(!t)return null;let e=Vn[t.idx],n=s.eco;for(let i of t.shifts)!i.done&&s.tick>=i.tick-1200&&!s.skifte.pending&&(i.done=!0,s.skifte.script(i.variant));if(e.goal==="survive"&&s.tick>=(e.minutes??10)*1200)return[0,"\xF6verlevde"];if(e.goal==="chief"){let i=!1;for(let r=0;r<s.count;r++)if(s.team[r]===1&&s.type[r]===4&&s.combat.alive[r]){i=!0;break}if(!i)return[0,"h\xF6vding"]}if(e.goal==="tutorial"){let i=n.buildings.filter(a=>a.team===0&&a.kind===Z.house&&a.done&&!a.dead).length,r=n.buildings.filter(a=>a.team===0&&a.kind===Z.store&&a.done&&!a.dead).length;if(i>t.baseHouses&&r>t.baseStores&&n.pop(0,!1)>=24)return[0,"handledning"]}return null}function bd(s){let t=s.scn,e=s.villages;if(!t)return e.on?`F\xF6rbund: du ${e.held(0)}/3 byar, datorn ${e.held(1)}/3`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:""):"";let n=Vn[t.idx],i=s.eco;if(n.goal==="survive"){let a=Math.max(0,(n.minutes??10)*60-Math.floor(s.tick/20));return`\xD6verlev: ${Math.floor(a/60)}:${String(a%60).padStart(2,"0")} kvar`}if(n.goal==="league")return`F\xF6rbund: du ${e.held(0)}/3 byar`+(e.timer[0]?` (${Math.ceil((6e3-e.timer[0])/20)} s kvar)`:", datorn "+e.held(1)+"/3");if(n.goal==="chief")return"F\xE4ll fiendens h\xF6vding";if(n.goal==="tutorial"){let a=i.buildings.filter(l=>l.team===0&&l.kind===Z.house&&l.done&&!l.dead).length-t.baseHouses,o=i.buildings.filter(l=>l.team===0&&l.kind===Z.store&&l.done&&!l.dead).length-t.baseStores;return`Hus ${Math.min(1,a)}/1 \xB7 Lager ${Math.min(1,o)}/1 \xB7 Folk ${Math.min(24,i.pop(0,!1))}/24`}let r=t.shifts.find(a=>!a.done);return"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern"+(r?` \xB7 Skifte om ${Math.max(0,Math.ceil((r.tick-s.tick)/1200))} min`:"")}var Vn,Uo=Nt(()=>{"use strict";Hn();Ra();Vn=[{name:"F\xF6rsta h\xF6sten",seed:7,level:0,persona:1,folk:0,opp:1,goal:"tutorial",passive:!0,intro:["Det \xE4r sen h\xF6st i hamnen vid Salthamn. Sk\xF6rdarna \xE4r inne och folket vill se att byn klarar vintern.","Palatsfolkets \xE4ldste ber dig om tre saker: ett hus till de nyf\xF6dda, ett lager f\xF6r vinterf\xF6rr\xE5den, och ett folk som v\xE4xer till 24 sj\xE4lar.","Grannarna i skogen \xE4r fredliga i h\xF6st. L\xE4r dig grunderna medan det g\xE5r."],goalText:"Bygg ett Hus och ett Lager och v\xE4x till 24 inv\xE5nare.",tip:"Handledningen i h\xF6rnet visar n\xE4sta steg."},{name:"Sv\xE4lten",seed:21,level:0,persona:1,folk:0,opp:2,goal:"conquer",nodeScale:.6,startRes:[120,120,0],intro:["Tv\xE5 d\xE5liga somrar har t\xF6mt markerna. B\xE4rbuskarna ger h\xE4lften och skogen \xE4r glest.","Folket i bergen, som \xE4ger malmen, har st\xE4ngt sina stigar. Du m\xE5ste hush\xE5lla med varje b\xE4rbuske och bygga Lager n\xE4ra det som finns kvar.","Ta ner fiendens Hj\xE4rta innan du sj\xE4lv sv\xE4lter."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Fyndigheterna \xE4r sm\xE5.",tip:"Bygg \xE5krar tidigt, de tar aldrig slut."},{name:"Vadst\xE4llet",seed:33,level:1,persona:0,folk:0,opp:1,goal:"survive",minutes:12,shifts:[{at:5,variant:0}],intro:["St\xE4ppvandrarna har kommit till kusten med sina ryttare och vill ha ditt br\xE4ddfulla vad.","\xC4ldste har sett tecken i vattnet: om fem minuter kommer flodv\xE5gen. Den sl\xE5r ut allt som st\xE5r f\xF6r n\xE4ra stranden, hos dig och hos dem.","H\xE5ll ut tills v\xE5gen har g\xE5tt \xF6ver och striden v\xE4nt. Tolv minuter."],goalText:"\xD6verlev 12 minuter och beh\xE5ll ditt Hj\xE4rta. Flodv\xE5gen kommer efter 5 min.",tip:"Bygg inte f\xF6r n\xE4ra stranden. V\xE5gen tar husen."},{name:"Torkans pris",seed:58,level:1,persona:1,folk:3,opp:2,goal:"conquer",shifts:[{at:3,variant:1}],intro:["Havsvandrarna har seglat \xF6ver havet f\xF6r att bo i ett land som inte vill ha dem. Efter tre minuter sjunker havet.","Torkan \xF6ppnar nya stigar och l\xE4gger malm i dagen, men den l\xE4gger ocks\xE5 fienden n\xE4ra. Hamnst\xE4derna i norr kommer snart.","Anv\xE4nd botten som havet l\xE4mnar, innan den g\xF6r det."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Torkan kommer efter 3 min.",tip:"Efter torkan finns ny malm i den torra botten."},{name:"Byarna",seed:91,level:1,persona:1,folk:2,opp:1,goal:"league",league:!0,intro:["Mellan er och St\xE4ppvandrarna ligger fyra byar som ingen \xE4ger. De f\xF6ljer den som ger dem mat.","Hamnst\xE4derna vinner s\xE4llan med sv\xE4rd. F\xF6rs\xF6rj byarna med 20 Mat i minuten och h\xE5ll tre av dem trogna i fem minuter, s\xE5 skriver de under f\xF6rbundet.","Men St\xE4ppvandrarna vet det ocks\xE5. De plundrar det de inte kan k\xF6pa."],goalText:"F\xF6rbund: h\xE5ll tre byar \xF6ver 50 % trohet i 5 minuter i str\xE4ck.",tip:"Klicka p\xE5 en by och v\xE4lj F\xF6rs\xF6rj. Skydda byarna mot plundrare."},{name:"H\xF6vdingens fall",seed:117,level:1,persona:0,folk:1,opp:0,goal:"chief",towers:3,intro:["Palatsfolkets h\xF6vding har bundit tre kustbyar till sig med fruktan och murar. Hans torn skjuter mot allt som r\xF6r sig.","St\xE4ppvandrarna har ryttare och r\xF6rlighet, men inga murbr\xE4ckor. Sl\xE5 dig in, n\xE5 hans palats och f\xE4ll honom.","N\xE4r h\xF6vdingen faller, faller riket."],goalText:"F\xE4ll fiendens h\xF6vding. Tre torn bevakar basen.",tip:"Ryttare \xE4r snabba men tornen skjuter. Samla en stor styrka."},{name:"Sista Skiftet",seed:140,level:2,persona:1,folk:0,opp:3,goal:"conquer",shifts:[{at:3,variant:0},{at:7,variant:1},{at:11,variant:2}],intro:["De gamla ber\xE4ttar om en tid d\xE5 havet steg, f\xF6ll och rycktes upp av stormen, alla tre i samma generation.","Nu kommer de tillbaka. V\xE5tt efter tre minuter, Torrt efter sju, Storm efter elva. Havsvandrarna, som kan l\xE4sa Skiftena, v\xE4ntar redan.","Bygg f\xF6r det som kommer. Den som f\xF6rst\xE5r kartan vinner den."],goalText:"F\xF6rst\xF6r fiendens Hj\xE4rta och Kasern. Alla tre Skiften kommer.",tip:"Varje Skifte \xE4ndrar kartan. Planera ekonomin efter det."}]});function re(s,t,e=0){let n=s.constructor,i=new n(t);return e&&i.fill(e),i.set(s),i}function Sd(s){let t=s/6.283185307179586,e=t-Math.floor(t);return Math.floor(e*vr)&vr-1}function yd(s){return Md[Sd(s)]}function _d(s){return wd[Sd(s)]}var Ca,No,ut,Oc,Fc,zc,K0,Z0,J0,xr,vr,Md,wd,Fi=Nt(()=>{"use strict";Rc();Hn();gi();fd();Ic();Do();Uo();Ca=20,No=1/Ca,ut=256,Oc=[1.4,1.7,1.9,2.8,1.9,1.3,3.3,2.5,1.8,1.5,3.2,2.2,1.9],Fc=[1,1,0,-1,-1,-1,0,1],zc=[0,1,1,1,0,-1,-1,-1],K0=[10,14,10,14,10,14,10,14],Z0=[1,.70710678,0,-.70710678,-1,-.70710678,0,.70710678],J0=[0,.70710678,1,.70710678,0,-.70710678,-1,-.70710678];xr=class{constructor(t,e=1200){this.research=new wo(this);this.tick=0;this.count=0;this.log=[];this.queue=[];this.flows=new Map;this.flowOrder=[];this.stats={flowBuilds:0,flowMs:0};this.ais=[];this.winner=-1;this.endTick=0;this.folk=[0,0];this.scn=null;this.routes=new Map;this.progress={gathered:!1,marched:!1,trained:[0,0],built:new Array(9).fill(0)};this.reason="";let n={n:t.n,ox:t.ox,oz:t.oz,blocked:t.blocked.slice(),terrain:t.terrain?.slice(),water:t.water?.slice()};this.grid=n,this.cap=e;let i=n.n;this.eco=new Ro(this),this.combat=new Fo(this),this.fog=new ko(this),this.skifte=new Lo(this),this.villages=new Io(this);let r=()=>new Int32Array(e);this.x=r(),this.z=r(),this.px=r(),this.pz=r(),this.vx=r(),this.vz=r(),this.tx=r(),this.tz=r(),this.flowId=r(),this.lx=r(),this.lz=r(),this.born=new Int32Array(e),this.type=new Uint8Array(e),this.team=new Uint8Array(e),this.ord=new Uint8Array(e),this.stall=new Uint16Array(e),this.los=new Uint8Array(e),this.hn=(i>>1)+1,this.head=new Int32Array(this.hn*this.hn),this.next=new Int32Array(e),this.near=new Uint8Array(i*i),this.refreshEdges()}refreshEdges(){let t=this.grid,e=t.n;this.near.fill(0);for(let n=0;n<e;n++)for(let i=0;i<e;i++)if(!t.blocked[n*e+i])for(let r=0;r<8;r++){let a=i+Fc[r],o=n+zc[r];if(a<0||o<0||a>=e||o>=e||t.blocked[o*e+a]){this.near[n*e+i]=1;break}}}cellOf(t,e){let n=this.grid;return{i:Math.floor(t-n.ox),j:Math.floor(e-n.oz)}}isBlocked(t,e){let n=this.grid,i=Math.floor(t-n.ox),r=Math.floor(e-n.oz);return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}blockedFx(t,e){let n=this.grid,i=(t>>8)-n.ox,r=(e>>8)-n.oz;return i<0||r<0||i>=n.n||r>=n.n?!0:n.blocked[r*n.n+i]===1}nearestFree(t,e){let n=this.grid,i=n.n;if(t=Math.min(i-1,Math.max(0,t)),e=Math.min(i-1,Math.max(0,e)),!n.blocked[e*i+t])return e*i+t;for(let r=1;r<40;r++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++){if(Math.max(Math.abs(o),Math.abs(a))!==r)continue;let l=t+o,c=e+a;if(!(l<0||c<0||l>=i||c>=i)&&!n.blocked[c*i+l])return c*i+l}return e*i+t}setupMatch(){this.setupVillage();let t=this.eco,e=t.buildings.find(a=>a.team===0&&a.kind===4),n=t.buildings.find(a=>a.team===1&&a.kind===0),i=[0,0,0,0,0,0,4,1,1,1,1,2,2,3],r=(a,o,l)=>i.forEach((c,h)=>{let u=this.cellOf(o-4+h%5*1.6,l+Math.floor(h/5)*1.6),d=this.nearestFree(u.i,u.j);this.spawn(c,a,this.grid.ox+d%this.grid.n+.5,this.grid.oz+(d/this.grid.n|0)+.5)});r(0,e.x+Math.sin(-.4)*8.5,e.z+Math.cos(-.4)*8.5),n&&r(1,n.x,n.z+9),t.autoStart(0),t.autoStart(1)}setupVillage(){this.eco.setupWorld(yd,_d)}grow(){let t=Math.max(32,this.cap*2);this.x=re(this.x,t),this.z=re(this.z,t),this.px=re(this.px,t),this.pz=re(this.pz,t),this.vx=re(this.vx,t),this.vz=re(this.vz,t),this.tx=re(this.tx,t),this.tz=re(this.tz,t),this.lx=re(this.lx,t),this.lz=re(this.lz,t),this.born=re(this.born,t),this.flowId=re(this.flowId,t),this.type=re(this.type,t),this.team=re(this.team,t),this.stall=re(this.stall,t),this.ord=re(this.ord,t),this.los=re(this.los,t),this.next=re(this.next,t),this.combat.grow(t),this.eco.grow(t),this.cap=t}spawn(t,e,n,i){this.count>=this.cap&&this.grow();let r=this.count++;return this.x[r]=this.px[r]=Math.round(n*ut),this.z[r]=this.pz[r]=Math.round(i*ut),this.type[r]=t,this.team[r]=e,this.born[r]=this.tick,this.combat.init(r,t),this.ord[r]=0,this.flowId[r]=-1,this.vx[r]=this.vz[r]=0,r}wx(t){return this.x[t]/ut}wz(t){return this.z[t]/ut}command(t){this.queue.push(t)}flowFor(t){let e=this.flows.get(t);if(e)return e;let n=this.grid,i=n.n,r=i*i,a=1073741823,o=new Int32Array(r).fill(a),l=new Int32Array(r*3),c=0,h=f=>{let x=c++;for(l[x]=f;x>0;){let m=x-1>>1;if(l[m]<=l[x])break;let g=l[m];l[m]=l[x],l[x]=g,x=m}},u=()=>{let f=l[0];l[0]=l[--c];let x=0;for(;;){let m=2*x+1,g=m+1,b=x;if(m<c&&l[m]<l[b]&&(b=m),g<c&&l[g]<l[b]&&(b=g),b===x)break;let v=l[b];l[b]=l[x],l[x]=v,x=b}return f};for(o[t]=0,h(t);c>0;){let f=u(),x=f&65535,m=f>>>16;if(m>o[x])continue;let g=x%i,b=x/i|0;for(let v=0;v<8;v++){let y=g+Fc[v],T=b+zc[v];if(y<0||T<0||y>=i||T>=i)continue;let S=T*i+y;if(n.blocked[S]||v&1&&(n.blocked[b*i+y]||n.blocked[T*i+g]))continue;let A=m+K0[v]+(this.near[S]?5:0);A<o[S]&&(o[S]=A,h(A<<16|S))}}let d=new Uint8Array(r).fill(255);for(let f=0;f<r;f++){if(o[f]>=a||f===t)continue;let x=f%i,m=f/i|0,g=a,b=255;for(let v=0;v<8;v++){let y=x+Fc[v],T=m+zc[v];if(y<0||T<0||y>=i||T>=i)continue;let S=T*i+y;o[S]>=a||n.blocked[S]||v&1&&(n.blocked[m*i+y]||n.blocked[T*i+x])||o[S]<g&&(g=o[S],b=v)}d[f]=b}let p={dir:d,cost:o,key:t};if(this.flows.set(t,p),this.flowOrder.push(t),this.stats.flowBuilds++,this.flowOrder.length>24){let f=this.flowOrder.shift();this.activeFlow(f)?this.flowOrder.push(f):this.flows.delete(f)}return p}chaseFlow(t){let e=this.cellOf(this.tx[t]/ut,this.tz[t]/ut),n=this.nearestFree(e.i>>2<<2,e.j>>2<<2);return this.flows.get(n)??this.flowFor(n)}invalidateFlows(){this.refreshEdges(),this.flows.clear(),this.flowOrder.length=0}freeCell(t,e){return this.nearestFree(t,e)}activeFlow(t){for(let e=0;e<this.count;e++)if(this.ord[e]&&this.flowId[e]===t)return!0;return!1}losClear(t,e,n,i){let r=n-t,a=i-e,o=Math.sqrt(r*r+a*a);if(o<.01)return!0;let l=Math.ceil(o/.45),c=r/l,h=a/l;for(let u=1;u<=l;u++)if(this.isBlocked(t+c*u,e+h*u))return!1;return!0}hasNext(t){return this.routes.has(t)}busy(t){return this.ord[t]||this.eco.job[t]||this.combat.tgt[t]>=0||this.combat.tgtB[t]>=0}dispatch(t){if(!t.ids.length){this.applyCmd(t);return}let e=t.ids.filter(n=>this.combat.alive[n]);if(t.append)for(let n of e){let i=this.routes.get(n)??[];i.push({...t,ids:[n],append:!1}),this.routes.set(n,i)}else{for(let n of e)this.routes.delete(n);e.length&&this.applyCmd({...t,ids:e})}}advanceRoutes(){for(let[t,e]of this.routes){if(!this.combat.alive[t]){this.routes.delete(t);continue}this.busy(t)||(this.applyCmd(e.shift()),e.length||this.routes.delete(t))}}applyCmd(t){let e=this.eco;if(t.type==="research"){this.research.choose(t.team??0,t.kind);return}if(t.type==="shift"){this.skifte.start(t.team??0,t.kind??0);return}if(t.type==="feed"){this.villages.feed(t.team??0,t.kind??0);return}if(t.type==="trade"){e.trade(t.team??0,t.kind??0);return}if(t.type==="pack"){e.pack(t.tbld??-1,t.team??0);return}if(t.type==="attack"){this.combat.attack(t.ids,t.target??-1,t.tbld??-1);return}if(t.type==="gather"){e.gather(t.ids,t.node,!t.ai);return}if(t.type==="build"){e.build(t.ids,t.kind,t.x,t.z);return}if(t.type==="assist"){e.assist(t.ids,t.bld);return}if(t.type==="train"){e.train(t.bld,t.utype);return}if(t.type==="cancel"){e.cancel(t.bld,t.slot);return}if(t.type==="rally"){e.rally(t.bld,t.x,t.z,t.node??-1);return}if(t.type==="stop"){for(let n of t.ids)n<this.count&&(this.ord[n]=0,e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);return}if(t.type==="move"){for(let n of t.ids)n>=0&&n<this.count&&(e.clear(n),this.combat.drop(n),this.combat.amove[n]=0);this.orderMove(t.ids,t.x,t.z,t.formation),t.amove&&!t.ai&&t.ids.some(n=>this.team[n]===0&&this.type[n]!==0&&this.ord[n])&&(this.progress.marched=!0),t.amove&&this.combat.amoveTo(t.ids,t.x,t.z)}}orderMove(t,e,n,i=0){let r={ids:t,x:e,z:n};{let a=r.ids.filter(y=>y>=0&&y<this.count).sort((y,T)=>y-T);if(!a.length)return;let o=this.grid,l=this.cellOf(r.x,r.z),c=this.nearestFree(l.i,l.j),h=c%o.n,u=c/o.n|0,d=o.ox+h+.5,p=o.oz+u+.5,f=this.flowFor(c),x=a.length,m=[],g=2.399963229728653,b=Math.atan2(n-this.wz(a[0]),e-this.wx(a[0]))+Math.PI/2;for(let y=0,T=0;m.length<x&&T<x*14;T++,y++){let S=i===1&&y<x,A=S?Math.abs(y-(x-1)/2)*1.15:(i===2?1.65:.855)*Math.sqrt(y+.5),D=S?b+(y<(x-1)/2?Math.PI:0):y*g,_=e+A*yd(D),E=n+A*_d(D);if(this.isBlocked(_,E))continue;let N=this.cellOf(_,E),H=N.j*o.n+N.i;N.i<0||N.j<0||N.i>=o.n||N.j>=o.n||f.cost[H]>Math.round(A*15+40)||m.push([_,E])}for(;m.length<x;)m.push([d,p]);a.map(y=>({id:y,d:(this.x[y]/ut-d)**2+(this.z[y]/ut-p)**2})).sort((y,T)=>y.d-T.d||y.id-T.id).forEach((y,T)=>{let S=y.id;this.tx[S]=Math.round(m[T][0]*ut),this.tz[S]=Math.round(m[T][1]*ut),this.ord[S]=1,this.flowId[S]=f.key,this.stall[S]=0,this.lx[S]=this.x[S],this.lz[S]=this.z[S]})}}step(){if(this.queue.length){for(let a of this.queue)this.log.push({...a,tick:this.tick}),this.dispatch(a);this.queue.length=0}if(this.routes.size&&this.advanceRoutes(),this.eco.step(),this.combat.step(),this.skifte.step(),this.villages.step(),this.tick%4===0&&this.fog.step(),this.winner<0){for(let a of this.ais)a.step();this.tick%20===7&&this.checkEnd()}let t=this.grid.n,e=this.grid,n=this.count;this.head.fill(-1);for(let a=0;a<n;a++){if(this.px[a]=this.x[a],this.pz[a]=this.z[a],!this.combat.alive[a])continue;let o=(this.x[a]>>8)-e.ox>>1,l=(this.z[a]>>8)-e.oz>>1,c=Math.min(this.hn-1,Math.max(0,l))*this.hn+Math.min(this.hn-1,Math.max(0,o));this.next[a]=this.head[c],this.head[c]=a}let i=.85,r=i*i;for(let a=0;a<n;a++){if(!this.combat.alive[a]){this.vx[a]=this.vz[a]=0;continue}let o=this.x[a]/ut,l=this.z[a]/ut,c=Oc[this.type[a]],h=0,u=0,d=(this.x[a]>>8)-e.ox>>1,p=(this.z[a]>>8)-e.oz>>1;for(let T=-1;T<=1;T++)for(let S=-1;S<=1;S++){let A=d+S,D=p+T;if(!(A<0||D<0||A>=this.hn||D>=this.hn))for(let _=this.head[D*this.hn+A];_!==-1;_=this.next[_]){if(_===a)continue;let E=o-this.x[_]/ut,N=l-this.z[_]/ut,H=E*E+N*N;if(H>=r)continue;let J=Math.sqrt(H),L,M;if(J<.001){let F=a*2654435761>>>0&3;L=F&1?1:-1,M=F&2?1:-1,J=.001}else L=E/J,M=N/J;let k=(i-J)/i*(this.ord[_]?.7:1)*(this.team[_]===this.team[a]?1:1.2);h+=L*k,u+=M*k}}let f=0,x=0;if(this.ord[a]){let T=this.tx[a]/ut,S=this.tz[a]/ut,A=T-o,D=S-l,_=Math.sqrt(A*A+D*D);if((this.tick+a)%10===0){let N=Math.abs(this.x[a]-this.lx[a])/ut+Math.abs(this.z[a]-this.lz[a])/ut;this.lx[a]=this.x[a],this.lz[a]=this.z[a],N<c*.5*10*No?this.stall[a]+=10:this.stall[a]=0}let E=this.ord[a]===2;if(!E&&(_<.22||_<3.2&&this.stall[a]>=30||this.stall[a]>=120)||E&&this.stall[a]>=120)this.stall[a]>=120&&this.team[a]===0&&!E&&!this.eco.job[a]&&!this.combat.amove[a]&&this.eco.msg("V\xE4gen \xE4r blockerad. V\xE4lj en ny v\xE4gpunkt med h\xF6gerklick.",0),this.ord[a]=0,this.stall[a]=0,E&&this.combat.drop(a);else{(this.tick+a)%4===0&&(this.los[a]=this.losClear(o,l,T,S)?1:0);let N=A/_,H=D/_;if(!this.los[a]){let L=this.ord[a]===2?this.chaseFlow(a):this.flows.get(this.flowId[a])??this.flowFor(this.flowId[a]);if(L){let M=o-e.ox-.5,k=l-e.oz-.5,F=Math.floor(M),z=Math.floor(k),O=M-F,B=k-z,X=0,st=0,Y=0;for(let et=0;et<2;et++)for(let mt=0;mt<2;mt++){let Et=F+mt,$=z+et;if(Et<0||$<0||Et>=t||$>=t)continue;let ht=L.dir[$*t+Et];if(ht===255)continue;let dt=(mt?O:1-O)*(et?B:1-B)+.001;X+=Z0[ht]*dt,st+=J0[ht]*dt,Y+=dt}if(Y>0){let et=Math.sqrt(X*X+st*st);et>.001&&(N=X/et,H=st/et)}}}let J=Math.min(c,_/No);f=N*J,x=H*J}}let m=this.ord[a]?2.2:1.6;f+=h*m,x+=u*m;let g=Math.sqrt(f*f+x*x),b=c*1.25;g>b&&(f=f/g*b,x=x/g*b),!this.ord[a]&&g<.12&&(f=0,x=0);let v=Math.round((o+f*No)*ut),y=Math.round((l+x*No)*ut);this.blockedFx(v,y)&&(this.blockedFx(v,this.z[a])?this.blockedFx(this.x[a],y)?(v=this.x[a],y=this.z[a]):v=this.x[a]:y=this.z[a]),this.vx[a]=v-this.x[a],this.vz[a]=y-this.z[a],this.x[a]=v,this.z[a]=y}this.tick++}defeated(t){for(let e of this.eco.buildings)if(e.team===t&&!e.dead&&e.done&&(e.kind===0||e.kind===4))return!1;return!0}capitulates(t){if(!this.ais.some(n=>n.team===t)||this.tick<1200*3||this.eco.buildings.some(n=>n.team===t&&!n.dead&&n.done&&n.kind===0))return!1;let e=0;for(let n=0;n<this.count;n++)this.team[n]===t&&this.combat.alive[n]&&this.type[n]!==0&&e++;return e<3}checkEnd(){let t=this.defeated(0),e=this.defeated(1),n=(a,o)=>{this.winner=a,this.endTick=this.tick,this.reason=o},i=vd(this);if(i){n(i[0],i[1]);return}let r=this.villages.on?this.villages.winner():-1;r>=0?n(r,"f\xF6rbund"):e?n(0,"bas"):t?n(1,"bas"):this.capitulates(1)?n(0,"kapitulation"):this.capitulates(0)&&n(1,"kapitulation")}hash(){let t=2166136261,e=n=>{t^=n&255,t=Math.imul(t,16777619),t^=n>>8&255,t=Math.imul(t,16777619),t^=n>>16&255,t=Math.imul(t,16777619),t^=n>>24&255,t=Math.imul(t,16777619)};for(let n of this.research.levels)n.forEach(e);e(this.folk[0]*4+this.folk[1]),e(this.tick),e(this.count),e(this.winner),this.eco.hash(e),this.combat.hash(e),this.fog.hash(e),this.skifte.hash(e),this.villages.hash(e);for(let n=0;n<this.count;n++)e(this.x[n]),e(this.z[n]),e(this.ord[n]),e(this.tx[n]),e(this.tz[n]);return t>>>0}inBlocked(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.isBlocked(this.x[e]/ut,this.z[e]/ut)&&t++;return t}moving(){let t=0;for(let e=0;e<this.count;e++)this.combat.alive[e]&&this.ord[e]&&t++;return t}},vr=1024,Md=new Float64Array(vr),wd=new Float64Array(vr);(()=>{let s=6.283185307179586;for(let t=0;t<vr;t++){let e=t/vr*s;e>3.141592653589793&&(e-=s);let n=0,i=0,r=e,a=1;for(let o=0;o<14;o++)n+=r,i+=a,r=-r*e*e/((2*o+2)*(2*o+3)),a=-a*e*e/((2*o+1)*(2*o+2));wd[t]=n,Md[t]=i}})()});var Oo,Ed,Q0,zo,Td,Aa,Oi,os,tg,yn,Fo,gi=Nt(()=>{"use strict";Fi();Hn();Oo=[25,120,45,80,300,150,65,70,65,190,60,110,150],Ed=[3,8,7,9,14,6,8,9,11,8,6,10,9],Q0={5:32},zo=[1.2,1.2,7,1.2,1.4,1.4,1.2,1.2,8.5,1.4,6,1.2,1.2],Td=[20,20,28,16,20,30,16,18,36,22,22,18,18],Aa=[8,9,11,11,10,8,12,8,11,8,12,9,10],Oi=[[0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0],[0,5,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0],[0,4,0,0,0,0,0,0,0]];for(let s of Oi)for(;s.length<13;)s.push(0);for(;Oi.length<13;)Oi.push(new Array(13).fill(0));Oi[9][6]=6;Oi[10][1]=4;Oi[11][2]=4;Oi[12][5]=5;Oi[12][3]=3;os=[1500,250,350,150,800,600,320,380,420],tg=2,yn=[{name:"Palatsfolket",short:"A",info:"Bofasta: arbetare n\xE4ra Hj\xE4rtat f\xE5r +20 % sk\xF6rd. Torn, Murbrytare och Pansarvakt. F\xF6rlorar sk\xF6rdebonusen n\xE4r havet st\xE5r h\xF6gt (V\xE5tt).",color:4161488},{name:"St\xE4ppvandrarna",short:"B",info:"Vandrare: L\xE4ger som kan packas, starka Ryttare, dubbelt s\xE5 tidig Skifte-f\xF6rvarning. Ryttare och Pilryttare.",color:5941322},{name:"Hamnst\xE4derna",short:"C",info:"Handlare: +14 % sk\xF6rd. Marknad v\xE4xlar resurser (25 % f\xF6rlust), Hyrlingar f\xF6r Malm f\xF6rsvinner efter 5 min. Livvakt.",color:10115272},{name:"Havsvandrarna",short:"D",info:"Skiftare: Skiften 40 % billigare, +16 % sk\xF6rd och en tredje variant, Storm. Stormb\xE4rare, V\xE5gbrytare och Fyr (ser l\xE5ngt).",color:14716973}],Fo=class{constructor(t){this.sim=t;this.kills=[0,0];let e=t.cap;this.hp=new Int32Array(e),this.alive=new Uint8Array(e),this.tgt=new Int32Array(e).fill(-1),this.tgtB=new Int32Array(e).fill(-1),this.cd=new Uint8Array(e),this.face=new Int32Array(e),this.auto=new Uint8Array(e),this.amove=new Uint8Array(e),this.mvx=new Int32Array(e),this.mvz=new Int32Array(e)}grow(t){this.hp=re(this.hp,t),this.alive=re(this.alive,t),this.tgt=re(this.tgt,t,-1),this.tgtB=re(this.tgtB,t,-1),this.cd=re(this.cd,t),this.face=re(this.face,t),this.auto=re(this.auto,t),this.amove=re(this.amove,t),this.mvx=re(this.mvx,t),this.mvz=re(this.mvz,t)}init(t,e){this.hp[t]=Oo[e],this.alive[t]=1,this.tgt[t]=-1,this.tgtB[t]=-1,this.cd[t]=0}drop(t){this.tgt[t]=-1,this.tgtB[t]=-1,this.auto[t]=0}amoveTo(t,e,n){for(let i of t)i>=0&&i<this.sim.count&&this.sim.type[i]!==0&&(this.amove[i]=1,this.mvx[i]=Math.round(e*ut),this.mvz[i]=Math.round(n*ut))}attack(t,e,n){let i=this.sim;for(let r of t){if(r<0||r>=i.count||!this.alive[r]||i.type[r]===0||e>=0&&(e>=i.count||!this.alive[e]||i.team[e]===i.team[r]))continue;let a=n>=0?i.eco.buildings[n]:null;n>=0&&(!a||a.dead||a.team===i.team[r]||a.kind===Z.field)||(i.eco.clear(r),this.amove[r]=0,this.tgt[r]=e,this.tgtB[r]=e>=0?-1:n,this.auto[r]=0,i.ord[r]=2,i.stall[r]=0)}}kill(t,e){let n=this.sim;this.alive[t]=0,this.hp[t]=0,n.ord[t]=0,n.eco.clear(t),n.eco.carry[t]=0,this.tgt[t]=-1,this.tgtB[t]=-1,e>=0&&this.kills[n.team[e]]++,n.eco.events.push({kind:"died",unit:t})}hurtBuilding(t,e,n){let i=this.sim.eco.buildings[t];!i||i.dead||(i.hp-=e,i.hp<=0&&(i.hp=0,this.sim.eco.destroy(t)))}step(){let t=this.sim,e=t.eco,n=t.count;if(t.tick%30===0)for(let i of e.buildings){if(i.dead||!i.done||i.kind!==Z.tower)continue;let r=-1,a=144;for(let o=0;o<n;o++){if(!this.alive[o]||t.team[o]===i.team)continue;let l=t.x[o]/ut-i.x,c=t.z[o]/ut-i.z,h=l*l+c*c;h<a&&(a=h,r=o)}r>=0&&(this.hp[r]-=9,e.events.push({kind:"shot",unit:-1,node:r,bld:i.id,text:"r"}),this.hp[r]<=0&&(this.kill(r,-1),this.kills[i.team]++))}if(t.tick%20===0)for(let i=0;i<n;i++)this.alive[i]&&t.type[i]===7&&t.tick-t.born[i]>6e3&&this.kill(i,-1);for(let i=0;i<n;i++){if(!this.alive[i])continue;let r=t.type[i];if(this.cd[i]>0&&this.cd[i]--,r===0)continue;let a=this.tgt[i],o=this.tgtB[i];if(a>=0&&(!this.alive[a]||t.team[a]===t.team[i])&&(a=this.tgt[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),o>=0&&e.buildings[o].dead&&(o=this.tgtB[i]=-1,t.ord[i]===2&&(t.ord[i]=0)),t.ord[i]===1&&!this.amove[i])continue;let l=t.x[i]/ut,c=t.z[i]/ut;if(a<0&&o<0){if((t.tick+i)%5!==0)continue;let h=-1,u=Aa[r]*Aa[r]*.8;for(let d=0;d<n;d++){if(!this.alive[d]||t.team[d]===t.team[i])continue;let p=t.x[d]/ut-l,f=t.z[d]/ut-c,x=p*p+f*f;x<u&&(u=x,h=d)}if(h>=0)this.tgt[i]=h,this.auto[i]=1,a=h;else for(let d of e.buildings)if(!(d.dead||d.team===t.team[i]||d.kind===Z.field||!d.done)&&e.distToBld(d,l,c)<6){this.tgtB[i]=d.id,this.auto[i]=1,o=d.id;break}if(a<0&&o<0){if(this.amove[i]&&t.ord[i]===0&&(t.tick+i)%10===0){let d=this.mvx[i]/ut,p=this.mvz[i]/ut;Math.hypot(d-l,p-c)>3.5?t.orderMove([i],d,p):this.amove[i]=0}continue}}if(a>=0){let h=t.x[a],u=t.z[a],d=h/ut-l,p=u/ut-c,f=Math.sqrt(d*d+p*p);if(this.face[i]=Math.round(Math.atan2(d,p)*1e3),f<=zo[r]+.45){if(t.ord[i]=0,this.cd[i]===0){this.cd[i]=Td[r];let x=Ed[r]+Oi[r][t.type[a]];this.hp[a]-=x,e.events.push({kind:"shot",unit:i,node:a,text:zo[r]>3?"r":"m"}),this.hp[a]<=0?this.kill(a,i):t.type[a]!==0&&this.tgt[a]<0&&this.tgtB[a]<0&&t.ord[a]===0&&(this.tgt[a]=i,this.auto[a]=1)}}else this.auto[i]&&f>Aa[r]+5?(this.drop(i),t.ord[i]===2&&(t.ord[i]=0)):(t.ord[i]=2,t.tx[i]=h,t.tz[i]=u)}else if(o>=0){let h=e.buildings[o],u=e.distToBld(h,l,c),d=e.edgePoint(h,l,c);this.face[i]=Math.round(Math.atan2(h.x-l,h.z-c)*1e3),u<=zo[r]+.9?(t.ord[i]=0,this.cd[i]===0&&(this.cd[i]=Td[r],this.hurtBuilding(o,Q0[r]??Math.max(1,Ed[r]/tg|0),i),e.events.push({kind:"shot",unit:i,bld:o,text:zo[r]>3?"r":"m"}))):(t.ord[i]=2,t.tx[i]=Math.round(d.x*ut),t.tz[i]=Math.round(d.z*ut))}}}hash(t){let e=this.sim;for(let n=0;n<e.count;n++)t(this.amove[n]),t(this.hp[n]),t(this.alive[n]),t(this.tgt[n]),t(this.tgtB[n])}}});function ng(s=new Date){return Math.floor((s.getTime()-Date.UTC(2026,0,5))/6048e5)}function ig(s,t,e){return{folk:s,food:e?95:65,wood:72,people:30,focus:0,trust:t,done:bi.map(()=>!1),work:-1,ready:0,promise:0,lost:!1,deliveries:0,exports:0,bonus:0,hunger:0,previous:e}}function Hc(s,t=0,e=0,n,i=ng()){let r=s==="weekly";r&&(t=0,e=(i%4+4)%4,n=void 0);let a=r?Math.abs(i*7919+17):73,o=r?300+a%61:[360,300,240][t],l=[0,1].map(c=>ig(s==="duel"?e:(e+2*c)%4,n?.trust[c]??50,!!n?.saved[c]));return{v:1,mode:s,seed:a,chapter:t,week:i,towns:l,sec:0,tideAt:o,tide:0,previousRoute:n?.route??"",freight:[],log:[],interrupted:0,rescued:0,restored:-1,connected:0,broken:0,surge:!1,end:"",winner:-1,nextShipment:20,lostStores:0}}function Ho(s,t){let e=[2,6,0,5][s.folk],n=t===e?[40,30,25,30][s.folk]:0;return Math.max(5,bi[t].cost-n+(s.trust<40?15:s.trust>=75?-10:0))}function Ia(s,t){return t===6&&s.folk===1?10:bi[t].duration}function kn(s){return s.towns.some(t=>t.done[3])?"H\xF6gbro":s.tide?s.tide===1&&s.towns.some(t=>t.done[2])?"Vallv\xE4g":s.towns.some(t=>t.done[4]&&t.done[0])?"Kanal":s.towns.every(t=>t.done[0])?"F\xE4rja":"":"Landv\xE4g"}function br(s){return s.done[2]||s.done[5]||s.done[6]}function Sn(s,t){s.log.push({at:s.sec,text:t,route:kn(s),people:s.towns[0].people+s.towns[1].people,food:s.towns[0].food+s.towns[1].food,tide:s.tide})}function ka(s,t){let e=s.towns[t],n=(t?45:35)+(e.trust<40?10:0),i=t?"70 virke":e.done[0]||e.work===0?"65 virke":"en f\xE4rdig kaj";return{amount:n,resource:t?"virke":"mat",reward:i,name:t?"Skogsby":"Fyr\xF6n"}}function Vo(s,t,e){let n=s.towns[t];if(!n||!Number.isInteger(e)||!Fs[e]||s.end)return"Ogiltigt val";if(e<3)return"";if(e===10)return s.mode==="duel"?"Inga avtal i duell":n.promise?"L\xF6ftet \xE4r redan behandlat":s.sec<90||s.sec>=s.tideAt?"Erbjudandet g\xE4ller fr\xE5n 1:30 till f\xF6rsta floden":"";if(e===11)return n.promise!==1?"Ge f\xF6rst ett l\xF6fte":(t?n.wood:n.food)<ka(s,t).amount?"Otillr\xE4ckligt f\xF6rr\xE5d":"";let i=e-3;return n.done[i]?"F\xE4rdig":i===3&&s.towns.some(r=>r.done[3]||r.work===3)?"H\xF6gbron \xE4r gemensam":n.work>=0?"Byggarna \xE4r upptagna":(i===1||i===4)&&!n.done[0]?"Bygg en kaj f\xF6rst":i===6&&n.lost?"Lagret \xE4r f\xF6rst\xF6rt":n.wood<Ho(n,i)?"Mer virke beh\xF6vs":""}function Ns(s,t,e){if(Vo(s,t,e))return!1;let n=s.towns[t],i=vi[t];if(e<3)return n.focus=e,!0;if(e===10)n.promise=1,Sn(s,i+" lovade att hj\xE4lpa "+ka(s,t).name);else if(e===11){let r=ka(s,t);t?(n.wood-=r.amount,n.wood+=70):(n.food-=r.amount,n.done[0]||n.work===0?n.wood+=65:n.done[0]=!0),n.promise=2,n.trust=Math.min(100,n.trust+30),Sn(s,r.name+" tackade "+i+" \xB7 f\xF6rtroende +30")}else{let r=e-3;n.wood-=Ho(n,r),n.work=r,n.ready=s.sec+Ia(n,r)}return!0}function Zn(s,t){let e=s.towns[t];return e.people*10+e.exports*8+e.deliveries*4+e.trust+Math.min(100,e.food)+e.bonus}function Vc(s){return{trust:s.towns.map(t=>t.trust),saved:s.towns.map(t=>!t.lost),route:kn(s),chapter:s.chapter,folk:s.towns[0].folk}}function sg(s){let t=s.towns[1];s.sec>=90&&s.sec<s.tideAt&&t.wood>=45&&!t.promise&&(Ns(s,1,10),Ns(s,1,11)),t.work<0&&(t.done[0]?!t.done[6]&&!t.lost?Ns(s,1,9):t.done[1]||Ns(s,1,4):Ns(s,1,3)),t.focus=t.food<(s.tide?72:48)?0:t.wood<70?1:2}function Bc(s,t){s.tide=t;let e=kn(s);for(let n of s.freight)n.route=e;if(!t){Sn(s,"Vattnet drar sig tillbaka");return}for(let[n,i]of s.towns.entries())i.promise===1&&(i.promise=3,i.trust=Math.max(0,i.trust-30),Sn(s,vi[n]+" br\xF6t sitt l\xF6fte \xB7 f\xF6rtroende \u221230")),!br(i)&&!i.lost&&(i.lost=!0,i.food=Math.floor(i.food/2),i.people-=Math.min(5,i.people),s.lostStores++,Sn(s,vi[n]+" f\xF6rlorade lagret och halva maten"));e||(s.interrupted+=s.freight.length,s.freight=[]),Sn(s,(t===2?"Stormflod":"Flod")+" \xB7 "+(e||"leden \xE4r bruten"))}function rg(s,t){if(t.people<=0)return;let e=t.work===6?0:t.focus===0?10:t.focus===1?1:4,n=t.done[1]?t.done[4]?5:3:0;t.food+=e+n+(s.tide&&t.done[5]?3:0)-6-(s.chapter===1?1:0)-(s.tide?s.tide===2?6:3:0),t.wood+=t.focus===1?8:t.focus===0?1:3,t.food<0&&(t.hunger++,t.people=Math.max(0,t.people-2),t.food=0)}function Go(s){return s.mode==="weekly"||s.chapter>0?0:1}function zs(s){return s.sec<s.tideAt?s.tideAt:(s.chapter===2||s.mode==="weekly")&&s.sec<540?540:0}function Rd(s){let t=Math.min(Pa,s.sec+60),e=structuredClone(s);for(;e.sec<t&&!e.end;)Gc(e);return{route:kn(e),shortages:e.towns.map((n,i)=>n.hunger>s.towns[i].hunger)}}function Gc(s){if(s.end)return;let t=++s.sec;if((s.mode==="solo"||s.mode==="weekly")&&t%5===0&&sg(s),s.towns.forEach((n,i)=>{n.work>=0&&t>=n.ready&&(n.done[n.work]=!0,Sn(s,vi[i]+" \xB7 "+bi[n.work].title+" klar"),n.work=-1)}),t===90&&s.mode!=="duel"&&Sn(s,"Fyr\xF6n och Skogsby ber om hj\xE4lp"),t===s.tideAt-60&&Sn(s,"Fyren varnar \xB7 en minut kvar"),t===s.tideAt&&Bc(s,1),(s.chapter===2||s.mode==="weekly")&&(t===420&&Bc(s,0),t===480&&(s.surge=!0,Sn(s,"Stormflod om en minut \xB7 vallen r\xE4cker inte")),t===540&&Bc(s,2)),t%10===0)for(let n of s.towns)rg(s,n);let e=kn(s);if(e)for(let n of s.freight)n.route=e;t>=s.tideAt&&(e?(s.connected++,s.restored<0&&(s.restored=t,Sn(s,"F\xF6rbindelsen fungerar via "+e.toLowerCase()))):s.broken++);for(let n of s.freight){if(t!==n.arrival)continue;let i=s.towns[n.from],r=s.towns[1-n.from];i.exports++,r.food+=n.amount,r.deliveries++,t>=s.tideAt&&(i.bonus+=6,s.rescued++)}if(s.freight=s.freight.filter(n=>n.arrival>t),t>=s.nextShipment&&t+16<=Pa&&(s.nextShipment+=20,e?s.towns.forEach((n,i)=>{let r=n.focus===2?10:5;n.food<18+r||!n.people||(n.focus===2&&(n.wood+=5,n.bonus+=5),n.food-=r,s.freight.push({from:i,sent:t,route:e,arrival:t+16,amount:r}))}):s.interrupted++),t===Pa||s.towns.some(n=>!n.people)){if(s.mode==="duel")s.winner=Zn(s,0)===Zn(s,1)?-1:+(Zn(s,1)>Zn(s,0)),s.end=s.winner<0?"Lika po\xE4ng":vi[s.winner]+" vinner";else{let n=e&&s.rescued>=4&&s.towns.every(i=>i.people>=20&&i.food>0)&&s.broken<=100&&s.lostStores<=Go(s);s.winner=n?0:1,s.end=n?"Kusten \xF6verlevde":"F\xF6rs\xF6rjningen brast"}Sn(s,s.end)}}var Bo,vi,bi,eg,Ad,Fs,Pa,Wo=Nt(()=>{"use strict";Bo=["Den sista f\xE4rjan","Saltets pris","Barnen vid sundet"],vi=["Salthamn","H\xF6jden"],bi=[{title:"Kaj",cost:65,duration:32,tip:"En kaj p\xE5 varje sida \xF6ppnar f\xE4rjan n\xE4r v\xE4gen bryts."},{title:"Fiskeb\xE5t",cost:42,duration:25,tip:"Kr\xE4ver kaj. Ger 3 extra mat var tionde sekund."},{title:"Vall",cost:145,duration:55,tip:"Skyddar b\xE5da sidors v\xE4g vid normalt h\xF6gvatten. Skyddar ditt lager."},{title:"H\xF6gbro",cost:195,duration:80,tip:"T\xE5l alla floder. B\xE5da byarna f\xE5r fri passage."},{title:"Kanal",cost:70,duration:35,tip:"Med kaj kan du trafikera andra stranden utan en andra kaj. Ger 2 extra mat per fiske."},{title:"P\xE5lhus",cost:55,duration:30,tip:"R\xE4ddar lagret och ger 3 mat fr\xE5n odling i br\xE4ckt vatten var tionde sekund vid flod."},{title:"Flytta lager",cost:40,duration:25,tip:"Skyddar maten och r\xE4ddar familjerna. Sk\xF6rden stannar under flytten."}],eg=["Mat","Virke","Handel"],Ad=["Vall \u221240 virke","Flytt f\xF6r 10 virke p\xE5 10 s","Kaj \u221225 virke","P\xE5lhus \u221230 virke"],Fs=[...eg,...bi.map(s=>s.title),"Ge l\xF6fte","Leverera"],Pa=600});function ra(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function fn(s,t,e){return Math.max(t,Math.min(e,s))}function fu(s,t){return(s%t+t)%t}function Kg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Zg(s,t,e){return s!==t?(e-s)/(t-s):0}function Ha(s,t,e){return(1-e)*s+e*t}function Jg(s,t,e,n){return Ha(s,t,1-Math.exp(-e*n))}function Qg(s,t=1){return t-Math.abs(fu(s,t*2)-t)}function tx(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ex(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function nx(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ix(s,t){return s+Math.random()*(t-s)}function sx(s){return s*(.5-Math.random())}function rx(s){s!==void 0&&(df=s);let t=df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ax(s){return s*Ba}function ox(s){return s*Xa}function Ch(s){return(s&s-1)===0&&s!==0}function lx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Tl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cx(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Nr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Tp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Al(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hx(){let s=Al("canvas");return s.style.display="block",s}function Va(s){s in ff||(ff[s]=!0,console.warn(s))}function Br(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Jc(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Qc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Rl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function eh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bs.fromArray(s,r);let o=i.x*Math.abs(Bs.x)+i.y*Math.abs(Bs.y)+i.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function wx(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Sx(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=fn(s,-65504,65504),qi.floatView[0]=s;let t=qi.uint32View[0],e=t>>23&511;return qi.baseTable[e]+((t&8388607)>>qi.shiftTable[e])}function Ex(s){let t=s>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[t]+(s&1023)]+qi.exponentTable[t],qi.floatView[0]}function Ax(s,t,e,n,i,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===bs,o),l===null)return null;ll.copy(o),ll.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:s}}function cl(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Cr),s.getVertexPosition(l,Pr),s.getVertexPosition(c,kr);let h=Ax(s,t,e,n,Cr,Pr,kr,ol);if(h){i&&(sl.fromBufferAttribute(i,o),rl.fromBufferAttribute(i,l),al.fromBufferAttribute(i,c),h.uv=Fr.getInterpolation(ol,Cr,Pr,kr,sl,rl,al,new Tt)),r&&(sl.fromBufferAttribute(r,o),rl.fromBufferAttribute(r,l),al.fromBufferAttribute(r,c),h.uv1=Fr.getInterpolation(ol,Cr,Pr,kr,sl,rl,al,new Tt),h.uv2=h.uv1),a&&(Tf.fromBufferAttribute(a,o),Af.fromBufferAttribute(a,l),Rf.fromBufferAttribute(a,c),h.normal=Fr.getInterpolation(ol,Cr,Pr,kr,Tf,Af,Rf,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Fr.getNormal(Cr,Pr,kr,u.normal),h.face=u}return h}function jr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Mn(s){let t={};for(let e=0;e<s.length;e++){let n=jr(s[e]);for(let i in n)t[i]=n[i]}return t}function Rx(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cp(s){return s.getRenderTarget()===null?s.outputColorSpace:ge.workingColorSpace}function Pp(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lx(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,p=u.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,f=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&f.length===0&&s.bufferSubData(u,0,d),f.length!==0){for(let x=0,m=f.length;x<m;x++){let g=f[x];e?s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):s.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}function fb(s,t,e,n,i,r,a){let o=new at(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function f(m,g){let b=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),b=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Gl)?(h===void 0&&(h=new Ot(new Zi(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:jr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,(u!==v||d!==v.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ot(new ke(2,2),new pe({name:"BackgroundMaterial",uniforms:jr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,g){m.getRGB(ul,Cp(s)),n.buffers.color.setClear(ul.r,ul.g,ul.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:f}}function pb(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(L,M,k,F,z){let O=!1;if(a){let B=x(F,k,M);c!==B&&(c=B,p(c.object)),O=g(L,F,k,z),O&&b(L,F,k,z)}else{let B=M.wireframe===!0;(c.geometry!==F.id||c.program!==k.id||c.wireframe!==B)&&(c.geometry=F.id,c.program=k.id,c.wireframe=B,O=!0)}z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,D(L,M,k,F),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function f(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function x(L,M,k){let F=k.wireframe===!0,z=o[L.id];z===void 0&&(z={},o[L.id]=z);let O=z[M.id];O===void 0&&(O={},z[M.id]=O);let B=O[F];return B===void 0&&(B=m(d()),O[F]=B),B}function m(L){let M=[],k=[],F=[];for(let z=0;z<i;z++)M[z]=0,k[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:k,attributeDivisors:F,object:L,attributes:{},index:null}}function g(L,M,k,F){let z=c.attributes,O=M.attributes,B=0,X=k.getAttributes();for(let st in X)if(X[st].location>=0){let et=z[st],mt=O[st];if(mt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor)),et===void 0||et.attribute!==mt||mt&&et.data!==mt.data)return!0;B++}return c.attributesNum!==B||c.index!==F}function b(L,M,k,F){let z={},O=M.attributes,B=0,X=k.getAttributes();for(let st in X)if(X[st].location>=0){let et=O[st];et===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let mt={};mt.attribute=et,et&&et.data&&(mt.data=et.data),z[st]=mt,B++}c.attributes=z,c.attributesNum=B,c.index=F}function v(){let L=c.newAttributes;for(let M=0,k=L.length;M<k;M++)L[M]=0}function y(L){T(L,0)}function T(L,M){let k=c.newAttributes,F=c.enabledAttributes,z=c.attributeDivisors;k[L]=1,F[L]===0&&(s.enableVertexAttribArray(L),F[L]=1),z[L]!==M&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,M),z[L]=M)}function S(){let L=c.newAttributes,M=c.enabledAttributes;for(let k=0,F=M.length;k<F;k++)M[k]!==L[k]&&(s.disableVertexAttribArray(k),M[k]=0)}function A(L,M,k,F,z,O,B){B===!0?s.vertexAttribIPointer(L,M,k,z,O):s.vertexAttribPointer(L,M,k,F,z,O)}function D(L,M,k,F){if(n.isWebGL2===!1&&(L.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let z=F.attributes,O=k.getAttributes(),B=M.defaultAttributeValues;for(let X in O){let st=O[X];if(st.location>=0){let Y=z[X];if(Y===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let et=Y.normalized,mt=Y.itemSize,Et=e.get(Y);if(Et===void 0)continue;let $=Et.buffer,ht=Et.type,dt=Et.bytesPerElement,bt=n.isWebGL2===!0&&(ht===s.INT||ht===s.UNSIGNED_INT||Y.gpuType===fp);if(Y.isInterleavedBufferAttribute){let Rt=Y.data,G=Rt.stride,Ie=Y.offset;if(Rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<st.locationSize;Ct++)T(st.location+Ct,Rt.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Ct=0;Ct<st.locationSize;Ct++)y(st.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ct=0;Ct<st.locationSize;Ct++)A(st.location+Ct,mt/st.locationSize,ht,et,G*dt,(Ie+mt/st.locationSize*Ct)*dt,bt)}else{if(Y.isInstancedBufferAttribute){for(let Rt=0;Rt<st.locationSize;Rt++)T(st.location+Rt,Y.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Rt=0;Rt<st.locationSize;Rt++)y(st.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Rt=0;Rt<st.locationSize;Rt++)A(st.location+Rt,mt/st.locationSize,ht,et,mt*dt,mt/st.locationSize*Rt*dt,bt)}}else if(B!==void 0){let et=B[X];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(st.location,et);break;case 3:s.vertexAttrib3fv(st.location,et);break;case 4:s.vertexAttrib4fv(st.location,et);break;default:s.vertexAttrib1fv(st.location,et)}}}}S()}function _(){H();for(let L in o){let M=o[L];for(let k in M){let F=M[k];for(let z in F)f(F[z].object),delete F[z];delete M[k]}delete o[L]}}function E(L){if(o[L.id]===void 0)return;let M=o[L.id];for(let k in M){let F=M[k];for(let z in F)f(F[z].object),delete F[z];delete M[k]}delete o[L.id]}function N(L){for(let M in o){let k=o[M];if(k[L.id]===void 0)continue;let F=k[L.id];for(let z in F)f(F[z].object),delete F[z];delete k[L.id]}}function H(){J(),h=!0,c!==l&&(c=l,p(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:H,resetDefaultState:J,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:y,disableUnusedAttributes:S}}function mb(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,f;if(i)p=s,f="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d;f++)this.render(h[f],u[f]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];e.update(f,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function gb(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||t.has("OES_texture_float"),T=v&&y,S=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:x,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:T,maxSamples:S}}function xb(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ei,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,y=g.clippingState||null;l.value=y,y=h(f,d,v,p);for(let T=0;T!==v;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=p;v!==x;++v,y+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function vb(s){let t=new WeakMap;function e(a,o){return o===Sh?a.mapping=Gr:o===Eh&&(a.mapping=Wr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sh||o===Eh)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Lh(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function bb(s){let t=[],e=[],n=[],i=s,r=s-zr+1+Cf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-zr?l=Cf[a-s+zr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,f=6,x=3,m=2,g=1,b=new Float32Array(x*f*p),v=new Float32Array(m*f*p),y=new Float32Array(g*f*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,D=S>2?0:-1,_=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];b.set(_,x*f*S),v.set(d,m*f*S);let E=[S,S,S,S,S,S];y.set(E,g*f*S)}let T=new le;T.setAttribute("position",new ve(b,x)),T.setAttribute("uv",new ve(v,m)),T.setAttribute("faceIndex",new ve(y,g)),t.push(T),i>zr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(s,t,e){let n=new Ye(s,t,e);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function yb(s,t,e){let n=new Float32Array(Xs),i=new I(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pu(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Lf(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pu(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Df(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function pu(){return`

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
	`}function _b(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sh||l===Eh,h=l===Gr||l===Wr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Ul(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ul(s));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Mb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wb(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);for(let f in d.morphAttributes){let x=d.morphAttributes[f];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let f in p){let x=p[f];for(let m=0,g=x.length;m<g;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,f=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let v=0,y=b.length;v<y;v+=3){let T=b[v+0],S=b[v+1],A=b[v+2];d.push(T,S,S,A,A,T)}}else if(f!==void 0){let b=f.array;x=f.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let T=v+0,S=v+1,A=v+2;d.push(T,S,S,A,A,T)}}else return;let m=new(Tp(d)?Il:kl)(d,1);m.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Sb(s,t,e,n){let i=n.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,f){s.drawElements(r,f,o,p*l),e.update(f,r,1)}function u(p,f,x){if(x===0)return;let m,g;if(i)m=s,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,f,o,p*l,x),e.update(f,r,x)}function d(p,f,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<x;g++)this.render(p[g]/l,f[g]);else{m.multiDrawElementsWEBGL(r,f,0,o,p,0,x);let g=0;for(let b=0;b<x;b++)g+=f[b];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Eb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tb(s,t){return s[0]-t[0]}function Ab(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Rb(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new ye,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,f=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==f){let L=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",L)};x!==void 0&&x.texture.dispose();let b=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],D=0;b===!0&&(D=1),v===!0&&(D=2),y===!0&&(D=3);let _=h.attributes.position.count*D,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let N=new Float32Array(_*E*4*f),H=new Pl(N,_,E,f);H.type=gs,H.needsUpdate=!0;let J=D*4;for(let M=0;M<f;M++){let k=T[M],F=S[M],z=A[M],O=_*E*4*M;for(let B=0;B<k.count;B++){let X=B*J;b===!0&&(a.fromBufferAttribute(k,B),N[O+X+0]=a.x,N[O+X+1]=a.y,N[O+X+2]=a.z,N[O+X+3]=0),v===!0&&(a.fromBufferAttribute(F,B),N[O+X+4]=a.x,N[O+X+5]=a.y,N[O+X+6]=a.z,N[O+X+7]=0),y===!0&&(a.fromBufferAttribute(z,B),N[O+X+8]=a.x,N[O+X+9]=a.y,N[O+X+10]=a.z,N[O+X+11]=z.itemSize===4?a.w:1)}}x={count:f,texture:H,size:new Tt(_,E)},r.set(h,x),h.addEventListener("dispose",L)}let m=0;for(let b=0;b<d.length;b++)m+=d[b];let g=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,f=n[h.id];if(f===void 0||f.length!==p){f=[];for(let v=0;v<p;v++)f[v]=[v,0];n[h.id]=f}for(let v=0;v<p;v++){let y=f[v];y[0]=v,y[1]=d[v]}f.sort(Ab);for(let v=0;v<8;v++)v<p&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Tb);let x=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let y=o[v],T=y[0],S=y[1];T!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+v)!==x[T]&&h.setAttribute("morphTarget"+v,x[T]),m&&h.getAttribute("morphNormal"+v)!==m[T]&&h.setAttribute("morphNormal"+v,m[T]),i[v]=S,g+=S):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let b=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",b),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Cb(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}function aa(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Uf[i];if(r===void 0&&(r=new Float32Array(i),Uf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Xl(s,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function Ib(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function Lb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function Db(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;Of.set(n),s.uniformMatrix2fv(this.addr,!1,Of),$e(e,n)}}function Ub(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;zf.set(n),s.uniformMatrix3fv(this.addr,!1,zf),$e(e,n)}}function Nb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(je(e,n))return;Ff.set(n),s.uniformMatrix4fv(this.addr,!1,Ff),$e(e,n)}}function Fb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function Ob(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function Bb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function Hb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Vb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function Gb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function Wb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function Xb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Ip:kp;e.setTexture2D(t||r,i)}function qb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Dp,i)}function Yb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Up,i)}function jb(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lp,i)}function $b(s){switch(s){case 5126:return Pb;case 35664:return kb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Ub;case 35676:return Nb;case 5124:case 35670:return Fb;case 35667:case 35671:return zb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return Hb;case 36294:return Vb;case 36295:return Gb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return jb}}function Kb(s,t){s.uniform1fv(this.addr,t)}function Zb(s,t){let e=aa(t,this.size,2);s.uniform2fv(this.addr,e)}function Jb(s,t){let e=aa(t,this.size,3);s.uniform3fv(this.addr,e)}function Qb(s,t){let e=aa(t,this.size,4);s.uniform4fv(this.addr,e)}function ty(s,t){let e=aa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ey(s,t){let e=aa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ny(s,t){let e=aa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function iy(s,t){s.uniform1iv(this.addr,t)}function sy(s,t){s.uniform2iv(this.addr,t)}function ry(s,t){s.uniform3iv(this.addr,t)}function ay(s,t){s.uniform4iv(this.addr,t)}function oy(s,t){s.uniform1uiv(this.addr,t)}function ly(s,t){s.uniform2uiv(this.addr,t)}function cy(s,t){s.uniform3uiv(this.addr,t)}function hy(s,t){s.uniform4uiv(this.addr,t)}function uy(s,t,e){let n=this.cache,i=t.length,r=Xl(e,i);je(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||kp,r[a])}function dy(s,t,e){let n=this.cache,i=t.length,r=Xl(e,i);je(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Dp,r[a])}function fy(s,t,e){let n=this.cache,i=t.length,r=Xl(e,i);je(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Up,r[a])}function py(s,t,e){let n=this.cache,i=t.length,r=Xl(e,i);je(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Lp,r[a])}function my(s){switch(s){case 5126:return Kb;case 35664:return Zb;case 35665:return Jb;case 35666:return Qb;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function Bf(s,t){s.seq.push(t),s.map[t.id]=t}function gy(s,t,e){let n=s.name,i=n.length;for(vh.lastIndex=0;;){let r=vh.exec(n),a=vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bf(e,c===void 0?new Dh(o,s,t):new Uh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nh(o),Bf(e,u)),e=u}}}function Hf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}function by(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function yy(s){let t=ge.getPrimaries(ge.workingColorSpace),e=ge.getPrimaries(s),n;switch(t===e?n="":t===wl&&e===Ml?n="LinearDisplayP3ToLinearSRGB":t===Ml&&e===wl&&(n="LinearSRGBToLinearDisplayP3"),s){case ji:case Wl:return[n,"LinearTransferOETF"];case qe:case du:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Vf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+by(s.getShaderSource(t),a)}else return i}function _y(s,t){let e=yy(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function My(s,t){let e;switch(t){case ou:e="Linear";break;case lu:e="Reinhard";break;case cu:e="OptimizedCineon";break;case to:e="ACESFilmic";break;case hu:e="AgX";break;case Ig:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Or).join(`
`)}function Sy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Or).join(`
`)}function Ey(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ty(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Or(s){return s!==""}function Gf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Fh(s){return s.replace(Ay,Cy)}function Cy(s,t){let e=Qt[t];if(e===void 0){let n=Ry.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}function Xf(s){return s.replace(Py,ky)}function ky(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qf(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iy(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ly(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gr:case Wr:t="ENVMAP_TYPE_CUBE";break;case Gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dy(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Wr:t="ENVMAP_MODE_REFRACTION";break}return t}function Uy(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case up:t="ENVMAP_BLENDING_MULTIPLY";break;case Pg:t="ENVMAP_BLENDING_MIX";break;case kg:t="ENVMAP_BLENDING_ADD";break}return t}function Ny(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fy(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iy(e),c=Ly(e),h=Dy(e),u=Uy(e),d=Ny(e),p=e.isWebGL2?"":wy(e),f=Sy(e),x=Ey(r),m=i.createProgram(),g,b,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Or).join(`
`),g.length>0&&(g+=`
`),b=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Or).join(`
`),b.length>0&&(b+=`
`)):(g=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),b=[p,qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?Qt.tonemapping_pars_fragment:"",e.toneMapping!==vs?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,_y("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=Fh(a),a=Gf(a,e),a=Wf(a,e),o=Fh(o),o=Gf(o,e),o=Wf(o,e),a=Xf(a),o=Xf(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let y=v+g+a,T=v+b+o,S=Hf(i,i.VERTEX_SHADER,y),A=Hf(i,i.FRAGMENT_SHADER,T);i.attachShader(m,S),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function D(H){if(s.debug.checkShaderErrors){let J=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(S).trim(),M=i.getShaderInfoLog(A).trim(),k=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,A);else{let z=Vf(i,S,"vertex"),O=Vf(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+z+`
`+O)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||M==="")&&(F=!1);F&&(H.diagnostics={runnable:k,programLog:J,vertexShader:{log:L,prefix:g},fragmentShader:{log:M,prefix:b}})}i.deleteShader(S),i.deleteShader(A),_=new Hr(i,m),E=Ty(i,m)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,xy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}function Oy(s,t,e,n,i,r,a){let o=new qa,l=new zh,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return _===0?"uv":`uv${_}`}function m(_,E,N,H,J){let L=H.fog,M=J.geometry,k=_.isMeshStandardMaterial?H.environment:null,F=(_.isMeshStandardMaterial?e:t).get(_.envMap||k),z=F&&F.mapping===Gl?F.image.height:null,O=f[_.type];_.precision!==null&&(p=i.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let B=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,X=B!==void 0?B.length:0,st=0;M.morphAttributes.position!==void 0&&(st=1),M.morphAttributes.normal!==void 0&&(st=2),M.morphAttributes.color!==void 0&&(st=3);let Y,et,mt,Et;if(O){let gn=_i[O];Y=gn.vertexShader,et=gn.fragmentShader}else Y=_.vertexShader,et=_.fragmentShader,l.update(_),mt=l.getVertexShaderID(_),Et=l.getFragmentShaderID(_);let $=s.getRenderTarget(),ht=J.isInstancedMesh===!0,dt=J.isBatchedMesh===!0,bt=!!_.map,Rt=!!_.matcap,G=!!F,Ie=!!_.aoMap,Ct=!!_.lightMap,Ht=!!_.bumpMap,Pt=!!_.normalMap,ae=!!_.displacementMap,Ft=!!_.emissiveMap,P=!!_.metalnessMap,w=!!_.roughnessMap,W=_.anisotropy>0,it=_.clearcoat>0,ot=_.iridescence>0,lt=_.sheen>0,It=_.transmission>0,Q=W&&!!_.anisotropyMap,yt=it&&!!_.clearcoatMap,gt=it&&!!_.clearcoatNormalMap,$t=it&&!!_.clearcoatRoughnessMap,ct=ot&&!!_.iridescenceMap,xe=ot&&!!_.iridescenceThicknessMap,te=lt&&!!_.sheenColorMap,zt=lt&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,wt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,he=It&&!!_.transmissionMap,Ne=It&&!!_.thicknessMap,ne=!!_.gradientMap,ft=!!_.alphaMap,U=_.alphaTest>0,_t=!!_.alphaHash,Mt=!!_.extensions,Xt=!!M.attributes.uv1,Bt=!!M.attributes.uv2,Me=!!M.attributes.uv3,we=vs;return _.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(we=s.toneMapping),{isWebGL2:h,shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:et,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:dt,instancing:ht,instancingColor:ht&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ji,map:bt,matcap:Rt,envMap:G,envMapMode:G&&F.mapping,envMapCubeUVHeight:z,aoMap:Ie,lightMap:Ct,bumpMap:Ht,normalMap:Pt,displacementMap:d&&ae,emissiveMap:Ft,normalMapObjectSpace:Pt&&_.normalMapType===Vg,normalMapTangentSpace:Pt&&_.normalMapType===_p,metalnessMap:P,roughnessMap:w,anisotropy:W,anisotropyMap:Q,clearcoat:it,clearcoatMap:yt,clearcoatNormalMap:gt,clearcoatRoughnessMap:$t,iridescence:ot,iridescenceMap:ct,iridescenceThicknessMap:xe,sheen:lt,sheenColorMap:te,sheenRoughnessMap:zt,specularMap:Ut,specularColorMap:wt,specularIntensityMap:Wt,transmission:It,transmissionMap:he,thicknessMap:Ne,gradientMap:ne,opaque:_.transparent===!1&&_.blending===xs,alphaMap:ft,alphaTest:U,alphaHash:_t,combine:_.combine,mapUv:bt&&x(_.map.channel),aoMapUv:Ie&&x(_.aoMap.channel),lightMapUv:Ct&&x(_.lightMap.channel),bumpMapUv:Ht&&x(_.bumpMap.channel),normalMapUv:Pt&&x(_.normalMap.channel),displacementMapUv:ae&&x(_.displacementMap.channel),emissiveMapUv:Ft&&x(_.emissiveMap.channel),metalnessMapUv:P&&x(_.metalnessMap.channel),roughnessMapUv:w&&x(_.roughnessMap.channel),anisotropyMapUv:Q&&x(_.anisotropyMap.channel),clearcoatMapUv:yt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ut&&x(_.specularMap.channel),specularColorMapUv:wt&&x(_.specularColorMap.channel),specularIntensityMapUv:Wt&&x(_.specularIntensityMap.channel),transmissionMapUv:he&&x(_.transmissionMap.channel),thicknessMapUv:Ne&&x(_.thicknessMap.channel),alphaMapUv:ft&&x(_.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(Pt||W),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,vertexUv1s:Xt,vertexUv2s:Bt,vertexUv3s:Me,pointsUvs:J.isPoints===!0&&!!M.attributes.uv&&(bt||ft),fog:!!L,useFog:_.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:st,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,useLegacyLights:s._useLegacyLights,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionDerivatives:Mt&&_.extensions.derivatives===!0,extensionFragDepth:Mt&&_.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&_.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&_.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()}}function g(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)E.push(N),E.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(b(E,_),v(E,_),E.push(s.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function b(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function v(_,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),_.push(o.mask)}function y(_){let E=f[_.type],N;if(E){let H=_i[E];N=qn.clone(H.uniforms)}else N=_.uniforms;return N}function T(_,E){let N;for(let H=0,J=c.length;H<J;H++){let L=c[H];if(L.cacheKey===E){N=L,++N.usedTimes;break}}return N===void 0&&(N=new Fy(s,E,_,r),c.push(N)),N}function S(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),_.destroy()}}function A(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:D}}function By(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Hy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Yf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,f,x,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:p,groupOrder:f,renderOrder:u.renderOrder,z:x,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=p,g.groupOrder=f,g.renderOrder=u.renderOrder,g.z=x,g.group=m),t++,g}function o(u,d,p,f,x,m){let g=a(u,d,p,f,x,m);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):e.push(g)}function l(u,d,p,f,x,m){let g=a(u,d,p,f,x,m);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||Hy),n.length>1&&n.sort(d||Yf),i.length>1&&i.sort(d||Yf)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Vy(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new jf,s.set(n,[a])):i>=r.length?(a=new jf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Gy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new at};break;case"SpotLight":e={position:new I,direction:new I,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new at,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new at,groundColor:new at};break;case"RectAreaLight":e={color:new at,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Wy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function qy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yy(s,t){let e=new Gy,n=Wy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,a=new Yt,o=new Yt;function l(h,u){let d=0,p=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let x=0,m=0,g=0,b=0,v=0,y=0,T=0,S=0,A=0,D=0,_=0;h.sort(qy);let E=u===!0?Math.PI:1;for(let H=0,J=h.length;H<J;H++){let L=h[H],M=L.color,k=L.intensity,F=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=M.r*k*E,p+=M.g*k*E,f+=M.b*k*E;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],k);_++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){let B=L.shadow,X=n.get(L);X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[x]=X,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=L.shadow.matrix,y++}i.directional[x]=O,x++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(M).multiplyScalar(k*E),O.distance=F,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[g]=O;let B=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,B.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[g]=B.matrix,L.castShadow){let X=n.get(L);X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=z,S++}g++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(M).multiplyScalar(k),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=O,b++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity*E),O.distance=L.distance,O.decay=L.decay,L.castShadow){let B=L.shadow,X=n.get(L);X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=O,m++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(k*E),O.groundColor.copy(L.groundColor).multiplyScalar(k*E),i.hemi[v]=O,v++}}b>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let N=i.hash;(N.directionalLength!==x||N.pointLength!==m||N.spotLength!==g||N.rectAreaLength!==b||N.hemiLength!==v||N.numDirectionalShadows!==y||N.numPointShadows!==T||N.numSpotShadows!==S||N.numSpotMaps!==A||N.numLightProbes!==_)&&(i.directional.length=x,i.spot.length=g,i.rectArea.length=b,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+A-D,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=_,N.directionalLength=x,N.pointLength=m,N.spotLength=g,N.rectAreaLength=b,N.hemiLength=v,N.numDirectionalShadows=y,N.numPointShadows=T,N.numSpotShadows=S,N.numSpotMaps=A,N.numLightProbes=_,i.version=Xy++)}function c(h,u){let d=0,p=0,f=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let y=h[b];if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),a.copy(y.matrixWorld),a.premultiply(g),o.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:i}}function $f(s,t){let e=new Yy(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jy(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new $f(s,t),e.set(r,[l])):a>=o.length?(l=new $f(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}function Zy(s,t,e){let n=new Ya,i=new Tt,r=new Tt,a=new ye,o=new $s({depthPacking:no}),l=new Bh,c={},h=e.maxTextureSize,u={[bs]:pn,[pn]:bs,[wn]:wn},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:$y,fragmentShader:Ky}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new le;f.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hp;let g=this.type;this.render=function(S,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),E=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let J=g!==Xi&&this.type===Xi,L=g===Xi&&this.type!==Xi;for(let M=0,k=S.length;M<k;M++){let F=S[M],z=F.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let O=z.getFrameExtents();if(i.multiply(O),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,z.mapSize.y=r.y)),z.map===null||J===!0||L===!0){let X=this.type!==Xi?{minFilter:sn,magFilter:sn}:{};z.map!==null&&z.map.dispose(),z.map=new Ye(i.x,i.y,X),z.map.texture.name=F.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let B=z.getViewportCount();for(let X=0;X<B;X++){let st=z.getViewport(X);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),H.viewport(a),z.updateMatrices(F,X),n=z.getFrustum(),y(A,D,z.camera,F,this.type)}z.isPointLightShadow!==!0&&this.type===Xi&&b(z,D),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(_,E,N)};function b(S,A){let D=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ye(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,D,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,D,p,x,null)}function v(S,A,D,_){let E=null,N=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)E=N;else if(E=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=E.uuid,J=A.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let M=L[J];M===void 0&&(M=E.clone(),L[J]=M,A.addEventListener("dispose",T)),E=M}if(E.visible=A.visible,E.wireframe=A.wireframe,_===Xi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:u[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=s.properties.get(E);H.light=D}return E}function y(S,A,D,_,E){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Xi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let J=t.update(S),L=S.material;if(Array.isArray(L)){let M=J.groups;for(let k=0,F=M.length;k<F;k++){let z=M[k],O=L[z.materialIndex];if(O&&O.visible){let B=v(S,O,_,E);S.onBeforeShadow(s,S,A,D,J,B,z),s.renderBufferDirect(D,null,J,B,S,z),S.onAfterShadow(s,S,A,D,J,B,z)}}}else if(L.visible){let M=v(S,L,_,E);S.onBeforeShadow(s,S,A,D,J,M,null),s.renderBufferDirect(D,null,J,M,S,null),S.onAfterShadow(s,S,A,D,J,M,null)}}let H=S.children;for(let J=0,L=H.length;J<L;J++)y(H[J],A,D,_,E)}function T(S){S.target.removeEventListener("dispose",T);for(let D in c){let _=c[D],E=S.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}function Jy(s,t,e){let n=e.isWebGL2;function i(){let U=!1,_t=new ye,Mt=null,Xt=new ye(0,0,0,0);return{setMask:function(Bt){Mt!==Bt&&!U&&(s.colorMask(Bt,Bt,Bt,Bt),Mt=Bt)},setLocked:function(Bt){U=Bt},setClear:function(Bt,Me,we,Ze,gn){gn===!0&&(Bt*=Ze,Me*=Ze,we*=Ze),_t.set(Bt,Me,we,Ze),Xt.equals(_t)===!1&&(s.clearColor(Bt,Me,we,Ze),Xt.copy(_t))},reset:function(){U=!1,Mt=null,Xt.set(-1,0,0,0)}}}function r(){let U=!1,_t=null,Mt=null,Xt=null;return{setTest:function(Bt){Bt?dt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(Bt){_t!==Bt&&!U&&(s.depthMask(Bt),_t=Bt)},setFunc:function(Bt){if(Mt!==Bt){switch(Bt){case Sg:s.depthFunc(s.NEVER);break;case Eg:s.depthFunc(s.ALWAYS);break;case Tg:s.depthFunc(s.LESS);break;case vl:s.depthFunc(s.LEQUAL);break;case Ag:s.depthFunc(s.EQUAL);break;case Rg:s.depthFunc(s.GEQUAL);break;case au:s.depthFunc(s.GREATER);break;case Cg:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Bt}},setLocked:function(Bt){U=Bt},setClear:function(Bt){Xt!==Bt&&(s.clearDepth(Bt),Xt=Bt)},reset:function(){U=!1,_t=null,Mt=null,Xt=null}}}function a(){let U=!1,_t=null,Mt=null,Xt=null,Bt=null,Me=null,we=null,Ze=null,gn=null;return{setTest:function(Se){U||(Se?dt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Se){_t!==Se&&!U&&(s.stencilMask(Se),_t=Se)},setFunc:function(Se,xn,ui){(Mt!==Se||Xt!==xn||Bt!==ui)&&(s.stencilFunc(Se,xn,ui),Mt=Se,Xt=xn,Bt=ui)},setOp:function(Se,xn,ui){(Me!==Se||we!==xn||Ze!==ui)&&(s.stencilOp(Se,xn,ui),Me=Se,we=xn,Ze=ui)},setLocked:function(Se){U=Se},setClear:function(Se){gn!==Se&&(s.clearStencil(Se),gn=Se)},reset:function(){U=!1,_t=null,Mt=null,Xt=null,Bt=null,Me=null,we=null,Ze=null,gn=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},f=new WeakMap,x=[],m=null,g=!1,b=null,v=null,y=null,T=null,S=null,A=null,D=null,_=new at(0,0,0),E=0,N=!1,H=null,J=null,L=null,M=null,k=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,O=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=O>=2);let X=null,st={},Y=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),mt=new ye().fromArray(Y),Et=new ye().fromArray(et);function $(U,_t,Mt,Xt){let Bt=new Uint8Array(4),Me=s.createTexture();s.bindTexture(U,Me),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let we=0;we<Mt;we++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(_t,0,s.RGBA,1,1,Xt,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(_t+we,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Me}let ht={};ht[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ht[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ht[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ht[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),dt(s.DEPTH_TEST),l.setFunc(vl),Ft(!1),P(Cd),dt(s.CULL_FACE),Pt(Mi);function dt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function bt(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Rt(U,_t){return p[U]!==_t?(s.bindFramebuffer(U,_t),p[U]=_t,n&&(U===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=_t),U===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=_t)),!0):!1}function G(U,_t){let Mt=x,Xt=!1;if(U)if(Mt=f.get(_t),Mt===void 0&&(Mt=[],f.set(_t,Mt)),U.isWebGLMultipleRenderTargets){let Bt=U.texture;if(Mt.length!==Bt.length||Mt[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,we=Bt.length;Me<we;Me++)Mt[Me]=s.COLOR_ATTACHMENT0+Me;Mt.length=Bt.length,Xt=!0}}else Mt[0]!==s.COLOR_ATTACHMENT0&&(Mt[0]=s.COLOR_ATTACHMENT0,Xt=!0);else Mt[0]!==s.BACK&&(Mt[0]=s.BACK,Xt=!0);Xt&&(e.isWebGL2?s.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function Ie(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let Ct={[Ws]:s.FUNC_ADD,[cg]:s.FUNC_SUBTRACT,[hg]:s.FUNC_REVERSE_SUBTRACT};if(n)Ct[Id]=s.MIN,Ct[Ld]=s.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Ct[Id]=U.MIN_EXT,Ct[Ld]=U.MAX_EXT)}let Ht={[ug]:s.ZERO,[dg]:s.ONE,[fg]:s.SRC_COLOR,[Mh]:s.SRC_ALPHA,[bg]:s.SRC_ALPHA_SATURATE,[xg]:s.DST_COLOR,[mg]:s.DST_ALPHA,[pg]:s.ONE_MINUS_SRC_COLOR,[wh]:s.ONE_MINUS_SRC_ALPHA,[vg]:s.ONE_MINUS_DST_COLOR,[gg]:s.ONE_MINUS_DST_ALPHA,[yg]:s.CONSTANT_COLOR,[_g]:s.ONE_MINUS_CONSTANT_COLOR,[Mg]:s.CONSTANT_ALPHA,[wg]:s.ONE_MINUS_CONSTANT_ALPHA};function Pt(U,_t,Mt,Xt,Bt,Me,we,Ze,gn,Se){if(U===Mi){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(dt(s.BLEND),g=!0),U!==lg){if(U!==b||Se!==N){if((v!==Ws||S!==Ws)&&(s.blendEquation(s.FUNC_ADD),v=Ws,S=Ws),Se)switch(U){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vr:s.blendFunc(s.ONE,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,T=null,A=null,D=null,_.set(0,0,0),E=0,b=U,N=Se}return}Bt=Bt||_t,Me=Me||Mt,we=we||Xt,(_t!==v||Bt!==S)&&(s.blendEquationSeparate(Ct[_t],Ct[Bt]),v=_t,S=Bt),(Mt!==y||Xt!==T||Me!==A||we!==D)&&(s.blendFuncSeparate(Ht[Mt],Ht[Xt],Ht[Me],Ht[we]),y=Mt,T=Xt,A=Me,D=we),(Ze.equals(_)===!1||gn!==E)&&(s.blendColor(Ze.r,Ze.g,Ze.b,gn),_.copy(Ze),E=gn),b=U,N=!1}function ae(U,_t){U.side===wn?bt(s.CULL_FACE):dt(s.CULL_FACE);let Mt=U.side===pn;_t&&(Mt=!Mt),Ft(Mt),U.blending===xs&&U.transparent===!1?Pt(Mi):Pt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Xt=U.stencilWrite;c.setTest(Xt),Xt&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),W(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){H!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),H=U)}function P(U){U!==ag?(dt(s.CULL_FACE),U!==J&&(U===Cd?s.cullFace(s.BACK):U===og?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),J=U}function w(U){U!==L&&(z&&s.lineWidth(U),L=U)}function W(U,_t,Mt){U?(dt(s.POLYGON_OFFSET_FILL),(M!==_t||k!==Mt)&&(s.polygonOffset(_t,Mt),M=_t,k=Mt)):bt(s.POLYGON_OFFSET_FILL)}function it(U){U?dt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function ot(U){U===void 0&&(U=s.TEXTURE0+F-1),X!==U&&(s.activeTexture(U),X=U)}function lt(U,_t,Mt){Mt===void 0&&(X===null?Mt=s.TEXTURE0+F-1:Mt=X);let Xt=st[Mt];Xt===void 0&&(Xt={type:void 0,texture:void 0},st[Mt]=Xt),(Xt.type!==U||Xt.texture!==_t)&&(X!==Mt&&(s.activeTexture(Mt),X=Mt),s.bindTexture(U,_t||ht[U]),Xt.type=U,Xt.texture=_t)}function It(){let U=st[X];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(U){mt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function he(U){Et.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Et.copy(U))}function Ne(U,_t){let Mt=u.get(_t);Mt===void 0&&(Mt=new WeakMap,u.set(_t,Mt));let Xt=Mt.get(U);Xt===void 0&&(Xt=s.getUniformBlockIndex(_t,U.name),Mt.set(U,Xt))}function ne(U,_t){let Xt=u.get(_t).get(U);h.get(_t)!==Xt&&(s.uniformBlockBinding(_t,Xt,U.__bindingPointIndex),h.set(_t,Xt))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},X=null,st={},p={},f=new WeakMap,x=[],m=null,g=!1,b=null,v=null,y=null,T=null,S=null,A=null,D=null,_=new at(0,0,0),E=0,N=!1,H=null,J=null,L=null,M=null,k=null,mt.set(0,0,s.canvas.width,s.canvas.height),Et.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:dt,disable:bt,bindFramebuffer:Rt,drawBuffers:G,useProgram:Ie,setBlending:Pt,setMaterial:ae,setFlipSided:Ft,setCullFace:P,setLineWidth:w,setPolygonOffset:W,setScissorTest:it,activeTexture:ot,bindTexture:lt,unbindTexture:It,compressedTexImage2D:Q,compressedTexImage3D:yt,texImage2D:Ut,texImage3D:wt,updateUBOMapping:Ne,uniformBlockBinding:ne,texStorage2D:te,texStorage3D:zt,texSubImage2D:gt,texSubImage3D:$t,compressedTexSubImage2D:ct,compressedTexSubImage3D:xe,scissor:Wt,viewport:he,reset:ft}}function Qy(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,w){return p?new OffscreenCanvas(P,w):Al("canvas")}function x(P,w,W,it){let ot=1;if((P.width>it||P.height>it)&&(ot=it/Math.max(P.width,P.height)),ot<1||w===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let lt=w?Tl:Math.floor,It=lt(ot*P.width),Q=lt(ot*P.height);u===void 0&&(u=f(It,Q));let yt=W?f(It,Q):u;return yt.width=It,yt.height=Q,yt.getContext("2d").drawImage(P,0,0,It,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+It+"x"+Q+")."),yt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function m(P){return Ch(P.width)&&Ch(P.height)}function g(P){return o?!1:P.wrapS!==Dn||P.wrapT!==Dn||P.minFilter!==sn&&P.minFilter!==rn}function b(P,w){return P.generateMipmaps&&w&&P.minFilter!==sn&&P.minFilter!==rn}function v(P){s.generateMipmap(P)}function y(P,w,W,it,ot=!1){if(o===!1)return w;if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let lt=w;if(w===s.RED&&(W===s.FLOAT&&(lt=s.R32F),W===s.HALF_FLOAT&&(lt=s.R16F),W===s.UNSIGNED_BYTE&&(lt=s.R8)),w===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(lt=s.R8UI),W===s.UNSIGNED_SHORT&&(lt=s.R16UI),W===s.UNSIGNED_INT&&(lt=s.R32UI),W===s.BYTE&&(lt=s.R8I),W===s.SHORT&&(lt=s.R16I),W===s.INT&&(lt=s.R32I)),w===s.RG&&(W===s.FLOAT&&(lt=s.RG32F),W===s.HALF_FLOAT&&(lt=s.RG16F),W===s.UNSIGNED_BYTE&&(lt=s.RG8)),w===s.RGBA){let It=ot?_l:ge.getTransfer(it);W===s.FLOAT&&(lt=s.RGBA32F),W===s.HALF_FLOAT&&(lt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(lt=It===be?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(lt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(lt=s.RGB5_A1)}return(lt===s.R16F||lt===s.R32F||lt===s.RG16F||lt===s.RG32F||lt===s.RGBA16F||lt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function T(P,w,W){return b(P,W)===!0||P.isFramebufferTexture&&P.minFilter!==sn&&P.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function S(P){return P===sn||P===Dd||P===Wc?s.NEAREST:s.LINEAR}function A(P){let w=P.target;w.removeEventListener("dispose",A),_(w),w.isVideoTexture&&h.delete(w)}function D(P){let w=P.target;w.removeEventListener("dispose",D),N(w)}function _(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,it=d.get(W);if(it){let ot=it[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(P),Object.keys(it).length===0&&d.delete(W)}n.remove(P)}function E(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let W=P.source,it=d.get(W);delete it[w.__cacheKey],a.memory.textures--}function N(P){let w=P.texture,W=n.get(P),it=n.get(w);if(it.__webglTexture!==void 0&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(W.__webglFramebuffer[ot]))for(let lt=0;lt<W.__webglFramebuffer[ot].length;lt++)s.deleteFramebuffer(W.__webglFramebuffer[ot][lt]);else s.deleteFramebuffer(W.__webglFramebuffer[ot]);W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer[ot])}else{if(Array.isArray(W.__webglFramebuffer))for(let ot=0;ot<W.__webglFramebuffer.length;ot++)s.deleteFramebuffer(W.__webglFramebuffer[ot]);else s.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&s.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&s.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let ot=0;ot<W.__webglColorRenderbuffer.length;ot++)W.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(W.__webglColorRenderbuffer[ot]);W.__webglDepthRenderbuffer&&s.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let ot=0,lt=w.length;ot<lt;ot++){let It=n.get(w[ot]);It.__webglTexture&&(s.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(w[ot])}n.remove(w),n.remove(P)}let H=0;function J(){H=0}function L(){let P=H;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),H+=1,P}function M(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function k(P,w){let W=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,P,w);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+w)}function F(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){mt(W,P,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+w)}function z(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){mt(W,P,w);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+w)}function O(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Et(W,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+w)}let B={[Th]:s.REPEAT,[Dn]:s.CLAMP_TO_EDGE,[Ah]:s.MIRRORED_REPEAT},X={[sn]:s.NEAREST,[Dd]:s.NEAREST_MIPMAP_NEAREST,[Wc]:s.NEAREST_MIPMAP_LINEAR,[rn]:s.LINEAR,[Lg]:s.LINEAR_MIPMAP_NEAREST,[Wa]:s.LINEAR_MIPMAP_LINEAR},st={[Gg]:s.NEVER,[$g]:s.ALWAYS,[Wg]:s.LESS,[Sp]:s.LEQUAL,[Xg]:s.EQUAL,[jg]:s.GEQUAL,[qg]:s.GREATER,[Yg]:s.NOTEQUAL};function Y(P,w,W){if(W?(s.texParameteri(P,s.TEXTURE_WRAP_S,B[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,B[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,B[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,X[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,X[w.minFilter])):(s.texParameteri(P,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(P,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==Dn||w.wrapT!==Dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(P,s.TEXTURE_MAG_FILTER,S(w.magFilter)),s.texParameteri(P,s.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==sn&&w.minFilter!==rn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,st[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===sn||w.minFilter!==Wc&&w.minFilter!==Wa||w.type===gs&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===an&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function et(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));let it=w.source,ot=d.get(it);ot===void 0&&(ot={},d.set(it,ot));let lt=M(w);if(lt!==P.__cacheKey){ot[lt]===void 0&&(ot[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[lt].usedTimes++;let It=ot[P.__cacheKey];It!==void 0&&(ot[P.__cacheKey].usedTimes--,It.usedTimes===0&&E(w)),P.__cacheKey=lt,P.__webglTexture=ot[lt].texture}return W}function mt(P,w,W){let it=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=s.TEXTURE_3D);let ot=et(P,w),lt=w.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+W);let It=n.get(lt);if(lt.version!==It.__version||ot===!0){e.activeTexture(s.TEXTURE0+W);let Q=ge.getPrimaries(ge.workingColorSpace),yt=w.colorSpace===Wn?null:ge.getPrimaries(w.colorSpace),gt=w.colorSpace===Wn||Q===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let $t=g(w)&&m(w.image)===!1,ct=x(w.image,$t,!1,i.maxTextureSize);ct=Ft(w,ct);let xe=m(ct)||o,te=r.convert(w.format,w.colorSpace),zt=r.convert(w.type),Ut=y(w.internalFormat,te,zt,w.colorSpace,w.isVideoTexture);Y(it,w,xe);let wt,Wt=w.mipmaps,he=o&&w.isVideoTexture!==!0&&Ut!==bp,Ne=It.__version===void 0||ot===!0,ne=T(w,ct,xe);if(w.isDepthTexture)Ut=s.DEPTH_COMPONENT,o?w.type===gs?Ut=s.DEPTH_COMPONENT32F:w.type===ms?Ut=s.DEPTH_COMPONENT24:w.type===qs?Ut=s.DEPTH24_STENCIL8:Ut=s.DEPTH_COMPONENT16:w.type===gs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ys&&Ut===s.DEPTH_COMPONENT&&w.type!==uu&&w.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ms,zt=r.convert(w.type)),w.format===Xr&&Ut===s.DEPTH_COMPONENT&&(Ut=s.DEPTH_STENCIL,w.type!==qs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=qs,zt=r.convert(w.type))),Ne&&(he?e.texStorage2D(s.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,te,zt,null));else if(w.isDataTexture)if(Wt.length>0&&xe){he&&Ne&&e.texStorage2D(s.TEXTURE_2D,ne,Ut,Wt[0].width,Wt[0].height);for(let ft=0,U=Wt.length;ft<U;ft++)wt=Wt[ft],he?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,te,zt,wt.data):e.texImage2D(s.TEXTURE_2D,ft,Ut,wt.width,wt.height,0,te,zt,wt.data);w.generateMipmaps=!1}else he?(Ne&&e.texStorage2D(s.TEXTURE_2D,ne,Ut,ct.width,ct.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,te,zt,ct.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,te,zt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&Ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Ut,Wt[0].width,Wt[0].height,ct.depth);for(let ft=0,U=Wt.length;ft<U;ft++)wt=Wt[ft],w.format!==ni?te!==null?he?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ct.depth,te,wt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,Ut,wt.width,wt.height,ct.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,wt.width,wt.height,ct.depth,te,zt,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,Ut,wt.width,wt.height,ct.depth,0,te,zt,wt.data)}else{he&&Ne&&e.texStorage2D(s.TEXTURE_2D,ne,Ut,Wt[0].width,Wt[0].height);for(let ft=0,U=Wt.length;ft<U;ft++)wt=Wt[ft],w.format!==ni?te!==null?he?e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,te,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,Ut,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,wt.width,wt.height,te,zt,wt.data):e.texImage2D(s.TEXTURE_2D,ft,Ut,wt.width,wt.height,0,te,zt,wt.data)}else if(w.isDataArrayTexture)he?(Ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ne,Ut,ct.width,ct.height,ct.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,te,zt,ct.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,te,zt,ct.data);else if(w.isData3DTexture)he?(Ne&&e.texStorage3D(s.TEXTURE_3D,ne,Ut,ct.width,ct.height,ct.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,te,zt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,te,zt,ct.data);else if(w.isFramebufferTexture){if(Ne)if(he)e.texStorage2D(s.TEXTURE_2D,ne,Ut,ct.width,ct.height);else{let ft=ct.width,U=ct.height;for(let _t=0;_t<ne;_t++)e.texImage2D(s.TEXTURE_2D,_t,Ut,ft,U,0,te,zt,null),ft>>=1,U>>=1}}else if(Wt.length>0&&xe){he&&Ne&&e.texStorage2D(s.TEXTURE_2D,ne,Ut,Wt[0].width,Wt[0].height);for(let ft=0,U=Wt.length;ft<U;ft++)wt=Wt[ft],he?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,te,zt,wt):e.texImage2D(s.TEXTURE_2D,ft,Ut,te,zt,wt);w.generateMipmaps=!1}else he?(Ne&&e.texStorage2D(s.TEXTURE_2D,ne,Ut,ct.width,ct.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,te,zt,ct)):e.texImage2D(s.TEXTURE_2D,0,Ut,te,zt,ct);b(w,xe)&&v(it),It.__version=lt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Et(P,w,W){if(w.image.length!==6)return;let it=et(P,w),ot=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let lt=n.get(ot);if(ot.version!==lt.__version||it===!0){e.activeTexture(s.TEXTURE0+W);let It=ge.getPrimaries(ge.workingColorSpace),Q=w.colorSpace===Wn?null:ge.getPrimaries(w.colorSpace),yt=w.colorSpace===Wn||It===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,$t=w.image[0]&&w.image[0].isDataTexture,ct=[];for(let ft=0;ft<6;ft++)!gt&&!$t?ct[ft]=x(w.image[ft],!1,!0,i.maxCubemapSize):ct[ft]=$t?w.image[ft].image:w.image[ft],ct[ft]=Ft(w,ct[ft]);let xe=ct[0],te=m(xe)||o,zt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),wt=y(w.internalFormat,zt,Ut,w.colorSpace),Wt=o&&w.isVideoTexture!==!0,he=lt.__version===void 0||it===!0,Ne=T(w,xe,te);Y(s.TEXTURE_CUBE_MAP,w,te);let ne;if(gt){Wt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,wt,xe.width,xe.height);for(let ft=0;ft<6;ft++){ne=ct[ft].mipmaps;for(let U=0;U<ne.length;U++){let _t=ne[U];w.format!==ni?zt!==null?Wt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,0,0,_t.width,_t.height,zt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,wt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,0,0,_t.width,_t.height,zt,Ut,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U,wt,_t.width,_t.height,0,zt,Ut,_t.data)}}}else{ne=w.mipmaps,Wt&&he&&(ne.length>0&&Ne++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,wt,ct[0].width,ct[0].height));for(let ft=0;ft<6;ft++)if($t){Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,ct[ft].width,ct[ft].height,zt,Ut,ct[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,ct[ft].width,ct[ft].height,0,zt,Ut,ct[ft].data);for(let U=0;U<ne.length;U++){let Mt=ne[U].image[ft].image;Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,0,0,Mt.width,Mt.height,zt,Ut,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,wt,Mt.width,Mt.height,0,zt,Ut,Mt.data)}}else{Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt,Ut,ct[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,wt,zt,Ut,ct[ft]);for(let U=0;U<ne.length;U++){let _t=ne[U];Wt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,0,0,zt,Ut,_t.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,U+1,wt,zt,Ut,_t.image[ft])}}}b(w,te)&&v(s.TEXTURE_CUBE_MAP),lt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $(P,w,W,it,ot,lt){let It=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),yt=y(W.internalFormat,It,Q,W.colorSpace);if(!n.get(w).__hasExternalTextures){let $t=Math.max(1,w.width>>lt),ct=Math.max(1,w.height>>lt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,lt,yt,$t,ct,w.depth,0,It,Q,null):e.texImage2D(ot,lt,yt,$t,ct,0,It,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Pt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,0,Ht(w)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,ot,n.get(W).__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(P,w,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer&&!w.stencilBuffer){let it=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(W||Pt(w)){let ot=w.depthTexture;ot&&ot.isDepthTexture&&(ot.type===gs?it=s.DEPTH_COMPONENT32F:ot.type===ms&&(it=s.DEPTH_COMPONENT24));let lt=Ht(w);Pt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,it,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,it,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,it,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,P)}else if(w.depthBuffer&&w.stencilBuffer){let it=Ht(w);W&&Pt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,w.width,w.height):Pt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,P)}else{let it=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ot=0;ot<it.length;ot++){let lt=it[ot],It=r.convert(lt.format,lt.colorSpace),Q=r.convert(lt.type),yt=y(lt.internalFormat,It,Q,lt.colorSpace),gt=Ht(w);W&&Pt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,yt,w.width,w.height):Pt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,yt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,yt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let it=n.get(w.depthTexture).__webglTexture,ot=Ht(w);if(w.depthTexture.format===Ys)Pt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(w.depthTexture.format===Xr)Pt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function bt(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");dt(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]=s.createRenderbuffer(),ht(w.__webglDepthbuffer[it],P,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),ht(w.__webglDepthbuffer,P,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(P,w,W){let it=n.get(P);w!==void 0&&$(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&bt(P)}function G(P){let w=P.texture,W=n.get(P),it=n.get(w);P.addEventListener("dispose",D),P.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=w.version,a.memory.textures++);let ot=P.isWebGLCubeRenderTarget===!0,lt=P.isWebGLMultipleRenderTargets===!0,It=m(P)||o;if(ot){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(o&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let yt=0;yt<w.mipmaps.length;yt++)W.__webglFramebuffer[Q][yt]=s.createFramebuffer()}else W.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[Q]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(lt)if(i.drawBuffers){let Q=P.texture;for(let yt=0,gt=Q.length;yt<gt;yt++){let $t=n.get(Q[yt]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Pt(P)===!1){let Q=lt?w:[w];W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let yt=0;yt<Q.length;yt++){let gt=Q[yt];W.__webglColorRenderbuffer[yt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[yt]);let $t=r.convert(gt.format,gt.colorSpace),ct=r.convert(gt.type),xe=y(gt.internalFormat,$t,ct,gt.colorSpace,P.isXRRenderTarget===!0),te=Ht(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,xe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,W.__webglColorRenderbuffer[yt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Y(s.TEXTURE_CUBE_MAP,w,It);for(let Q=0;Q<6;Q++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)$(W.__webglFramebuffer[Q][yt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,yt);else $(W.__webglFramebuffer[Q],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(w,It)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let Q=P.texture;for(let yt=0,gt=Q.length;yt<gt;yt++){let $t=Q[yt],ct=n.get($t);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),Y(s.TEXTURE_2D,$t,It),$(W.__webglFramebuffer,P,$t,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,0),b($t,It)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Q,it.__webglTexture),Y(Q,w,It),o&&w.mipmaps&&w.mipmaps.length>0)for(let yt=0;yt<w.mipmaps.length;yt++)$(W.__webglFramebuffer[yt],P,w,s.COLOR_ATTACHMENT0,Q,yt);else $(W.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,Q,0);b(w,It)&&v(Q),e.unbindTexture()}P.depthBuffer&&bt(P)}function Ie(P){let w=m(P)||o,W=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let it=0,ot=W.length;it<ot;it++){let lt=W[it];if(b(lt,w)){let It=P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Q=n.get(lt).__webglTexture;e.bindTexture(It,Q),v(It),e.unbindTexture()}}}function Ct(P){if(o&&P.samples>0&&Pt(P)===!1){let w=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],W=P.width,it=P.height,ot=s.COLOR_BUFFER_BIT,lt=[],It=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=n.get(P),yt=P.isWebGLMultipleRenderTargets===!0;if(yt)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){lt.push(s.COLOR_ATTACHMENT0+gt),P.depthBuffer&&lt.push(It);let $t=Q.__ignoreDepthValues!==void 0?Q.__ignoreDepthValues:!1;if($t===!1&&(P.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),yt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Q.__webglColorRenderbuffer[gt]),$t===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[It]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[It])),yt){let ct=n.get(w[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,W,it,0,0,W,it,ot,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),yt)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,Q.__webglColorRenderbuffer[gt]);let $t=n.get(w[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}}function Ht(P){return Math.min(i.maxSamples,P.samples)}function Pt(P){let w=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ae(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ft(P,w){let W=P.colorSpace,it=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Rh||W!==ji&&W!==Wn&&(ge.getTransfer(W)===be?o===!1?t.has("EXT_sRGB")===!0&&it===ni?(P.format=Rh,P.minFilter=rn,P.generateMipmaps=!1):w=Rl.sRGBToLinear(w):(it!==ni||ot!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=k,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Rt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Pt}function t_(s,t,e){let n=e.isWebGL2;function i(r,a=Wn){let o,l=ge.getTransfer(a);if(r===wi)return s.UNSIGNED_BYTE;if(r===pp)return s.UNSIGNED_SHORT_4_4_4_4;if(r===mp)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Dg)return s.BYTE;if(r===Ug)return s.SHORT;if(r===uu)return s.UNSIGNED_SHORT;if(r===fp)return s.INT;if(r===ms)return s.UNSIGNED_INT;if(r===gs)return s.FLOAT;if(r===an)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ng)return s.ALPHA;if(r===ni)return s.RGBA;if(r===Fg)return s.LUMINANCE;if(r===zg)return s.LUMINANCE_ALPHA;if(r===Ys)return s.DEPTH_COMPONENT;if(r===Xr)return s.DEPTH_STENCIL;if(r===Rh)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===eo)return s.RED;if(r===gp)return s.RED_INTEGER;if(r===Og)return s.RG;if(r===xp)return s.RG_INTEGER;if(r===vp)return s.RGBA_INTEGER;if(r===Xc||r===qc||r===Yc||r===jc)if(l===be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Xc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===jc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Xc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===jc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ud||r===Nd||r===Fd||r===zd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ud)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bp)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Od||r===Bd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Od)return l===be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Bd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hd||r===Vd||r===Gd||r===Wd||r===Xd||r===qd||r===Yd||r===jd||r===$d||r===Kd||r===Zd||r===Jd||r===Qd||r===tf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Hd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$d)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qd)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tf)return l===be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$c||r===ef||r===nf)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===$c)return l===be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ef)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bg||r===sf||r===rf||r===af)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(r===sf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===af)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qs?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}function n_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Cp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,b,v,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*v,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function i_(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){let y=v.program;n.uniformBlockBinding(b,y)}function c(b,v){let y=i[b.id];y===void 0&&(f(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(b,T);let S=t.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let v=u();b.__bindingPointIndex=v;let y=s.createBuffer(),T=b.__size,S=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=i[b.id],y=b.uniforms,T=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,A=y.length;S<A;S++){let D=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,E=D.length;_<E;_++){let N=D[_];if(p(N,S,_,T)===!0){let H=N.__offset,J=Array.isArray(N.value)?N.value:[N.value],L=0;for(let M=0;M<J.length;M++){let k=J[M],F=x(k);typeof k=="number"||typeof k=="boolean"?(N.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,H+L,N.__data)):k.isMatrix3?(N.__data[0]=k.elements[0],N.__data[1]=k.elements[1],N.__data[2]=k.elements[2],N.__data[3]=0,N.__data[4]=k.elements[3],N.__data[5]=k.elements[4],N.__data[6]=k.elements[5],N.__data[7]=0,N.__data[8]=k.elements[6],N.__data[9]=k.elements[7],N.__data[10]=k.elements[8],N.__data[11]=0):(k.toArray(N.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,v,y,T){let S=b.value,A=v+"_"+y;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let D=T[A];if(typeof S=="number"||typeof S=="boolean"){if(D!==S)return T[A]=S,!0}else if(D.equals(S)===!1)return D.copy(S),!0}return!1}function f(b){let v=b.uniforms,y=0,T=16;for(let A=0,D=v.length;A<D;A++){let _=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,N=_.length;E<N;E++){let H=_[E],J=Array.isArray(H.value)?H.value:[H.value];for(let L=0,M=J.length;L<M;L++){let k=J[L],F=x(k),z=y%T;z!==0&&T-z<F.boundary&&(y+=T-z),H.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=F.storage}}}let S=y%T;return S>0&&(y+=T-S),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}function sp(s,t,e,n,i,r,a){let o=Xh.distanceSqToPoint(s);if(o<e){let l=new I;Xh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}function xl(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function r_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function lp(){return(typeof performance>"u"?Date:performance).now()}function cp(s,t){return s.distance-t.distance}function ru(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)ru(i[r],t,e,!0)}}var ag,Cd,og,hp,Qa,Xi,bs,pn,wn,Mi,xs,Vr,Pd,kd,lg,Ws,cg,hg,Id,Ld,ug,dg,fg,pg,Mh,wh,mg,gg,xg,vg,bg,yg,_g,Mg,wg,Sg,Eg,Tg,vl,Ag,Rg,au,Cg,up,Pg,kg,vs,ou,lu,cu,to,Ig,hu,dp,Gr,Wr,Sh,Eh,Gl,Th,Dn,Ah,sn,Dd,Wc,rn,Lg,Wa,wi,Dg,Ug,uu,fp,ms,gs,an,pp,mp,qs,Ng,ni,Fg,zg,Ys,Xr,eo,gp,Og,xp,vp,Xc,qc,Yc,jc,Ud,Nd,Fd,zd,bp,Od,Bd,Hd,Vd,Gd,Wd,Xd,qd,Yd,jd,$d,Kd,Zd,Jd,Qd,tf,$c,ef,nf,Bg,sf,rf,af,bl,yl,Kc,of,lf,cf,yp,js,Hg,no,_p,Vg,Wn,qe,ji,du,Wl,_l,be,Ml,wl,yi,Mp,wp,Sl,Gg,Wg,Xg,Sp,qg,Yg,jg,$g,hf,Ep,uf,Rh,Yi,El,ys,un,df,Ba,Xa,tn,Tt,se,Zc,ff,pf,mf,Xo,ux,ge,yr,Rl,dx,Cl,fx,Un,ye,Ph,Ye,Pl,kh,Si,I,th,gf,$i,Bi,Jn,qo,_r,Mr,wr,hs,us,Os,La,Yo,jo,Bs,px,Da,nh,ii,Hi,ih,$o,ds,sh,Ko,rh,qr,Yt,Sr,Qn,mx,gx,fs,Zo,In,xf,vf,Yr,qa,xx,bf,Er,Vi,Jo,Ua,vx,bx,yf,_f,Mf,yx,_x,ue,ti,Gi,ah,Wi,Tr,Ar,wf,oh,lh,ch,Qo,Fr,Ap,ps,tl,at,dn,Mx,Ki,Te,qi,Rp,Be,el,ve,kl,Il,Zt,Tx,Gn,uh,Rr,Ln,Na,Qe,le,Sf,Hs,nl,Ef,Cr,Pr,kr,dh,il,sl,rl,al,Tf,Af,Rf,ol,ll,Ot,Zi,qn,Cx,Px,pe,Ll,He,Ir,Lr,Ih,Dl,Lh,fh,kx,Ix,ei,Vs,hl,Ya,ke,Dx,Ux,Nx,Fx,zx,Ox,Bx,Hx,Vx,Gx,Wx,Xx,qx,Yx,jx,$x,Kx,Zx,Jx,Qx,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,vv,bv,yv,_v,Mv,wv,Sv,Ev,Tv,Av,Rv,Cv,Pv,kv,Iv,Lv,Dv,Uv,Nv,Fv,zv,Ov,Bv,Hv,Vv,Gv,Wv,Xv,qv,Yv,jv,$v,Kv,Zv,Jv,Qv,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,d1,f1,p1,m1,g1,x1,v1,b1,y1,_1,M1,w1,S1,E1,T1,A1,R1,C1,P1,k1,I1,L1,D1,U1,N1,F1,z1,O1,B1,H1,V1,G1,W1,X1,q1,Y1,j1,$1,K1,Z1,J1,Q1,tb,eb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,Qt,pt,_i,ul,$r,zr,Cf,Xs,ph,Pf,mh,gh,xh,Gs,Dr,kf,Ul,Nl,kp,Ip,Lp,Dp,Up,Uf,Nf,Ff,zf,Of,Dh,Uh,Nh,vh,Hr,xy,vy,Ay,Ry,Py,zy,zh,Oh,Xy,$s,Bh,$y,Ky,Hh,Xn,e_,Ga,Vh,Ks,Gh,Kr,Zr,Jr,Ji,Ur,Kf,fl,Zf,s_,Fa,za,Ae,Zs,Jf,Qf,tp,bh,pl,Fl,ep,np,ja,zl,Wh,ip,Xh,ml,gl,Ol,Bl,Qr,qh,_s,Qi,$a,Hl,_e,ta,Yh,jh,$h,si,Js,Kh,Zh,Jh,Ka,Qs,Qh,tu,a_,eu,Za,ea,yh,rp,ap,Vl,op,Oa,_h,nu,Ja,iu,na,ia,mu,o_,gu,l_,c_,h_,u_,d_,f_,p_,su,Pe,pw,sa,Ee=Nt(()=>{ag=0,Cd=1,og=2,hp=1,Qa=2,Xi=3,bs=0,pn=1,wn=2,Mi=0,xs=1,Vr=2,Pd=3,kd=4,lg=5,Ws=100,cg=101,hg=102,Id=103,Ld=104,ug=200,dg=201,fg=202,pg=203,Mh=204,wh=205,mg=206,gg=207,xg=208,vg=209,bg=210,yg=211,_g=212,Mg=213,wg=214,Sg=0,Eg=1,Tg=2,vl=3,Ag=4,Rg=5,au=6,Cg=7,up=0,Pg=1,kg=2,vs=0,ou=1,lu=2,cu=3,to=4,Ig=5,hu=6,dp=300,Gr=301,Wr=302,Sh=303,Eh=304,Gl=306,Th=1e3,Dn=1001,Ah=1002,sn=1003,Dd=1004,Wc=1005,rn=1006,Lg=1007,Wa=1008,wi=1009,Dg=1010,Ug=1011,uu=1012,fp=1013,ms=1014,gs=1015,an=1016,pp=1017,mp=1018,qs=1020,Ng=1021,ni=1023,Fg=1024,zg=1025,Ys=1026,Xr=1027,eo=1028,gp=1029,Og=1030,xp=1031,vp=1033,Xc=33776,qc=33777,Yc=33778,jc=33779,Ud=35840,Nd=35841,Fd=35842,zd=35843,bp=36196,Od=37492,Bd=37496,Hd=37808,Vd=37809,Gd=37810,Wd=37811,Xd=37812,qd=37813,Yd=37814,jd=37815,$d=37816,Kd=37817,Zd=37818,Jd=37819,Qd=37820,tf=37821,$c=36492,ef=36494,nf=36495,Bg=36283,sf=36284,rf=36285,af=36286,bl=2300,yl=2301,Kc=2302,of=2400,lf=2401,cf=2402,yp=3e3,js=3001,Hg=3200,no=3201,_p=0,Vg=1,Wn="",qe="srgb",ji="srgb-linear",du="display-p3",Wl="display-p3-linear",_l="linear",be="srgb",Ml="rec709",wl="p3",yi=7680,Mp=7681,wp=517,Sl=519,Gg=512,Wg=513,Xg=514,Sp=515,qg=516,Yg=517,jg=518,$g=519,hf=35044,Ep=35048,uf="300 es",Rh=1035,Yi=2e3,El=2001,ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,Ba=Math.PI/180,Xa=180/Math.PI;tn={DEG2RAD:Ba,RAD2DEG:Xa,generateUUID:ra,clamp:fn,euclideanModulo:fu,mapLinear:Kg,inverseLerp:Zg,lerp:Ha,damp:Jg,pingpong:Qg,smoothstep:tx,smootherstep:ex,randInt:nx,randFloat:ix,randFloatSpread:sx,seededRandom:rx,degToRad:ax,radToDeg:ox,isPowerOfTwo:Ch,ceilPowerOfTwo:lx,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:cx,normalize:_n,denormalize:Nr},Tt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],b=i[1],v=i[4],y=i[7],T=i[2],S=i[5],A=i[8];return r[0]=a*x+o*b+l*T,r[3]=a*m+o*v+l*S,r[6]=a*g+o*y+l*A,r[1]=c*x+h*b+u*T,r[4]=c*m+h*v+u*S,r[7]=c*g+h*y+u*A,r[2]=d*x+p*b+f*T,r[5]=d*m+p*v+f*S,r[8]=d*g+p*y+f*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new se;ff={};pf=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mf=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xo={[ji]:{transfer:_l,primaries:Ml,toReference:s=>s,fromReference:s=>s},[qe]:{transfer:be,primaries:Ml,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Wl]:{transfer:_l,primaries:wl,toReference:s=>s.applyMatrix3(mf),fromReference:s=>s.applyMatrix3(pf)},[du]:{transfer:be,primaries:wl,toReference:s=>s.convertSRGBToLinear().applyMatrix3(mf),fromReference:s=>s.applyMatrix3(pf).convertLinearToSRGB()}},ux=new Set([ji,Wl]),ge={enabled:!0,_workingColorSpace:ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!ux.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Xo[t].toReference,i=Xo[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Xo[s].primaries},getTransfer:function(s){return s===Wn?_l:Xo[s].transfer}};Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yr===void 0&&(yr=Al("canvas")),yr.width=t.width,yr.height=t.height;let n=yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Al("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Br(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Br(e[n]/255)*255):e[n]=Br(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dx=0,Cl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=ra(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Qc(i[a].image)):r.push(Qc(i[a]))}else r=Qc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};fx=0,Un=class s extends ys{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Dn,i=Dn,r=rn,a=Wa,o=ni,l=wi,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=ra(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Va("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===js?qe:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Th:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Ah:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Th:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Ah:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Va("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qe?js:yp}set encoding(t){Va("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===js?qe:Wn}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=dp;Un.DEFAULT_ANISOTROPY=1;ye=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,T=(g+1)/2,S=(h+d)/4,A=(u+x)/4,D=(f+m)/4;return v>y&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=A/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=D/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ph=class extends ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Va("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===js?qe:Wn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Cl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends Ph{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pl=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kh=class extends Un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=f,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*x,b=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,g*b);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T}let y=o*b;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+x*y,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new I,gf=new Si,$i=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(La),Yo.subVectors(this.max,La),_r.subVectors(t.a,La),Mr.subVectors(t.b,La),wr.subVectors(t.c,La),hs.subVectors(Mr,_r),us.subVectors(wr,Mr),Os.subVectors(_r,wr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Os.z,Os.y,hs.z,0,-hs.x,us.z,0,-us.x,Os.z,0,-Os.x,-hs.y,hs.x,0,-us.y,us.x,0,-Os.y,Os.x,0];return!eh(e,_r,Mr,wr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,_r,Mr,wr,Yo))?!1:(jo.crossVectors(hs,us),e=[jo.x,jo.y,jo.z],eh(e,_r,Mr,wr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bi=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,qo=new $i,_r=new I,Mr=new I,wr=new I,hs=new I,us=new I,Os=new I,La=new I,Yo=new I,jo=new I,Bs=new I;px=new $i,Da=new I,nh=new I,ii=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):px.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Da.subVectors(t,this.center);let e=Da.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Da,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Da.copy(t.center).add(nh)),this.expandByPoint(Da.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new I,ih=new I,$o=new I,ds=new I,sh=new I,Ko=new I,rh=new I,qr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ih.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot($o),o=ds.dot(this.direction),l=-ds.dot($o),c=ds.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ih).addScaledVector($o,d),p}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,i,r){sh.subVectors(e,t),Ko.subVectors(n,t),rh.crossVectors(sh,Ko);let a=this.direction.dot(rh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ds.subVectors(this.origin,t);let l=o*this.direction.dot(Ko.crossVectors(ds,Ko));if(l<0)return null;let c=o*this.direction.dot(sh.cross(ds));if(c<0||l+c>a)return null;let h=-o*ds.dot(rh);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mx,t,gx)}lookAt(t,e,n){let i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),fs.crossVectors(n,In),fs.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),fs.crossVectors(n,In)),fs.normalize(),Zo.crossVectors(In,fs),i[0]=fs.x,i[4]=Zo.x,i[8]=In.x,i[1]=fs.y,i[5]=Zo.y,i[9]=In.y,i[2]=fs.z,i[6]=Zo.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],b=n[3],v=n[7],y=n[11],T=n[15],S=i[0],A=i[4],D=i[8],_=i[12],E=i[1],N=i[5],H=i[9],J=i[13],L=i[2],M=i[6],k=i[10],F=i[14],z=i[3],O=i[7],B=i[11],X=i[15];return r[0]=a*S+o*E+l*L+c*z,r[4]=a*A+o*N+l*M+c*O,r[8]=a*D+o*H+l*k+c*B,r[12]=a*_+o*J+l*F+c*X,r[1]=h*S+u*E+d*L+p*z,r[5]=h*A+u*N+d*M+p*O,r[9]=h*D+u*H+d*k+p*B,r[13]=h*_+u*J+d*F+p*X,r[2]=f*S+x*E+m*L+g*z,r[6]=f*A+x*N+m*M+g*O,r[10]=f*D+x*H+m*k+g*B,r[14]=f*_+x*J+m*F+g*X,r[3]=b*S+v*E+y*L+T*z,r[7]=b*A+v*N+y*M+T*O,r[11]=b*D+v*H+y*k+T*B,r[15]=b*_+v*J+y*F+T*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15];return f*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],b=u*m*c-x*d*c+x*l*p-o*m*p-u*l*g+o*d*g,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,y=h*x*c-f*u*c+f*o*p-a*x*p-h*o*g+a*u*g,T=f*u*l-h*x*l-f*o*d+a*x*d+h*o*m-a*u*m,S=e*b+n*v+i*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=b*A,t[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*g-n*d*g)*A,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*g+n*l*g)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*A,t[4]=v*A,t[5]=(h*m*r-f*d*r+f*i*p-e*m*p-h*i*g+e*d*g)*A,t[6]=(f*l*r-a*m*r-f*i*c+e*m*c+a*i*g-e*l*g)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*p+e*l*p)*A,t[8]=y*A,t[9]=(f*u*r-h*x*r-f*n*p+e*x*p+h*n*g-e*u*g)*A,t[10]=(a*x*r-f*o*r+f*n*c-e*x*c-a*n*g+e*o*g)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*A,t[12]=T*A,t[13]=(h*x*i-f*u*i+f*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(f*o*i-a*x*i-f*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,m=a*u,g=o*u,b=l*c,v=l*h,y=l*u,T=n.x,S=n.y,A=n.z;return i[0]=(1-(x+g))*T,i[1]=(p+y)*T,i[2]=(f-v)*T,i[3]=0,i[4]=(p-y)*S,i[5]=(1-(d+g))*S,i[6]=(m+b)*S,i[7]=0,i[8]=(f+v)*A,i[9]=(m-b)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Sr.set(i[0],i[1],i[2]).length(),a=Sr.set(i[4],i[5],i[6]).length(),o=Sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qn.copy(this);let c=1/r,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Yi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,f;if(o===Yi)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===El)p=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Yi){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,p=(n+i)*h,f,x;if(o===Yi)f=(a+r)*u,x=-2*u;else if(o===El)f=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new I,Qn=new Yt,mx=new I(0,0,0),gx=new I(1,1,1),fs=new I,Zo=new I,In=new I,xf=new Yt,vf=new Si,Yr=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yr.DEFAULT_ORDER="XYZ";qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,bf=new I,Er=new Si,Vi=new Yt,Jo=new I,Ua=new I,vx=new I,bx=new Si,yf=new I(1,0,0),_f=new I(0,1,0),Mf=new I(0,0,1),yx={type:"added"},_x={type:"removed"},ue=class s extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Yr,n=new Si,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new se}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ua,Jo,this.up):Vi.lookAt(Jo,Ua,this.up),this.quaternion.setFromRotationMatrix(Vi),i&&(Vi.extractRotation(i.matrixWorld),Er.setFromRotationMatrix(Vi),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(yx)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_x)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,bx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ue.DEFAULT_UP=new I(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ti=new I,Gi=new I,ah=new I,Wi=new I,Tr=new I,Ar=new I,wf=new I,oh=new I,lh=new I,ch=new I,Qo=!1,Fr=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ti.subVectors(t,e),i.cross(ti);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ti.subVectors(i,e),Gi.subVectors(n,e),ah.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Gi),l=ti.dot(ah),c=Gi.dot(Gi),h=Gi.dot(ah),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getUV(t,e,n,i,r,a,o,l){return Qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qo=!0),this.getInterpolation(t,e,n,i,r,a,o,l)}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static isFrontFacing(t,e,n,i){return ti.subVectors(n,e),Gi.subVectors(t,e),ti.cross(Gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ti.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Qo=!0),s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Tr.subVectors(i,n),Ar.subVectors(r,n),oh.subVectors(t,n);let l=Tr.dot(oh),c=Ar.dot(oh);if(l<=0&&c<=0)return e.copy(n);lh.subVectors(t,i);let h=Tr.dot(lh),u=Ar.dot(lh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Tr,a);ch.subVectors(t,r);let p=Tr.dot(ch),f=Ar.dot(ch);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ar,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return wf.subVectors(r,i),o=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(wf,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Tr,a).addScaledVector(Ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},tl={h:0,s:0,l:0};at=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=fu(t,1),e=fn(e,0,1),n=fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return ge.toWorkingColorSpace(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}copyLinearToSRGB(t){return this.r=Jc(t.r),this.g=Jc(t.g),this.b=Jc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ge.fromWorkingColorSpace(dn.copy(this),t),Math.round(fn(dn.r*255,0,255))*65536+Math.round(fn(dn.g*255,0,255))*256+Math.round(fn(dn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=qe){ge.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,i=dn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(tl);let n=Ha(ps.h,tl.h,e),i=Ha(ps.s,tl.s,e),r=Ha(ps.l,tl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new at;at.NAMES=Ap;Mx=0,Ki=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=xs,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=wh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mh&&(n.blendSrc=this.blendSrc),this.blendDst!==wh&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vl&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qi=wx();Rp={toHalfFloat:Sx,fromHalfFloat:Ex},Be=new I,el=new Tt,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=gs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),i=_n(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),i=_n(i,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hf&&(t.usage=this.usage),t}},kl=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Il=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Zt=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tx=0,Gn=new Yt,uh=new ue,Rr=new I,Ln=new $i,Na=new $i,Qe=new I,le=class s extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?Il:kl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Ln.min,Na.min),Ln.expandByPoint(Qe),Qe.addVectors(Ln.max,Na.max),Ln.expandByPoint(Qe)):(Ln.expandByPoint(Na.min),Ln.expandByPoint(Na.max))}Ln.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Qe.add(Rr)),i=Math.max(i,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new I,h[E]=new I;let u=new I,d=new I,p=new I,f=new Tt,x=new Tt,m=new Tt,g=new I,b=new I;function v(E,N,H){u.fromArray(i,E*3),d.fromArray(i,N*3),p.fromArray(i,H*3),f.fromArray(a,E*2),x.fromArray(a,N*2),m.fromArray(a,H*2),d.sub(u),p.sub(u),x.sub(f),m.sub(f);let J=1/(x.x*m.y-m.x*x.y);isFinite(J)&&(g.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(J),b.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(J),c[E].add(g),c[N].add(g),c[H].add(g),h[E].add(b),h[N].add(b),h[H].add(b))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let E=0,N=y.length;E<N;++E){let H=y[E],J=H.start,L=H.count;for(let M=J,k=J+L;M<k;M+=3)v(n[M+0],n[M+1],n[M+2])}let T=new I,S=new I,A=new I,D=new I;function _(E){A.fromArray(r,E*3),D.copy(A);let N=c[E];T.copy(N),T.sub(A.multiplyScalar(A.dot(N))).normalize(),S.crossVectors(D,N);let J=S.dot(h[E])<0?-1:1;l[E*4]=T.x,l[E*4+1]=T.y,l[E*4+2]=T.z,l[E*4+3]=J}for(let E=0,N=y.length;E<N;++E){let H=y[E],J=H.start,L=H.count;for(let M=J,k=J+L;M<k;M+=3)_(n[M+0]),_(n[M+1]),_(n[M+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new Yt,Hs=new qr,nl=new ii,Ef=new I,Cr=new I,Pr=new I,kr=new I,dh=new I,il=new I,sl=new Tt,rl=new Tt,al=new Tt,Tf=new I,Af=new I,Rf=new I,ol=new I,ll=new I,Ot=class extends ue{constructor(t=new le,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){il.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(dh.fromBufferAttribute(u,t),a?il.addScaledVector(dh,h):il.addScaledVector(dh.sub(e),h))}e.add(il)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(nl.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(nl,Ef)===null||Hs.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,T=v;y<T;y+=3){let S=o.getX(y),A=o.getX(y+1),D=o.getX(y+2);i=cl(this,g,t,n,c,h,u,S,A,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let b=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);i=cl(this,a,t,n,c,h,u,b,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,T=v;y<T;y+=3){let S=y,A=y+1,D=y+2;i=cl(this,g,t,n,c,h,u,S,A,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let b=m,v=m+1,y=m+2;i=cl(this,a,t,n,c,h,u,b,v,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};Zi=class s extends le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function f(x,m,g,b,v,y,T,S,A,D,_){let E=y/A,N=T/D,H=y/2,J=T/2,L=S/2,M=A+1,k=D+1,F=0,z=0,O=new I;for(let B=0;B<k;B++){let X=B*N-J;for(let st=0;st<M;st++){let Y=st*E-H;O[x]=Y*b,O[m]=X*v,O[g]=L,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(st/A),u.push(1-B/D),F+=1}}for(let B=0;B<D;B++)for(let X=0;X<A;X++){let st=d+X+M*B,Y=d+X+M*(B+1),et=d+(X+1)+M*(B+1),mt=d+(X+1)+M*B;l.push(st,Y,mt),l.push(Y,et,mt),z+=6}o.addGroup(p,z,_),p+=z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};qn={clone:jr,merge:Mn},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ll=class extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},He=class extends Ll{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Lr=1,Ih=class extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new He(Ir,Lr,t,e);i.layers=this.layers,this.add(i);let r=new He(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new He(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new He(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new He(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new He(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===El)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Dl=class extends Un{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gr,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lh=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Va("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===js?qe:Wn),this.texture=new Dl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zi(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Mi});r.uniforms.tEquirect.value=e;let a=new Ot(i,r),o=e.minFilter;return e.minFilter===Wa&&(e.minFilter=rn),new Ih(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},fh=new I,kx=new I,Ix=new se,ei=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fh.subVectors(n,e).cross(kx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ix.getNormalMatrix(t),i=this.coplanarPoint(fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new ii,hl=new I,Ya=class{constructor(t=new ei,e=new ei,n=new ei,i=new ei,r=new ei,a=new ei){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],x=i[10],m=i[11],g=i[12],b=i[13],v=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-p,y-g).normalize(),n[1].setComponents(l+r,d+c,m+p,y+g).normalize(),n[2].setComponents(l+a,d+h,m+f,y+b).normalize(),n[3].setComponents(l-a,d-h,m-f,y-b).normalize(),n[4].setComponents(l-o,d-u,m-x,y-v).normalize(),e===Yi)n[5].setComponents(l+o,d+u,m+x,y+v).normalize();else if(e===El)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(hl.x=i.normal.x>0?t.max.x:t.min.x,hl.y=i.normal.y>0?t.max.y:t.min.y,hl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ke=class s extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*d-a;for(let v=0;v<c;v++){let y=v*u-r;f.push(y,-b,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let v=b+c*g,y=b+c*(g+1),T=b+1+c*(g+1),S=b+1+c*g;p.push(v,y,S),p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ux=`#ifdef USE_ALPHAHASH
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
#endif`,Nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zx=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vx=`#ifdef USE_BATCHING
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
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,iv=`#define PI 3.141592653589793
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
} // validated`,sv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rv=`vec3 transformedNormal = objectNormal;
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
#endif`,av=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",uv=`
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
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_v=`#ifdef USE_GRADIENTMAP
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
}`,Mv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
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
#endif`,Lv=`struct PhysicalMaterial {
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
}`,Dv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ov=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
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
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,H1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,K1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,tb=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,nb=`#define PHONG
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
}`,ib=`#define STANDARD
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
}`,sb=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,ab=`#define TOON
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
}`,ob=`uniform float size;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,hb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,db=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Dx,alphahash_pars_fragment:Ux,alphamap_fragment:Nx,alphamap_pars_fragment:Fx,alphatest_fragment:zx,alphatest_pars_fragment:Ox,aomap_fragment:Bx,aomap_pars_fragment:Hx,batching_pars_vertex:Vx,batching_vertex:Gx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:jx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:Jx,color_fragment:Qx,color_pars_fragment:tv,color_pars_vertex:ev,color_vertex:nv,common:iv,cube_uv_reflection_fragment:sv,defaultnormal_vertex:rv,displacementmap_pars_vertex:av,displacementmap_vertex:ov,emissivemap_fragment:lv,emissivemap_pars_fragment:cv,colorspace_fragment:hv,colorspace_pars_fragment:uv,envmap_fragment:dv,envmap_common_pars_fragment:fv,envmap_pars_fragment:pv,envmap_pars_vertex:mv,envmap_physical_pars_fragment:Av,envmap_vertex:gv,fog_vertex:xv,fog_pars_vertex:vv,fog_fragment:bv,fog_pars_fragment:yv,gradientmap_pars_fragment:_v,lightmap_fragment:Mv,lightmap_pars_fragment:wv,lights_lambert_fragment:Sv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Pv,lights_phong_pars_fragment:kv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Lv,lights_fragment_begin:Dv,lights_fragment_maps:Uv,lights_fragment_end:Nv,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Ov,logdepthbuf_vertex:Bv,map_fragment:Hv,map_pars_fragment:Vv,map_particle_fragment:Gv,map_particle_pars_fragment:Wv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:qv,morphcolor_vertex:Yv,morphnormal_vertex:jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Kv,normal_fragment_begin:Zv,normal_fragment_maps:Jv,normal_pars_fragment:Qv,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:a1,opaque_fragment:o1,packing:l1,premultiplied_alpha_fragment:c1,project_vertex:h1,dithering_fragment:u1,dithering_pars_fragment:d1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:v1,skinbase_vertex:b1,skinning_pars_vertex:y1,skinning_vertex:_1,skinnormal_vertex:M1,specularmap_fragment:w1,specularmap_pars_fragment:S1,tonemapping_fragment:E1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:P1,uv_vertex:k1,worldpos_vertex:I1,background_vert:L1,background_frag:D1,backgroundCube_vert:U1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:z1,depth_vert:O1,depth_frag:B1,distanceRGBA_vert:H1,distanceRGBA_frag:V1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:j1,meshlambert_vert:$1,meshlambert_frag:K1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:Q1,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:sb,meshtoon_vert:rb,meshtoon_frag:ab,points_vert:ob,points_frag:lb,shadow_vert:cb,shadow_frag:hb,sprite_vert:ub,sprite_frag:db},pt={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},_i={basic:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new at(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Mn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Mn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new at(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Mn([pt.points,pt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Mn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Mn([pt.common,pt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Mn([pt.sprite,pt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Mn([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Mn([pt.lights,pt.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};_i.physical={uniforms:Mn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};ul={r:0,b:0,g:0};$r=class extends Ll{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zr=4,Cf=[.125,.215,.35,.446,.526,.582],Xs=20,ph=new $r,Pf=new at,mh=null,gh=0,xh=0,Gs=(1+Math.sqrt(5))/2,Dr=1/Gs,kf=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Gs,Dr),new I(0,Gs,-Dr),new I(Dr,0,Gs),new I(-Dr,0,Gs),new I(Gs,Dr,0),new I(-Gs,Dr,0)],Ul=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mh,gh,xh),t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:an,format:ni,colorSpace:ji,depthBuffer:!1},i=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bb(r)),this._blurMaterial=yb(r,t,e)}return i}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,ph)}_sceneToCubeUV(t,e,n,i){let o=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Pf),h.toneMapping=vs,h.autoClear=!1;let p=new Te({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),f=new Ot(new Zi,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Pf),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):b===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let v=this._cubeSize;dl(i,b*v,g>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(f,o),h.render(t,o)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Gr||t.mapping===Wr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;dl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ph)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=kf[(i-1)%kf.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ot(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xs-1),x=r/f,m=isFinite(r)?1+Math.floor(h*x):Xs;m>Xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let g=[],b=0;for(let A=0;A<Xs;++A){let D=A/x,_=Math.exp(-D*D/2);g.push(_),A===0?b+=_:A<m&&(b+=2*_)}for(let A=0;A<g.length;A++)g[A]=g[A]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=f,d.mipInt.value=v-n;let y=this._sizeLods[i],T=3*y*(i>v-zr?i-v+zr:0),S=4*(this._cubeSize-y);dl(e,T,S,3*y,2*y),l.setRenderTarget(e),l.render(u,ph)}};Nl=class extends Un{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Ys,h!==Ys&&h!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=ms),n===void 0&&h===Xr&&(n=qs),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kp=new Un,Ip=new Nl(1,1);Ip.compareFunction=Sp;Lp=new Pl,Dp=new kh,Up=new Dl,Uf=[],Nf=[],Ff=new Float32Array(16),zf=new Float32Array(9),Of=new Float32Array(4);Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$b(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},vh=/(\w+)(\])?(\[|\.)?/g;Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);gy(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};xy=37297,vy=0;Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;Ry=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;zy=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=zy++,this.code=t,this.usedTimes=0}};Xy=0;$s=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bh=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`;Hh=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xn=class extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},e_={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vh=class extends ys{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=e.getContextAttributes(),m=null,g=null,b=[],v=[],y=new Tt,T=null,S=new He;S.layers.enable(1),S.viewport=new ye;let A=new He;A.layers.enable(2),A.viewport=new ye;let D=[S,A],_=new Hh;_.layers.enable(1),_.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=b[Y];return et===void 0&&(et=new Ga,b[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=b[Y];return et===void 0&&(et=new Ga,b[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=b[Y];return et===void 0&&(et=new Ga,b[Y]=et),et.getHandSpace()};function H(Y){let et=v.indexOf(Y.inputSource);if(et===-1)return;let mt=b[et];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||a),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function J(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",L);for(let Y=0;Y<b.length;Y++){let et=v[Y];et!==null&&(v[Y]=null,b[Y].disconnect(et))}E=null,N=null,t.setRenderTarget(m),p=null,d=null,u=null,i=null,g=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",J),i.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let et={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Ye(p.framebufferWidth,p.framebufferHeight,{format:ni,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let et=null,mt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?Xr:Ys,mt=x.stencil?qs:ms);let $={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer($),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),g=new Ye(d.textureWidth,d.textureHeight,{format:ni,type:wi,depthTexture:new Nl(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ht=t.properties.get(g);ht.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),st.setContext(i),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(Y){for(let et=0;et<Y.removed.length;et++){let mt=Y.removed[et],Et=v.indexOf(mt);Et>=0&&(v[Et]=null,b[Et].disconnect(mt))}for(let et=0;et<Y.added.length;et++){let mt=Y.added[et],Et=v.indexOf(mt);if(Et===-1){for(let ht=0;ht<b.length;ht++)if(ht>=v.length){v.push(mt),Et=ht;break}else if(v[ht]===null){v[ht]=mt,Et=ht;break}if(Et===-1)break}let $=b[Et];$&&$.connect(mt)}}let M=new I,k=new I;function F(Y,et,mt){M.setFromMatrixPosition(et.matrixWorld),k.setFromMatrixPosition(mt.matrixWorld);let Et=M.distanceTo(k),$=et.projectionMatrix.elements,ht=mt.projectionMatrix.elements,dt=$[14]/($[10]-1),bt=$[14]/($[10]+1),Rt=($[9]+1)/$[5],G=($[9]-1)/$[5],Ie=($[8]-1)/$[0],Ct=(ht[8]+1)/ht[0],Ht=dt*Ie,Pt=dt*Ct,ae=Et/(-Ie+Ct),Ft=ae*-Ie;et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ft),Y.translateZ(ae),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let P=dt+ae,w=bt+ae,W=Ht-Ft,it=Pt+(Et-Ft),ot=Rt*bt/w*P,lt=G*bt/w*P;Y.projectionMatrix.makePerspective(W,it,ot,lt,P,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function z(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;_.near=A.near=S.near=Y.near,_.far=A.far=S.far=Y.far,(E!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,N=_.far);let et=Y.parent,mt=_.cameras;z(_,et);for(let Et=0;Et<mt.length;Et++)z(mt[Et],et);mt.length===2?F(_,S,A):_.projectionMatrix.copy(S.projectionMatrix),O(Y,_,et)};function O(Y,et,mt){mt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)};let B=null;function X(Y,et){if(h=et.getViewerPose(c||a),f=et,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(g,p.framebuffer),t.setRenderTarget(g));let Et=!1;mt.length!==_.cameras.length&&(_.cameras.length=0,Et=!0);for(let $=0;$<mt.length;$++){let ht=mt[$],dt=null;if(p!==null)dt=p.getViewport(ht);else{let Rt=u.getViewSubImage(d,ht);dt=Rt.viewport,$===0&&(t.setRenderTargetTextures(g,Rt.colorTexture,d.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(g))}let bt=D[$];bt===void 0&&(bt=new He,bt.layers.enable($),bt.viewport=new ye,D[$]=bt),bt.matrix.fromArray(ht.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(ht.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(dt.x,dt.y,dt.width,dt.height),$===0&&(_.matrix.copy(bt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Et===!0&&_.cameras.push(bt)}}for(let mt=0;mt<b.length;mt++){let Et=v[mt],$=b[mt];Et!==null&&$!==void 0&&$.update(Et,et,c||a)}B&&B(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),f=null}let st=new Pp;st.setAnimationLoop(X),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}};Ks=class{constructor(t={}){let{canvas:e=hx(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),f=new Int32Array(4),x=null,m=null,g=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=vs,this.toneMappingExposure=1;let v=this,y=!1,T=0,S=0,A=null,D=-1,_=null,E=new ye,N=new ye,H=null,J=new at(0),L=0,M=e.width,k=e.height,F=1,z=null,O=null,B=new ye(0,0,M,k),X=new ye(0,0,M,k),st=!1,Y=new Ya,et=!1,mt=!1,Et=null,$=new Yt,ht=new Tt,dt=new I,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return A===null?F:1}let G=n;function Ie(C,V){for(let j=0;j<C.length;j++){let K=C[j],q=e.getContext(K,V);if(q!==null)return q}return null}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",_t,!1),G===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),G=Ie(V,C),G===null)throw Ie(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ct,Ht,Pt,ae,Ft,P,w,W,it,ot,lt,It,Q,yt,gt,$t,ct,xe,te,zt,Ut,wt,Wt,he;function Ne(){Ct=new Mb(G),Ht=new gb(G,Ct,t),Ct.init(Ht),wt=new t_(G,Ct,Ht),Pt=new Jy(G,Ct,Ht),ae=new Eb(G),Ft=new By,P=new Qy(G,Ct,Pt,Ft,Ht,wt,ae),w=new vb(v),W=new _b(v),it=new Lx(G,Ht),Wt=new pb(G,Ct,it,Ht),ot=new wb(G,it,ae,Wt),lt=new Cb(G,ot,it,ae),te=new Rb(G,Ht,P),$t=new xb(Ft),It=new Oy(v,w,W,Ct,Ht,Wt,$t),Q=new n_(v,Ft),yt=new Vy,gt=new jy(Ct,Ht),xe=new fb(v,w,W,Pt,lt,d,l),ct=new Zy(v,lt,Ht),he=new i_(G,ae,Ht,Pt),zt=new mb(G,Ct,ae,Ht),Ut=new Sb(G,Ct,ae,Ht),ae.programs=It.programs,v.capabilities=Ht,v.extensions=Ct,v.properties=Ft,v.renderLists=yt,v.shadowMap=ct,v.state=Pt,v.info=ae}Ne();let ne=new Vh(v,G);this.xr=ne,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=Ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(M,k,!1))},this.getSize=function(C){return C.set(M,k)},this.setSize=function(C,V,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=C,k=V,e.width=Math.floor(C*F),e.height=Math.floor(V*F),j===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(M*F,k*F).floor()},this.setDrawingBufferSize=function(C,V,j){M=C,k=V,F=j,e.width=Math.floor(C*j),e.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(B)},this.setViewport=function(C,V,j,K){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,V,j,K),Pt.viewport(E.copy(B).multiplyScalar(F).floor())},this.getScissor=function(C){return C.copy(X)},this.setScissor=function(C,V,j,K){C.isVector4?X.set(C.x,C.y,C.z,C.w):X.set(C,V,j,K),Pt.scissor(N.copy(X).multiplyScalar(F).floor())},this.getScissorTest=function(){return st},this.setScissorTest=function(C){Pt.setScissorTest(st=C)},this.setOpaqueSort=function(C){z=C},this.setTransparentSort=function(C){O=C},this.getClearColor=function(C){return C.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(C=!0,V=!0,j=!0){let K=0;if(C){let q=!1;if(A!==null){let St=A.texture.format;q=St===vp||St===xp||St===gp}if(q){let St=A.texture.type,Dt=St===wi||St===ms||St===uu||St===qs||St===pp||St===mp,Vt=xe.getClearColor(),qt=xe.getClearAlpha(),ee=Vt.r,Kt=Vt.g,Jt=Vt.b;Dt?(p[0]=ee,p[1]=Kt,p[2]=Jt,p[3]=qt,G.clearBufferuiv(G.COLOR,0,p)):(f[0]=ee,f[1]=Kt,f[2]=Jt,f[3]=qt,G.clearBufferiv(G.COLOR,0,f))}else K|=G.COLOR_BUFFER_BIT}V&&(K|=G.DEPTH_BUFFER_BIT),j&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),yt.dispose(),gt.dispose(),Ft.dispose(),w.dispose(),W.dispose(),lt.dispose(),Wt.dispose(),he.dispose(),It.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",gn),ne.removeEventListener("sessionend",Se),Et&&(Et.dispose(),Et=null),xn.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let C=ae.autoReset,V=ct.enabled,j=ct.autoUpdate,K=ct.needsUpdate,q=ct.type;Ne(),ae.autoReset=C,ct.enabled=V,ct.autoUpdate=j,ct.needsUpdate=K,ct.type=q}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Mt(C){let V=C.target;V.removeEventListener("dispose",Mt),Xt(V)}function Xt(C){Bt(C),Ft.remove(C)}function Bt(C){let V=Ft.get(C).programs;V!==void 0&&(V.forEach(function(j){It.releaseProgram(j)}),C.isShaderMaterial&&It.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,K,q,St){V===null&&(V=bt);let Dt=q.isMesh&&q.matrixWorld.determinant()<0,Vt=E0(C,V,j,K,q);Pt.setMaterial(K,Dt);let qt=j.index,ee=1;if(K.wireframe===!0){if(qt=ot.getWireframeAttribute(j),qt===void 0)return;ee=2}let Kt=j.drawRange,Jt=j.attributes.position,ze=Kt.start*ee,An=(Kt.start+Kt.count)*ee;St!==null&&(ze=Math.max(ze,St.start*ee),An=Math.min(An,(St.start+St.count)*ee)),qt!==null?(ze=Math.max(ze,0),An=Math.min(An,qt.count)):Jt!=null&&(ze=Math.max(ze,0),An=Math.min(An,Jt.count));let Je=An-ze;if(Je<0||Je===1/0)return;Wt.setup(q,K,Vt,j,qt);let Li,Le=zt;if(qt!==null&&(Li=it.get(qt),Le=Ut,Le.setIndex(Li)),q.isMesh)K.wireframe===!0?(Pt.setLineWidth(K.wireframeLinewidth*Rt()),Le.setMode(G.LINES)):Le.setMode(G.TRIANGLES);else if(q.isLine){let ie=K.linewidth;ie===void 0&&(ie=1),Pt.setLineWidth(ie*Rt()),q.isLineSegments?Le.setMode(G.LINES):q.isLineLoop?Le.setMode(G.LINE_LOOP):Le.setMode(G.LINE_STRIP)}else q.isPoints?Le.setMode(G.POINTS):q.isSprite&&Le.setMode(G.TRIANGLES);if(q.isBatchedMesh)Le.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Le.renderInstances(ze,Je,q.count);else if(j.isInstancedBufferGeometry){let ie=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Sc=Math.min(j.instanceCount,ie);Le.renderInstances(ze,Je,Sc)}else Le.render(ze,Je)};function Me(C,V,j){C.transparent===!0&&C.side===wn&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,Mo(C,V,j),C.side=bs,C.needsUpdate=!0,Mo(C,V,j),C.side=wn):Mo(C,V,j)}this.compile=function(C,V,j=null){j===null&&(j=C),m=gt.get(j),m.init(),b.push(m),j.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),C!==j&&C.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights(v._useLegacyLights);let K=new Set;return C.traverse(function(q){let St=q.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let Vt=St[Dt];Me(Vt,j,q),K.add(Vt)}else Me(St,j,q),K.add(St)}),b.pop(),m=null,K},this.compileAsync=function(C,V,j=null){let K=this.compile(C,V,j);return new Promise(q=>{function St(){if(K.forEach(function(Dt){Ft.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){q(C);return}setTimeout(St,10)}Ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let we=null;function Ze(C){we&&we(C)}function gn(){xn.stop()}function Se(){xn.start()}let xn=new Pp;xn.setAnimationLoop(Ze),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(C){we=C,ne.setAnimationLoop(C),C===null?xn.stop():xn.start()},ne.addEventListener("sessionstart",gn),ne.addEventListener("sessionend",Se),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,V,A),m=gt.get(C,b.length),m.init(),b.push(m),$.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y.setFromProjectionMatrix($),mt=this.localClippingEnabled,et=$t.init(this.clippingPlanes,mt),x=yt.get(C,g.length),x.init(),g.push(x),ui(C,V,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(z,O),this.info.render.frame++,et===!0&&$t.beginShadows();let j=m.state.shadowsArray;if(ct.render(j,C,V),et===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),xe.render(x,C),m.setupLights(v._useLegacyLights),V.isArrayCamera){let K=V.cameras;for(let q=0,St=K.length;q<St;q++){let Dt=K[q];nd(x,C,Dt,Dt.viewport)}}else nd(x,C,V);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,V),Wt.resetDefaultState(),D=-1,_=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function ui(C,V,j,K){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){K&&dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);let Dt=lt.update(C),Vt=C.material;Vt.visible&&x.push(C,Dt,Vt,j,dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let Dt=lt.update(C),Vt=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),dt.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),dt.copy(Dt.boundingSphere.center)),dt.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Vt)){let qt=Dt.groups;for(let ee=0,Kt=qt.length;ee<Kt;ee++){let Jt=qt[ee],ze=Vt[Jt.materialIndex];ze&&ze.visible&&x.push(C,Dt,ze,j,dt.z,Jt)}}else Vt.visible&&x.push(C,Dt,Vt,j,dt.z,null)}}let St=C.children;for(let Dt=0,Vt=St.length;Dt<Vt;Dt++)ui(St[Dt],V,j,K)}function nd(C,V,j,K){let q=C.opaque,St=C.transmissive,Dt=C.transparent;m.setupLightsView(j),et===!0&&$t.setGlobalState(v.clippingPlanes,j),St.length>0&&S0(q,St,V,j),K&&Pt.viewport(E.copy(K)),q.length>0&&_o(q,V,j),St.length>0&&_o(St,V,j),Dt.length>0&&_o(Dt,V,j),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function S0(C,V,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let St=Ht.isWebGL2;Et===null&&(Et=new Ye(1,1,{generateMipmaps:!0,type:Ct.has("EXT_color_buffer_half_float")?an:wi,minFilter:Wa,samples:St?4:0})),v.getDrawingBufferSize(ht),St?Et.setSize(ht.x,ht.y):Et.setSize(Tl(ht.x),Tl(ht.y));let Dt=v.getRenderTarget();v.setRenderTarget(Et),v.getClearColor(J),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Vt=v.toneMapping;v.toneMapping=vs,_o(C,j,K),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et);let qt=!1;for(let ee=0,Kt=V.length;ee<Kt;ee++){let Jt=V[ee],ze=Jt.object,An=Jt.geometry,Je=Jt.material,Li=Jt.group;if(Je.side===wn&&ze.layers.test(K.layers)){let Le=Je.side;Je.side=pn,Je.needsUpdate=!0,id(ze,j,K,An,Je,Li),Je.side=Le,Je.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et)),v.setRenderTarget(Dt),v.setClearColor(J,L),v.toneMapping=Vt}function _o(C,V,j){let K=V.isScene===!0?V.overrideMaterial:null;for(let q=0,St=C.length;q<St;q++){let Dt=C[q],Vt=Dt.object,qt=Dt.geometry,ee=K===null?Dt.material:K,Kt=Dt.group;Vt.layers.test(j.layers)&&id(Vt,V,j,qt,ee,Kt)}}function id(C,V,j,K,q,St){C.onBeforeRender(v,V,j,K,q,St),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(v,V,j,K,C,St),q.transparent===!0&&q.side===wn&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,v.renderBufferDirect(j,V,K,q,C,St),q.side=bs,q.needsUpdate=!0,v.renderBufferDirect(j,V,K,q,C,St),q.side=wn):v.renderBufferDirect(j,V,K,q,C,St),C.onAfterRender(v,V,j,K,q,St)}function Mo(C,V,j){V.isScene!==!0&&(V=bt);let K=Ft.get(C),q=m.state.lights,St=m.state.shadowsArray,Dt=q.state.version,Vt=It.getParameters(C,q.state,St,V,j),qt=It.getProgramCacheKey(Vt),ee=K.programs;K.environment=C.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(C.isMeshStandardMaterial?W:w).get(C.envMap||K.environment),ee===void 0&&(C.addEventListener("dispose",Mt),ee=new Map,K.programs=ee);let Kt=ee.get(qt);if(Kt!==void 0){if(K.currentProgram===Kt&&K.lightsStateVersion===Dt)return rd(C,Vt),Kt}else Vt.uniforms=It.getUniforms(C),C.onBuild(j,Vt,v),C.onBeforeCompile(Vt,v),Kt=It.acquireProgram(Vt,qt),ee.set(qt,Kt),K.uniforms=Vt.uniforms;let Jt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Jt.clippingPlanes=$t.uniform),rd(C,Vt),K.needsLights=A0(C),K.lightsStateVersion=Dt,K.needsLights&&(Jt.ambientLightColor.value=q.state.ambient,Jt.lightProbe.value=q.state.probe,Jt.directionalLights.value=q.state.directional,Jt.directionalLightShadows.value=q.state.directionalShadow,Jt.spotLights.value=q.state.spot,Jt.spotLightShadows.value=q.state.spotShadow,Jt.rectAreaLights.value=q.state.rectArea,Jt.ltc_1.value=q.state.rectAreaLTC1,Jt.ltc_2.value=q.state.rectAreaLTC2,Jt.pointLights.value=q.state.point,Jt.pointLightShadows.value=q.state.pointShadow,Jt.hemisphereLights.value=q.state.hemi,Jt.directionalShadowMap.value=q.state.directionalShadowMap,Jt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Jt.spotShadowMap.value=q.state.spotShadowMap,Jt.spotLightMatrix.value=q.state.spotLightMatrix,Jt.spotLightMap.value=q.state.spotLightMap,Jt.pointShadowMap.value=q.state.pointShadowMap,Jt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Kt,K.uniformsList=null,Kt}function sd(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Hr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function rd(C,V){let j=Ft.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function E0(C,V,j,K,q){V.isScene!==!0&&(V=bt),P.resetTextureUnits();let St=V.fog,Dt=K.isMeshStandardMaterial?V.environment:null,Vt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ji,qt=(K.isMeshStandardMaterial?W:w).get(K.envMap||Dt),ee=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Kt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Jt=!!j.morphAttributes.position,ze=!!j.morphAttributes.normal,An=!!j.morphAttributes.color,Je=vs;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Je=v.toneMapping);let Li=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Le=Li!==void 0?Li.length:0,ie=Ft.get(K),Sc=m.state.lights;if(et===!0&&(mt===!0||C!==_)){let On=C===_&&K.id===D;$t.setState(K,C,On)}let Fe=!1;K.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Sc.state.version||ie.outputColorSpace!==Vt||q.isBatchedMesh&&ie.batching===!1||!q.isBatchedMesh&&ie.batching===!0||q.isInstancedMesh&&ie.instancing===!1||!q.isInstancedMesh&&ie.instancing===!0||q.isSkinnedMesh&&ie.skinning===!1||!q.isSkinnedMesh&&ie.skinning===!0||q.isInstancedMesh&&ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ie.instancingColor===!1&&q.instanceColor!==null||ie.envMap!==qt||K.fog===!0&&ie.fog!==St||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==$t.numPlanes||ie.numIntersection!==$t.numIntersection)||ie.vertexAlphas!==ee||ie.vertexTangents!==Kt||ie.morphTargets!==Jt||ie.morphNormals!==ze||ie.morphColors!==An||ie.toneMapping!==Je||Ht.isWebGL2===!0&&ie.morphTargetsCount!==Le)&&(Fe=!0):(Fe=!0,ie.__version=K.version);let Is=ie.currentProgram;Fe===!0&&(Is=Mo(K,V,q));let ad=!1,_a=!1,Ec=!1,ln=Is.getUniforms(),Ls=ie.uniforms;if(Pt.useProgram(Is.program)&&(ad=!0,_a=!0,Ec=!0),K.id!==D&&(D=K.id,_a=!0),ad||_!==C){ln.setValue(G,"projectionMatrix",C.projectionMatrix),ln.setValue(G,"viewMatrix",C.matrixWorldInverse);let On=ln.map.cameraPosition;On!==void 0&&On.setValue(G,dt.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&ln.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ln.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,_a=!0,Ec=!0)}if(q.isSkinnedMesh){ln.setOptional(G,q,"bindMatrix"),ln.setOptional(G,q,"bindMatrixInverse");let On=q.skeleton;On&&(Ht.floatVertexTextures?(On.boneTexture===null&&On.computeBoneTexture(),ln.setValue(G,"boneTexture",On.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(ln.setOptional(G,q,"batchingTexture"),ln.setValue(G,"batchingTexture",q._matricesTexture,P));let Tc=j.morphAttributes;if((Tc.position!==void 0||Tc.normal!==void 0||Tc.color!==void 0&&Ht.isWebGL2===!0)&&te.update(q,j,Is),(_a||ie.receiveShadow!==q.receiveShadow)&&(ie.receiveShadow=q.receiveShadow,ln.setValue(G,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ls.envMap.value=qt,Ls.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),_a&&(ln.setValue(G,"toneMappingExposure",v.toneMappingExposure),ie.needsLights&&T0(Ls,Ec),St&&K.fog===!0&&Q.refreshFogUniforms(Ls,St),Q.refreshMaterialUniforms(Ls,K,F,k,Et),Hr.upload(G,sd(ie),Ls,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hr.upload(G,sd(ie),Ls,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ln.setValue(G,"center",q.center),ln.setValue(G,"modelViewMatrix",q.modelViewMatrix),ln.setValue(G,"normalMatrix",q.normalMatrix),ln.setValue(G,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let On=K.uniformsGroups;for(let Ac=0,R0=On.length;Ac<R0;Ac++)if(Ht.isWebGL2){let od=On[Ac];he.update(od,Is),he.bind(od,Is)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Is}function T0(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function A0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,V,j){Ft.get(C.texture).__webglTexture=V,Ft.get(C.depthTexture).__webglTexture=j;let K=Ft.get(C);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=j===void 0,K.__autoAllocateDepthBuffer||Ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,V){let j=Ft.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){A=C,T=V,S=j;let K=!0,q=null,St=!1,Dt=!1;if(C){let qt=Ft.get(C);qt.__useDefaultFramebuffer!==void 0?(Pt.bindFramebuffer(G.FRAMEBUFFER,null),K=!1):qt.__webglFramebuffer===void 0?P.setupRenderTarget(C):qt.__hasExternalTextures&&P.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);let ee=C.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Dt=!0);let Kt=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[V])?q=Kt[V][j]:q=Kt[V],St=!0):Ht.isWebGL2&&C.samples>0&&P.useMultisampledRTT(C)===!1?q=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[j]:q=Kt,E.copy(C.viewport),N.copy(C.scissor),H=C.scissorTest}else E.copy(B).multiplyScalar(F).floor(),N.copy(X).multiplyScalar(F).floor(),H=st;if(Pt.bindFramebuffer(G.FRAMEBUFFER,q)&&Ht.drawBuffers&&K&&Pt.drawBuffers(C,q),Pt.viewport(E),Pt.scissor(N),Pt.setScissorTest(H),St){let qt=Ft.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,qt.__webglTexture,j)}else if(Dt){let qt=Ft.get(C.texture),ee=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.__webglTexture,j||0,ee)}D=-1},this.readRenderTargetPixels=function(C,V,j,K,q,St,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Vt=Vt[Dt]),Vt){Pt.bindFramebuffer(G.FRAMEBUFFER,Vt);try{let qt=C.texture,ee=qt.format,Kt=qt.type;if(ee!==ni&&wt.convert(ee)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=Kt===an&&(Ct.has("EXT_color_buffer_half_float")||Ht.isWebGL2&&Ct.has("EXT_color_buffer_float"));if(Kt!==wi&&wt.convert(Kt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===gs&&(Ht.isWebGL2||Ct.has("OES_texture_float")||Ct.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-K&&j>=0&&j<=C.height-q&&G.readPixels(V,j,K,q,wt.convert(ee),wt.convert(Kt),St)}finally{let qt=A!==null?Ft.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(C,V,j=0){let K=Math.pow(2,-j),q=Math.floor(V.image.width*K),St=Math.floor(V.image.height*K);P.setTexture2D(V,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,C.x,C.y,q,St),Pt.unbindTexture()},this.copyTextureToTexture=function(C,V,j,K=0){let q=V.image.width,St=V.image.height,Dt=wt.convert(j.format),Vt=wt.convert(j.type);P.setTexture2D(j,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment),V.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,C.x,C.y,q,St,Dt,Vt,V.image.data):V.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,C.x,C.y,V.mipmaps[0].width,V.mipmaps[0].height,Dt,V.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,K,C.x,C.y,Dt,Vt,V.image),K===0&&j.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(C,V,j,K,q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=C.max.x-C.min.x+1,Dt=C.max.y-C.min.y+1,Vt=C.max.z-C.min.z+1,qt=wt.convert(K.format),ee=wt.convert(K.type),Kt;if(K.isData3DTexture)P.setTexture3D(K,0),Kt=G.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)P.setTexture2DArray(K,0),Kt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let Jt=G.getParameter(G.UNPACK_ROW_LENGTH),ze=G.getParameter(G.UNPACK_IMAGE_HEIGHT),An=G.getParameter(G.UNPACK_SKIP_PIXELS),Je=G.getParameter(G.UNPACK_SKIP_ROWS),Li=G.getParameter(G.UNPACK_SKIP_IMAGES),Le=j.isCompressedTexture?j.mipmaps[q]:j.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Le.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Le.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,C.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,C.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,C.min.z),j.isDataTexture||j.isData3DTexture?G.texSubImage3D(Kt,q,V.x,V.y,V.z,St,Dt,Vt,qt,ee,Le.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Kt,q,V.x,V.y,V.z,St,Dt,Vt,qt,Le.data)):G.texSubImage3D(Kt,q,V.x,V.y,V.z,St,Dt,Vt,qt,ee,Le),G.pixelStorei(G.UNPACK_ROW_LENGTH,Jt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ze),G.pixelStorei(G.UNPACK_SKIP_PIXELS,An),G.pixelStorei(G.UNPACK_SKIP_ROWS,Je),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Li),q===0&&K.generateMipmaps&&G.generateMipmap(Kt),Pt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Pt.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,Pt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===du?"display-p3":"srgb",e.unpackColorSpace=ge.workingColorSpace===Wl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qe?js:yp}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===js?qe:ji}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Gh=class extends Ks{};Gh.prototype.isWebGL1Renderer=!0;Kr=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new at(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Zr=class extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Jr=class extends Un{constructor(t=null,e=1,n=1,i,r,a,o,l,c=sn,h=sn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ji=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new Yt,Kf=new Yt,fl=[],Zf=new $i,s_=new Yt,Fa=new Ot,za=new ii,Ae=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,s_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Zf.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),za.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),t.ray.intersectsSphere(za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ur),Kf.multiplyMatrices(n,Ur),Fa.matrixWorld=Kf,Fa.raycast(t,fl);for(let a=0,o=fl.length;a<o;a++){let l=fl[a];l.instanceId=r,l.object=this,e.push(l)}fl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Zs=class extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Jf=new I,Qf=new I,tp=new Yt,bh=new qr,pl=new ii,Fl=class extends ue{constructor(t=new le,e=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Jf.fromBufferAttribute(e,i-1),Qf.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Jf.distanceTo(Qf);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;tp.copy(i).invert(),bh.copy(t.ray).applyMatrix4(tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,u=new I,d=new I,p=this.isLineSegments?2:1,f=n.index,m=n.attributes.position;if(f!==null){let g=Math.max(0,a.start),b=Math.min(f.count,a.start+a.count);for(let v=g,y=b-1;v<y;v+=p){let T=f.getX(v),S=f.getX(v+1);if(c.fromBufferAttribute(m,T),h.fromBufferAttribute(m,S),bh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(d);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),b=Math.min(m.count,a.start+a.count);for(let v=g,y=b-1;v<y;v+=p){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),bh.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},ep=new I,np=new I,ja=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ep.fromBufferAttribute(e,i),np.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ep.distanceTo(np);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zl=class extends Fl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Wh=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ip=new Yt,Xh=new qr,ml=new ii,gl=new I,Ol=class extends ue{constructor(t=new le,e=new Wh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(i),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;ip.copy(i).invert(),Xh.copy(t.ray).applyMatrix4(ip);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,x=p;f<x;f++){let m=c.getX(f);gl.fromBufferAttribute(u,m),sp(gl,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,x=p;f<x;f++)gl.fromBufferAttribute(u,f),sp(gl,f,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Bl=class extends Un{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class s extends le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=n/2,g=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(p,2));function b(){let y=new I,T=new I,S=0,A=(e-t)/n;for(let D=0;D<=r;D++){let _=[],E=D/r,N=E*(e-t)+t;for(let H=0;H<=i;H++){let J=H/i,L=J*l+o,M=Math.sin(L),k=Math.cos(L);T.x=N*M,T.y=-E*n+m,T.z=N*k,u.push(T.x,T.y,T.z),y.set(M,A,k).normalize(),d.push(y.x,y.y,y.z),p.push(J,1-E),_.push(f++)}x.push(_)}for(let D=0;D<i;D++)for(let _=0;_<r;_++){let E=x[_][D],N=x[_+1][D],H=x[_+1][D+1],J=x[_][D+1];h.push(E,N,J),h.push(N,H,J),S+=6}c.addGroup(g,S,0),g+=S}function v(y){let T=f,S=new Tt,A=new I,D=0,_=y===!0?t:e,E=y===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),f++;let N=f;for(let H=0;H<=i;H++){let L=H/i*l+o,M=Math.cos(L),k=Math.sin(L);A.x=_*k,A.y=m*E,A.z=_*M,u.push(A.x,A.y,A.z),d.push(0,E,0),S.x=M*.5+.5,S.y=k*.5*E+.5,p.push(S.x,S.y),f++}for(let H=0;H<i;H++){let J=T+H,L=N+H;y===!0?h.push(L,L+1,J):h.push(L+1,L,J),D+=3}c.addGroup(g,D,y===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qh=class s extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new I,y=new I,T=new I;for(let S=0;S<e.length;S+=3)p(e[S+0],v),p(e[S+1],y),p(e[S+2],T),l(v,y,T,b)}function l(b,v,y,T){let S=T+1,A=[];for(let D=0;D<=S;D++){A[D]=[];let _=b.clone().lerp(y,D/S),E=v.clone().lerp(y,D/S),N=S-D;for(let H=0;H<=N;H++)H===0&&D===S?A[D][H]=_:A[D][H]=_.clone().lerp(E,H/N)}for(let D=0;D<S;D++)for(let _=0;_<2*(S-D)-1;_++){let E=Math.floor(_/2);_%2===0?(d(A[D][E+1]),d(A[D+1][E]),d(A[D][E])):(d(A[D][E+1]),d(A[D+1][E+1]),d(A[D+1][E]))}}function c(b){let v=new I;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let b=new I;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=m(b)/2/Math.PI+.5,T=g(b)/Math.PI+.5;a.push(y,1-T)}f(),u()}function u(){for(let b=0;b<a.length;b+=6){let v=a[b+0],y=a[b+2],T=a[b+4],S=Math.max(v,y,T),A=Math.min(v,y,T);S>.9&&A<.1&&(v<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,v){let y=b*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function f(){let b=new I,v=new I,y=new I,T=new I,S=new Tt,A=new Tt,D=new Tt;for(let _=0,E=0;_<r.length;_+=9,E+=6){b.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),S.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),D.set(a[E+4],a[E+5]),T.copy(b).add(v).add(y).divideScalar(3);let N=m(T);x(S,E+0,b,N),x(A,E+2,v,N),x(D,E+4,y,N)}}function x(b,v,y,T){T<0&&b.x===1&&(a[v]=b.x-1),y.x===0&&y.z===0&&(a[v]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},_s=class s extends qh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qi=class s extends le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,p=new I,f=new Tt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,v=b,y=b+n+1,T=b+n+2,S=b+1;o.push(v,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$a=class s extends le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],v=g/n,y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-v),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let v=h[g][b+1],y=h[g][b],T=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&p.push(v,y,S),(g!==n-1||l<Math.PI)&&p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Hl=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};ta=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yh=class extends ta{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case lf:r=t,o=2*e-n;break;case cf:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lf:a=t,l=2*n-e;break;case cf:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+b*a[c+T]+v*a[l+T]+y*a[u+T];return r}},jh=class extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},$h=class extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xl(e,this.TimeBufferType),this.values=xl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xl(t.times,Array),values:xl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bl:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&r_(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Kc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=yl;Js=class extends si{};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=bl;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;Kh=class extends si{};Kh.prototype.ValueTypeName="color";Zh=class extends si{};Zh.prototype.ValueTypeName="number";Jh=class extends ta{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends si{InterpolantFactoryMethodLinear(t){return new Jh(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.DefaultInterpolation=yl;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;Qs=class extends si{};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=bl;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;Qh=class extends si{};Qh.prototype.ValueTypeName="vector";tu=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},a_=new tu,eu=class{constructor(t){this.manager=t!==void 0?t:a_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eu.DEFAULT_MATERIAL_NAME="__DEFAULT";Za=class extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new at(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ea=class extends Za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yh=new Yt,rp=new I,ap=new I,Vl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ya,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rp.setFromMatrixPosition(t.matrixWorld),e.position.copy(rp),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},op=new Yt,Oa=new I,_h=new I,nu=class extends Vl{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Oa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Oa),_h.copy(n.position),_h.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_h),n.updateMatrixWorld(),i.makeTranslation(-Oa.x,-Oa.y,-Oa.z),op.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(op)}},Ja=class extends Za{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},iu=class extends Vl{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ia=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=lp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};mu="\\[\\]\\.:\\/",o_=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",l_="[^"+mu.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",gu),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],su=class{constructor(t,e,n){let i=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(t){let e=f_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);p_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=su;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];pw=new Float32Array(1),sa=class{constructor(t,e,n=0,i=1/0){this.ray=new qr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ru(t,this,n,e),n.sort(cp),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ru(t[i],this,n,e);return n.sort(cp),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});var m_,ce,Ms=Nt(()=>{"use strict";m_={name:"H: Havsfolkens tid",grassLush:7312448,grassDry:11772762,grassOlive:6719039,earth:10123856,sand:14865055,wetSand:12035191,rock:10195589,rockDark:6249042,path:11571039,wall:14730640,wallShade:12096864,roofClay:11818543,timber:8015660,timberDark:4861723,stone:13616818,bronze:11894842,cloth:15260864,teamA:3108836,teamB:15895579,treeCypress:[4548666,5405248,3824176],treeOlive:[8228696,9675628,7044427],treePine:[5210176,6263880,4618808],waterShallow:5884352,waterDeep:1003386,foam:16055295},ce=m_});var oa,ql=Nt(()=>{"use strict";oa=`
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=hash21(i), b=hash21(i+vec2(1,0)), c=hash21(i+vec2(0,1)), d=hash21(i+vec2(1,1));
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
float fbm2(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.1,9.7); a*=0.5; } return s; }
`});function Np(s=360){let t=new ke(pi,pi,s,s);t.rotateX(-Math.PI/2);let e=t.attributes.position,n=e.count,i=new Float32Array(n*3),r={lush:new at(ce.grassLush),dry:new at(ce.grassDry),olive:new at(ce.grassOlive),earth:new at(ce.earth),sand:new at(ce.sand),wet:new at(ce.wetSand),rock:new at(ce.rock),rockD:new at(ce.rockDark),path:new at(ce.path)},a=new at,o=new at;for(let h=0;h<n;h++){let u=e.getX(h),d=e.getZ(h),p=At(u,d);e.setY(h,p);let f=Bn(u,d),x=vn.fbm(u*.045+30,d*.045-10,3)*.5+.5,m=vn.fbm(u*.12-7,d*.12+4,2)*.5+.5;a.copy(r.lush).lerp(r.olive,oe(.3,.8,m)),a.lerp(r.dry,oe(.45,.78,x)*.62),a.lerp(r.earth,oe(5.5,10,p)*.5);let g=Math.max(oe(.55,1.05,f),oe(10,15,p)*.8);o.copy(r.rock).lerp(r.rockD,We(vn.n2(u*.3,d*.3)*.5+.5,0,1)*.6),a.lerp(o,g);let b=as(u,d);a.lerp(r.path,b*.85*(1-g));let v=(1-oe(.55,1.35,p))*oe(-.6,0,p);a.lerp(r.sand,v);let y=1-oe(-.9,.12,p);a.lerp(r.wet,y*.9),Cn(u,d)&&a.lerp(r.earth,(1-oe(-.3,.8,p))*.6);let T=.88+.12*We(f*-1.2+1,0,1);a.multiplyScalar(T*(.94+.12*vn.n2(u*.7,d*.7))),i[h*3]=a.r,i[h*3+1]=a.g,i[h*3+2]=a.b}t.setAttribute("color",new ve(i,3)),t.computeVertexNormals();let l=new _e({vertexColors:!0,roughness:1,metalness:0});l.onBeforeCompile=h=>{h.uniforms.uTide=de.tide,h.uniforms.uTime=de.time,h.uniforms.uCloud=de.cloudAmount,h.uniforms.uWind=de.wind,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = (modelMatrix*vec4(position,1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec2 uTide; uniform float uTime; uniform float uCloud; uniform vec2 uWind;
${oa}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        }`)};let c=new Ot(t,l);return c.receiveShadow=!0,c}function Fp(s=512){let t=new Uint16Array(s*s);for(let n=0;n<s;n++)for(let i=0;i<s;i++){let r=(i/(s-1)-.5)*pi,a=(n/(s-1)-.5)*pi;t[n*s+i]=Rp.toHalfFloat(At(r,a))}let e=new Jr(t,s,s,eo,an);return e.minFilter=e.magFilter=rn,e.wrapS=e.wrapT=Dn,e.needsUpdate=!0,e}var de,ts=Nt(()=>{"use strict";Ee();Xe();Ms();cr();ql();de={time:{value:0},tide:{value:new Tt},sunDir:{value:new I(.4,.8,.3).normalize()},cloudAmount:{value:.5},wind:{value:new Tt(.6,.25)}}});function R(s=0,t=0,e=0,n=1,i=1,r=1,a=0,o=0,l=0){return Op.set(a,o,l),zp.setFromEuler(Op),Bp.set(s,t,e),Hp.set(n,i,r),new Yt().compose(Bp,zp,Hp)}function Ei(s,t,e,n=!0){s.onBeforeCompile=i=>{i.uniforms.uTime=de.time,i.uniforms.uWind=de.wind,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec2 uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        {
          ${n?"vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);":"vec3 ip = vec3(0.0);"}
          float hf = clamp(position.y / ${t.toFixed(3)}, 0.0, 1.0); hf *= hf;
          float ph = (ip.x + position.x)*0.31 + (ip.z + position.z)*0.27;
          float gust = sin(uTime*0.55 + ip.x*0.06 + ip.z*0.05)*0.5 + 0.5;
          float s = sin(uTime*1.7 + ph)*0.6 + sin(uTime*2.9 + ph*1.7)*0.4;
          transformed.xz += uWind * (s*0.5 + gust*0.9) * ${e.toFixed(3)} * hf;
          transformed.y -= abs(s)*0.01*hf;
        }`)},s.customProgramCacheKey=()=>`wind${t}_${e}_${n}`}function Vp(s,t){let e=new $s({depthPacking:no});return Ei(e,s,t),e}var jt,Sw,zp,Op,Bp,Hp,nt,tt,fe,Gt,tr=Nt(()=>{"use strict";Ee();ts();jt=class{constructor(){this.pos=[];this.col=[];this.ex={};this.m=new Yt;this.v=new I;this.c=new at}add(t,e,n,i={}){let r=t.index?t.toNonIndexed():t.clone(),a=r.attributes.position;this.c.set(n);let o=this.pos.length/3,l=x=>{var g;let m=(g=this.ex)[x]??(g[x]=[]);for(;m.length<o;)m.push(0);return m},[c,h,u,d]=i.grad??[0,1,1,1],p=i.jitter??0;for(let x=0;x<a.count;x++){if(this.v.fromBufferAttribute(a,x),p){let v=Math.sin(this.v.x*127.1+this.v.y*311.7+this.v.z*74.7)*43758.5453,y=Math.sin(this.v.x*269.5+this.v.y*183.3+this.v.z*246.1)*43758.5453,T=Math.sin(this.v.x*113.5+this.v.y*271.9+this.v.z*124.6)*43758.5453;this.v.x+=(v-Math.floor(v)-.5)*p,this.v.y+=(y-Math.floor(y)-.5)*p,this.v.z+=(T-Math.floor(T)-.5)*p}let m=tn.clamp((this.v.y-c)/(h-c||1),0,1),g=(u+(d-u)*m)*(i.shade??1),b=i.extraFn?i.extraFn(this.v.x,this.v.y,this.v.z):null;if(this.v.applyMatrix4(e),b)for(let v in b)l(v).push(b[v]);if(this.pos.push(this.v.x,this.v.y,this.v.z),this.col.push(this.c.r*g,this.c.g*g,this.c.b*g),i.extra)for(let v in i.extra)l(v).push(i.extra[v])}let f=this.pos.length/3;for(let x in this.ex)for(;this.ex[x].length<f;)this.ex[x].push(0);r.dispose()}build(){let t=new le;t.setAttribute("position",new Zt(this.pos,3)),t.setAttribute("color",new Zt(this.col,3));for(let e in this.ex)t.setAttribute(e,new Zt(this.ex[e],1));return t.computeVertexNormals(),t}},Sw=new Yt,zp=new Si,Op=new Yr,Bp=new I,Hp=new I;nt=(s,t,e)=>{let n=new Zi(s,t,e);return n.translate(0,t/2,0),n},tt=(s,t,e,n=8)=>{let i=new Qr(s,t,e,n);return i.translate(0,e/2,0),i},fe=(s,t,e=8)=>tt(.001,s,t,e),Gt=(s=1,t=1)=>new _s(s,t)});function Gp(s,t){let e=new en,n=t?2127744:13193517;for(let[i,r,a]of[[15,-2.8,1.4],[18.8,-3.6,1],[15.6,-6.8,1],[19,-7.2,1.28],[20.6,1,1.15],[22,-4,.82]])e.house(i,2.91,r,a,n,s.folk);if(s.folk===2&&e.house(13.4,2.93,-6,.76,n,2),s.previous===!1&&s.trust!==50)for(let i=0;i<4;i++)e.beam(15+i*.6,2.96,9,.44,.5+i%2*.5,.48,7627602);for(let i=0;i<8;i++)e.beam(17+i*.45,2.97,6,.36,.19+Math.sin(i)*.07,5,i%2?11896633:15316299);for(let i of[3.4,8.6]){e.beam(18.5,3.35,i,4.2,.1,.12);for(let r=0;r<4;r++)e.beam(16.6+r*1.25,2.97,i,.11,.73,.11)}return e.mesh()}function Wp(){let s=new en;s.beam(0,0,0,2.65,.3,2.25),s.house(0,.27,0,1.13,10047799,2);for(let t=0;t<3;t++)s.beam(-1+t*.7,.15,1.22,.55,.56,.52,Ss);return s.mesh()}function xu(s){let t=new en;t.add(tt(1.5,1.07,.62,8),R(0,-.17,0,1,1,.48),io),t.add(tt(1.29,1.29,.1,8),R(0,.43,0,1,1,.48),Ss),t.beam(.16,.42,0,.09,2.78,.09);for(let e=0;e<10;e++){let n=1.42-e*.125;t.beam(.1-n/2,.83+.196*e,Math.sin(e*.32)*.19,n,.21,.08,e%4===0?s:ws)}return t.beam(.4,2.9,0,.62,.31,.06,s),t.mesh()}function Xp(){let s=new en;s.beam(0,.33,0,1.75,.41,.88);for(let t of[-.46,.46]){s.beam(t,.75,0,.75,.49,.79,Ss);for(let e of[-.48,.48])s.add(tt(.34,.34,.12,9),R(t,.34,e,1,1,1,Math.PI/2),4205604)}return s.mesh()}function vu(s){let t=new en,e=s?3.25:1.88,n=s?1.62:2.5;for(let i=-13;i<=13;i++)if(t.beam(i,e-.25,0,.99,.25,n,i%2?12027988:13475178),i%2===0)for(let r of[-n/2,n/2])t.beam(i,-1,r,.23,e+1.65,.23,s?io:9995375);for(let i of[-n/2,n/2])t.beam(0,e+.5,i,26,.14,.12);return t.mesh()}function qp(){let s=new en;for(let t=0;t<15;t++)s.beam(6.6+t*.44,2.91,6,.42,.18,1.94,t%2?12551766:13737064);for(let t=0;t<4;t++)for(let e of[5,7])s.beam(6.7+t*1.9,-1,e,.25,4.5,.25);return s.beam(7.5,3,6,.8,.69,.8,Ss),s.mesh()}function Yp(){let s=new en;s.add(Gt(1,1),R(0,.6,0,3.4,2.85,3.1),7433052);for(let t=0;t<5;t++)s.add(tt(1.16-t*.1,1.26-t*.1,1.1,10),R(0,2.75+t*1.1,0),t%2?12533795:ws);return s.add(tt(1.18,1.18,.27,12),R(0,8.25,0),io),s.add(fe(1.14,1.04,10),R(0,9.73,0),2648164),s.beam(0,10.6,0,.07,1.6,.07),s.beam(.62,11.5,0,1.25,.56,.05,12793376),s.mesh()}var io,Ss,ws,en,jp=Nt(()=>{"use strict";Ee();tr();io=7881775,Ss=15185768,ws=16770748,en=class extends jt{beam(t,e,n,i,r,a,o=io,l=0){this.add(nt(i,r,a),R(t,e,n,1,1,1,0,0,l),o)}mesh(){let t=new Ot(this.build(),new _e({vertexColors:!0,flatShading:!0,roughness:.88}));return t.castShadow=t.receiveShadow=!0,t}house(t,e,n,i,r,a){if(a===1){this.add(tt(1.05*i,1.22*i,1.1*i,10),R(t,e,n),ws),this.add(fe(1.43*i,1.36*i,10),R(t,e+i,n),r),this.beam(t,e,n+1.15*i,.62*i,1.1*i,.18,io),this.beam(t,e+2.25*i,n,.08,.8,.08),this.beam(t+.34,e+2.77*i,n,.65,.25,.06,r);return}if(a===3){for(let o of[-.85,.85])for(let l of[-.7,.7])this.beam(t+o*i,e-2,n+l*i,.18,2+i,.18);e+=.8*i,this.beam(t,e,n,2.6*i,.18,2.2*i)}this.beam(t,e,n,2*i,1.62*i,1.7*i,ws),this.beam(t,e,n+.86*i,.52*i,1.07*i,.1);for(let o of[-1,1])this.beam(t+o*.69*i,e+.68*i,n+.86*i,.37*i,.54*i,.12,3297618),this.beam(t+o*.98*i,e,n+.86*i,.09,1.6*i,.12);this.beam(t,e+1.41*i,n,2.35*i,.17,2*i),a===0?(this.beam(t,e+1.55*i,n,2.45*i,.22,2.1*i,r),this.beam(t,e+1.75*i,n,1.54*i,.59*i,1.21*i,ws),this.beam(t,e+2.29*i,n,1.84*i,.19,1.51*i,r)):(this.add(fe(1.66*i,1.27*i,4),R(t,e+1.5*i,n,1,1,.91,0,.785),r),this.beam(t+.58*i,e+1.65*i,n-.29*i,.32*i,1.02*i,.32*i,10120530))}}});var so,$p=Nt(()=>{Ee();so=class s extends Ot{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new He;let n=this,i=e.color!==void 0?new at(e.color):new at(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||s.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new ei,u=new I,d=new I,p=new I,f=new Yt,x=new I(0,0,-1),m=new ye,g=new I,b=new I,v=new ye,y=new Yt,T=this.camera,S=new Ye(r,a,{samples:c,type:an}),A=new pe({name:l.name!==void 0?l.name:"unspecified",uniforms:qn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=i,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(D,_,E){if(d.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(E.matrixWorld),f.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(f),g.subVectors(d,p),g.dot(u)>0)return;g.reflect(u).negate(),g.add(d),f.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(f),x.add(p),b.subVectors(d,x),b.reflect(u).negate(),b.add(d),T.position.copy(g),T.up.set(0,1,0),T.up.applyMatrix4(f),T.up.reflect(u),T.lookAt(b),T.far=E.far,T.updateMatrixWorld(),T.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(T.projectionMatrix),y.multiply(T.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let N=T.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-o,N.elements[14]=m.w,n.visible=!1;let H=D.getRenderTarget(),J=D.xr.enabled,L=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(S),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(_,T),D.xr.enabled=J,D.shadowMap.autoUpdate=L,D.setRenderTarget(H);let M=E.viewport;M!==void 0&&D.state.viewport(M),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};so.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Kp(s,t){let e=new ke(100,84,300,252),n=new ve(new Float32Array(e.attributes.position.count),1);e.setAttribute("bed",n);let i={uniforms:{color:{value:null},textureMatrix:{value:new Yt},tDiffuse:{value:null},clock:{value:0},reflected:{value:1},forecast:{value:0},light:{value:1}},vertexShader:`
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
    }`},r=new so(e,{textureWidth:768,textureHeight:512,multisample:0,shader:i});function a(c){let h=new pe({...i,uniforms:qn.clone(i.uniforms),transparent:c,depthWrite:!c});return h.uniforms.reflected.value=0,h.uniforms.forecast.value=Number(c),new Ot(e,h)}let o=a(!1),l=a(!0);for(let c of[o,r,l])c.rotation.x=-Math.PI/2,s.add(c);return{dispose(){r.dispose()},rebuild(){for(let c=0;c<n.count;c++)n.setX(c,t.attributes.position.getY(c));n.needsUpdate=!0},update(c,h,u,d,p){r.visible=d,o.visible=!d,l.visible=u>h,l.position.y=u,o.position.y=r.position.y=h;let f=(d?r:o).material.uniforms;f.clock.value=c,f.light.value=p}}}var Zp=Nt(()=>{"use strict";Ee();$p()});function Jp(s,t){let e=new Ks({canvas:s,antialias:!0});e.shadowMap.type=Qa;let n=new Zr,i=new He(39,1,.5,180);n.background=new at(10934234),n.fog=new Kr(13427410,.0058);let r=new na(16770746,2.25),a=new ea(16775663,14861465,1.65);r.position.set(-28,40,-11),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-36,right:36,top:31,bottom:-31,near:1,far:100}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.035,r.shadow.bias=-15e-5,n.add(r,a);let o=Ni(t.seed),l=new Ui(t.seed),c=new ke(100,84,300,252);c.rotateX(-Math.PI/2);let h=c.attributes.position,u=new ve(new Float32Array(h.count*3),3);c.setAttribute("color",u);let d={value:0},p={value:0},f=new _e({vertexColors:!0,flatShading:!0});f.onBeforeCompile=$=>{$.uniforms.seconds=d,$.uniforms.rain=p,$.vertexShader=`varying vec3 land;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),$.fragmentShader=`varying vec3 land; uniform float seconds,rain;
`+$.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float cloud=sin(land.x*.17+seconds*.29+sin(land.z*.3))+sin(land.z*.22-seconds*.21);
      diffuseColor.rgb*=1.-.22*smoothstep(.35,1.67,cloud)-rain*.14;
      if(abs(land.z)<1.2 && abs(abs(land.z)-.49)<.13) diffuseColor.rgb*=mix(vec3(.75),vec3(.39,.66,.85),rain);`)};let x=new Ot(c,f);x.receiveShadow=!0,n.add(x);let m=Kp(n,c),g=-1;function b($,ht){let dt=Math.abs($),bt=Math.abs(ht),Rt=l.n2(.07*$,.13*ht)*1.58+Math.sin(ht*.39)*1.33,G=oe(8.8,13.4,dt+Rt*oe(7,14,bt)),Ie=oe(21,32,Math.hypot($,ht))*(3.7+3.4*l.fbm($*.065,ht*.057)),Ct=-2.6+G*(5.6+Ie);return bt<2.1&&(Ct=Math.max(Ct,.62+(3-.62)*oe(10,14,dt)-oe(1,2.1,bt)*2.65)),dt>8.3&&dt<12.5&&Math.abs(ht-3)<2&&(Ct=Math.max(Ct,1.02)),g&($<0?1:2)&&dt<15&&(Ct-=4.3*(1-oe(.53,1.45,Math.abs(ht-10)))*(1-oe(13,15,dt))),Ct}function v(){let $=new at;for(let ht=0;ht<h.count;ht++){let dt=h.getX(ht),bt=h.getZ(ht),Rt=b(dt,bt);h.setY(ht,Rt);let G=l.fbm(.17*dt,.17*bt,3);$.setHex(Math.abs(bt)<1.1&&Math.abs(dt)<20?14989433:Rt<.35?10265465:Rt<2.25?15781256:Rt>5.5?8749932:G<-.13?7705668:G<.24?9677389:11975002),$.multiplyScalar(.94+G*.22+l.n2(dt*2,bt*2)*.034),u.setXYZ(ht,$.r,$.g,$.b)}h.needsUpdate=u.needsUpdate=!0,c.computeVertexNormals(),m.rebuild()}g=0,v();let y=new en,T=new en;y.add(tt(.14,.26,1.65),R(),6505516);for(let $=0;$<3;$++)y.add(fe(1.37-$*.25,2.37,8),R(0,.77+$*.96,0),[1988670,3240520,4752455][$]);let S=new _e({vertexColors:!0,flatShading:!0});Ei(S,5,.36);let A=new Ae(y.build(),S,750),D=0;for(let $=0;$<1300;$++){let ht=o()*82-41,dt=o()*60-34,bt=b(ht,dt);if(Math.abs(ht)<15||Math.abs(ht)<23&&dt>-10&&dt<10||bt<2.75||D>=750)continue;let Rt=.48+o()*.98;A.setMatrixAt(D,R(ht,bt-.22,dt,Rt,Rt,Rt,0,o()*6)),A.setColorAt(D++,new at().setRGB(.81+o()*.66,.74+o()*.48,.6+o()*.5))}A.count=D,A.castShadow=A.receiveShadow=!0,n.add(A);for(let $=0;$<500;$++){let ht=o()*67-34,dt=(o()>.5?1:-1)*(8+o()*5),bt=b(dt,ht),Rt=.21+o()*.96;Math.abs(ht)<8||Math.abs(ht-10)<1.8||bt<-.51||bt>2.95||T.add(Gt(1,0),R(dt,bt,ht,Rt,Rt*.94,Rt*1.14,0,Rt*7),o()<.6?11049080:7694679)}n.add(T.mesh());let _=Yp(),E=new Ot(tt(.74,.74,1.21,10),new Te({color:16770732}));_.position.set(-3.4,0,-12),E.position.set(-3.4,8.52,-12);let N=new Ja(16760922,0,20);N.position.set(-3.4,9,-11),n.add(_,E,N);let H=[vu(!1),vu(!0)];n.add(...H);let J=t.towns.map(($,ht)=>{let dt=new Xn;dt.scale.x=ht?1:-1,n.add(dt);let bt=qp(),Rt=Wp(),G=xu(ht?1281958:13978926),Ie=Xp(),Ct=xu(Ss),Ht=new en,Pt=new en,ae=new en,Ft=new en;for(let Q of[9.13,11.06])for(let yt of[1.98,4])Ht.beam(Q,-1,yt,.23,4.2,.23);for(let Q=0;Q<12;Q++)Pt.beam(15.23,3+Q%4*.25,2.3+Math.floor(Q/4)*.33,2,.22,.29,Q%2?10902570:13009474);for(let Q of[-1,1])for(let yt of[-1,1])ae.beam(Q,0,yt,.15,3,.15,Ss);for(let Q=0;Q<4;Q++)ae.beam(0,.44+Q*.51,1.03,2.45,.16,.12);Ft.add(tt(.155,.28,.67,7),R(),ht?811377:11088420),Ft.add(Gt(.22,0),R(0,.84,0),ws),Ft.add(fe(.34,.24,7),R(0,.95,0),Ss);let P=Array.from({length:6},()=>Ft.mesh()),w=Ht.mesh(),W=Pt.mesh(),it=ae.mesh(),ot=new Ja(16753982,0,8);ot.position.set(16,4.6,-.6);let lt=new en;for(let Q of[14.03,15.97])lt.beam(Q,$.folk===3?5.1:4.03,-1.49,.46,.59,.1);let It=new Ot(lt.build(),new Te({color:16762987}));return dt.add(Gp($,ht),bt,Rt,G,Ie,Ct,w,W,it,...P,ot,It),{pier:bt,store:Rt,ship:G,wagon:Ie,fisher:Ct,stilts:w,stack:W,work:it,walkers:P,glow:ot,lit:It}}),L=new Float32Array(720*6);for(let $=0;$<L.length;$+=6){let ht=o()*76-38,dt=o()*28,bt=o()*46-23;L.set([ht,dt,bt,ht+.13,dt-.68,bt],$)}let M=new le;M.setAttribute("position",new ve(L,3));let k=new ja(M,new Zs({color:13891583,transparent:!0,opacity:.46})),F=new Xn,z=new Xn;for(let $=0;$<8;$++){let ht=new en;for(let Rt of[-1,1])ht.beam(.3*Rt,0,0,.68,.069,.17,ws,.29*Rt);let dt=ht.mesh();dt.position.set($*1.13,Math.sin($),Math.abs($-4)*1.04),F.add(dt);let bt=new Ot(Gt(.48,0),new Te({color:16774361,transparent:!0,opacity:.24,depthWrite:!1}));z.add(bt)}n.add(F,z,k);let O=1,B=0,X=0,st=!1,Y="";s.onwheel=$=>{$.preventDefault(),O=We(O*Math.exp(-$.deltaY*.001),.86,2.9)},s.onpointerdown=$=>{s.setPointerCapture($.pointerId),st=!0},s.onlostpointercapture=()=>st=!1,s.onpointermove=$=>{st&&(B=We(B-$.movementX*.05/O,-18,18),X=We(X-$.movementY*.05/O,-10,11))},s.ondblclick=()=>{O=1,B=X=0};let et=!!e.extensions.get("EXT_color_buffer_float");function mt($,ht,dt){let bt=new I($,ht,dt).project(i);return[(1+bt.x)*innerWidth/2,(1-bt.y)*innerHeight/2]}function Et($,ht,dt,bt,Rt,G,Ie){let Ct=[innerWidth,innerHeight,Rt].join();Y!==Ct&&(Y=Ct,e.setPixelRatio(Math.min(devicePixelRatio,[1,1.35,1.8][Rt])),e.setSize(innerWidth,innerHeight,!1),e.shadowMap.enabled=Rt>0,i.aspect=innerWidth/innerHeight);let Ht=Math.max(59,76/i.aspect)/O;i.position.set(B,2+.69*Ht,X+.724*Ht),i.lookAt(B,2,X),i.setViewOffset(innerWidth,innerHeight,Ie&&innerWidth>850?-innerWidth*.15:0,Ie?0:innerHeight*.05,innerWidth,innerHeight);let Pt=Number($.towns[0].done[4])+2*Number($.towns[1].done[4]);Pt!==g&&(g=Pt,v());let ae=$.sec,Ft=zs($),P=Ft>0&&Ft-ae<=60,w=P&&Ft-ae<=15||$.tide>0&&ae-($.tide===2?540:$.tideAt)<45,W=oe(290,580,ae),it=G?0:ht;d.value=de.time.value=it,p.value=Number(w);let ot=P&&!G?oe(0,15,15-(Ft-ae-dt)):0,lt=g_[$.tide]+ot*.48;m.update(it,lt,bt?Ft===540?2.52:1.52:0,Rt===2&&et,1-W*.48-Number(w)*.24),r.intensity=2.19-W*1.42-Number(w)*.62,a.intensity=1.62-W*.52,a.color.setRGB(1-W*.58,.97-W*.39,1),r.color.setRGB(1,.83-W*.39,.64-W*.34),r.position.x=-28+ae*.083,N.intensity=P?120+70*Math.cos(it*5):W*52,E.material.color.setHex(P?16748566:16774335),k.visible=w&&!G&&Rt>0,k.position.y=-(it*18%12),F.visible=!G,F.position.set(-5+Math.sin(it*.26)*6,6+(P?4:0),Math.cos(it*.26)*9-6),z.visible=!G&&Rt>0,z.children.forEach((Q,yt)=>{let gt=(it*.41+yt*.23)%1;Q.position.set((yt%2?1:-1)*19.38+gt*1.77,5.4+gt*3.1,-3.96),Q.scale.setScalar(.36+.92*gt),Q.material.opacity=.34*(1-gt)});let It=kn($);return H[1].visible=It==="H\xF6gbro",H[0].visible=!H[1].visible&&$.towns.some(Q=>Q.done[2]),J.forEach((Q,yt)=>{let gt=$.towns[yt],$t=gt.work<0?0:1-(gt.ready-ae-dt)/Ia(gt,gt.work);Q.pier.visible=gt.done[0],Q.stilts.visible=(gt.done[5]||gt.done[2])&&!gt.done[6]&&!gt.lost,Q.stack.scale.y=We(gt.wood/100,.06,1.8),Q.stack.position.y=3*(1-Q.stack.scale.y),Q.fisher.visible=gt.done[1],Q.fisher.position.set(4+Math.sin(it*.4),lt+.15,11+Math.cos(it*.34)),Q.fisher.rotation.z=Math.sin(it*2)*.043,Q.store.scale.y=gt.lost?.27:1;let ct=gt.done[6]?1:gt.work===6?$t:0,te=br(gt)&&!gt.lost?3.14:1.04+ct*2;Q.store.position.set(10+ct*4.3,te,3+ct*3.5),Q.work.visible=gt.work>=0,Q.work.scale.y=.21+$t*.89,Q.work.position.set(gt.work===0?8:gt.work===4?12:10,gt.work===0?lt:Math.max(lt,1),gt.work===0?6:gt.work===4?10:gt.work===2||gt.work===3?0:3),Q.lit.visible=W>.44&&gt.folk!==1,Q.glow.intensity=W*25,Q.walkers.forEach((wt,Wt)=>{let he=(it*.086+Wt/6)%1;wt.position.set(16.85+Math.cos(he*Math.PI*2)*2.36,3+.051*Math.sin(it*13+Wt),.4+Math.sin(he*Math.PI*2)*1.42)});let zt=$.freight.find(wt=>wt.from===yt),Ut=zt?.route==="F\xE4rja"||zt?.route==="Kanal";if(Q.ship.visible=!!zt&&Ut,Q.wagon.visible=!!zt&&!Ut,zt){let wt=(ae+dt-zt.sent)/16,Wt=(1-2*wt)*14;Q.wagon.position.set(Wt,H[1].visible?3.26:Math.max(H[0].visible?1.89:0,b(Wt,0)),yt?.5:-.5),Q.ship.position.set((1-2*wt)*6.45,lt+.14,yt?5:7),Q.ship.rotation.z=Math.sin(it*2)*.058}}),e.render(n,i),J.map((Q,yt)=>mt((yt?1:-1)*Q.store.position.x,Q.store.position.y+3.55,Q.store.position.z))}return{draw:Et,dispose(){n.traverse($=>{($ instanceof Ot||$ instanceof ja)&&($.geometry.dispose(),$.material.dispose(),$ instanceof Ae&&$.dispose())}),m.dispose(),r.shadow.dispose(),e.dispose()}}}var g_,Qp=Nt(()=>{"use strict";Ee();cr();tr();ts();Wo();jp();Zp();g_=[0,1.52,2.52]});var tm,em=Nt(()=>{"use strict";tm=`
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
`});var __={};function sr(s){try{return localStorage.getItem("coast.1."+s)}catch{return null}}function oo(s,t){try{return localStorage.setItem("coast.1."+s,t),!0}catch{return!1}}function bu(s){if(Mu.has(s))return Mu.get(s);try{let t=JSON.parse(sr("chapter"+s)??"null");if(t&&t.chapter===s-1&&t.saved.length===2&&t.trust.length===2&&t.trust.every(Number.isFinite)&&typeof t.route=="string"&&yn[t.folk])return t}catch{}}function Ti(s,t=0,e=.52){if(!lo||la)return;let n=lo,i=n.currentTime,r=n.createOscillator(),a=n.createGain(),o=n.createStereoPanner();r.frequency.value=s,o.pan.value=t,a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.09,i+.013),a.gain.exponentialRampToValueAtTime(1e-4,i+e),r.connect(a).connect(o).connect(n.destination),r.start(),r.stop(i+e)}function om(){return'<div class="row"><button id="quality"></button><button id="calm"></button><button id="mute"></button></div>'}function lm(){function s(){kt("quality").textContent="Grafik \xB7 "+["L\xE5g","Medel","H\xF6g"][ao],kt("calm").textContent=ro?"Lugn r\xF6relse":"Full r\xF6relse",kt("mute").textContent=la?"Ljud av":"Ljud p\xE5"}kt("quality").onclick=()=>{ao=(ao+1)%3,oo("quality",String(ao)),s()},kt("calm").onclick=()=>{ro=!ro,oo("calm",String(+ro)),s()},kt("mute").onclick=()=>{la=!la,oo("mute",String(+la)),s(),Ti(650)},s()}function v_(){Yl?.dispose();try{Yl=Jp(x_,rt)}catch(s){Yl=void 0,console.error(s),kt("caption").textContent="3D saknas. \xD6ppna spelet i en webbl\xE4sare med WebGL."}}function ir(){ns=!1,jn=!1,Ai=ua=!1,nr=0,kt("shade").hidden=!1,kt("playing").hidden=!0,kt("caption").hidden=!1,kt("sheet").classList.remove("report");let s=er==="weekly",t=er==="solo";t||(Yn=0);let e=t?bu(Yn):void 0;e&&(yu=e.folk),rt=Hc(er,Yn,yu,e);let n=rt.towns[0].folk;kt("sheet").innerHTML=`
    <div class="row split"><span class="kicker">Skiftet \xB7 Kustlandet</span><button id="classic">\u2190 Grundspelet</button></div>
    <h1>${s?"Veckans kust":Bo[Yn]}</h1>
    <p>${["Om sex minuter hamnar v\xE4gen mellan byarna under vatten. Bygg en kaj i Salthamn eller samla virke till en vall.","En generation senare kr\xE4ver saltjorden mer mat. R\xE4dda b\xE5da lagren.","Barnbarnen tar \xF6ver. En andra flod vid 9:00 bryter igenom vallen."][Yn]}</p>
    <div class="modes">${Object.entries(im).map(([i,r])=>'<button data-mode="'+i+'" class="'+(i===er?"on":"")+'">'+r+"</button>").join("")}</div>
    ${t?`<select id="chapter" aria-label="Kapitel">${Bo.map((i,r)=>"<option "+(Yn===r?"selected ":"")+(r&&!bu(r)?"disabled":"")+' value="'+r+'">'+(r+1)+" \xB7 "+i+(r&&!bu(r)?" \xB7 l\xE5st":"")+"</option>").join("")}</select>`:""}
    <div><div class="row split"><select aria-label="Folk" id="people" ${s||e?"disabled":""}>${yn.map((i,r)=>"<option "+(r===n?"selected":"")+">"+i.name+"</option>").join("")}</select><small>${Ad[n]}</small></div></div>
    <div class="rule"><b class="alert">Flod ${es(rt.tideAt)}${s||Yn===2?" och 9:00":""} \xB7 10 min</b>
    <p>${er==="duel"?"Flest po\xE4ng vinner. Bybor, mat, f\xF6rtroende och handel r\xE4knas. B\xE5da spelar samma folk.":er==="coop"?"R\xE4dda b\xE5da byarna tillsammans p\xE5 samma dator.":"Du styr Salthamn. Datorn styr H\xF6jden."}</p>
    <small>${t||s?"V\xE4lj vad byn ska samla och bygg sedan ett skydd.":"Spelare 1 anv\xE4nder v\xE4nster panel och 1\u20139, 0, Q, W. Spelare 2 anv\xE4nder h\xF6ger panel och musen."}
    ${e?"Senast via "+rm(e.route.toLowerCase())+". R\xE4ddade lager ger 30 extra mat. F\xF6rtroendet f\xF6ljer med.":""}
    ${s?"Kust #"+rt.week+" \xB7 Lokalt rekord "+Eu()+" po\xE4ng. Skydda b\xE5da lagren.":""}</small></div>
    <button id="start" class="primary">B\xF6rja spela &nbsp; \u2192</button>${om()}`,kt("classic").onclick=()=>{location.search=""},document.querySelectorAll("[data-mode]").forEach(i=>i.onclick=()=>{er=i.dataset.mode,ir()}),t&&(kt("chapter").onchange=i=>{Yn=Number(i.target.value),ir()}),kt("people").onchange=i=>{yu=i.target.selectedIndex,ir()},kt("start").onclick=()=>{co=!1,ca=[],ha=[],hm()},lm(),v_()}function ho(s){return s===1&&(rt.mode==="solo"||rt.mode==="weekly")}function hm(){try{!lo&&window.AudioContext&&(lo=new AudioContext)}catch{la=!0}lo?.resume().catch(()=>{}),ns=!0,jn=!1,Ai=ua=!1,nr=0,fo=1,wu=performance.now(),Es=0,kt("playing").hidden=!1,kt("shade").hidden=kt("caption").hidden=!0,kt("title").textContent=(rt.mode==="solo"?Bo[rt.chapter]:im[rt.mode])+(co?" \xB7 \xD6vning":""),rt.sec||Sn(rt,"V\xE4gen \xE4r \xF6ppen"),kt("docks").innerHTML=vi.map((s,t)=>`<section class="glass dock">
    <div class="row split"><h3>${s} <small>${ho(t)?"Dator":t?"2 \xB7 Mus":"1 \xB7 Tangenter"}</small></h3><span class="stats" id="stat${t}"></span></div>
    <div class="status" id="state${t}"></div><small id="deal${t}"></small>
    ${ho(t)?'<div class="rule" id="plan"></div><small id="goalText"></small>':'<div class="commands">'+Fs.map((e,n)=>'<button id="c'+t+"a"+n+'">'+e+"<small></small></button>").join("")+"</div>"}
  </section>`).join(""),rt.towns.forEach((s,t)=>{ho(t)||Fs.forEach((e,n)=>{let i=kt("c"+t+"a"+n);i.onclick=()=>um(t,n),i.onpointerenter=()=>Su(i.title,3200),i.onpointerleave=()=>{Es=0,jl()}})}),Ri(),Ti(554)}function um(s,t){if(!ns||rt.end||!kt("shade").hidden||ho(s))return;let e=Vo(rt,s,t);if(!Ns(rt,s,t)){Su(e),Ti(135,0,.24);return}Su(vi[s]+" \xB7 "+Fs[t]+" \xB7 "+sm[t]),Ti(430+18*t,s?.7:-.7,.32),Ri()}function Su(s,t=2600){am=s,Es=performance.now()+t,jl()}function Tu(){return rt.mode==="duel"?"H\xF6gst po\xE4ng vid matchens slut vinner.":"Minst 20 inv\xE5nare och mat i varje by. H\xE5ll leden \xF6ppen vid slutet. H\xF6gst 100 s avbrott och "+Go(rt)+" f\xF6rlorade lager. Minst 4 leveranser efter floden."}function jl(){let s=zs(rt),t=rt.log[rt.log.length-1],e=!kn(rt),n=jn?"Paus \xB7 du kan fortfarande ge order":e?"Leden bruten! Bygg kajer, kanal eller h\xF6gbro.":uo||(t&&rt.sec-t.at<8&&rt.sec>8?t.text:rt.sec<90?"Bygg en kaj eller v\xE4lj Virke f\xF6r en vall. H\xE5ll mellanslag f\xF6r vattenlinjen.":rt.sec<rt.tideAt&&rt.mode!=="duel"&&rt.towns[0].promise<2?"Fyr\xF6n erbjuder hj\xE4lp \xB7 ge ett l\xF6fte och leverera f\xF6re floden.":rt.mode==="duel"?"Po\xE4ng \xB7 "+Zn(rt,0)+" mot "+Zn(rt,1):rt.sec<rt.tideAt?"Skydda lagret med vall, p\xE5lhus eller flytt. H\xE5ll leden \xF6ppen efter floden.":"Efter floden \xB7 "+rt.rescued+"/4 leveranser \xB7 "+rt.broken+"/100 s avbrott \xB7 "+rt.lostStores+"/"+Go(rt)+" lager f\xF6rlorade");kt("hintline").textContent=performance.now()<Es?am:n,kt("hintline").style.top=kt("top").getBoundingClientRect().bottom+7+"px"}function Ri(){let s=zs(rt),t=Rd(rt),e=vi.filter((n,i)=>t.shortages[i]);uo=s&&s-rt.sec<=60?"Flod om "+(s-rt.sec)+" s \xB7 "+(t.route?"Prognos \xB7 "+t.route:"Leden bryts"):"",e.length&&(uo+=(uo?" \xB7 ":"")+"Matbrist inom 1 min i "+e.join(" och ")),kt("clock").textContent=es(rt.sec)+" / 10:00"+(jn?" \xB7 Paus":""),kt("sea").textContent=s?(s===540?"Stormflod":"Flod")+" om "+es(s-rt.sec):"H\xF6gvatten",kt("traffic").textContent=(kn(rt)||"Avbrott")+" \xB7 "+(rt.freight.length?rt.freight.length+" p\xE5 v\xE4g":rt.nextShipment+16<=Pa?"avg\xE5ng "+es(rt.nextShipment):"sista turen"),kt("speed").textContent=fo+"\xD7",kt("pause").textContent=jn?"Forts\xE4tt":"Pausa",kt("forecast").disabled=!s,kt("forecast").classList.toggle("on",ua||Ai),kt("forecast").title="H\xE5ll mellanslag f\xF6r att se var n\xE4sta flod n\xE5r",rt.towns.forEach((n,i)=>{let r=ka(rt,i),a=n.promise;if(kt("stat"+i).textContent=n.people+" bybor \xB7 "+n.food+" mat \xB7 "+n.wood+" virke",kt("state"+i).textContent=yn[n.folk].name+" \xB7 "+(n.work>=0?bi[n.work].title+" klar om "+(n.ready-rt.sec)+" s":"Samlar \xB7 "+Fs[n.focus])+" \xB7 "+(n.lost?"Lager f\xF6rlorat":br(n)?"Lager s\xE4kert":"Lager hotat"),kt("deal"+i).textContent=rt.mode==="duel"?"Po\xE4ng "+Zn(rt,i):"F\xF6rtroende "+n.trust+" \xB7 "+(a===2?"Avtal uppfyllt":a===3?"Brutet l\xF6fte":rt.sec<90?"Grannen h\xF6r av sig 1:30":rt.sec>=rt.tideAt?"Avtal st\xE4ngt":r.name+" \xB7 "+(a?"Lovat ":"")+r.amount+" "+r.resource+" mot "+r.reward),ho(i)){kt("plan").textContent="H\xF6jden \xB7 "+(n.done[0]?"Kaj klar":"Bygger kaj f\xF6rst")+" \xB7 "+n.deliveries+" leveranser mottagna",kt("goalText").textContent=Tu();return}Fs.forEach((o,l)=>{let c=kt("c"+i+"a"+l),h=l-3,u=Vo(rt,i,l),d=i?"":cm[l].toUpperCase()+" \xB7 ";c.className=l===n.focus?"on":n.done[h]?"done":!u&&l>=10?"offer":"",c.setAttribute("aria-disabled",String(!!u)),c.title=sm[l]+(bi[h]?" "+Ia(n,h)+" s.":"")+(u?" "+u+".":""),c.querySelector("small").textContent=d+(l<3?["+10","+8","\xD72"][l]:bi[h]?n.done[h]?"\u2713 klar":n.work===h?n.ready-rt.sec+" s":Ho(n,h)+" virke":a===2?"\u2713":l===10?"Avtal":r.amount+" "+r.resource)})}),jl()}function Au(){jn=!jn,Es=0,Ri()}function dm(){jn=!0,Ai=!1,Ri(),kt("shade").hidden=!1,kt("sheet").innerHTML=`<h2>Paus</h2><p>${Tu()}</p><p>Byarna skickar mat var tjugonde sekund om det finns minst 18 mat kvar. Matbrist kostar tv\xE5 bybor per sk\xF6rd.</p>
  <small>1\u20139, 0, Q, W styr Salthamn. Musen styr valfri spelarby. P pausar. H\xE5ll mellanslag f\xF6r prognos. Zooma med hjulet och dra kartan. Dubbelklick \xE5terst\xE4ller kameran.</small>
  ${om()}<button id="resume" class="primary">Forts\xE4tt</button><button id="exit">Avsluta till kustmenyn</button>`,kt("resume").onclick=()=>{kt("shade").hidden=!0,Au()},kt("exit").onclick=()=>{confirm("Avsluta den p\xE5g\xE5ende matchen?")&&ir()},lm()}function Eu(){return Number(sr("best"+rt.week))||0}function _u(s,t){let e=t.tide?46:32,n=kn(t);return`<figure><svg viewBox="0 0 160 60" aria-label="${s}"><rect width="160" height="60" fill="#69945f"/>
  <rect x="${80-e}" width="${2*e}" height="60" fill="#238b98"/>
  <path d="M25 31H135" stroke="${n?"#fadd9b":"#9ed0d2"}" stroke-width="${n?5:1}" stroke-dasharray="${!n||n==="F\xE4rja"||n==="Kanal"?"7 3":"none"}"/>
  ${t.towns.map((i,r)=>'<circle cx="'+(r?135:25)+'" cy="31" r="10" fill="'+(i.lost?"#994325":"#ffeba0")+'"/>').join("")}</svg>
  <small>${s} \xB7 ${n||"Avbrott"}</small></figure>`}function b_(){ns=!1,jn=!0,kt("playing").hidden=!0;let s=rt.winner===0&&rt.mode!=="duel",t=s&&rt.mode==="solo"&&Yn<2,e=Zn(rt,0)+Zn(rt,1)-rt.broken*2,n="";s&&rt.mode==="weekly"&&!co&&(e>Eu()&&!oo("best"+rt.week,String(e))?n="Rekordet kunde inte sparas.":n="Veckans kust \xB7 "+e+" po\xE4ng \xB7 lokalt rekord "+Eu()),t&&Mu.set(Yn+1,Vc(rt)),t&&!oo("chapter"+(Yn+1),JSON.stringify(Vc(rt)))&&(n="Kunde inte spara kapitlet lokalt."),Ti(s?880:147,0,1.8),kt("shade").hidden=!1,kt("sheet").classList.add("report"),kt("sheet").innerHTML=`<span class="kicker">Kustkr\xF6nika \xB7 ${es(rt.sec)} ${co?"\xB7 \xD6vning":""}</span>
    <h1>${rt.end}</h1>
    <p>${rt.towns.map((i,r)=>vi[r]+" \xB7 "+i.people+" bybor \xB7 "+i.food+" mat \xB7 "+Zn(rt,r)+" po\xE4ng").join("<br>")}</p>
    <div class="maprow">${ca.map((i,r)=>_u(es(i.sec),i)+(ha[r]?_u(es(ha[r].sec),ha[r]):"")).join("")}${_u("Slut",rt)}</div>
    <p>${rt.lostStores} f\xF6rlorade lager \xB7 ${rt.interrupted} avbrott i trafiken \xB7 ${rt.broken} s utan led \xB7 ${rt.rescued} leveranser efter floden</p>
    ${s?"":"<small>"+Tu()+"</small>"}
    <div class="log rule">${rt.log.map(i=>"<div><time>"+es(i.at)+"</time>"+rm(i.text)+" \xB7 "+i.people+" bybor</div>").join("")}</div>
    <span class="record">${n}</span>
    <div class="row">${t?'<button class="primary" id="next">N\xE4sta kapitel</button>':""}
    ${ca.map((i,r)=>'<button id="retry'+r+'">Spela fr\xE5n '+es(i.sec)+"</button>").join("")}
    <button id="home">Kustmeny</button></div>`,t&&(kt("next").onclick=()=>{Yn++,ir()}),ca.forEach((i,r)=>kt("retry"+r).onclick=()=>{rt=structuredClone(i),co=!0,ca.length=r+1,ha.length=r,kt("sheet").classList.remove("report"),hm()}),kt("home").onclick=ir}function y_(){let s=kn(rt),t=zs(rt);Gc(rt),t&&rt.sec===t-60&&(ca.push(structuredClone(rt)),Ti(732,-.56,2),Ti(1098,-.52,1.5)),t&&rt.sec===t&&ha.push(structuredClone(rt)),s&&!kn(rt)?(Ti(130,0,2),Ti(148,0,1.5)):rt.freight.length&&rt.freight[0].sent===rt.sec&&Ti(440,rt.freight[0].from?.75:-.75,.41),rt.end&&b_()}function fm(s){let t=Math.max(0,Math.min(.25,(s-wu)/1e3));if(wu=s,jn||(nm+=t),ns&&!jn&&(nr+=t*fo,nr>=1)){for(;nr>=1&&!rt.end;)nr--,y_();Ri()}Es&&s>=Es&&(Es=0,jl());let e=zs(rt),n=ns&&!!e&&(ua||Ai||e-rt.sec<=40),i=Yl?.draw(rt,nm,Math.min(nr,1),n,ao,ro,!ns&&!rt.end);rt.towns.forEach((r,a)=>{let o=kt("marker"+a);if(o.hidden=!i||!n,i&&n){let l=br(r);o.style.left=i[a][0]+"px",o.style.top=i[a][1]+"px",o.classList.toggle("danger",!l),o.textContent=r.lost?"\xD7 F\xF6rlorat":l?"\u2713 Skyddat":"! Lager i fara"}}),requestAnimationFrame(fm)}var kt,x_,es,im,sm,Mu,rm,rt,Yl,er,Yn,yu,ns,jn,ua,Ai,ro,ao,la,lo,nr,nm,fo,wu,am,Es,co,ca,ha,cm,uo,pm=Nt(()=>{"use strict";gi();Wo();Qp();em();document.title="Skiftet \xB7 Den sista f\xE4rjan";document.body.innerHTML=`<main id="coast"><style>${tm}</style>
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
</main>`;kt=s=>document.getElementById(s),x_=kt("sund"),es=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0"),im={solo:"Kampanj",coop:"Samarbete",duel:"Duell",weekly:"Veckans kust"},sm=["Sk\xF6rda 10 mat och 1 virke var tionde sekund.","Sk\xF6rda 8 virke och 1 mat var tionde sekund.","Sk\xF6rda 4 mat och 3 virke. Skicka dubbel last mot 5 extra virke.",...bi.map(s=>s.tip),"H\xE5ll l\xF6ftet f\xF6re floden f\xF6r l\xE4gre priser. Ett brutet l\xF6fte h\xF6jer priserna.","L\xE4mna varan till grannen nu. F\xF6rtroendet \xF6kar med 30."];Mu=new Map;rm=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),rt=Hc("solo"),er="solo",Yn=0,yu=0,ns=!1,jn=!1,ua=!1,Ai=!1,ro=sr("calm")===null?matchMedia("(prefers-reduced-motion: reduce)").matches:sr("calm")==="1",ao=sr("quality")===null?1:Math.min(2,Math.max(0,Number(sr("quality"))||0)),la=sr("mute")==="1",nr=0,nm=0,fo=1,wu=performance.now(),am="",Es=0,co=!1,ca=[],ha=[];cm="1234567890qw";uo="";kt("pause").onclick=Au;kt("speed").onclick=()=>{fo={1:3,3:10,10:30,30:1}[fo],Ri()};kt("forecast").onclick=()=>{ua=!ua,Ri()};kt("settings").onclick=dm;window.addEventListener("keydown",s=>{if(!ns||rt.end||s.ctrlKey||s.altKey||s.metaKey)return;if(s.key==="Escape"){s.repeat||(kt("shade").hidden?dm():kt("resume")?.click());return}if(!kt("shade").hidden)return;if(s.code==="Space"){s.preventDefault(),Ai||(Ai=!0,Ri());return}if(s.repeat)return;s.key.toLowerCase()==="p"&&Au();let t=cm.indexOf(s.key.toLowerCase());t>=0&&um(0,t)});window.addEventListener("keyup",s=>{s.code==="Space"&&Ai&&(Ai=!1,Ri())});document.addEventListener("visibilitychange",()=>{document.hidden&&ns&&!rt.end&&(jn=!0,Ai=!1,Ri())});ir();requestAnimationFrame(fm)});var $l,Ru=Nt(()=>{$l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Nn,M_,Cu,w_,Ts,da=Nt(()=>{Ee();Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M_=new $r(-1,1,1,-1,0,1),Cu=class extends le{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},w_=new Cu,Ts=class{constructor(t){this._mesh=new Ot(w_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,M_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var fa,Pu=Nt(()=>{Ee();da();fa=class extends Nn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var po,Kl,ku=Nt(()=>{da();po=class extends Nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Kl=class extends Nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Zl,mm=Nt(()=>{Ee();Ru();Pu();ku();ku();Zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Tt);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fa($l),this.copyPass.material.blending=Mi,this.clock=new ia}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(a instanceof po?n=!0:a instanceof Kl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Jl,gm=Nt(()=>{Ee();da();Jl=class extends Nn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new at}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}});var xm,vm=Nt(()=>{Ee();xm={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new at(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var pa,bm=Nt(()=>{Ee();da();Ru();vm();pa=class s extends Nn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new at(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ye(r,a,{type:an}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ye(r,a,{type:an});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ye(r,a,{type:an});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=xm;this.highPassUniforms=qn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=$l;this.copyUniforms=qn.clone(h.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Vr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new at,this.oldClearAlpha=1,this.basic=new Te,this.fsQuad=new Ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};pa.BlurDirectionX=new Tt(1,0);pa.BlurDirectionY=new Tt(0,1)});var ym,_m=Nt(()=>{ym={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Ql,Mm=Nt(()=>{Ee();da();_m();Ql=class extends Nn{constructor(){super();let t=ym;this.uniforms=qn.clone(t.uniforms),this.material=new Hl({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ou?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===to?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hu&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function S_(s,t){if(t instanceof Map)return{entriesMap:[...t]};if(ArrayBuffer.isView(t)){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n="";for(let i=0;i<e.length;i+=8192)n+=String.fromCharCode(...e.subarray(i,i+8192));return{vector:t.constructor.name,data:btoa(n)}}return t}function E_(s,t){if(t?.entriesMap)return new Map(t.entriesMap);if(t?.vector&&Object.prototype.hasOwnProperty.call(wm,t.vector)){let e=wm[t.vector];return new e(Uint8Array.from(atob(t.data),n=>n.charCodeAt(0)).buffer)}return t}function is(s,t=[]){return Object.fromEntries(Object.entries(s).filter(([e])=>e!=="sim"&&!t.includes(e)))}function Em(s){return JSON.stringify({v:mo,n:s.grid.n,hash:s.hash(),core:is(s,Sm),blocked:s.grid.blocked,water:s.grid.water,eco:is(s.eco,["events"]),combat:is(s.combat),fog:is(s.fog,["offs"]),research:is(s.research),villages:is(s.villages),skifte:is(s.skifte,["base","water","changed"]),ais:s.ais.map(t=>is(t))},S_)}function As(s,t,e=[]){for(let n of Object.keys(is(s,e))){if(!Object.prototype.hasOwnProperty.call(t,n))throw new Error("Sparfilen saknar "+n);Reflect.set(s,n,t[n])}}function Tm(s,t){let e=JSON.parse(t,E_);if(e.v!==mo||s.n!==e.n||e.blocked?.length!==s.n**2||!Number.isSafeInteger(e.core.cap)||e.core.cap<1||e.core.cap>1e6||e.core.count>e.core.cap||!Array.isArray(e.ais))throw new Error("Ogiltig sparfil");let n=new xr(s,e.core.cap);As(n,e.core,Sm),n.grid.blocked=e.blocked,n.grid.water=e.water,As(n.eco,e.eco,["events"]),As(n.combat,e.combat),As(n.fog,e.fog,["offs"]),As(n.research,e.research),As(n.villages,e.villages),As(n.skifte,e.skifte,["base","water","changed"]),n.skifte.restoreWater();for(let i of e.ais){let r=new zi(n,i.team,i.cfg);As(r,i),n.ais.push(r)}if(n.invalidateFlows(),n.hash()!==e.hash)throw new Error("Sparfilens tillst\xE5nd st\xE4mmer inte");return n}var mo,wm,Sm,Am=Nt(()=>{"use strict";Fi();Ra();mo=5,wm={Uint8Array,Int8Array,Uint16Array,Int32Array};Sm=["eco","combat","grid","fog","research","ais","skifte","villages","log","head","next","near","flows","flowOrder","stats"]});var Iu=Nt(()=>{"use strict";Fi();Dc();Ra();Hn();gi();Xe();pr();Do();Ic();Uo();Rc();Am();Wo()});var Lu,Ke,tc=Nt(()=>{"use strict";Lu=class{constructor(){this.ctx=null;this.vol=.5;this.muted=!1;this.last=new Map;this.amb=null;this.musicOn=!0;this.mood=0;this.mTimer=null;this.mStep=0;this.mGain=null}init(){if(this.ctx){this.ctx.resume();return}try{this.ctx=new AudioContext}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination),this.ambience()}set(t,e){this.vol=t,this.muted=e,this.ctx&&(this.master.gain.value=e?0:t)}ok(t,e){let n=performance.now();return n-(this.last.get(t)??-1e9)<e?!1:(this.last.set(t,n),!!this.ctx&&!this.muted)}noise(t){let e=this.ctx,n=e.createBuffer(1,Math.max(1,e.sampleRate*t|0),e.sampleRate),i=n.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=e.createBufferSource();return r.buffer=n,r}env(t,e,n,i,r){t.gain.setValueAtTime(1e-4,e),t.gain.exponentialRampToValueAtTime(r,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+i)}tone(t,e,n,i,r,a=0){let o=this.ctx,l=o.currentTime+a,c=o.createOscillator(),h=o.createGain();c.type=i,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,e),l+n),this.env(h,l,.01,n,r),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+n+.05)}burst(t,e,n,i,r="bandpass",a=0){let o=this.ctx,l=o.currentTime+a,c=this.noise(t),h=o.createBiquadFilter(),u=o.createGain();h.type=r,h.frequency.value=e,h.Q.value=n,this.env(u,l,.005,t,i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.05)}click(){this.ok("click",60)&&this.tone(900,600,.05,"square",.05)}order(){this.ok("order",90)&&this.tone(520,780,.09,"triangle",.08)}err(){this.ok("err",300)&&this.tone(200,140,.18,"sawtooth",.08)}hit(){this.ok("hit",70)&&(this.burst(.09,1800,2,.12),this.tone(160,70,.1,"sine",.1))}shot(){this.ok("shot",90)&&this.burst(.14,2600,1.2,.07,"highpass")}die(){this.ok("die",120)&&this.tone(300,90,.3,"triangle",.1)}build(){this.ok("build",400)&&(this.tone(392,392,.14,"triangle",.1),this.tone(523,523,.2,"triangle",.1,.14))}collapse(){this.ok("col",300)&&(this.burst(.7,260,.6,.35,"lowpass"),this.tone(90,40,.6,"sine",.2))}horn(){if(!(!this.ctx||this.muted))for(let t=0;t<3;t++)this.tone(110,110,.9,"sawtooth",.12,t*1.1),this.tone(165,165,.9,"sine",.1,t*1.1)}shift(){!this.ctx||this.muted||(this.burst(2.6,400,.5,.4,"lowpass"),this.tone(70,35,2.4,"sine",.3))}win(){!this.ctx||this.muted||[523,659,784,1047].forEach((t,e)=>this.tone(t,t,.5,"triangle",.12,e*.18))}lose(){!this.ctx||this.muted||[392,330,262,196].forEach((t,e)=>this.tone(t,t,.6,"sawtooth",.08,e*.28))}setMusic(t){this.musicOn=t,this.mGain&&(this.mGain.gain.value=t?.55:0)}setMood(t){this.mood=t}startMusic(){if(!this.ctx||this.mTimer!==null)return;let t=this.ctx;this.mGain=t.createGain(),this.mGain.gain.value=this.musicOn?.55:0,this.mGain.connect(this.master);let e=[0,3,5,7,10,12,7,5],n=[0,1,5,6,7,3,1,0],i=[0,-2,3,1,-5,0,-2,-5],r=(o,l,c,h,u=0)=>{let d=t.currentTime+u,p=t.createOscillator(),f=t.createGain();p.type=c,p.frequency.value=o,this.env(f,d,.35,l,h),p.connect(f),f.connect(this.mGain),p.start(d),p.stop(d+l+.5)},a=()=>{if(!this.ctx||!this.musicOn||this.muted)return;let o=this.mood,l=o===2?i:o===1?n:e,c=o===2?98:o===1?110:123.47,h=this.mStep++,u=l[(h*3+(h>>2))%l.length],d=c*Math.pow(2,(u+(o===0&&h%8===7,12))/12);r(d,o===1?1.4:2.6,o===2?"sawtooth":"triangle",o===2?.05:.08),h%4===0&&(r(c/2,7,"sine",.16),r(c*.75,7,"sine",.07,.1)),o===1&&h%2===0&&this.tone(c,c*.9,.18,"square",.03)};a(),this.mTimer=window.setInterval(a,1900)}ambience(){let t=this.ctx,e=this.noise(4);e.loop=!0;let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=500;let i=t.createGain();i.gain.value=.05,this.amb=i;let r=t.createOscillator();r.frequency.value=.12;let a=t.createGain();a.gain.value=.03,r.connect(a),a.connect(i.gain),r.start(),e.connect(n),n.connect(i),i.connect(this.master),e.start()}},Ke=new Lu});function Rm(s){ri.uHeight.value=s;let t=new ke(pi*1.6,pi*1.6,1,1);t.rotateX(-Math.PI/2);let e=new pe({uniforms:ri,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vWP; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      precision highp float;
      varying vec3 vWP;
      uniform float uSea, uTime, uWorld, uFogDen, uLight; uniform vec3 uSun, uShallow, uDeep, uFoam, uSkyH, uSkyZ, uSunCol, uFogCol;
      uniform sampler2D uHeight;
      ${oa}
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
      }`});e.toneMapped=!0;let n=new Ot(t,e);return n.position.y=0,n.renderOrder=2,n}var ri,Du=Nt(()=>{"use strict";Ee();Xe();Ms();ts();ql();ri={uTime:de.time,uSun:de.sunDir,uShallow:{value:new at(ce.waterShallow)},uDeep:{value:new at(ce.waterDeep)},uFoam:{value:new at(ce.foam)},uSkyH:{value:new at(12572904)},uSkyZ:{value:new at(4884168)},uSunCol:{value:new at(16773328)},uFogCol:{value:new at(12572904)},uFogDen:{value:.0042},uHeight:{value:null},uWorld:{value:pi},uLight:{value:1},uSea:{value:0}}});var Ci,ec,YS,T_,ma,nc,Cm=Nt(()=>{"use strict";Ee();ts();Du();ql();cr();Ci=(s,t,e,n,i,r,a,o,l,c,h,u)=>({h:s,sun:t,sunI:e,sky:n,ground:i,hemiI:r,zen:a,hor:o,fog:l,fogD:c,expo:h,cloud:u}),ec=[Ci(0,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3),Ci(5,9412568,.6,4478874,2960440,1,792115,2766168,2305357,.0052,1.25,.35),Ci(6.3,16754534,1.6,9085135,4864560,.85,4747188,16762778,15187871,.005,1.05,.45),Ci(8.5,16769976,2.9,10274031,6969925,1,4161488,13624307,12769770,.004,1.08,.5),Ci(12,16774368,3.3,11062771,7759438,1.05,3438808,13821686,13164528,.0036,1.08,.55),Ci(15.5,16769456,3.1,10470638,7495754,1,3831500,14148074,13228006,.0038,1.08,.5),Ci(18,16758122,2.5,9677264,6705212,.9,4877488,16765344,15648160,.0044,1.06,.5),Ci(19.2,16742974,1.2,7106472,4009776,.75,2768762,16751210,13142648,.005,1.02,.45),Ci(20.5,9280728,.65,4805786,3091512,1,858168,4210794,2962004,.0052,1.25,.35),Ci(24,8230616,.55,3886987,2763320,1,330268,1450303,1318200,.005,1.25,.3)],YS=new at,T_=new at,ma=(s,t,e,n)=>s.setHex(t).lerp(T_.setHex(e),n),nc=class{constructor(t){this.sun=new na(16777215,3);this.hemi=new ea(16777215,5592388,1);this.fog=new Kr(13164528,.004);this.hour=16.4;this.glow=0;this.dir=new I;this.exposure=1.05;this.uni={uZen:{value:new at},uHor:{value:new at},uSunDir:de.sunDir,uSunCol:{value:new at},uTime:de.time,uCloud:de.cloudAmount,uNight:{value:0}};t.add(this.sun,this.sun.target,this.hemi),t.fog=this.fog;let e=new $a(900,48,24),n=new pe({uniforms:this.uni,side:pn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        precision highp float;
        varying vec3 vD; uniform vec3 uZen, uHor, uSunDir, uSunCol; uniform float uTime, uCloud, uNight;
        ${oa}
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
        }`});this.sky=new Ot(e,n),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.update(this.hour)}update(t){this.hour=(t%24+24)%24;let e=this.hour,n=0;for(;n<ec.length-2&&e>ec[n+1].h;)n++;let i=ec[n],r=ec[n+1],a=(e-i.h)/(r.h-i.h),o,l;if(e>=5.5&&e<=19.5){let f=(e-5.5)/14;o=4+Math.sin(f*Math.PI)*56,l=Rn(-100,100,f)}else{let x=((e<5.5?e+24:e)-19.5)/10;o=18+Math.sin(x*Math.PI)*40,l=Rn(80,-80,x)}let c=tn.degToRad(o),h=tn.degToRad(l);this.dir.set(Math.sin(h)*Math.cos(c)*.8-.25,Math.sin(c),-Math.cos(h)*Math.cos(c)*.8+.55).normalize(),de.sunDir.value.copy(this.dir);let u=e>5.6&&e<19.8;ma(this.sun.color,i.sun,r.sun,a),this.sun.intensity=Rn(i.sunI,r.sunI,a),ma(this.hemi.color,i.sky,r.sky,a),ma(this.hemi.groundColor,i.ground,r.ground,a),this.hemi.intensity=Rn(i.hemiI,r.hemiI,a)*.95,ma(this.uni.uZen.value,i.zen,r.zen,a),ma(this.uni.uHor.value,i.hor,r.hor,a),ma(this.fog.color,i.fog,r.fog,a),this.fog.density=Rn(i.fogD,r.fogD,a),this.uni.uSunCol.value.copy(this.sun.color),this.exposure=Rn(i.expo,r.expo,a),de.cloudAmount.value=Rn(i.cloud,r.cloud,a);let d=u?0:1,p=e<12?1-tn.smoothstep(e,5.6,7.4):tn.smoothstep(e,18.2,20.2);this.glow=Math.max(d,p),this.uni.uNight.value=this.glow,ri.uSkyH.value.copy(this.uni.uHor.value),ri.uSkyZ.value.copy(this.uni.uZen.value),ri.uSunCol.value.copy(this.sun.color),ri.uFogCol.value.copy(this.fog.color),ri.uFogDen.value=this.fog.density,ri.uLight.value=tn.clamp(.35+this.sun.intensity*.28,.35,1.15)}follow(t,e){let n=t.clone();e>0&&(n.x=Math.round(n.x/e)*e,n.z=Math.round(n.z/e)*e),this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(this.dir,160),this.sun.target.updateMatrixWorld(),this.sky.position.copy(t)}}});function A_(){let s=new jt;s.add(tt(.12,.2,.9,6),R(),5913894,{grad:[0,.9,.6,1]});let n=ce.treeCypress[0];return[[.8,.95,.62],[1.9,1.05,.5],[3,.9,.38],[3.9,.7,.26]].forEach(([r,a,o],l)=>s.add(Gt(1,1),R(0,r+.3,0,o,a*.95+.4,o),n,{grad:[r-a,r+a,.55,1.15],jitter:.18,shade:1-l*.02})),s.add(fe(.2,.9,6),R(0,4.2,0),n,{grad:[4.2,5.1,.9,1.2]}),s.build()}function R_(){let s=new jt,t=7231032;return s.add(tt(.2,.3,1.2,6),R(0,0,0,1,1,1,.1,0,.12),t,{grad:[0,1.2,.55,1]}),s.add(tt(.12,.2,1.4,6),R(.05,.6,0,1,1,1,-.4,0,-.5),t,{grad:[0,1.4,.7,1]}),s.add(tt(.1,.17,1.1,5),R(-.05,.7,0,1,1,1,.5,.5,.45),t,{grad:[0,1.1,.7,1]}),[[0,2.1,0,1.25,.8],[.9,1.9,.3,.9,.62],[-.8,2,-.2,.95,.65],[.1,2.7,.2,.8,.55],[-.2,1.7,.8,.75,.52]].forEach(([n,i,r,a,o])=>s.add(Gt(1,1),R(n,i,r,a,a*o,a),16777215,{grad:[i-a*o,i+a*o,.62,1.2],jitter:.22})),s.build()}function C_(){let s=new jt,t=6965806;return s.add(tt(.18,.3,3.6,7),R(0,0,0,1,1,1,.05,0,-.06),t,{grad:[0,3.6,.55,1]}),s.add(tt(.1,.15,1.3,5),R(0,2.9,0,1,1,1,0,0,.6),t,{grad:[2.9,4.2,.8,1]}),[[0,4.1,0,1.9],[1.6,3.8,.4,1.3],[-1.5,3.9,-.4,1.4],[.3,4.6,.3,1.2],[-.2,3.7,1.5,1.2]].forEach(([n,i,r,a])=>s.add(Gt(1,1),R(n,i,r,a,a*.42,a),16777215,{grad:[i-a*.4,i+a*.4,.58,1.18],jitter:.25})),s.build()}function P_(){let s=new jt;return[[0,.35,0,.7],[.5,.28,.2,.5],[-.45,.3,-.1,.55],[.1,.5,-.4,.45]].forEach(([t,e,n,i])=>s.add(Gt(1,1),R(t,e,n,i,i*.72,i),16777215,{grad:[e-i*.7,e+i*.7,.6,1.15],jitter:.16})),s.build()}function k_(s){let t=new jt,e=Ni(s),n=Gt(1,1);return t.add(n,R(0,.2,0,1+e()*.4,.62+e()*.3,.9+e()*.4,e()*.5,e()*6,e()*.5),16777215,{grad:[-.6,.8,.6,1.15],jitter:.5}),t.build()}function I_(){let s=new jt;for(let n=0;n<3;n++){let i=n/3*Math.PI,r=new le,a=.09,o=1,l=new Float32Array([-a,0,0,a,0,0,-a*.45,o*.55,0,a*.45,o*.55,0,0,o,0]);r.setAttribute("position",new ve(l,3)),r.setIndex([0,1,2,1,3,2,2,3,4,0,2,1,1,2,3,2,4,3]),s.add(r,R(0,0,0,1,1,1,0,i,0),16777215,{grad:[0,1,.7,1.3]})}let t=s.build(),e=t.attributes.normal;for(let n=0;n<e.count;n++)e.setXYZ(n,0,1,0);return t}function km(s,t,e,n,i={}){let r=new _e({vertexColors:!0,roughness:i.roughness??.92,metalness:0});n>0&&Ei(r,e,n);let a=new Ae(s,r,t);return a.castShadow=i.cast??!0,a.receiveShadow=!0,n>0&&a.castShadow&&(a.customDepthMaterial=Vp(e,n)),a.frustumCulled=!1,a}function Im(s,t){let e=new Xn;e.name="props";let n=new ue,i=new at,r=fr(),{cyp:a,oli:o,pin:l,bus:c,rocks:h}=r,u=[...r.ao],d=(M,k,F,z,O,B=0)=>{let X=km(M,k.length,z,O);return k.forEach((st,Y)=>{let et=At(st.x,st.z)+B-.05;n.position.set(st.x,et,st.z),n.rotation.set(0,st.rot,0),n.scale.set(st.s*(.9+st.tint*.2),st.s*(.9+(1-st.tint)*.25),st.s*(.9+st.tint*.2)),n.updateMatrix(),X.setMatrixAt(Y,n.matrix),i.setHex(Pm(F)).multiplyScalar(.86+st.tint*.3),X.setColorAt(Y,i),L_.push({x:st.x,z:st.z,r:1.2*st.s})}),X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),e.add(X),X},p=d(A_(),a,[16777215],5.3,.22),f=d(R_(),o,ce.treeOlive,3.6,.16),x=d(C_(),l,ce.treePine,6.2,.2),m=d(P_(),c,[7310651,8231498,9080650,10197586,5798458],1,.07),g={cyp:p,oli:f,pin:x,bus:m},b=new Yt().makeScale(0,0,0),v=(M,k)=>{let F=g[M];F&&(F.setMatrixAt(k,b),F.instanceMatrix.needsUpdate=!0)},y=[ce.rock,ce.rockDark,11708820,9077880];for(let M=0;M<3;M++){let k=h.filter((z,O)=>O%3===M),F=km(k_(11+M*7),k.length,1,0,{roughness:.96});k.forEach((z,O)=>{n.position.set(z.x,At(z.x,z.z)-z.s*.12,z.z),n.rotation.set(En(-.1,.1),z.rot,En(-.1,.1)),n.scale.set(z.s,z.s*En(.7,1.1),z.s*En(.85,1.2)),n.updateMatrix(),F.setMatrixAt(O,n.matrix),i.setHex(Pm(y)).multiplyScalar(En(.85,1.12)),F.setColorAt(O,i)}),F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),e.add(F)}let T=I_(),S=new _e({vertexColors:!0,roughness:1});Ei(S,1,.5);let A=new Ae(T,S,t);A.receiveShadow=!1,A.castShadow=!1,A.frustumCulled=!1;let D=0;for(let M=0;M<t*5&&D<t;M++){let k=En(-72,72),F=En(-72,72),z=At(k,F);if(z<1.05||ur(k,F,0)||Cn(k,F,0)||Bn(k,F)>.7||as(k,F)>.3&&ic()<.9)continue;let O=vn.fbm(k*.09+2,F*.09-5,2)*.5+.5;if(ic()>O*1.3)continue;let B=En(.32,.7)*(.7+O*.6);n.position.set(k,z-.02,F),n.rotation.set(0,En(0,6.28),0),n.scale.set(B*1.3,B,B*1.3),n.updateMatrix(),A.setMatrixAt(D,n.matrix);let X=oe(.42,.72,vn.fbm(k*.045+30,F*.045-10,3)*.5+.5);i.setHex(ce.grassLush).lerp(new at(ce.grassDry),X).multiplyScalar(En(.85,1.25)),A.setColorAt(D,i),D++}A.count=D,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),e.add(A);let _=new jt;_.add(new _s(.07,0),R(0,.28,0),16777215,{grad:[.2,.36,.9,1.1]}),_.add(tt(.012,.012,.28,3),R(),5799994);let E=new _e({vertexColors:!0,roughness:.7});Ei(E,.36,.5);let N=1800,H=new Ae(_.build(),E,N);H.frustumCulled=!1;let J=[15979322,16249832,11561680,15231578,15769648],L=0;for(let M=0;M<N*6&&L<N;M++){let k=En(-cn,cn),F=En(-cn,cn),z=At(k,F);if(z<1.2||z>7||ur(k,F,0)||Cn(k,F)||as(k,F)>.2||Bn(k,F)>.6)continue;let O=vn.fbm(k*.15+5,F*.15-8,2);if(O<.12)continue;n.position.set(k,z-.02,F),n.rotation.set(0,En(0,6),0);let B=En(.8,1.5);n.scale.set(B,B,B),n.updateMatrix(),H.setMatrixAt(L,n.matrix),i.setHex(J[Math.floor(O*40)%J.length]),H.setColorAt(L,i),L++}return H.count=L,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),e.add(H),s.add(e),{group:e,ao:u,treeCount:a.length+o.length+l.length,hide:v}}function Lm(s){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,0.95)"),n.addColorStop(.45,"rgba(0,0,0,0.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Bl(t),r=new ke(2,2);r.rotateX(-Math.PI/2);let a=new Te({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:1709064,opacity:.55,fog:!0}),o=new Ae(r,a,s.length),l=new ue;return s.forEach((c,h)=>{l.position.set(c.x,At(c.x,c.z)+.05,c.z),l.scale.set(c.r,1,c.r),l.updateMatrix(),o.setMatrixAt(h,l.matrix)}),o.renderOrder=1,o.frustumCulled=!1,o}var ic,En,Pm,L_,Dm=Nt(()=>{"use strict";Ee();tr();Xe();pr();Ms();ic=Ni(77),En=(s,t)=>s+(t-s)*ic(),Pm=s=>s[Math.floor(ic()*s.length)];L_=[]});function Nm(s,t){Uu.A.setHex(s),Uu.B.setHex(t)}function ai(s){let t=new _e({vertexColors:!0,roughness:.88,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uTime=de.time,e.uniforms.uTeam={value:Uu[s]},e.uniforms.uNight=Fu.uNight,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute float aTeam; attribute float aGlow; attribute float aWave; varying float vTeam; varying float vGlow; uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vTeam = aTeam; vGlow = aGlow;
        if (aWave > 0.0) {
          float ph = uTime*5.2 + position.x*2.3 + position.y*1.4;
          transformed.z += (sin(ph) + 0.5*sin(ph*2.1 + 1.3)) * 0.075 * aWave;
          transformed.y += sin(ph*1.3) * 0.02 * aWave;
        }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying float vGlow; uniform vec3 uTeam; uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (0.35 + 0.9*vColor.r) , vTeam);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0,0.62,0.22) * vGlow * (0.15 + uNight*2.4);`)},t.customProgramCacheKey=()=>"bld"+s,t}function Rs(s,t,e,n,i,r,a=0){s.add(nt(i+.3,r+.18,.16),R(t,e,n,1,1,1,0,a,0),vt.timberDark),s.add(nt(i,r,.2),R(t,e,n+.005,1,1,1,0,a,0),1774092,{grad:[0,r,.7,1]})}function Pi(s,t,e,n,i,r,a=0){s.add(nt(i+.14,r+.14,.1),R(t,e-.07,n,1,1,1,0,a,0),vt.timberDark),s.add(nt(i,r,.14),R(t,e,n+.01,1,1,1,0,a,0),14263882,rc)}function rr(s,t,e,n,i,r=0,a=.5){for(let o=0;o<i;o++){let l=-t/2+(o+.5)*(t/i);s.add(tt(.09,.09,a,6),R(Math.cos(r)*l+Math.sin(r)*n,e,-Math.sin(r)*l+Math.cos(r)*n,1,1,1,Math.PI/2,r,0),vt.timber,{grad:[0,a,.6,1]})}}function Nu(s,t,e,n,i,r=.35){s.add(nt(t+.3,r,.28),R(0,n,e/2+.07),i,{grad:[0,r,.8,1.1]}),s.add(nt(t+.3,r,.28),R(0,n,-e/2-.07),i,{grad:[0,r,.8,1.1]}),s.add(nt(.28,r,e),R(t/2+.07,n,0),i,{grad:[0,r,.8,1.1]}),s.add(nt(.28,r,e),R(-t/2-.07,n,0),i,{grad:[0,r,.8,1.1]})}function Um(s,t,e,n,i){s.add(nt(.9*i,.25*i,.4*i),R(t,e,n),vt.stone,{grad:[0,.25*i,.8,1.1]}),s.add(fe(.16*i,1*i,6),R(t-.32*i,e+.22*i,n,1,1,1,0,0,.35),vt.stone,{grad:[0,1*i,.85,1.2]}),s.add(fe(.16*i,1*i,6),R(t+.32*i,e+.22*i,n,1,1,1,0,0,-.35),vt.stone,{grad:[0,1*i,.85,1.2]})}function N_(s,t,e,n,i){s.add(tt(.34,.34,.2,8),R(t,e,n),2761760,{grad:[0,.2,.8,1]}),s.add(tt(.42,.28,i,10),R(t,e+.2,n),12075050,{grad:[0,i,.7,1.15]}),s.add(tt(.5,.42,.28,10),R(t,e+.2+i,n),1906708,{grad:[0,.28,.8,1.1]}),s.add(nt(1.1,.22,1.1),R(t,e+.48+i,n),vt.stone,{grad:[0,.22,.85,1.1]})}function go(s,t,e,n,i,r,a=0){s.add(tt(.07,.09,i,6),R(t,e,n,1,1,1,0,a,0),vt.timberDark,{grad:[0,i,.6,1]}),s.add(Gt(.16,0),R(t,e+i+.1,n),vt.bronze);let o=new ke(r,r*.62,8,4);o.translate(r/2+.05,0,0);let l=o;s.add(l,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(h-.05)/r))})});let c=o.clone();c.rotateY(Math.PI),s.add(c,R(t,e+i-r*.4,n,1,1,1,0,a,0),16777215,{extraFn:h=>({aTeam:1,aWave:Math.min(1,Math.max(0,(-h-.05)/r))})})}function ac(s,t,e,n,i,r,a,o,l=9,c=0){let h=u=>a*(1-Math.abs(u)/(r/2));for(let u of[1,-1])for(let d=0;d<l;d++){let p=u*(r/2)*(1-d/l),f=u*(r/2)*(1-(d+1)/l),x=h(p),m=h(f),g=new le,b=u>0?[-i/2,x,p,i/2,x,p,i/2,m,f,-i/2,x,p,i/2,m,f,-i/2,m,f]:[-i/2,x,p,i/2,m,f,i/2,x,p,-i/2,x,p,-i/2,m,f,i/2,m,f];g.setAttribute("position",new Zt(b,3)),s.add(g,R(t,e,n,1,1,1,0,c,0),o,{shade:.8+.2*(d*7%3)/2+d%2*.06,grad:[0,a,.86,1.12]})}for(let u of[-1,1]){let d=new le,p=u>0?[i/2,0,-r/2,i/2,0,r/2,i/2,a,0]:[-i/2,0,r/2,-i/2,0,-r/2,-i/2,a,0];d.setAttribute("position",new Zt(p,3)),s.add(d,R(t,e,n,1,1,1,0,c,0),o,{shade:.7})}}function F_(s){let t=new jt,e=vt.wall;t.add(nt(13,.7,10),R(0,-.5,0),vt.stone,{grad:[-.5,.2,.7,1.05]}),t.add(nt(12,.4,9),R(0,.2,0),vt.stone,{grad:[.2,.6,.85,1.1]}),t.add(nt(5.2,.2,1.1),R(0,0,5.4),vt.stone,{grad:[0,.2,.8,1]}),t.add(nt(5,.2,.8),R(0,.2,4.95),vt.stone,{grad:[0,.2,.9,1.1]}),t.add(nt(8.4,.5,6.2),R(0,.6,-.4),9075300,{grad:[.6,1.1,.7,1]}),t.add(nt(8,3,5.8),R(0,1,-.4),e,{grad:[1,4,.78,1.12]}),t.add(nt(8.1,.45,5.9),R(0,3.15,-.4),8947848,{...ss}),rr(t,8,3.55,2.55,14,0,.7),rr(t,8,3.55,-3.35,14,0,.7),t.add(nt(8.6,.25,6.4),R(0,4,-.4),vt.timber,{grad:[4,4.25,.7,1]}),Nu(t,8.4,6.2,4.25,e,.5),t.add(nt(4.6,2.1,3.8),R(.3,4.25,-1.2),e,{grad:[4.25,6.35,.8,1.1]}),t.add(nt(4.7,.3,3.9),R(.3,6.35,-1.2,1,1,1),vt.timber,{grad:[6.35,6.65,.7,1]});let n=5.4,i=4.7,r=1.5,a=.3,o=-1.2,l=6.5;ac(t,a,l,o,n,i,r,vt.roofClay,8),t.add(tt(.12,.12,n+.8,6),R(a+(n+.8)/2,l+r,o,1,1,1,0,0,Math.PI/2),vt.timber),Um(t,a-2.7,l+r-.1,o,1.1),Um(t,a+2.7,l+r-.1,o,1.1),t.add(tt(.45,.55,.8,8),R(2.4,4.25,1.6),10514500,{grad:[0,.8,.75,1.1]}),t.add(nt(7.4,.2,2.6),R(0,.6,3.25),vt.stone,{grad:[.6,.8,.9,1.1]});for(let c of[-3.2,-1.1,1.1,3.2])N_(t,c,.8,3.7,2.35);t.add(nt(7.6,.35,2.4),R(0,4.1,3.2),vt.timber,{grad:[4.1,4.45,.7,1]}),t.add(nt(7.7,.5,.3),R(0,4.4,4.45),8947848,{...ss}),t.add(nt(7.6,.18,2.5),R(0,4.45,3.2),vt.roofClay,{grad:[4.45,4.65,.8,1.1]}),Rs(t,0,1,2.5,2.2,2.4);for(let c of[-3,-1.7,1.7,3])Pi(t,c,2.3,2.52,.55,.8);for(let c of[-1,.3,1.6])Pi(t,c,5,.7,.5,.75);for(let c of[-1,1])t.add(nt(3.2,2.3,4.4),R(c*5.6,.6,-.8),e,{grad:[.6,2.9,.78,1.1]}),t.add(nt(3.4,.22,4.6),R(c*5.6,2.9,-.8),vt.timber,{grad:[2.9,3.12,.7,1]}),Nu(t,3.2,4.4,3.12,e,.38),rr(t,3.2,2.7,1.45,5,0,.5),Pi(t,c*5.6,1.6,1.42,.5,.7);go(t,-5.9,.5,4.6,6.2,2.2),go(t,5.9,.5,4.6,6.2,2.2);for(let c of[-3.2,3.2])t.add(tt(.22,.36,.7,8),R(c,.2,5.9),vt.bronze,{grad:[0,.7,.7,1.2]}),t.add(Gt(.2,0),R(c,1,5.9),16747050,{...rc});return t.build()}function xo(s,t){let e=new jt,n=c=>{let h=Math.sin(s*91.7+c*17.3)*43758.5;return h-Math.floor(h)},i=3+n(1)*.8,r=2.8+n(2)*.8,a=2.1+n(3)*.7,o=U_(n(4)),l=(s-1)%5;if(e.add(nt(i+.3,.55,r+.3),R(0,-.15,0),10127986,{grad:[-.15,.4,.7,1]}),l===2){let c=Math.max(i,r)*.5+.1;e.add(tt(c,c+.08,a+.3,12),R(0,.3,0),o,{grad:[.3,a,.8,1.1]}),e.add(fe(c+.55,2.1,12),R(0,.3+a,0),13214810,{grad:[a,a+2.2,.8,1.2],jitter:.05}),e.add(tt(.1,.1,.5,5),R(0,.3+a+2,0),vt.timberDark),Rs(e,0,.3,c+.02,.85,1.55),Pi(e,c*.7,1.4,c*.7,.45,.5,Math.PI/4)}else{let c=l===3?i*1.35:l===4?i*.72:i,h=l===3||l===4?r*.8:r,u=l===4?a+1.5:a;if(e.add(nt(c,u,h),R(0,.3,0),o,{grad:[.3,u,.8,1.1]}),l===0)e.add(nt(c+.2,.2,h+.2),R(0,.3+u,0),vt.timber,{grad:[0,.2,.7,1]}),Nu(e,c,h,.5+u,o,.32);else{let d=l===1?12083770:l===3?13214810:8022618;e.add(nt(c+.25,.14,h+.25),R(0,.3+u,0),vt.timber),ac(e,0,.35+u,0,c+.5,h+.6,l===4?2.6:l===3?1.5:1.7,d,9,l===3?0:Math.PI/2),l===1&&e.add(nt(.4,1.2,.4),R(c*.28,.3+u+.6,-h*.15),vt.stone)}rr(e,c,u-.05,h/2,5,0,.45),rr(e,c,u-.05,-h/2,5,0,.45),Rs(e,-c*.18,.3,h/2+.02,.85,1.55),Pi(e,c*.26,1.35,h/2+.03,.5,.55),l===4&&Pi(e,0,.3+u-.9,h/2+.03,.4,.6),n(5)>.4&&Pi(e,c/2+.03,1.4,.2,.5,.55,Math.PI/2),e.add(nt(.5,.2,.5),R(-c*.18,.3,h/2+.55),vt.stone),l===0&&(n(6)>.5?(e.add(nt(c*.55,1.4,h*.6),R(-c*.12,.7+u,-h*.1),o,{grad:[.7+u,2.1+u,.82,1.1]}),e.add(nt(c*.62,.18,h*.68),R(-c*.12,2.1+u,-h*.1),vt.timber),Pi(e,-c*.12,1.1+u,h*.2+.02,.4,.5)):(e.add(tt(.3,.38,.6,8),R(c*.25,.7+u,-h*.15),10510904,{grad:[0,.6,.75,1.15]}),e.add(tt(.12,.3,.2,8),R(c*.25,1.3+u,-h*.15),9064238)))}for(let c=0;c<5;c++)e.add(nt(.6,.38*(c+1),.5),R(i/2+.35,.3,-r*.35+c*.5),vt.stone,{grad:[0,2,.8,1.1]});if(n(7)>.35){e.add(tt(.05,.06,1.7,5),R(-i/2-.9,.2,r*.35),vt.timberDark),e.add(tt(.05,.06,1.7,5),R(-i/2-.9,.2,-r*.1),vt.timberDark),e.add(tt(.04,.04,r*.5,5),R(-i/2-.9,1.85,-r*.13,1,1,1,Math.PI/2,0,0),vt.timber);let c=new ke(.9,.9,4,3);c.translate(0,-.45,0),e.add(c,R(-i/2-.9,1.85,r*.2,1,1,1,0,Math.PI/2,0),16777215,{extraFn:(u,d)=>({aTeam:1,aWave:Math.min(1,Math.max(0,-d/.9))*.5})});let h=new ke(.8,.8,4,3);h.translate(0,-.4,0),e.add(h,R(-i/2-.9,1.85,r*.02,1,1,1,0,Math.PI/2,0),vt.cloth,{extraFn:(u,d)=>({aWave:Math.min(1,Math.max(0,-d/.8))*.5})})}return e.add(tt(.2,.3,.55,8),R(i*.42,.3,r/2+.3),10834735,{grad:[0,.55,.7,1.2]}),e.add(tt(.16,.22,.4,8),R(i*.42+.45,.3,r/2+.2),9652266,{grad:[0,.4,.7,1.2]}),e.build()}function zu(){let s=new jt;s.add(nt(8.6,.3,6.4),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[r,a]of[[-3.8,2.8],[3.8,2.8],[-3.8,-2.8],[3.8,-2.8],[0,2.8],[0,-2.8]])s.add(tt(.2,.24,3,7),R(r,.2,a),vt.timber,{grad:[.2,3.2,.65,1.05]});s.add(nt(8.8,.22,.4),R(0,3.15,2.8),vt.timberDark),s.add(nt(8.8,.22,.4),R(0,3.15,-2.8),vt.timberDark);let t=9.6,e=7,n=2.3;ac(s,0,3.2,0,t,e,n,13214810,12),s.add(nt(9.8,.2,.5),R(0,3.2+n-.05,0),6965802),s.add(nt(9.7,.4,.2),R(0,2.7,3.2),8947848,{...ss});let i=(r,a,o,l)=>{s.add(tt(.2*o,.35*o,.45*o,8),R(r,.2,a),l,{grad:[0,.45*o,.7,1.2]}),s.add(Gt(1,1),R(r,.2+.55*o,a,.46*o,.5*o,.46*o),l,{grad:[.2,1.2,.7,1.25],jitter:.04}),s.add(tt(.12*o,.17*o,.35*o,8),R(r,.2+1*o,a),l,{grad:[0,.35,.85,1.15]})};for(let r=0;r<6;r++)i(-3.4+r*.62,-2.2,1+r%2*.12,r%2?11557167:10243626);for(let r=0;r<4;r++)i(-3.3+r*.7,-1.3,.9,11033136);for(let r=0;r<5;r++)s.add(Gt(1,1),R(2.2+r%3*.7,.45+(r>2?.45:0),-2.2+(r>2?.1:0)+r%2*.1,.45,.35,.35),14206874,{grad:[0,.8,.7,1.15],jitter:.05});for(let r=0;r<3;r++)s.add(nt(.9,.7,.9),R(1.6+r*1,.2,1.4),vt.timber,{grad:[.2,.9,.7,1.05]});return s.add(nt(1.1,.7,1.1),R(2,.9,1.45,1,1,1,0,.4,0),8213808),s.add(nt(1.8,.2,1.1),R(-1.2,.55,1.4),vt.timber),s.add(tt(.45,.45,.12,12),R(-1.9,.5,1.95,1,1,1,Math.PI/2,0,0),vt.timberDark),s.add(tt(.45,.45,.12,12),R(-1.9,.5,.75,1,1,1,Math.PI/2,0,0),vt.timberDark),s.build()}function sc(s){let t=new jt,e=9,n=7;t.add(nt(e+.8,.14,n+.8),R(0,-.04,0),6966316,{grad:[-.04,.1,.8,1]});let i=12;for(let a=0;a<i;a++){let o=-n/2+(a+.5)*(n/i);t.add(nt(e,.22,n/i*.55),R(0,0,o),8017458,{grad:[0,.22,.8,1.1]});for(let l=0;l<26;l++){let c=-e/2+.2+l*((e-.4)/25)+Math.sin((l+s)*12.9+a*4.1)*.06,h=.55+.25*Math.sin(l*1.7+a*2.3+s);t.add(fe(.1,h,4),R(c,.1,o,1,1,1,0,0,0),a%2?14269528:13151564,{grad:[0,h,.7,1.3]})}}for(let[a,o]of[[-e/2-.2,-n/2-.2],[e/2+.2,-n/2-.2],[-e/2-.2,n/2+.2],[e/2+.2,n/2+.2]])t.add(tt(.07,.09,.8,5),R(a,0,o),vt.timber);t.add(tt(.05,.07,1.9,5),R(e/2-1.3,0,.5),vt.timber),t.add(tt(.04,.04,1.2,5),R(e/2-.7,1.45,.5,1,1,1,0,0,Math.PI/2),vt.timber),t.add(Gt(.22,1),R(e/2-1.3,2,.5),14272928),t.add(fe(.34,.3,6),R(e/2-1.3,2.15,.5),6965802);let r=new ke(.9,.7,4,3);return r.translate(0,-.35,0),t.add(r,R(e/2-1.3,1.45,.5),vt.cloth,{extraFn:(a,o)=>({aWave:Math.min(1,Math.max(0,-o/.7))*.7})}),t.build()}function Ou(s){let t=new jt;t.add(nt(12.4,.5,6.6),R(0,-.2,0),vt.stone,{grad:[-.2,.3,.7,1.05]}),t.add(nt(11.4,2.5,4.4),R(0,.3,-.8),13215341,{grad:[.3,2.8,.78,1.1]}),t.add(nt(11.5,.4,4.5),R(0,2.2,-.8),8947848,{...ss}),rr(t,11.4,2.7,1.43,16,0,.6),rr(t,11.4,2.7,-3.03,16,0,.6);let e=12.6,n=5.6,i=1.9;ac(t,0,2.8,-.8,e,n,i,vt.roofClay,8),t.add(tt(.1,.1,e+.6,6),R((e+.6)/2,2.8+i,-.8,1,1,1,0,0,Math.PI/2),vt.timber),Rs(t,0,.3,1.43,1.9,2),Rs(t,-4,.3,1.43,1.4,1.8),Rs(t,4,.3,1.43,1.4,1.8),Pi(t,-2,1.5,1.45,.45,.6),Pi(t,2,1.5,1.45,.45,.6);for(let r=0;r<5;r++){let a=-4.6+r*1.2;t.add(nt(.12,1.1,.12),R(a,.2,2.5),vt.timberDark),t.add(nt(1,.1,.1),R(a+.5,.9,2.5),vt.timberDark),t.add(tt(.025,.025,2.4,4),R(a+.2,.25,2.5,1,1,1,.1,0,.08),9071162),t.add(fe(.06,.22,4),R(a+.37,2.6,2.5,1,1,1,.1,0,.08),13222318)}for(let r=0;r<4;r++)t.add(tt(.5,.5,.1,14),R(-3.6+r*2.4,1.3,1.5,1,1,1,Math.PI/2,0,0),16777215,{...ss}),t.add(Gt(.14,0),R(-3.6+r*2.4,1.3,1.62),vt.bronze);t.add(tt(3.2,3.2,.1,24),R(0,-.08,6.8),11900008,{grad:[0,.1,.85,1]});for(let r of[-1.6,0,1.6])t.add(tt(.12,.14,1.9,6),R(r,0,6.4),vt.timber),t.add(nt(.9,.12,.12),R(r,1.3,6.4),vt.timber),t.add(Gt(.2,0),R(r,1.85,6.4),13087364);return go(t,5.6,0,3.1,5.2,1.8),t.build()}function Bu(s){let t=new jt;t.add(tt(2.6,2.9,.6,10),R(0,-.3,0),vt.stone,{grad:[0,.6,.7,1.1]}),t.add(tt(1.7,2.2,6.4,10),R(0,.3,0),14076072,{grad:[.3,6.7,.72,1.12]}),t.add(tt(1.75,1.75,.5,10),R(0,3.7,0),8947848,{...ss}),t.add(tt(2.35,1.75,.6,10),R(0,6.5,0),vt.timber,{grad:[6.5,7.1,.7,1]}),t.add(tt(2.4,2.4,.22,10),R(0,7,0),6965802);for(let e=0;e<10;e++){let n=e/10*Math.PI*2;t.add(nt(.7,.8,.5),R(Math.cos(n)*2.3,7.2,Math.sin(n)*2.3,1,1,1,0,-n+Math.PI/2,0),14076072,{grad:[7.2,8,.8,1.15]})}Rs(t,0,.3,2.2,1,1.7);for(let[e,n]of[[2.5,.5],[4.6,2.2],[3.2,4.1]])t.add(nt(.2,.7,.35),R(Math.cos(n)*1.98,e,Math.sin(n)*1.98,1,1,1,0,-n+Math.PI/2,0),14263882,{...rc});return t.add(tt(.07,.09,4,6),R(0,7,0),vt.timberDark),go(t,0,7,0,4.2,2),t.build()}function z_(){let s=new jt,t=15;s.add(nt(t,.22,1.9),R(-t/2+1,.55,0),vt.timber,{grad:[.55,.77,.8,1]});for(let e=0;e<28;e++)s.add(nt(.02,.01,1.92),R(-t+1+e*(t/28),.77,0),vt.timberDark);for(let e=0;e<7;e++)for(let n of[-.85,.85])s.add(tt(.13,.15,2.6,6),R(-t+1.3+e*2.2,-1.6,n),vt.timberDark,{grad:[-1.6,1,.7,1]});for(let e=0;e<3;e++)s.add(tt(.2,.2,.5,8),R(-t+3+e*4,.77,1.2),6965802);return s.add(nt(1,.6,.8),R(-3.8,.77,-.6),vt.timber),s.add(nt(.9,.5,.7),R(-4.2,.77,.5,1,1,1,0,.3,0),8213808),s.add(tt(.18,.28,.55,8),R(-6.1,.77,-.5),10834735),s.add(tt(.18,.28,.55,8),R(-6.5,.77,.3),9652266),s.build()}function Fm(s){let t=new jt,e=9,n=14,i=new le,r=[],a=[],o=[],l=v=>{let y=v/n,T=(y-.5)*e,S=1.35*Math.pow(Math.sin(Math.PI*(.06+y*.88)),.6),A=.9+1.6*Math.pow(Math.abs(y-.5)*2,3.2)*(y<.5?.8:1.15),D=-.5+.35*Math.pow(Math.abs(y-.5)*2,2.2);return{x:T,beam:S,sheer:A,keel:D}},c=(v,y,T)=>[v,y,T],h=(v,y,T,S,A)=>{r.push(...v,...y,...T);for(let D=0;D<3;D++)a.push(S.r,S.g,S.b),o.push(A)},u=new at(9067058),d=new at(5913122),p=new at(8947848);for(let v=0;v<n;v++){let y=l(v),T=l(v+1);for(let S of[-1,1]){let A=c(y.x,y.keel,0),D=c(T.x,T.keel,0),_=c(y.x,(y.keel+y.sheer)*.4,S*y.beam),E=c(T.x,(T.keel+T.sheer)*.4,S*T.beam),N=c(y.x,y.sheer,S*y.beam*.92),H=c(T.x,T.sheer,S*T.beam*.92),J=c(y.x,y.sheer-.34,S*y.beam*.97),L=c(T.x,T.sheer-.34,S*T.beam*.97);S>0?(h(A,D,E,d,0),h(A,E,_,d,0),h(_,E,L,u,0),h(_,L,J,u,0),h(J,L,H,p,1),h(J,H,N,p,1)):(h(A,E,D,d,0),h(A,_,E,d,0),h(_,L,E,u,0),h(_,J,L,u,0),h(J,H,L,p,1),h(J,N,H,p,1))}}i.setAttribute("position",new Zt(r,3)),i.setAttribute("color",new Zt(a,3)),i.setAttribute("aTeam",new Zt(o,1));let f=i.attributes.position;for(let v=0;v<f.count;v+=3);i.computeVertexNormals(),t.add(nt(e*.78,.12,1.9),R(0,.58,0),11569752,{grad:[.58,.7,.85,1.05]});for(let v=0;v<5;v++)t.add(nt(.12,.2,2.5),R(-3+v*1.5,.82,0),vt.timber);let x=v=>{t.add(tt(.11,.17,2.2,6),R(v*(e/2-.1),.7,0,1,1,1,0,0,-v*.45),vt.timber),t.add(Gt(.3,0),R(v*(e/2+.7),3,0),vt.bronze)};x(1),x(-1),t.add(tt(.12,.17,6.6,7),R(.4,.6,0),vt.timberDark,{grad:[.6,7.2,.7,1]}),t.add(tt(.07,.07,4.6,6),R(2.7,6,0,1,1,1,0,0,Math.PI/2),vt.timber),t.add(tt(.07,.07,4.6,6),R(2.7,2.8,0,1,1,1,0,0,Math.PI/2),vt.timber);let m=new ke(4.3,3.1,10,6);m.translate(0,1.55,0),t.add(m,R(.4,2.85,.05,1,1,1,0,0,0),16777215,{extraFn:(v,y)=>({aTeam:Math.floor((v+2.15)/.86)%2,aWave:1.6*Math.sin(y/3.1*Math.PI)*.8+.1})});for(let v=0;v<4;v++)for(let y of[-1,1])t.add(tt(.035,.035,2.3,4),R(-2.2+v*1.4,.8,y*1.1,1,1,1,y*.9,0,.1),13149546);for(let v=0;v<3;v++)t.add(tt(.2,.3,.55,8),R(-1.8+v*.5,.64,.4),10834735);let g=t.build();return O_([i,g])}function O_(s){let t=["position","color","normal","aTeam","aGlow","aWave"],e=new le,n=0;for(let i of s)n+=i.attributes.position.count;for(let i of t){let r=i==="position"||i==="color"||i==="normal"?3:1,a=new Float32Array(n*r),o=0;for(let l of s){let c=l.attributes[i];c&&a.set(c.array,o*r),o+=l.attributes.position.count}e.setAttribute(i,new ve(a,r))}return e}function zm(s){let t=ai("A"),e=ai("B"),n={},i=(a,o,l,c,h,u,d)=>{let p=new Ot(o,l);return p.castShadow=!0,p.receiveShadow=!0,p.position.set(c,d??At(c,h),h),p.rotation.y=u,s.add(p),n[a]=p,p},r=a=>mi(a);return i("hearth",F_("A"),t,r("hearth").x,r("hearth").z,r("hearth").rot,2.45),["house1","house2","house3","house4","house5"].forEach((a,o)=>{let l=r(a);i(a,xo(o+1,"A"),t,l.x,l.z,l.rot,2.45)}),i("store",zu(),t,r("store").x,r("store").z,r("store").rot,2.45),i("field1",sc(1),(()=>{let a=ai("A");return Ei(a,.8,.22,!1),a})(),r("field1").x,r("field1").z,r("field1").rot,2.45),i("field2",sc(2),(()=>{let a=ai("A");return Ei(a,.8,.22,!1),a})(),r("field2").x,r("field2").z,r("field2").rot,2.45),i("barracks",Ou("A"),t,r("barracks").x,r("barracks").z,r("barracks").rot,2.45),i("tower",Bu("A"),t,r("tower").x,r("tower").z,r("tower").rot),i("pier",z_(),t,r("pier").x,r("pier").z,0,0),{objects:n,matA:t,matB:e}}function Om(){let s=new jt;s.add(tt(3,3.1,.2,14),R(0,-.1,0),10718054,{grad:[-.1,.1,.8,1]}),s.add(tt(2.6,2.7,1.5,14),R(0,.1,0),14733992,{grad:[.1,1.6,.75,1.1]}),s.add(fe(2.9,2.2,14),R(0,1.6,0),13811600,{grad:[1.6,3.8,.7,1.15]}),s.add(tt(2.72,2.72,.3,14),R(0,1,0),8947848,{...ss}),s.add(tt(.05,.07,1.6,5),R(0,3.7,0),vt.timberDark),go(s,0,3.8,0,1.4,1.2),Rs(s,0,.1,2.62,1.1,1.2);for(let t=0;t<3;t++)s.add(nt(.7,.5,.6),R(2.2+t*.1,.1+t*.45,-1.8,1,1,1,0,.3*t,0),vt.timber);for(let t=0;t<6;t++){let e=t*1.05;s.add(tt(.05,.05,1.2,4),R(Math.cos(e)*3.3,0,Math.sin(e)*3.3,1,1,1,0,0,0),vt.timberDark)}return s.build()}function Bm(){let s=new jt;s.add(nt(7.4,.3,6.2),R(0,-.1,0),10718054,{grad:[-.1,.2,.8,1]});for(let[t,e]of[[-3.2,2.5],[3.2,2.5],[-3.2,-2.5],[3.2,-2.5]])s.add(tt(.16,.2,3.2,6),R(t,.2,e),vt.timber,{grad:[.2,3.4,.65,1.05]});for(let t=0;t<8;t++)s.add(nt(.92,.1,6.4),R(-3.2+t*.92,3.3+t%2*.02,0,1,1,1,0,0,(t%2,0)),t%2?15260864:8010394,{grad:[3.3,3.45,.9,1.1]});s.add(nt(7.5,.4,.2),R(0,3,3.1),8947848,{...ss}),s.add(nt(5.6,.9,1),R(0,.2,-1.9),vt.timber,{grad:[.2,1.1,.7,1.05]});for(let t=0;t<5;t++)s.add(tt(.2,.34,.45,8),R(-2.4+t*1.1,1.1,-1.9),t%2?11557167:10243626,{grad:[1.1,1.55,.7,1.2]});s.add(tt(.04,.04,1.5,4),R(2.4,.2,1.3),vt.timberDark),s.add(nt(1.2,.05,.05),R(2.4,1.7,1.3),vt.bronze),s.add(tt(.25,.25,.04,10),R(1.85,1.35,1.3),vt.bronze),s.add(tt(.25,.25,.04,10),R(2.95,1.35,1.3),vt.bronze);for(let t=0;t<3;t++)s.add(tt(.3,.3,1,8),R(-2.8+t*.7,.2,1.5,1,1,1,Math.PI/2,.2*t,0),[6965898,14263882,4885114][t],{grad:[.2,1.2,.8,1.15]});return s.build()}function Hm(){let s=new jt;s.add(tt(1.3,1.5,.5,8),R(0,-.1,0),9407104,{grad:[-.1,.4,.8,1]}),s.add(tt(.7,1,4.2,8),R(0,.4,0),14736587,{grad:[.4,4.6,.7,1.1]});for(let t of[1.4,2.6])s.add(tt(.74,.74,.3,8),R(0,t,0),3828354,{grad:[t,t+.3,.9,1]});return s.add(tt(1,.8,.3,8),R(0,4.6,0),6969928),s.add(tt(.9,.5,.5,8),R(0,4.9,0),8947848,{...ss}),s.add(Gt(.55,1),R(0,5.5,0),16756800,{...rc}),s.build()}var Fu,Uu,vt,D_,U_,ss,rc,ga=Nt(()=>{"use strict";Ee();tr();Xe();Ms();ts();Fu={uNight:{value:0}},Uu={A:new at(ce.teamA),B:new at(ce.teamB)};vt=ce,D_=new at(vt.wall),U_=s=>D_.clone().offsetHSL((s-.5)*.03,(s-.5)*.1,(s-.5)*.08),ss={extra:{aTeam:1}},rc={extra:{aGlow:1}}});function Vm(s,t,e){let n=document.createElement("pre");n.style.cssText="position:fixed;z-index:90;top:10px;left:10px;padding:14px;background:#10292dee;color:white;font:14px/1.6 monospace",document.body.append(n);let i=["Grafiktest \xB7 "+innerWidth+" \xD7 "+innerHeight+" CSS-pixlar","Enheter  Niv\xE5   Snitt   p50    p95 (ms)"],r=["low","med","high"],a=[],o=-1,l=0;t.edge=t.introOn=!1;function c(){if(o++,o===6){n.textContent=i.join(`
`)+`
M\xE4tning klar`;let u=document.createElement("button");u.textContent="Till spelet",u.onclick=()=>location.search="",n.append("  ",u);return}let h=o<3?150:400;for(;s.count<h;){let u=s.count;s.add({type:["worker","holder","slinger","runner"][u%4],team:u%2?"B":"A",x:(u%20-10)*1.44,z:19+Math.floor(u/20)*1.25,mode:"walk",yaw:u%2?1:-1,seed:u*.71,speed:1.75,route:[],loop:!1})}e(r[o%3]),a.length=0,l=performance.now(),n.textContent=i.join(`
`)+`
M\xE4ter `+(o+1)+" av 6"}return c(),h=>{if(o===6)return;let u=(performance.now()-l)/1e3,d=Math.max(0,u-1.5)*Math.PI*.5;if(t.target.set(7*Math.cos(d),2.5,31+6*Math.sin(d)),t.dest.copy(t.target),u<1.5||(a.push(h*1e3),u<5.5))return;a.sort((x,m)=>x-m);let p=a.length,f=[a.reduce((x,m)=>x+m)/p,a[Math.floor(p*.5)],a[Math.floor(p*.95)]];i.push(s.count+"      "+r[o%3].padEnd(6)+f.map(x=>x.toFixed(1).padStart(6)).join(" ")),c()}}var Gm=Nt(()=>{"use strict"});function Hu(s,t,e){s.onBeforeCompile=n=>{n.uniforms.uTime=de.time,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${B_}
varying float vTeam; varying vec3 vTC;`),t&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
{ vec3 pp = position; unitAnim(pp, objectNormal); }`)),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{ vec3 nn = vec3(0.0,1.0,0.0); unitAnim(transformed, nn); vTeam = aTeam; vTC = aTeamCol; }`),e&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = mix(diffuseColor.rgb, vTC*(0.4+0.8*vColor.r), vTeam);`))},s.customProgramCacheKey=()=>"unit"+t+e}function Fn(s,t,e,n=.16,i=0){s.add(Gt(n,1),R(0,t,i,1,1.08,1),e,{jitter:.015,grad:[t-n,t+n,.85,1.1]}),s.add(Gt(.035,0),R(0,t-.01,i+n*.95),3810328)}function oi(s,t,e=0,n=!0,i=.075){for(let[r,a]of[[1,1],[-1,2]])s.add(tt(i*.8,i,.6,6),R(r*.11,.04,0),t,{grad:[0,.6,.85,1.05],extra:{aPart:a}}),e&&s.add(tt(i*.95,i*1.15,.3,6),R(r*.11,.04,.005),e,{grad:[0,.3,.85,1.25],extra:{aPart:a}}),n&&s.add(nt(.12,.06,.24),R(r*.11,0,.05),4862752,{extra:{aPart:a}})}function li(s,t,e=15260864){for(let[n,i]of[[1,3],[-1,4]])s.add(tt(.045,.06,.5,6),R(n*.3,.6,0),t,{grad:[.6,1.1,.85,1.05],extra:{aPart:i}}),s.add(Gt(.06,0),R(n*.3,.6,0),t,{extra:{aPart:i}}),s.add(tt(.065,.075,.2,6),R(n*.3,.9,0),e,{grad:[.9,1.1,.85,1.1],extra:{aPart:i}})}function ci(s,t,e=.3,n=1.12,i=0,r=4862752){s.add(tt(e*.85,e*.7,n-.62,8),R(0,.62,0,1,1,.7),t,{grad:[.62,n,.8,1.12]}),s.add(tt(e*.74,e*.74,.07,8),R(0,.78,0,1,1,.7),r),i&&s.add(tt(e*.72,e*1.05,i,9),R(0,.62-i+.1,0,1,1,.8),t,{grad:[.62-i,.7,.8,1.05]})}function H_(){let s=new jt,t=13209443;return oi(s,13281146,0,!0),ci(s,14930856,.28,1.1,.22),li(s,t,14008977),Fn(s,1.27,t),s.add(tt(.3,.3,.025,12),R(0,1.4,0),14730090),s.add(fe(.16,.14,8),R(0,1.4,0),13676629),s.add(Gt(.2,1),R(0,.98,-.22,1,1.15,.75),12165242,{grad:[.75,1.2,.8,1.1],jitter:.03}),s.add(nt(.5,.06,.34),R(0,1.05,-.12),8947848,{extra:Ve}),s.add(tt(.02,.025,.95,5),R(-.3,.12,.1,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(nt(.3,.06,.1),R(-.3,1,.14,1,1,1,.1,0,0),10133668,{extra:{aPart:4}}),s.build()}function V_(){let s=new jt,t=12156244;return oi(s,12556906,Re.bronze,!0,.085),ci(s,15326659,.34,1.14,.2),s.add(nt(.66,.1,.38),R(0,.62,0),8947848,{extra:Ve,grad:[.62,.72,1,1]}),s.add(tt(.3,.26,.38,8),R(0,.78,0,1,1,.72),Re.bronze,{grad:[.78,1.16,.75,1.3]}),li(s,t,15326659),Fn(s,1.3,t,.15),s.add(Gt(.2,1),R(0,1.34,0,1,.85,1),Re.bronze,{grad:[1.2,1.5,.75,1.35],jitter:.01}),s.add(nt(.05,.2,.42),R(0,1.5,-.02),8947848,{extra:Ve}),s.add(nt(.05,.16,.12),R(.17,1.22,.06),Re.bronze),s.add(nt(.05,.16,.12),R(-.17,1.22,.06),Re.bronze),s.add(tt(.44,.44,.07,16),R(.4,.64,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.46,.46,.05,16),R(.4,.64,.1,1,1,1,Math.PI/2,0,0),Re.bronze,{extra:{aPart:3}}),s.add(Gt(.1,1),R(.4,1.06,.2,1,1,.5),Re.bronze,{extra:{aPart:3}}),s.add(tt(.022,.026,2.3,5),R(-.3,-.35,.1,1,1,1,.05,0,0),9071162,{extra:{aPart:4}}),s.add(fe(.065,.3,5),R(-.3,1.95,.2),13813671,{extra:{aPart:4}}),s.build()}function G_(){let s=new jt,t=14726284;return oi(s,13217920,0,!0,.065),ci(s,13809798,.25,1.08,.17),s.add(nt(.5,.07,.34),R(0,.62,0),8947848,{extra:Ve,grad:[.62,.7,1,1]}),li(s,t,13809798),Fn(s,1.24,t,.145),s.add(tt(.155,.155,.05,10),R(0,1.27,0),8947848,{extra:Ve}),s.add(Gt(.16,1),R(0,1.33,-.02,1,.5,1),3810328),s.add(Gt(.12,1),R(.2,.7,.1,1,1.1,1),9071162,{jitter:.02}),s.add(Gt(.04,0),R(.2,.84,.1),10131088),s.add(tt(.012,.012,.8,4),R(-.3,.2,.1,1,1,1,0,0,0),6965802,{extra:{aPart:4}}),s.add(Gt(.045,0),R(-.3,.2,.1),10131088,{extra:{aPart:4}}),s.add(nt(.07,.1,.05),R(-.3,.62,.12),8018486,{extra:{aPart:4}}),s.build()}function W_(){let s=new jt,t=14263418;oi(s,10123858,0,!0,.07),ci(s,9402966,.25,1.08,.12,4862752),s.add(nt(.5,.07,.32),R(0,.9,0),8947848,{extra:Ve,grad:[.9,.97,1,1]}),li(s,t,9402966),Fn(s,1.24,t,.145),s.add(Gt(.165,1),R(0,1.29,0,1,.8,1),6965802,{grad:[1.2,1.4,.8,1.15]}),s.add(nt(.04,.22,.04),R(0,1.46,-.15,1,1,1,-.5,0,0),8947848,{extra:Ve}),s.add(tt(.27,.27,.05,12),R(.36,.78,.14,1,1,1,Math.PI/2,0,0),6965802,{extra:{aPart:3}}),s.add(Gt(.07,1),R(.36,1.05,.18,1,1,.5),Re.bronze,{extra:{aPart:3}});for(let e of[0,.07])s.add(tt(.016,.018,1.5,4),R(-.3-e,0,.1,1,1,1,.12,0,0),9071162,{extra:{aPart:4}});return s.add(fe(.045,.2,4),R(-.3,1.45,.28,1,1,1,.12,0,0),13813671,{extra:{aPart:4}}),s.build()}function X_(){let s=new jt,t=12156244;oi(s,12556906,Re.bronze,!0,.09),ci(s,15326659,.36,1.16,.24),s.add(tt(.36,.3,.42,8),R(0,.78,0,1,1,.74),Re.bronze,{grad:[.78,1.2,.75,1.35]}),s.add(nt(.7,.1,.4),R(0,.62,0),8947848,{extra:Ve,grad:[.62,.72,1,1]}),li(s,t,Re.bronze),Fn(s,1.32,t,.155),s.add(Gt(.21,1),R(0,1.36,0,1,.9,1),Re.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(nt(.08,.32,.5),R(0,1.5,-.02),8947848,{extra:Ve}),s.add(nt(.06,.12,.62),R(0,1.8,-.04),8947848,{extra:Ve});let e=new ke(.64,.95,1,1);e.translate(0,-.47,0),s.add(e,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Ve});let n=e.clone();return n.rotateY(Math.PI),s.add(n,R(0,1.12,-.26,1,1,1,.08,0,0),16777215,{extra:Ve}),s.add(tt(.38,.38,.06,16),R(.42,.7,.14,1,1,1,Math.PI/2,0,0),16777215,{extra:{aPart:3,aTeam:1},grad:[.62,1.1,1,1]}),s.add(tt(.4,.4,.045,16),R(.42,.7,.1,1,1,1,Math.PI/2,0,0),Re.bronze,{extra:{aPart:3}}),s.add(nt(.07,1,.025),R(-.3,.05,.24,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(nt(.2,.04,.05),R(-.3,.07,.24),Re.bronze,{extra:{aPart:4}}),s.build()}function q_(){let s=new jt,t=12156244;return oi(s,9075292,Re.bronze,!0,.1),ci(s,12166266,.4,1.12,.12),s.add(nt(.8,.12,.45),R(0,.66,0),8947848,{extra:Ve,grad:[.62,.78,1,1]}),li(s,t,9075292),Fn(s,1.3,t,.16),s.add(Gt(.2,1),R(0,1.34,0,1,.75,1),6965802,{grad:[1.2,1.5,.8,1.2]}),s.add(tt(.14,.16,2.1,7),R(0,1.05,0,1,1,1,Math.PI/2,0,0),8018486,{extra:{aPart:0}}),s.add(fe(.2,.35,6),R(0,1.05,1.2,1,1,1,Math.PI/2,0,0),Re.bronze),s.add(tt(.2,.2,.06,8),R(0,1.05,.5,1,1,1,Math.PI/2,0,0),Re.bronze),s.build()}function Y_(){let s=new jt,t=14263418;s.add(nt(.5,.5,1.5),R(0,.55,0),8016432,{grad:[.55,1.05,.8,1.1],jitter:.02}),s.add(nt(.4,.55,.4),R(0,.95,.75,1,1,1,-.5,0,0),8016432),s.add(nt(.26,.3,.5),R(0,1.2,1.05,1,1,1,-.3,0,0),6964262),s.add(nt(.54,.06,.8),R(0,1.05,-.05),8947848,{extra:Ve});for(let[e,n,i]of[[.18,.55,1],[-.18,.55,2],[.18,-.55,2],[-.18,-.55,1]])s.add(tt(.06,.08,.65,5),R(e,0,n),5913120,{extra:{aPart:i}});return s.add(nt(.08,.5,.1),R(0,.85,-.78,1,1,1,.5,0,0),2759184),s.add(tt(.13,.12,.5,6),R(0,1,-.05),13217920),Fn(s,1.62,t,.13,-.05),s.add(tt(.015,.015,1.5,4),R(.28,.9,0,1,1,1,.1,0,0),9071162,{extra:{aPart:4}}),s.add(fe(.04,.2,4),R(.28,2.35,.1),13813671,{extra:{aPart:4}}),s.build()}function j_(){let s=new jt,t=13209443;return oi(s,5917290,0,!0,.07),ci(s,6965898,.28,1.1,.2,14263882),s.add(nt(.55,.07,.34),R(0,.9,0),8947848,{extra:Ve}),li(s,t,6965898),Fn(s,1.25,t,.145),s.add(Gt(.16,1),R(0,1.3,0,1,.7,1),14263882,{grad:[1.2,1.45,.8,1.2]}),s.add(Gt(.1,1),R(-.2,.7,.1),14271594,{jitter:.02}),s.add(nt(.06,.7,.03),R(-.3,.1,.12,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(nt(.2,.04,.05),R(-.3,.75,.12),Re.bronze,{extra:{aPart:4}}),s.build()}function $_(){let s=new jt,t=14726284;return oi(s,3824234,0,!0,.065),ci(s,4881034,.27,1.12,.3),s.add(nt(.5,.06,.32),R(0,.92,0),8947848,{extra:Ve}),li(s,t,4881034),Fn(s,1.27,t,.145),s.add(fe(.2,.45,7),R(0,1.35,-.02),2771546),s.add(tt(.02,.025,2.3,5),R(-.3,-.3,.1,1,1,1,.04,0,0),6965802,{extra:{aPart:4}}),s.add(Gt(.12,1),R(-.3,2,.2),8376575,{extra:{aPart:4,aTeam:0}}),s.add(nt(.5,.7,.04),R(0,.55,-.2,1,1,1,.1,0,0),5933722),s.build()}function K_(){let s=new jt,t=12156244;return oi(s,10127978,Re.bronze,!0,.095),ci(s,14273706,.38,1.14,.22),s.add(tt(.38,.32,.46,8),R(0,.78,0,1,1,.76),Re.bronze,{grad:[.78,1.24,.75,1.35]}),s.add(nt(.72,.1,.42),R(0,.62,0),8947848,{extra:Ve,grad:[.62,.72,1,1]}),li(s,t,Re.bronze),Fn(s,1.32,t,.155),s.add(Gt(.22,1),R(0,1.37,0,1,.95,1),Re.bronze,{grad:[1.2,1.55,.75,1.4]}),s.add(nt(.62,.95,.07),R(.38,.35,.16),16777215,{extra:{aPart:3,aTeam:1}}),s.add(nt(.66,.99,.05),R(.38,.33,.12),Re.bronze,{extra:{aPart:3}}),s.add(tt(.02,.025,2,5),R(-.3,-.1,.1,1,1,1,.06,0,0),9071162,{extra:{aPart:4}}),s.add(fe(.05,.28,4),R(-.3,1.9,.22),13813671,{extra:{aPart:4}}),s.build()}function Z_(){let s=new jt,t=14263418;s.add(nt(.46,.46,1.4),R(0,.55,0),12096614,{grad:[.55,1,.8,1.1],jitter:.02}),s.add(nt(.38,.52,.38),R(0,.95,.7,1,1,1,-.5,0,0),12096614),s.add(nt(.24,.28,.46),R(0,1.18,.98,1,1,1,-.3,0,0),10518354),s.add(nt(.5,.06,.74),R(0,1.02,-.05),8947848,{extra:Ve});for(let[e,n,i]of[[.17,.5,1],[-.17,.5,2],[.17,-.5,2],[-.17,-.5,1]])s.add(tt(.055,.075,.62,5),R(e,0,n),6965802,{extra:{aPart:i}});return s.add(tt(.12,.11,.46,6),R(0,.98,-.05),5933642),Fn(s,1.58,t,.125,-.05),s.add(fe(.1,.35,5),R(0,1.72,-.05),15788752),s.add(tt(.015,.02,1.2,4),R(-.3,.9,.15,1,1,1,0,0,0),6961690,{extra:{aPart:4}}),s.add(nt(.04,.9,.04),R(.28,1,0,1,1,1,.1,0,.3),9071162,{extra:{aPart:4}}),s.build()}function J_(){let s=new jt,t=13209443;return oi(s,3811914,Re.bronze,!0,.09),ci(s,4860522,.36,1.14,.2,14263882),s.add(nt(.7,.1,.4),R(0,.9,0),8947848,{extra:Ve}),s.add(tt(.36,.3,.4,8),R(0,.8,0,1,1,.74),14263882,{grad:[.8,1.2,.75,1.3]}),li(s,t,4860522),Fn(s,1.3,t,.15),s.add(Gt(.18,1),R(0,1.35,0,1,.8,1),2759226,{grad:[1.2,1.5,.8,1.2]}),s.add(Gt(.07,0),R(0,1.52,0),14263882),s.add(nt(.1,1.15,.03),R(-.3,0,.2,1,1,1,0,0,0),13617332,{extra:{aPart:4}}),s.add(nt(.28,.05,.06),R(-.3,.12,.2),14263882,{extra:{aPart:4}}),s.build()}function Q_(){let s=new jt,t=14726284;return oi(s,3824234,Re.bronze,!0,.09),ci(s,4881034,.36,1.14,.26),s.add(nt(.7,.1,.4),R(0,.62,0),8947848,{extra:Ve}),s.add(tt(.35,.3,.42,8),R(0,.8,0,1,1,.74),6982292,{grad:[.8,1.2,.75,1.3]}),li(s,t,4881034),Fn(s,1.3,t,.15),s.add(fe(.2,.4,7),R(0,1.36,-.02),2771546),s.add(Gt(.3,1),R(.4,.75,.15,.4,1.4,1),16777215,{extra:{aPart:3,aTeam:1}}),s.add(tt(.035,.04,1.3,5),R(-.3,-.05,.1,1,1,1,.1,0,0),5913120,{extra:{aPart:4}}),s.add(Gt(.16,1),R(-.3,1.25,.2),8030868,{extra:{aPart:4}}),s.build()}function nM(){let s=new Te({transparent:!0,opacity:.5,depthWrite:!1,depthFunc:au,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-6,stencilWrite:!0,stencilRef:1,stencilFunc:wp,stencilFail:yi,stencilZFail:yi,stencilZPass:yi});Hu(s,!1,!1);let t=s.onBeforeCompile;return s.onBeforeCompile=(e,n)=>{t(e,n),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vTeam; varying vec3 vTC;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = vTC * 1.15;`)},s.customProgramCacheKey=()=>"unitxray",s}function qm(s,t,e){if(oc.A.setHex(s),oc.B.setHex(t),e)for(let n of e.agents){let i=e.meshes[n.type],r=oc[n.team];i.tcol.setXYZ(n.slot,r.r,r.g,r.b),i.tcol.needsUpdate=!0}}var Wm,Re,B_,Ve,tM,eM,Vu,oc,Xm,xa,Gu=Nt(()=>{"use strict";Ee();tr();ts();Ms();Xe();Wm=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],Re=ce,B_=`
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
`;Ve={aTeam:1};tM={worker:H_,holder:V_,slinger:G_,runner:W_,chief:X_,breaker:q_,rider:Y_,hireling:j_,stormer:$_,guard:K_,archer:Z_,bodyguard:J_,wavebreaker:Q_},eM={worker:1,holder:1,slinger:.98,runner:.98,chief:1.28,breaker:1.2,rider:1.1,hireling:.98,stormer:1,guard:1.1,archer:1.1,bodyguard:1.08,wavebreaker:1.08},Vu=class{constructor(t,e,n){this.type=t;this.cap=e;this.n=0;let i=tM[t](),r=i.attributes.position.count;for(let l of["aPart","aTeam"])i.attributes[l]||i.setAttribute(l,new Zt(new Float32Array(r),1));let a=new _e({vertexColors:!0,roughness:.85,metalness:0,stencilWrite:!0,stencilRef:1,stencilFunc:Sl,stencilZPass:Mp});Hu(a,!0,!0),this.mesh=new Ae(i,a,e),this.anim=new Ji(new Float32Array(e*4),4),this.anim.setUsage(Ep),this.tcol=new Ji(new Float32Array(e*3),3),i.setAttribute("aAnim",this.anim),i.setAttribute("aTeamCol",this.tcol),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1;let o=new $s({depthPacking:no});Hu(o,!1,!1),this.mesh.customDepthMaterial=o,this.mesh.count=0,n.add(this.mesh),this.xray=new Ae(i,nM(),e),this.xray.instanceMatrix=this.mesh.instanceMatrix,this.xray.frustumCulled=!1,this.xray.renderOrder=5,this.xray.count=0,this.xray.visible=!0,n.add(this.xray)}};oc={A:new at(ce.teamA),B:new at(ce.teamB)};Xm={idle:0,walk:1,work:2,fight:3},xa=class{constructor(t,e=520){this.agents=[];this.lod=1;this.d=new ue;this.meshes={};for(let n of Wm)this.meshes[n]=new Vu(n,n==="chief"?40:n==="worker"||n==="holder"||n==="slinger"||n==="runner"?e:Math.max(320,e),t)}add(t){let e=this.meshes[t.type];if(e.n>=e.cap)return null;let n={ri:0,timer:0,seed:Math.random()*100,scale:eM[t.type]*(.96+Math.random()*.08),slot:e.n++,...t};this.agents.push(n),e.anim.setXYZW(n.slot,n.seed,Xm[n.mode],1,Math.random());let i=oc[n.team];return e.tcol.setXYZ(n.slot,i.r,i.g,i.b),e.mesh.count=e.n,e.xray.count=e.n,e.tcol.needsUpdate=!0,n}release(t){let e=this.agents.indexOf(t);if(e<0)return;this.agents.splice(e,1);let n=this.meshes[t.type],i=--n.n;if(t.slot!==i){let r=this.agents.find(a=>a.type===t.type&&a.slot===i);r.slot=t.slot,n.tcol.copyAt(t.slot,n.tcol,i),n.anim.copyAt(t.slot,n.anim,i),n.tcol.needsUpdate=!0}n.mesh.count=n.xray.count=n.n}update(t){for(let e of this.agents){if(e.route.length&&e.mode!=="fight"){let a=e.route[e.ri];if(e.timer>0)e.timer-=t,e.timer<=0&&(e.ri=(e.ri+1)%e.route.length,e.ri===0&&!e.loop&&(e.route=[]),e.mode="walk");else{let o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l);if(c<.2)e.timer=a.wait??.01,e.mode=a.wait?a.mode??"idle":"walk",a.face!==void 0&&(e.targetYaw=a.face);else{let h=Math.min(c,e.speed*t);e.x+=o/c*h,e.z+=l/c*h,e.targetYaw=Math.atan2(o,l),e.mode="walk"}}}if(e.targetYaw!==void 0){let a=e.targetYaw-e.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),e.yaw+=a*Math.min(1,t*9)}let n=this.meshes[e.type],i=At(e.x,e.z);this.d.position.set(e.x,i-(e.sink??0),e.z),this.d.rotation.set(0,e.yaw,0),this.d.scale.setScalar(e.scale*this.lod*(e.vis??1)+1e-4),this.d.updateMatrix(),n.mesh.setMatrixAt(e.slot,this.d.matrix);let r=e.mode==="walk"?Math.max(.6,e.speed/1.4):1;n.anim.setXYZW(e.slot,e.seed,Xm[e.mode],r,n.anim.getW(e.slot))}for(let e of Wm){let n=this.meshes[e];n.mesh.instanceMatrix.needsUpdate=!0,n.anim.needsUpdate=!0}}get count(){return this.agents.length}}});function lc(s){let t=new le,e=new Float32Array(s.count*4);for(let r=0;r<e.length;r++)e[r]=Math.random();t.setAttribute("position",new ve(new Float32Array(s.count*3),3)),t.setAttribute("aSeed",new ve(e,4)),t.boundingSphere=new ii(s.origin.clone(),200);let n=new pe({transparent:!0,depthWrite:!1,blending:s.additive?Vr:xs,uniforms:{uTime:de.time,uWind:de.wind,uNight:va.uNight,uPx:va.uPx,uOrigin:{value:s.origin},uLife:{value:s.life},uSpread:{value:s.spread},uVel:{value:s.vel},uWindK:{value:s.wind??0},uS0:{value:s.size0},uS1:{value:s.size1},uC0:{value:new at(s.color0)},uC1:{value:new at(s.color1)},uAlpha:{value:s.alpha},uFlick:{value:s.flicker??0},uNightOnly:{value:s.night?1:0}},vertexShader:`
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
        vec3 c = mix(uC0, uC1, vAge); gl_FragColor = vec4(c, vA*k); }`}),i=new Ol(t,n);return i.frustumCulled=!1,i.renderOrder=5,i}function Ym(s){let t=mi("hearth"),e=(r,a,o)=>new I(r,a,o),n=[],i=(r,a,o,l=1)=>lc({origin:e(r,a,o),count:60,life:9,spread:e(.5,.1,.5),vel:e(0,.8,0),wind:.9,size0:.5*l,size1:2.6*l,color0:7301732,color1:13618116,alpha:.5});n.push(i(t.x+2.4,2.45+4.8,t.z+1.6,1.1));for(let r of["house1","house3"]){let a=mi(r);n.push(i(a.x+.8,2.45+3.6,a.z-.4,.8))}for(let r of[-3.2,3.2]){let a=t.x+r,o=t.z+5.9,l=2.45+1.05;n.push(lc({origin:e(a,l,o),count:28,life:.9,spread:e(.2,.05,.2),vel:e(0,1.2,0),wind:.2,size0:.55,size1:.1,color0:16765034,color1:16730640,alpha:.9,additive:!0,flicker:.5})),n.push(lc({origin:e(a,l+.2,o),count:10,life:3.5,spread:e(.3,.1,.3),vel:e(0,1.5,0),wind:.5,size0:.2,size1:.04,color0:16756832,color1:16732192,alpha:.6,additive:!0}))}n.push(lc({origin:e(0,3.8,6),count:120,life:7,spread:e(60,3,50),vel:e(.05,.1,0),wind:.2,size0:.14,size1:.12,color0:14221178,color1:11992906,alpha:1,additive:!0,flicker:.9,night:!0}));for(let r of n)s.add(r);return n}var va,cc,jm=Nt(()=>{"use strict";Ee();ts();Xe();va={uNight:{value:0},uPx:{value:1}};cc=class{constructor(t,e=14){this.d=new ue;this.n=e;let n=new le,i=new Float32Array([0,0,.5,0,0,-.35,1,0,-.05,0,0,.5,-1,0,-.05,0,0,-.35,0,0,.5,0,.06,-.4,0,-.1,-.05]);n.setAttribute("position",new ve(i,3)),n.setAttribute("color",new ve(new Float32Array([1,1,1,.8,.82,.86,.9,.92,.95,1,1,1,.9,.92,.95,.8,.82,.86,1,1,1,.95,.95,.95,.85,.85,.85]),3)),n.computeVertexNormals();let r=new _e({vertexColors:!0,roughness:.9,side:wn});r.onBeforeCompile=a=>{a.uniforms.uTime=de.time,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float ph = instanceMatrix[3][0]*0.7 + instanceMatrix[3][2]*0.4;
          transformed.y += sin(uTime*7.0 + ph)*abs(position.x)*0.55 + (position.x != 0.0 ? 0.0 : 0.0);`)},this.mesh=new Ae(n,r,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,t.add(this.mesh)}update(t){for(let e=0;e<this.n;e++){let n=e*1.7,i=14+e%5*6,r=.18+e%3*.05,a=-48+Math.sin(e)*10,o=-10+e*11%40-10,l=t*r*(e%2?1:-1)+n,c=a+Math.cos(l)*i,h=o+Math.sin(l)*i*.7,u=18+e%4*2.5+Math.sin(t*.5+n)*1.2,d=-Math.sin(l)*(e%2?1:-1),p=Math.cos(l)*.7*(e%2?1:-1);this.d.position.set(c,u,h),this.d.rotation.set(0,Math.atan2(d,p)+Math.PI,Math.sin(t*.7+n)*.35),this.d.scale.setScalar(.5+e%3*.08),this.d.updateMatrix(),this.mesh.setMatrixAt(e,this.d.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}});var hc,$m=Nt(()=>{"use strict";Ee();Xe();cr();hc=class{constructor(t){this.el=t;this.target=new I(2,2.5,4);this.yaw=0;this.pitch=.92;this.dist=52;this.tT=new I(2,2.5,4);this.tYaw=0;this.tDist=52;this.keys=new Set;this.drag=!1;this.rpend=null;this.wasDrag=!1;this.lx=0;this.ly=0;this.mouse=new Tt(0,0);this.px=0;this.py=0;this.edge=!0;this.intro=0;this.introOn=!1;this.width=1;this.height=1;this.inside=!1;this.ray=new sa;this.cam=new He(38,1,.5,900),addEventListener("keydown",e=>{e.target.tagName!=="INPUT"&&(this.keys.add(e.code),e.code==="Space"&&(this.introOn=!1),e.code==="Home"&&(this.tT.set(2,2.5,4),this.tYaw=0,this.tDist=52))}),addEventListener("keyup",e=>this.keys.delete(e.code)),t.addEventListener("mousedown",e=>{e.button===2&&(this.rpend={x:e.clientX,y:e.clientY},this.wasDrag=!1),e.button===1&&(this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,e.preventDefault(),this.introOn=!1)}),addEventListener("mouseup",()=>{this.drag&&(this.el.style.cursor=""),this.drag=!1,this.rpend=null}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mouseenter",()=>this.inside=!0),t.addEventListener("mouseleave",()=>this.inside=!1),addEventListener("mousemove",e=>{if(this.mouse.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1),this.px=e.clientX,this.py=e.clientY,this.rpend&&!this.drag&&Math.hypot(e.clientX-this.rpend.x,e.clientY-this.rpend.y)>7&&(this.drag=!0,this.wasDrag=!0,this.lx=e.clientX,this.ly=e.clientY,this.introOn=!1,this.el.style.cursor="grabbing"),this.drag){let n=this.tDist*.0016,i=e.clientX-this.lx,r=e.clientY-this.ly;this.lx=e.clientX,this.ly=e.clientY,e.shiftKey?this.tYaw-=i*.005:this.pan(-i*n,-r*n)}}),t.addEventListener("wheel",e=>{e.preventDefault(),this.introOn=!1;let n=Math.exp(e.deltaY*.0012),i=We(this.tDist*n,14,120),r=this.groundAt(this.mouse);if(r){let a=1-i/this.tDist;this.tT.x+=(r.x-this.tT.x)*a*.6,this.tT.z+=(r.z-this.tT.z)*a*.6}this.tDist=i},{passive:!1})}moveTo(t,e){this.tT.set(t,2.5,e),this.introOn=!1}get dest(){return this.tT}pan(t,e){let n=Math.sin(this.tYaw),i=Math.cos(this.tYaw);this.tT.x+=t*i+e*n,this.tT.z+=-t*n+e*i}groundAt(t){this.ray.setFromCamera(t,this.cam);let e=this.ray.ray.origin,n=this.ray.ray.direction;if(n.y>-.01)return null;let i=(2.5-e.y)/n.y,r=new I;for(let a=0;a<4;a++)r.copy(e).addScaledVector(n,i),i=(At(r.x,r.z)-e.y)/n.y;return r.copy(e).addScaledVector(n,i)}update(t,e){let n=this.keys,i=this.tDist*.9*t*(n.has("ShiftLeft")?2:1),r=0,a=0;(n.has("KeyW")||n.has("ArrowUp"))&&(a-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(a+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(r+=1),this.edge&&this.inside&&!this.drag&&(this.px<5&&(r-=1),this.px>innerWidth-5&&(r+=1),this.py<5&&(a-=1),this.py>innerHeight-5&&(a+=1)),(r||a)&&(this.pan(r*i,a*i),this.introOn=!1),n.has("KeyQ")&&(this.tYaw+=t*1.1),n.has("KeyE")&&(this.tYaw-=t*1.1),n.has("KeyR")&&(this.tDist=We(this.tDist*(1-t*1.2),14,120)),n.has("KeyF")&&(this.tDist=We(this.tDist*(1+t*1.2),14,120)),this.tT.x=We(this.tT.x,-cn,cn),this.tT.z=We(this.tT.z,-cn,cn);let o=1-Math.exp(-t*9);if(this.introOn){this.intro+=t;let d=Math.min(1,this.intro/7.5),p=d*d*(3-2*d),f=new I(-58,22,30),x=new I(this.tT.x,0,this.tT.z);this.target.set(tn.lerp(-28,this.tT.x,p),2.5,tn.lerp(14,this.tT.z,p)),this.yaw=tn.lerp(-.7,this.tYaw,p),this.dist=tn.lerp(28,this.tDist,p),this.pitch=tn.lerp(.5,.92,p),d>=1&&(this.introOn=!1)}else this.target.lerp(this.tT,o),this.yaw+=(this.tYaw-this.yaw)*o,this.dist+=(this.tDist-this.dist)*o,this.pitch+=(.92-this.pitch)*o;let l=At(this.target.x,this.target.z);this.target.y+=(l-this.target.y)*o*.6;let c=Math.cos(this.pitch)*this.dist,h=Math.sin(this.yaw),u=Math.cos(this.yaw);this.cam.position.set(this.target.x+h*c,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z+u*c),this.cam.lookAt(this.target),this.introOn&&(this.cam.position.y+=Math.sin(e*.6)*.1)}resize(t,e){this.width=t,this.height=e,this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}}});var uc,Km=Nt(()=>{"use strict";Ee();ga();Xe();gi();uc=class{constructor(t,e){this.v=t;this.scene=e;this.flags=[];this.rings=[];this.built=!1;this.mat=ai("A");this.ray=new I}build(){if(this.built)return;let t=this.v.sim.villages;t.list.length&&(this.built=!0,t.list.forEach((e,n)=>{for(let o=0;o<3;o++){let l=o*2.1+n,c=3.2+o%2*.8,h=new Ot(xo(n+o,"A"),this.mat);h.scale.setScalar(.62),h.position.set(e.x+Math.cos(l)*c,At(e.x+Math.cos(l)*c,e.z+Math.sin(l)*c)-.05,e.z+Math.sin(l)*c),h.rotation.y=-l+1.2,h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let i=new Ot(new Qr(.07,.09,4.6,6),new _e({color:4862752}));i.position.set(e.x,At(e.x,e.z)+2.3,e.z),i.castShadow=!0,this.scene.add(i);let r=new Ot(new Zi(1.6,.9,.06),new _e({color:8947848,emissive:2236962}));r.position.set(e.x+.85,At(e.x,e.z)+4,e.z),this.scene.add(r),this.flags.push(r);let a=new Ot(new Qi(4.6,5,40,1,0,.01),new Te({color:16777215,transparent:!0,opacity:.8,side:wn,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(e.x,At(e.x,e.z)+.15,e.z),a.renderOrder=3,this.scene.add(a),this.rings.push(a)}))}update(){if(!this.built)return;let t=this.v.sim.villages,e=this.v.folks;t.list.forEach((n,i)=>{let r=n.owner<0?8947848:new at(yn[e[n.owner]].color).multiplyScalar(n.owner===1&&e[0]===e[1]?.55:1).getHex(),a=this.flags[i].material;a.color.setHex(r),a.emissive.setHex(r).multiplyScalar(.25);let o=Math.max(.02,n.trust/100),l=this.rings[i].geometry,c=Math.round(o*40);(this.rings[i].userData.key??-1)!==c&&(this.rings[i].userData.key=c,l.dispose(),this.rings[i].geometry=new Qi(4.6,5,40,1,0,Math.PI*2*o)),this.rings[i].material.color.setHex(r),this.rings[i].visible=n.owner>=0&&this.v.sim.fog.at(0,n.x,n.z)>0})}pick(t,e){if(!this.built)return-1;let n=-1,i=46;return this.v.sim.villages.list.forEach((r,a)=>{if(this.ray.set(r.x,At(r.x,r.z)+2,r.z).project(this.v.rc.cam),this.ray.z>1)return;let o=Math.hypot((this.ray.x*.5+.5)*innerWidth-t,(-this.ray.y*.5+.5)*innerHeight-e);o<i&&(i=o,n=a)}),n}}});var Zm,Ge,Jm,Qm,dc,t0=Nt(()=>{"use strict";Ee();ga();tr();Xe();Hn();tc();Do();Zm=Po,Ge=s=>document.getElementById(s),Jm=s=>s.map((t,e)=>t?`${t} ${Kn[e]}`:"").filter(Boolean).join(" \xB7 ")||"gratis",Qm={KeyH:Z.house,KeyL:Z.store,KeyG:Z.field,KeyK:Z.barracks,KeyY:Z.tower,KeyB:Z.camp,KeyV:Z.market,KeyN:Z.beacon},dc=class{constructor(t,e,n,i){this.v=t;this.scene=e;this.hideProp=i;this.meshes=[];this.selBld=-1;this.selVillage=-1;this.placing=0;this.shiftKeep=!1;this.ghost=null;this.ghostGeo={};this.ghostPos={x:0,z:0,ok:!1};this.matA=ai("A");this.matB=ai("B");this.ray=new sa;this.houseN=3;this.groveIdx=new Map;this.reedIdx=new Map;this.oreN=0;this.berryIdx=new Map;this.oreIdx=new Map;this.sig="";this.sigT=0;this.lastNodeTip=-1;this.toastT=0;this.mouse={x:0,y:0};this.collapse=new Map;this.growing=new Map;this.solTap={t:0,idle:!1};this._rb="";let r=t.sim.eco;this.nStatic=dr.length+2,this.statics=dr.map(m=>n[m.id]),this.meshes=this.statics.slice();let a=new jt;for(let m=0;m<6;m++){let g=m*1.05;a.add(Gt(.1,1),R(Math.cos(g)*.36,.55+m%2*.22,Math.sin(g)*.36),16777215,{})}let o=a.build(),l=r.nodes.filter(m=>m.kind==="bus").length,c=r.nodes.filter(m=>m.kind==="ore").length;this.berries=new Ae(o,new _e({color:13117500,roughness:.5,emissive:3802640}),Math.max(1,l));let h=new jt;for(let m=0;m<5;m++){let g=m*1.3;h.add(fe(.34,1.3+m%3*.35,5),R(Math.cos(g)*.7,.2,Math.sin(g)*.7,1,1,1,.15*m,g,.2),16777215,{})}this.ores=new Ae(h.build(),new _e({color:5231024,roughness:.3,metalness:.2,emissive:805436,flatShading:!0}),c+6*xi);let u=new jt;for(let m=0;m<7;m++){let g=m*.9;u.add(fe(.07,1.5+m%3*.4,4),R(Math.cos(g)*.4,.7,Math.sin(g)*.4,1,1,1,.12*(m%3-1),g,.1),16777215,{})}this.reeds=new Ae(u.build(),new _e({color:9224282,roughness:.8,flatShading:!0}),14*xi),this.reeds.count=0,this.reeds.frustumCulled=!1,this.reeds.castShadow=!0,e.add(this.reeds);let d=new jt;for(let m=0;m<4;m++){let g=m*1.6;d.add(fe(.9,2.6-m%2*.5,7),R(Math.cos(g)*.9,.2,Math.sin(g)*.9),16777215,{})}this.groves=new Ae(d.build(),new _e({color:4161338,roughness:.9,flatShading:!0}),10*xi),this.groves.count=0,this.groves.frustumCulled=!1,this.groves.castShadow=!0,e.add(this.groves);let p=new ue,f=0,x=0;r.nodes.forEach((m,g)=>{m.kind==="bus"?(p.position.set(m.x,At(m.x,m.z),m.z),p.scale.setScalar(1.15),p.rotation.set(0,g,0),p.updateMatrix(),this.berries.setMatrixAt(f,p.matrix),this.berryIdx.set(g,f++)):m.kind==="ore"&&(p.position.set(m.x,At(m.x,m.z)+.1,m.z),p.scale.setScalar(Math.max(.8,m.reach*.3)),p.rotation.set(0,g*2,0),p.updateMatrix(),this.ores.setMatrixAt(x,p.matrix),this.oreIdx.set(g,x++))}),this.oreN=x,this.berries.count=f,this.ores.count=x;for(let m of[this.berries,this.ores])m.frustumCulled=!1,m.castShadow=!0,m.instanceMatrix.needsUpdate=!0,e.add(m);this.outline=new zl(new le().setAttribute("position",new Zt(new Float32Array(12),3)),new Zs({color:15782522,depthTest:!1,transparent:!0})),this.outline.renderOrder=9,this.outline.frustumCulled=!1,this.outline.visible=!1,e.add(this.outline),this.bindUI(),this.bindSkifte()}geoFor(t,e=0){return t===Z.house?xo(e,"A"):t===Z.store?zu():t===Z.field?sc(e):t===Z.tower?Bu("A"):t===Z.camp?Om():t===Z.market?Bm():t===Z.beacon?Hm():Ou("A")}groundH(t,e,n,i){return Math.max(At(t,e),At(t-n,e-i),At(t+n,e-i),At(t-n,e+i),At(t+n,e+i))}update(t){let e=this.v.sim.eco;for(let i of e.buildings){if(i.id<this.nStatic)continue;let r=this.meshes[i.id];if(!r){let o=this.geoFor(i.kind,this.houseN++%5+i.id%5),l=new Ot(o,i.team?this.matB:this.matA);l.castShadow=!0,l.receiveShadow=!0,l.position.set(i.x,this.groundH(i.x,i.z,i.hw,i.hd)-(i.kind===Z.field?.02:.1),i.z),i.kind===Z.field&&l.scale.set(.62,1,.62),this.scene.add(l),this.meshes[i.id]=r=l}if(i.dead)continue;let a=i.done?1:.12+.88*i.prog/i.total;i.kind!==Z.field?r.scale.y=a:r.scale.y=.2+.8*a}for(let i of e.buildings){let r=this.meshes[i.id];if(r)if(i.dead){let a=(this.collapse.get(i.id)??0)+t;this.collapse.set(i.id,a),r.scale.y=Math.max(.01,1-a*1.3),r.visible=a<.9}else i.team!==0&&(r.visible=this.v.sim.fog.at(0,i.x,i.z)>0)}for(let i of e.events.splice(0))if(i.kind==="msg")this.toast(i.text);else if(i.kind==="node")this.addNode(i.node);else if(i.kind==="shift")this.shiftEvent(i);else if(i.kind==="depleted"){let r=e.nodes[i.node];this.nodeGone(i.node,r)}else if(i.kind==="built"){let r=e.buildings[i.bld];r.team===0&&r.id>=this.nStatic&&(this.toast(Co[r.kind]+" klar"),Ke.build())}this.growGroves(t),this.toastT-=t,this.toastT<0&&(Ge("toast").style.opacity="0"),this.sigT-=t,this.updateGhost();let n=this.selBld>=0?e.buildings[this.selBld]:null;if(this.outline.visible=!!n,n){let i=this.outline.geometry.attributes.position,r=.5;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,o],l)=>{let c=a*(n.hw+r),h=o*(n.hd+r)+n.cz,u=n.x+c*n.c+h*n.s,d=n.z-c*n.s+h*n.c;i.setXYZ(l,u,At(u,d)+.25,d)}),i.needsUpdate=!0}this.refresh(!1)}restoreNodes(t){this.v.sim.eco.nodes.forEach((e,n)=>{n>=t&&e.alive&&this.addNode(n),n<t&&!e.alive&&this.nodeGone(n,e)});for(let e of this.v.sim.eco.buildings)e.dead&&this.collapse.set(e.id,1)}nodeGone(t,e){if(this.growing.delete(t),e.kind==="reed"){let n=this.reedIdx.get(t);n!==void 0&&(this.reeds.setMatrixAt(n,new Yt().makeScale(0,0,0)),this.reeds.instanceMatrix.needsUpdate=!0)}else if(e.kind==="bus"){this.hideProp("bus",e.idx);let n=this.berryIdx.get(t);n!==void 0&&(this.berries.setMatrixAt(n,new Yt().makeScale(0,0,0)),this.berries.instanceMatrix.needsUpdate=!0)}else if(e.kind==="ore"){let n=this.oreIdx.get(t);n!==void 0&&(this.ores.setMatrixAt(n,new Yt().makeScale(0,0,0)),this.ores.instanceMatrix.needsUpdate=!0)}else if(e.kind==="sapl"){let n=this.groveIdx.get(t);n!==void 0&&(this.groves.setMatrixAt(n,new Yt().makeScale(0,0,0)),this.groves.instanceMatrix.needsUpdate=!0)}else e.kind!=="field"&&e.idx>=0&&this.hideProp(e.kind,e.idx)}growGroves(t){if(!this.growing.size)return;let e=new ue;for(let[n,i]of this.growing){let r=this.v.sim.eco.nodes[n],a=Math.min(1,i+t/6);e.position.set(r.x,At(r.x,r.z),r.z),e.rotation.set(0,n,0),e.scale.setScalar(.1+a*1.05),e.updateMatrix(),this.groves.setMatrixAt(this.groveIdx.get(n),e.matrix),a>=1?this.growing.delete(n):this.growing.set(n,a)}this.groves.instanceMatrix.needsUpdate=!0}addNode(t){let e=this.v.sim.eco.nodes[t],n=new ue;if(n.position.set(e.x,e.kind==="ore"?At(e.x,e.z)+.1:At(e.x,e.z)+.05,e.z),n.rotation.set(0,t*2,0),e.kind==="ore")n.scale.setScalar(1.1),n.updateMatrix(),this.ores.setMatrixAt(this.oreN,n.matrix),this.oreIdx.set(t,this.oreN++),this.ores.count=this.oreN,this.ores.instanceMatrix.needsUpdate=!0;else if(e.kind==="sapl"){n.scale.setScalar(.1),n.position.y=At(e.x,e.z),n.updateMatrix();let i=this.groves.count++;this.groves.setMatrixAt(i,n.matrix),this.groveIdx.set(t,i),this.growing.set(t,0)}else if(e.kind==="reed"){n.scale.setScalar(1.2),n.updateMatrix();let i=this.reeds.count++;this.reeds.setMatrixAt(i,n.matrix),this.reedIdx.set(t,i),this.reeds.instanceMatrix.needsUpdate=!0}}shiftEvent(t){let e=this.v.sim.skifte,n=Nc[t.node??0];t.text==="warn"&&Ke.horn(),t.text==="done"&&(Ke.shift(),this.v.shiftShow(t.node??0)),t.text==="warn"&&e.revealed(0)?this.toast(`Skifte ${Uc[t.bld??0]} nalkas: ${n}`):t.text==="done"?this.toast(`Skiftet kom: ${n}. Kartan har \xE4ndrats`):t.text==="follow"&&t.unit===0&&this.toast("Du har l\xE4rt dig Skiftet")}skHud(){let t=this.v.sim,e=t.skifte,n=t.eco,i=Ge("skbtn"),r=Ge("skban"),a=Ge("skpop"),o=Ge("science"),l=t.research.available(0);o.hidden=!this.v.started||!e.level[0]||t.winner>=0,o.textContent=l?"Forskning +"+l:"Forskning",t.winner>=0&&(Ge("tracks").hidden=!0);let c=e.cost(0),h=f=>["Mat","Virke","Malm"].map((x,m)=>f[m]?`${f[m]} ${x}`:"").filter(Boolean).join(" + "),u=e.level[0]===e.stage&&!e.pending&&e.stage<xi,d=e.level[0]<e.stage&&e.follow[0]<0,p=e.pending&&t.folk[0]!==1&&e.pending.team!==0&&e.pending.at-t.tick>600;if(e.pending&&p)r.style.display="block",r.innerHTML="<b>N\xE5got r\xF6r sig i v\xE4rlden</b><br><small>St\xE4ppvandrarna hade sett det komma. Du f\xE5r veta mer om en stund.</small>";else if(e.pending){let f=Math.max(0,Math.ceil((e.pending.at-t.tick)/20));r.style.display="block",r.innerHTML=`<b>Skiftet kommer: ${Nc[e.pending.variant]}</b> om ${f} s<br><small>${e.pending.variant===2?"Storm: skogen rycks upp och nya lundar v\xE4xer.":e.pending.variant?"Havet drar sig tillbaka. Strandn\xE4ra byggnader st\xE5r kvar, ny malm visar sig.":"Havet stiger. Byggnader n\xE4ra stranden rasar, ny vass v\xE4xer p\xE5 vattnet."}</small>`}else e.follow[0]>=0?(r.style.display="block",r.textContent=`Du l\xE4r dig Skiftet: ${Math.max(0,Math.ceil((e.follow[0]-t.tick)/20))} s`):r.style.display="none";if(e.pending?.variant===0&&!p){let f=n.buildings.filter(x=>!x.dead&&x.team===0&&e.threatened(0,x.x,x.z));r.innerHTML+="<br>Hotade byggnader p\xE5 minikartan \xB7 "+f.length}if(r.style.display==="block"&&(a.style.display="none"),i.style.display=e.level[0]>=xi||!u&&!d&&e.follow[0]<0&&!e.pending||t.winner>=0?"none":"inline-block",u)i.textContent=`Skifte ${Uc[e.stage]}`,i.title=c?h(c):"",i.classList.add("go");else if(d){let f=Math.max(0,Math.ceil((1800-(t.tick-e.lastDone))/20));i.textContent=f>0?`Eftersken: halv kostnad ${f} s`:"L\xE4r Skiftet",i.title=c?h(c):"",i.classList.toggle("go",f>0)}else i.style.display="none";!u&&!d&&(a.style.display="none")}bindSkifte(){let t=Ge("skpop");Ge("skbtn").addEventListener("click",()=>{Ge("tracks").hidden=!0;let e=this.v.sim,n=e.skifte;if(n.level[0]<n.stage){e.command({type:"shift",ids:[],kind:0,team:0});return}let i=n.cost(0);if(!i)return;let r=[0,1,2].every(c=>e.eco.res[c]>=i[c]),a=(c,h,u)=>`<button data-v="${c}" class="${r?"":"no"}"><b>${h}</b>${u}<br><small>${["Mat","Virke","Malm"].map((d,p)=>i[p]?i[p]+" "+d:"").filter(Boolean).join(" + ")}</small></button>`,o=e.folk[0]===3?a(2,"Storm","Havsvandrarnas eget Skifte: en del av skogen rycks upp, nya lundar v\xE4xer p\xE5 \xF6ppna platser. Havet st\xE5r still."):"",l=e.eco.buildings.filter(c=>!c.dead&&c.team===0&&n.threatened(0,c.x,c.z));t.innerHTML=a(0,"V\xE5tt \xB7 "+l.length+(l.length===1?" hotad byggnad":" hotade byggnader"),"Havet stiger. L\xE5ga byggnader rasar, b\xE4rbuskar och malm i l\xE5gland f\xF6rsvinner. Ny vass ger Mat. Nya v\xE4gar st\xE4ngs.")+a(1,"Torrt","Havet sjunker. Nya passager \xF6ppnas, ny malm i den torra botten, en del b\xE4rbuskar vissnar.")+o,t.style.display=t.style.display==="flex"?"none":"flex",t.onmouseleave=()=>{this.v.preview=-1},t.querySelectorAll("button").forEach(c=>{c.onmouseenter=c.onfocus=()=>{this.v.preview=Number(c.dataset.v)}}),t.querySelectorAll("button").forEach(c=>c.onclick=()=>{if(!r){this.toast("F\xF6r lite resurser");return}e.command({type:"shift",ids:[],kind:parseInt(c.dataset.v,10),team:0}),t.style.display="none"})})}toast(t){/^(För lite|Här går det inte)/.test(t)&&Ke.err();let e=Ge("toast");e.textContent=t,e.style.opacity="1",this.toastT=2.6}nodeAt(t,e,n=30){let i=this.v.sim.eco,r=new I,a=-1,o=n;for(let l=0;l<i.nodes.length;l++){let c=i.nodes[l];if(!c.alive)continue;let h=c.kind==="field"?.2:c.type===1?1.6:c.type===2?.9:.5;if(r.set(c.x,At(c.x,c.z)+h,c.z).project(this.v.rc.cam),r.z>1)continue;let u=Math.hypot((r.x*.5+.5)*innerWidth-t,(-r.y*.5+.5)*innerHeight-e);u<o&&(o=u,a=l)}return a}buildingAt(t,e){let n=this.v.sim.eco;this.ray.setFromCamera(new Tt(t/innerWidth*2-1,-(e/innerHeight)*2+1),this.v.rc.cam);let i=-1,r=1e9;for(let a of n.buildings){let o=this.meshes[a.id];if(!o||a.kind===Z.field&&!1||a.kind===Z.tower)continue;let l=this.ray.intersectObject(o,!1);l.length&&l[0].distance<r&&(r=l[0].distance,i=a.id)}return i}selectBld(t){this.selBld=t,this.selVillage=-1,this.refresh(!0)}selectVillage(t){this.selVillage=t,this.selBld=-1,this.refresh(!0)}startPlace(t){if(this.v.amoveMode=!1,this.cancelPlace(),![...this.v.selected].filter(i=>this.v.sim.type[i]===0).length)return;this.placing=t;let n=new Ot(this.geoFor(t,1),new Te({color:6750088,transparent:!0,opacity:.45,depthWrite:!1}));t===Z.field&&n.scale.set(.62,1,.62),n.renderOrder=6,this.scene.add(n),this.ghost=n,this.v.canvas.style.cursor="copy"}cancelPlace(){this.ghost&&(this.scene.remove(this.ghost),this.ghost.material.dispose(),this.ghost=null),this.placing=0,this.v.canvas.style.cursor=""}updateGhost(){if(!this.ghost)return;let t=this.v.rc.groundAt(new Tt(this.mouse.x/innerWidth*2-1,-(this.mouse.y/innerHeight)*2+1));if(!t)return;let[e,n]=mr[this.placing],i=Math.round(t.x*2)/2,r=Math.round(t.z*2)/2,a=this.v.sim.eco.canPlace(this.placing,i,r,0);this.ghostPos={x:i,z:r,ok:!a},this.ghost.position.set(i,this.groundH(i,r,e,n)+.05,r),this.ghost.material.color.setHex(a?16733508:6750088)}tryPlace(){if(!this.placing)return!1;if(!this.ghostPos.ok)return this.toast(this.v.sim.eco.canPlace(this.placing,this.ghostPos.x,this.ghostPos.z,0)??"V\xE4lj en plats p\xE5 marken"),!0;let t=[...this.v.selected].filter(e=>this.v.sim.type[e]===0).sort((e,n)=>e-n);return this.v.sim.command({type:"build",ids:t,kind:this.placing,x:this.ghostPos.x,z:this.ghostPos.z}),this.shiftKeep||this.cancelPlace(),!0}context(t,e,n,i,r=!1){let a=this.v,o=a.sim,l=[...a.selected];if(this.placing)return this.cancelPlace(),!0;if(!l.length&&this.selBld>=0){let d=o.eco.buildings[this.selBld];if(!d||!o.eco.trainable(d).length)return!0;let p=this.nodeAt(t,e);return o.command({type:"rally",ids:[],bld:d.id,x:n,z:i,node:p}),a.flash(p>=0?o.eco.nodes[p].x:n,p>=0?o.eco.nodes[p].z:i),!0}let c=l.filter(d=>o.type[d]===0);if(!c.length)return!1;let h=this.buildingAt(t,e);if(h>=0){let d=o.eco.buildings[h];if(d.team===0&&!d.done){o.command({type:"assist",append:r,ids:c,bld:h});let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}}let u=this.nodeAt(t,e);if(u>=0){o.command({type:"gather",append:r,ids:c,node:u});let d=o.eco.nodes[u];a.flash(d.x,d.z);let p=l.filter(f=>o.type[f]!==0);return p.length&&o.command({type:"move",append:r,ids:p,x:n,z:i}),!0}return!1}hover(t,e){this.mouse.x=t,this.mouse.y=e;let n=Ge("tip");if(this.v.amoveMode){n.style.display="none",this.v.canvas.style.cursor="crosshair";return}if(this.placing){n.style.display="none";return}let i=this.nodeAt(t,e,24);if(i<0){n.style.display="none",this.v.canvas.style.cursor="";return}let r=this.v.sim.eco.nodes[i],a=r.kind==="sapl"?"Ny lund":r.kind==="reed"?"Vass":r.kind==="bus"?"B\xE4rbuske":r.kind==="ore"?"Malm\xE5der":r.kind==="field"?"\xC5ker":"Tr\xE4d";n.style.display="block",n.style.left=t+14+"px",n.style.top=e+14+"px",n.textContent=r.kind==="field"?a:`${a} \xB7 ${r.amt} ${Kn[Math.min(2,r.type)]} kvar`;let o=[...this.v.selected].some(l=>this.v.sim.type[l]===0);o&&(n.textContent+=" \xB7 H\xF6gerklicka f\xF6r att samla"),this.v.canvas.style.cursor=o?"pointer":""}bindUI(){addEventListener("keydown",t=>{if(t.target.tagName!=="INPUT"&&!(!this.v.started||this.v.paused||this.v.sim.winner>=0)){if(t.code in Qm&&[...this.v.selected].some(e=>this.v.sim.type[e]===0)){let e=Qm[t.code];Ta[e]!==void 0&&Ta[e]!==this.v.sim.folk[0]?this.toast("Det \xE4r inte ditt folks byggnad"):this.startPlace(e)}if(t.code==="KeyT"&&this.selBld>=0){let e=this.v.sim.eco.buildings[this.selBld],n=this.v.sim.eco.trainable(e)[0];n!==void 0&&this.v.sim.command({type:"train",ids:[],bld:e.id,utype:n})}t.code==="Period"&&this.selectIdle(),t.code==="Comma"&&this.selectSoldiers(!0),(t.code==="Slash"||t.code==="Minus"||t.code==="NumpadSubtract")&&this.selectSoldiers(!1),this.shiftKeep=t.shiftKey}}),addEventListener("keyup",t=>{this.shiftKeep=t.shiftKey}),Ge("selpanel").addEventListener("click",t=>{let e=t.target.closest("[data-a]");if(!e||e.disabled)return;let n=e.dataset.a,i=+e.dataset.n;n==="build"?this.startPlace(i):n==="train"?this.v.sim.command({type:"train",ids:[],bld:this.selBld,utype:i}):n==="feed"?this.v.sim.command({type:"feed",ids:[],kind:i}):n==="trade"?this.v.sim.command({type:"trade",ids:[],kind:i}):n==="pack"?this.v.sim.command({type:"pack",ids:[],tbld:this.selBld}):n==="cancel"&&this.v.sim.command({type:"cancel",ids:[],bld:this.selBld,slot:i})}),Ge("idle").addEventListener("click",()=>this.selectIdle()),Ge("idlesol").addEventListener("click",()=>this.selectSoldiers(!0)),Ge("allsol").addEventListener("click",()=>this.selectSoldiers(!1))}soldiers(t){let e=this.v.sim,n=e.combat,i=[];for(let r=0;r<e.count;r++)e.team[r]===0&&n.alive[r]&&e.type[r]!==0&&(!t||e.ord[r]===0&&n.tgt[r]<0&&n.tgtB[r]<0)&&i.push(r);return i}selectSoldiers(t){let e=this.soldiers(t);if(!e.length){this.toast(t?"Inga lediga soldater":"Inga soldater");return}this.v.setSelection(e),this.selBld=-1;let n=performance.now();if(t||this.solTap.idle===t&&n-this.solTap.t<450){let i=this.v.centre(e);i&&this.v.rc.moveTo(i.x,i.z)}this.solTap={t:n,idle:t},this.toast(`${e.length} ${t?"lediga soldater":"soldater"} valda. H\xF6gerklicka d\xE4r de ska g\xE5.`)}selectIdle(){let t=this.v.sim.eco.idleWorkers(0);if(!t.length){this.toast("Inga lediga arbetare");return}this.v.setSelection(t),this.selBld=-1;let e=this.v.centre(t);e&&this.v.rc.moveTo(e.x,e.z)}refresh(t){let e=this.v.sim.eco,n=this.v.sim,i=e.idleWorkers(0).length,r=e.pop(0,!1),a=e.popCap(0),o=`<span class="r r0">${Kn[0]} <b>${e.res[0]}</b></span><span class="r r1">${Kn[1]} <b>${e.res[1]}</b></span><span class="r r2">${Kn[2]} <b>${e.res[2]}</b></span><span class="r rp ${r>=a?"full":""}">Folk <b>${r}/${a}</b></span>`;o!==this._rb&&(Ge("resvals").innerHTML=o,this._rb=o),this.skHud();let l=Ge("idle");l.innerHTML=`Lediga arbetare ${i} <kbd>.</kbd>`,l.classList.toggle("on",i>0);let c=this.soldiers(!0).length,h=this.soldiers(!1).length,u=Ge("idlesol");u.innerHTML=`Lediga soldater ${c} <kbd>,</kbd>`,u.classList.toggle("on",c>0),Ge("allsol").innerHTML=`Alla soldater ${h} <kbd>-</kbd>`,this.v.selected.size&&this.selBld>=0&&(this.selBld=-1),e.buildings[this.selBld]?.dead&&(this.selBld=-1);let d=this.selBld>=0?e.buildings[this.selBld]:null,p=[...this.v.selected].some(b=>n.type[b]===0),f=n.villages,x=this.selVillage>=0?f.list[this.selVillage]:null,m=JSON.stringify([x?[x.owner,x.trust>>2,e.res[0]>=60]:0,f.on?f.held(0)*3+f.held(1):0,this.v.selSig(),this.selBld,d?[d.prog*20/Math.max(1,d.total)|0,d.queue,d.timer/20|0,d.done]:0,p?[e.res[0]>>4,e.res[1]>>3,e.res[2]>>3,this.placing]:0,e.res.slice(0,3).map(b=>b>=0?1:0),this.afford(d)]);if(!t&&m===this.sig)return;this.sig=m;let g=Ge("selpanel");if(x&&!d){let b=x.owner===0,v=x.owner===1;g.innerHTML=`<div class="tot">${x.name} (by)</div><div class="bar"><i style="width:${x.trust|0}%"></i></div><div class="sub">Trohet ${x.trust|0} %. ${b?"Du f\xF6rs\xF6rjer byn: 20 Mat per minut.":v?"Datorn f\xF6rs\xF6rjer byn. Plundra den med soldater f\xF6r att skaka trohet.":"Ingen f\xF6rs\xF6rjer byn."} F\xF6rbundsseger: h\xE5ll tre byar med minst 50 % trohet i fem minuter.</div><div class="btns"><button data-a="feed" data-n="${this.selVillage}" ${b||e.res[0]>=60?"":'class="no"'}>${b?"Sl\xE4pp byn":"F\xF6rs\xF6rj byn <small>60 Mat + 20 Mat/min</small>"}</button></div>`;return}if(d){let b=`<div class="tot">${Co[d.kind]}${d.team?" (fiende)":""}</div>`;if(!d.done)b+=`<div class="bar"><i style="width:${100*d.prog/d.total|0}%"></i></div><div class="sub">Byggs ${100*d.prog/d.total|0}%. H\xF6gerklicka med arbetare f\xF6r att hj\xE4lpa till.</div>`;else{let v=this.v.sim.eco.trainable(d);if(v.length){b+='<div class="btns">';for(let y of v){let T=y===3&&!n.skifte.level[0],S=!T&&this.canAfford(nn[y]);b+=`<button data-a="train" data-n="${y}" ${S?"":'class="no"'}>${Zm[y]}<small>${T?"Kr\xE4ver Skifte I":Jm(nn[y])+" \xB7 "+Ea[y]/20+" s"}</small></button>`}b+="</div>",d.queue.length&&(b+='<div class="chips">',d.queue.forEach((y,T)=>{b+=`<span class="chip" data-a="cancel" data-n="${T}" title="Avbryt">${Zm[y]}${T===0?" "+Math.ceil(d.timer/20)+" s":""} \u2715</span>`}),b+="</div>"),b+='<div class="sub">H\xF6gerklicka f\xF6r att v\xE4lja samlingsplats. T tr\xE4nar f\xF6rsta enheten.</div>'}else d.kind===Z.house?b+='<div class="sub">Ger +'+(8+2*n.research.levels[0][1])+" i folkgr\xE4ns.</div>":d.kind===Z.store?b+='<div class="sub">Arbetare l\xE4mnar virke och malm h\xE4r.</div>':d.kind===Z.field?b+='<div class="sub">H\xF6gst 5 arbetare, tar aldrig slut.</div>':d.kind===Z.tower&&(b+='<div class="sub">Skjuter mot fiender inom 12 meter.</div>')}d.done&&(b+=this.folkExtra(d)),g.innerHTML=b;return}this.v.renderUnitPanel(g,p?this.buildMenu():"")}folkExtra(t){let e="";if(t.kind===Z.camp&&t.team===0&&(e+='<div class="btns"><button data-a="pack">Packa l\xE4gret <small>50 Virke tillbaka</small></button></div><div class="sub">+4 i folkgr\xE4ns, arbetare l\xE4mnar h\xE4r. Packa och bygg om d\xE4r du beh\xF6ver.</div>'),t.kind===Z.market&&t.team===0){e+='<div class="sub">V\xE4xla 100 mot 75 (25 % f\xF6rlust). Hyrlingar kostar Malm och f\xF6rsvinner efter 5 min.</div><div class="btns">';for(let n=0;n<3;n++)for(let i=0;i<3;i++)n!==i&&(e+=`<button data-a="trade" data-n="${n*3+i}" ${this.v.sim.eco.res[n]>=100?"":'class="no"'}>100 ${Kn[n]} \u2192 75 ${Kn[i]}</button>`);e+="</div>"}return e}afford(t){return[this.canAfford(Pn[1]),this.canAfford(Pn[2]),this.canAfford(Pn[3]),this.canAfford(Pn[4]),t?nn.map((e,n)=>this.canAfford(nn[n])?1:0):0,[0,1,2].map(e=>this.v.sim.eco.res[e]>=100?1:0)]}canAfford(t){let e=this.v.sim.eco.res;return e[0]>=t[0]&&e[1]>=t[1]&&e[2]>=t[2]}buildMenu(){let t=[[Z.house,"H"],[Z.store,"L"],[Z.field,"G"],[Z.barracks,"K"]],e=this.v.sim.folk[0];return t.push(e===0?[Z.tower,"Y"]:e===1?[Z.camp,"B"]:e===2?[Z.market,"V"]:[Z.beacon,"N"]),'<div class="btns build">'+t.map(([n,i])=>`<button data-a="build" data-n="${n}" ${this.canAfford(Pn[n])?"":'class="no"'}>${Co[n]} <kbd>${i}</kbd><small>${Jm(Pn[n])} \xB7 ${Ao[n]/20} s</small></button>`).join("")+"</div>"}}});var fc,pc,e0=Nt(()=>{"use strict";Ee();Xe();gi();gi();fc=class{constructor(t,e,n){this.v=t;this.cam=n;this.ver=-1;this.on=!0;let i=t.sim.fog.n;this.data=new Uint8Array(new ArrayBuffer(i*i)),this.tex=new Jr(this.data,i,i,eo,wi),this.tex.minFilter=rn,this.tex.magFilter=rn,this.tex.needsUpdate=!0,this.mat=new pe({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:this.tex},uInv:{value:new Yt},uCamW:{value:new Yt},uCam:{value:new I},uO:{value:t.sim.grid.ox},uN:{value:i}},vertexShader:"varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",fragmentShader:`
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
        }`}),this.mesh=new Ot(new ke(2,2),this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100,e.add(this.mesh)}update(){let t=this.v.sim.fog;if(this.mesh.visible=this.on,t.version!==this.ver){this.ver=t.version;let e=t.state[0];for(let n=0;n<e.length;n++)this.data[n]=e[n]===0?0:e[n]===1?118:255;this.tex.needsUpdate=!0}this.cam.updateMatrixWorld(),this.mat.uniforms.uInv.value.copy(this.cam.projectionMatrixInverse),this.mat.uniforms.uCamW.value.copy(this.cam.matrixWorld),this.mat.uniforms.uCam.value.setFromMatrixPosition(this.cam.matrixWorld)}},pc=class{constructor(t,e){this.v=t;this.tr=[];this.d=new ue;let n=new ke(1,1),i=900;this.fill=new Ji(new Float32Array(i),1),n.setAttribute("aFill",this.fill);let r=new pe({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute float aFill; varying float vF; varying vec2 vU; void main(){ vec4 c = modelViewMatrix * instanceMatrix * vec4(0.,0.,0.,1.); vec2 s = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); c.xy += position.xy * s; gl_Position = projectionMatrix * c; vF = aFill; vU = position.xy + 0.5; }",fragmentShader:"varying float vF; varying vec2 vU; void main(){ if (vU.y < 0.12 || vU.y > 0.88 || vU.x < 0.02 || vU.x > 0.98) { gl_FragColor = vec4(0.0,0.0,0.0,0.85); return; } float on = step(vU.x, vF); vec3 c = mix(vec3(0.9,0.2,0.15), vec3(0.35,0.85,0.3), smoothstep(0.25, 0.6, vF)); gl_FragColor = vec4(mix(vec3(0.12), c, on), 0.95); }"});this.bars=new Ae(n,r,i),this.bars.frustumCulled=!1,this.bars.renderOrder=50,this.bars.count=0,e.add(this.bars);let a=new _s(.1,0),o=new Te({color:14209208});for(let l=0;l<40;l++){let c=new Ot(a,o);c.visible=!1,e.add(c),this.tr.push({m:c,t:9,a:new I,b:new I,arc:0})}}shot(t,e){let n=this.tr.find(i=>i.t>=1);n&&(n.t=0,n.a.copy(t),n.b.copy(e),n.arc=.6+t.distanceTo(e)*.12,n.m.visible=!0)}update(t,e){let n=this.v.sim,i=this.v.acc*20,r=0,a=this.fill.array,o=n.fog,l=(c,h,u,d,p)=>{r>=900||(this.d.position.set(c,h,u),this.d.scale.set(p,.13*Math.max(1,p/1.1),1),this.d.updateMatrix(),this.bars.setMatrixAt(r,this.d.matrix),a[r]=d,r++)};for(let c=0;c<n.count;c++){if(!n.combat.alive[c])continue;let h=n.type[c],u=n.combat.hp[c];if(u>=Oo[h]&&!this.v.selected.has(c))continue;let d=(n.px[c]+(n.x[c]-n.px[c])*i)/256,p=(n.pz[c]+(n.z[c]-n.pz[c])*i)/256;n.team[c]!==0&&o.at(0,d,p)!==2||l(d,At(d,p)+(h===4?2.5:1.85)*e,p,u/Oo[h],h===4?1.5:1.1*e)}for(let c of n.eco.buildings)c.dead||c.hp>=os[c.kind]||c.kind===3||c.team!==0&&o.at(0,c.x,c.z)===0||l(c.x,At(c.x,c.z)+5,c.z,c.hp/os[c.kind],3.2);this.bars.count=r,this.bars.instanceMatrix.needsUpdate=!0,this.fill.needsUpdate=!0;for(let c of this.tr){if(c.t>=1)continue;c.t+=t*4.5;let h=Math.min(1,c.t);c.m.position.lerpVectors(c.a,c.b,h),c.m.position.y+=Math.sin(h*Math.PI)*c.arc,c.t>=1&&(c.m.visible=!1)}}}});var Wu,iM,De,ki,n0=Nt(()=>{"use strict";Ee();Iu();Gu();ga();Km();Xe();rs();Ms();t0();e0();Hn();Ra();tc();gi();Hn();Uo();Wu=Po,iM=["worker","holder","slinger","runner","chief","breaker","rider","hireling","stormer","guard","archer","bodyguard","wavebreaker"],De=s=>document.getElementById(s),ki=class s{constructor(t,e,n,i,r){this.scene=t;this.rc=e;this.canvas=n;this.selected=new Set;this.groups=[];this.agents=[];this.formation=0;this.preview=-1;this.acc=0;this.started=!1;this.level=1;this.over=!1;this.amoveMode=!1;this.lastGroupKey="";this.lastGroupT=0;this.markerT=9;this.box=De("selbox");this.down=null;this.boxing=!1;this.mini=De("mini");this.miniDrag=!1;this.tmp=new I;this.d=new ue;this.lastTap={t:0,id:-1};this.selDirty=!0;this.saveT=0;this.tipsT=0;this.tipOff=!1;this.tutIdx=0;this.persona=0;this.paused=!1;this.camp=-1;this.folks=[0,0];this.league=!1;this.goalT=0;this.altKeep=!1;this.rdown=null;this.miniFogVer=-1;this.shiftCv=null;this.shiftVer=-1;this.shiftPulse=0;this.forecastKey="";this.forecastCanvas=document.createElement("canvas");this.sim=new xr(Lc(),1200),this.sim.setupMatch(),this.crowd=new xa(t,500);let a=[new at(ce.teamA),new at(ce.teamB)],o=new Qi(.34,.54,20);o.rotateX(-Math.PI/2);let l=new Te({transparent:!0,opacity:.85,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.discs=new Ae(o,l,1200),this.discs.frustumCulled=!1,this.discs.renderOrder=2,this.discs.count=0,t.add(this.discs);let c=new Qi(.58,.72,24);c.rotateX(-Math.PI/2);let h=new Te({color:16777215,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.rings=new Ae(c,h,1200),this.rings.frustumCulled=!1,this.rings.renderOrder=3,this.rings.count=0,t.add(this.rings);let u=new Qi(.7,.9,28);u.rotateX(-Math.PI/2),this.marker=new Ot(u,new Te({color:15782522,transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),this.marker.visible=!1,this.marker.renderOrder=4,t.add(this.marker),this.discs.userData.col=a,this.syncAgents(),this.ecoV=new dc(this,t,i,r),this.vv=new uc(this,t),this.fogV=new fc(this,t,e.cam),this.cv=new pc(this,t),this.miniBase=this.buildMiniBase(),this.bind()}freeNear(t,e){let n=(i,r)=>!this.sim.isBlocked(i,r)&&!this.sim.isBlocked(i+.5,r)&&!this.sim.isBlocked(i-.5,r)&&!this.sim.isBlocked(i,r+.5)&&!this.sim.isBlocked(i,r-.5);for(let i=0;i<14;i+=.9)for(let r=0;r<6.3;r+=.7){let a=t+Math.cos(r)*i,o=e+Math.sin(r)*i;if(n(a,o))return[a,o]}return[NaN,NaN]}addUnit(t,e,n,i){if(Number.isNaN(n))return-1;let r=this.sim.spawn(t,e,n,i);return r<0?-1:(this.syncAgents(),r)}syncAgents(){let t=this.sim;for(let e=this.agents.length;e<t.count;e++){if(!t.combat.alive[e]){this.agents[e]=null;continue}let n=t.type[e],i=t.team[e];this.agents[e]=this.crowd.add({type:iM[n],team:i?"B":"A",x:t.wx(e),z:t.wz(e),yaw:i?Math.PI/2:-Math.PI/2,mode:"idle",speed:Oc[n],loop:!1,route:[]})}}stress(t){let e=12345,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),i=this.freeNear(2,32),r=i[0],a=i[1],o=[];for(let h=0;h<t;h++){let u=h&1,d=[1,1,2,3][h>>1&3],[p,f]=this.freeNear(r+(u?24:-24)+(n()-.5)*10,a+(n()-.5)*20),x=this.addUnit(d,u,p,f);x>=0&&o.push(x)}for(let h of o);let l=o.filter(h=>this.sim.team[h]===0),c=o.filter(h=>this.sim.team[h]===1);return this.sim.command({type:"move",ids:l,x:r+2,z:a}),this.sim.command({type:"move",ids:c,x:r-2,z:a}),{cx:r,cz:a}}posOf(t){let e=this.sim;return t<0||t>=e.count?null:new I(e.wx(t),At(e.wx(t),e.wz(t)),e.wz(t))}bldPos(t){let e=this.sim.eco.buildings[t];return e?new I(e.x,At(e.x,e.z)+1.5,e.z):null}visible(t){return this.sim.combat.alive[t]===1&&(this.sim.team[t]===0||this.sim.fog.at(0,this.sim.wx(t),this.sim.wz(t))===2)}save(t=!1){if(!this.started||this.sim.winner>=0)return!1;try{let e={v:mo,map:Ce,seed:window.__seed,level:this.level,persona:this.persona,state:Em(this.sim)};return localStorage.setItem(t?"skiftet.auto5":"skiftet.manual5",JSON.stringify(e)),!0}catch{return!1}}static hasSave(t=!1){try{return!!localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5")}catch{return!1}}load(t=!1){try{let e=localStorage.getItem(t?"skiftet.auto5":"skiftet.manual5");if(!e)throw new Error("Ingen sparfil");let n=JSON.parse(e);if(n.v!==mo||!Number.isInteger(n.seed)||![0,1].includes(n.map))throw new Error("Version");if(this.started||n.map!==Ce||n.seed!==window.__seed){location.href=location.pathname+"?seed="+n.seed+(n.map?"&map=1":"")+"&load="+(t?"auto":"manual");return}let i=Tm(Lc(),n.state),r=this.sim.eco.nodes.length;this.sim=i,this.level=n.level,this.persona=n.persona,this.folks=i.folk.slice(),this.applyColors(),this.camp=i.scn?.idx??-1,this.league=i.villages.on,this.league&&this.vv.build(),this.ecoV.restoreNodes(r),this.started=!0,De("menu").style.display="none",this.ecoV.toast("Partiet laddat")}catch{De("saveError").textContent="Kunde inte l\xE4sa sparfilen. Prova den andra sparplatsen."}}tips(){let t=this.sim.eco,e=this.sim,n=De("tip2");if(this.tipOff||this.sim.winner>=0){n.style.display="none";return}let i=t.pop(0,!1),r=t.popCap(0),a=0,o=0;for(let f=0;f<e.count;f++)e.team[f]===0&&e.combat.alive[f]&&(e.type[f]===0&&t.job[f]>=1&&t.job[f]<=3?a++:e.type[f]!==0&&o++);let l=t.idleWorkers(0).length,c=t.buildings[0],h=e.progress,u=[["Markera en arbetare och h\xF6gerklicka p\xE5 ett tr\xE4d eller en \xE5ker. Visa p\xE5 kartan v\xE4ljer en arbetare \xE5t dig.",h.gathered,-1],["Markera Hj\xE4rtat, tryck T och v\xE4nta tills din nya arbetare \xE4r klar.",h.trained[0]>0,Z.hearth,"[data-a=train]"],["Markera en arbetare. Tryck H och klicka p\xE5 gr\xF6n mark. V\xE4nta tills huset \xE4r klart.",h.built[Z.house]>0,-1,'[data-a=build][data-n="1"]']];for(this.camp===0?u.push(["Markera en arbetare. Tryck L och bygg ett lager n\xE4ra skogen.",h.built[Z.store]>0,-1,'[data-a=build][data-n="2"]'],["Tr\xE4na fler arbetare vid Hj\xE4rtat med T tills du har 24 inv\xE5nare. Skicka arbetare till \xE5krarna om maten tar slut.",i>=24,Z.hearth,"[data-a=train]"]):u.push(["Tryck K med en arbetare vald. Bygg en ny kasern f\xF6r att kunna tr\xE4na fler samtidigt.",h.built[Z.barracks]>0,-1,'[data-a=build][data-n="4"]'],["Markera kasernen och tr\xE4na en soldat. V\xE4nta tills den \xE4r klar.",h.trained[1]>0,Z.barracks,"[data-a=train]"],["V\xE4lj Alla soldater. Tryck C och klicka en bit fr\xE5n byn f\xF6r anfallsmarsch.",h.marched,void 0,"#allsol"],...this.league?[["Klicka p\xE5 en neutral by och v\xE4lj F\xF6rs\xF6rj byn. Samla 60 mat f\xF6rst.",e.villages.list.some(f=>f.owner===0),-2,"[data-a=feed]"]]:[],["V\xE4lj ett Skifte. H\xE5ll pekaren \xF6ver V\xE5tt eller Torrt f\xF6r att se prognosen p\xE5 minikartan. V\xE4nta tills Skiftet \xE4r klart.",e.skifte.level[0]>0,void 0,"#skbtn"],["V\xE4lj din f\xF6rsta forskningsinriktning. Varje nytt Skifte ger ytterligare ett val.",e.research.levels[0].some(f=>f>0),void 0,"#science"]);this.tutIdx<u.length&&u[this.tutIdx][1];)this.tutIdx++;document.querySelectorAll(".guide").forEach(f=>f.classList.remove("guide"));let d=De("showMe");if(d.hidden=!0,this.tutIdx<u.length&&(this.camp===0||e.tick<1200*25)){let[f,,x,m]=u[this.tutIdx];n.style.display="block",De("tip2txt").textContent="Steg "+(this.tutIdx+1)+" av "+u.length+" \xB7 "+f,m&&document.querySelector(m)?.classList.add("guide"),d.hidden=x===void 0,d.onclick=()=>{if(x===-1){let g=e.team.findIndex((b,v)=>!b&&!!e.combat.alive[v]&&!e.type[v]&&t.job[v]<4);g>=0&&(this.setSelection([g]),this.rc.moveTo(e.wx(g),e.wz(g)))}else if(x===-2){let g=e.villages.list.findIndex(b=>b.owner<0);if(g>=0){let b=e.villages.list[g];this.setSelection([]),this.ecoV.selectVillage(g),this.rc.moveTo(b.x,b.z)}}else{let g=t.buildings.find(b=>b.team===0&&b.kind===x&&b.done&&!b.dead);g&&(this.setSelection([]),this.ecoV.selectBld(g.id),this.rc.moveTo(g.x,g.z))}};return}let p="";if(e.tick<1800&&!h.gathered?p="Markera arbetare (v\xE4nsterklick eller dra en ruta) och h\xF6gerklicka p\xE5 en b\xE4rbuske, ett tr\xE4d eller en \xE5ker f\xF6r att samla.":l>0&&e.tick>400?p=`${l} arbetare st\xE5r stilla. Tryck p\xE5 Lediga arbetare uppe i mitten, eller punkt, och ge dem n\xE5got att g\xF6ra.`:h.trained[0]?i+3>=r?p="Folkgr\xE4nsen n\xE4rmar sig. Markera arbetare och bygg ett Hus med H.":!t.buildings.some(f=>f.team===0&&f.id>=11&&f.kind===2)&&e.tick>3e3?p="Bygg ett Lager (L) n\xE4ra skogen eller \xE5krarna s\xE5 att arbetarna g\xE5r kortare.":o<8&&e.tick>2400?p="Tr\xE4na soldater i Kasernen. H\xE5llare \xE4r starka mot L\xF6pare, Kastare mot H\xE5llare, L\xF6pare mot Kastare.":o>=10&&(p="Markera soldater och tryck C, sedan klicka, f\xF6r anfallsmarsch. Datorns bas ligger l\xE5ngt bort. F\xF6rst\xF6r dess Hj\xE4rta och Kasern f\xF6r att vinna."):p="Klicka p\xE5 Hj\xE4rtat och tr\xE4na fler arbetare, eller tryck T n\xE4r Hj\xE4rtat \xE4r markerat.",!p||c.dead){n.style.display="none";return}n.style.display="block",De("tip2txt").textContent=p}static campDone(){try{return parseInt(localStorage.getItem("skiftet.camp")??"0",10)}catch{return 0}}enableLeague(){this.league=!0,this.sim.villages.on=!0,this.sim.villages.setup(),this.vv.build()}applyColors(){let t=yn[this.folks[0]].color,e=yn[this.folks[1]].color;this.folks[0]===this.folks[1]&&(e=new at(e).multiplyScalar(.55).getHex()),qm(t,e,this.crowd),Nm(t,e)}start(t,e=0,n=0,i=-1){this.folks=[n,i>=0?i:(n+1+(window.__seed??0))%4],this.sim.folk=this.folks.slice(),this.applyColors(),this.level=t,this.persona=e,this.started=!0,this.sim.ais.push(new zi(this.sim,1,Us(t,e))),De("menu").style.display="none",this.ecoV.toast("Lycka till! Du \xE4r "+yn[this.folks[0]].name+", datorn \xE4r "+Us(t,e).name+" ("+yn[this.folks[1]].name+")")}startMission(t,e=!0){this.camp=t;let n=Vn[t],i=xd(this.sim,t);this.level=n.level,this.persona=n.persona,this.folks=this.sim.folk.slice(),n.league&&(this.league=!0,this.vv.build()),this.applyColors(),this.sim.ais.push(new zi(this.sim,1,i)),this.started=!0,De("menu").style.display="none",e&&(De("brieftitle").textContent=`Uppdrag ${t+1} av ${Vn.length}: ${n.name}`,De("briefbody").innerHTML=n.intro.map(r=>`<p>${r}</p>`).join("")+`<p class="goal">M\xE5l: ${n.goalText}</p><p class="sub">${n.tip}</p>`,De("brief").style.display="flex",this.paused=!0,De("briefgo").onclick=()=>{De("brief").style.display="none",this.paused=!1})}checkOver(){if(!this.over&&this.sim.winner===0&&this.camp>=0)try{localStorage.setItem("skiftet.camp",String(Math.max(s.campDone(),this.camp+1)))}catch{}if(this.over||this.sim.winner<0)return;this.over=!0,this.sim.winner===0?Ke.win():Ke.lose();let t=this.sim.winner===0,e=this.sim.reason==="kapitulation",n=Math.floor(this.sim.endTick/1200),i=Math.floor(this.sim.endTick%1200/20);De("overtitle").textContent=t?"Seger":"Nederlag",De("overtitle").className=t?"win":"lose";let r=this.sim.reason,a=r==="f\xF6rbund"?t?"Byarna skrev under f\xF6rbundet":"Datorn samlade byarna i ett f\xF6rbund":r==="\xF6verlevde"?"Du h\xF6ll ut och Skiftet gick \xF6ver":r==="h\xF6vding"?"H\xF6vdingen f\xF6ll och riket f\xF6ll med honom":r==="handledning"?"Byn klarar vintern":t?e?"Datorn gav upp: Hj\xE4rtat f\xF6ll och arm\xE9n var slut":"Datorns bas f\xF6ll":e?"Du gav upp":"Din bas f\xF6ll";De("overtxt").textContent=`${a} efter ${n} min ${i} s. Du besegrade ${this.sim.combat.kills[0]} fiender och f\xF6rlorade ${this.sim.combat.kills[1]}.`;let o=De("nextm");o.style.display=t&&this.camp>=0&&this.camp+1<Vn.length?"inline-block":"none",De("over").style.display="flex"}update(t,e){this.syncAgents(),(!this.started||this.paused||this.over)&&(t=0),this.started&&!this.over&&(this.saveT+=t,this.tipsT+=t,this.saveT>=30&&(this.saveT=0,this.save(!0)||this.ecoV.toast("Kunde inte autospara. Kontrollera ledigt utrymme.")),this.tipsT>1&&(this.tipsT=0,this.tips())),this.acc+=Math.min(t,.25);let n=0,i=1/Ca;for(;this.acc>=i&&n<6&&this.sim.winner<0;)this.sim.step(),this.acc-=i,n++;n===6&&(this.acc=0);let r=this.acc/i,a=this.sim;this.crowd.lod=tn.clamp(e/42,1,1.7);let o=this.sim.eco.events;for(let l of o){if(l.kind==="shot"){let c=l.unit!==void 0?this.posOf(l.unit):null;c&&c.distanceTo(this.rc.target)<45&&(l.text==="r"?Ke.shot():Ke.hit())}if(l.kind==="destroyed"&&Ke.collapse(),l.kind==="shot"&&l.text==="r"){let c=this.posOf(l.unit),h=l.node!==void 0?this.posOf(l.node):this.bldPos(l.bld);c&&h&&this.cv.shot(c.setY(c.y+1.1),h.setY(h.y+.9))}if(l.kind==="died"){this.visible(l.unit)&&Ke.die();let c=this.agents[l.unit];c&&(c.dying=!0),this.selected.delete(l.unit),this.groups=this.groups.map(h=>h.filter(u=>u!==l.unit)),this.selDirty=!0}}for(let l=0;l<a.count;l++){let c=this.agents[l];if(!c)continue;let h=a.combat.alive[l]===1;if(!h&&(c.vis??1)<.02){this.crowd.release(c),this.agents[l]=null;continue}let u=(a.px[l]+(a.x[l]-a.px[l])*r)/ut,d=(a.pz[l]+(a.z[l]-a.pz[l])*r)/ut,p=a.team[l]===0||a.fog.at(0,u,d)===2,f=h&&p?1:0;c.vis=c.vis??1,c.vis+=(f-c.vis)*Math.min(1,t*(h?10:2.5)),c.sink=h?0:(1-c.vis)*.5;let x=a.x[l]-a.px[l],m=a.z[l]-a.pz[l],g=x*x+m*m>4,b=h&&!g&&(a.combat.tgt[l]>=0||a.combat.tgtB[l]>=0);c.x=u,c.z=d;let v=this.sim.eco.job[l];c.mode=h?g?"walk":b?"fight":v===2||v===5?"work":"idle":"idle",c.speed=Math.max(.8,Math.hypot(x,m)/ut*Ca),g?c.targetYaw=Math.atan2(x,m):b&&(c.targetYaw=a.combat.face[l]/1e3)}if(this.crowd.update(t),this.ecoV.update(t),o.length=0,this.checkOver(),this.goalT-=t,this.goalT<=0){this.goalT=.5;let l=bd(this.sim),c=De("goal");c.textContent=l,c.style.display=l&&this.started?"block":"none"}this.vv.update(),this.fogV.update(),this.cv.update(t,this.crowd.lod),this.updateMarkers(t),this.drawMini(),this.selDirty&&(this.ecoV.refresh(!0),this.selDirty=!1)}updateMarkers(t){let e=this.sim,n=0,i=0,r=this.discs.userData.col,a=this.acc*Ca;for(let o=0;o<e.count;o++){if(!this.visible(o))continue;let l=(e.px[o]+(e.x[o]-e.px[o])*a)/ut,c=(e.pz[o]+(e.z[o]-e.pz[o])*a)/ut,h=At(l,c)+.06,u=(e.type[o]===4?1.35:1)*this.crowd.lod;this.d.position.set(l,h,c),this.d.scale.setScalar(u),this.d.rotation.set(0,0,0),this.d.updateMatrix(),this.discs.setMatrixAt(n,this.d.matrix),this.discs.setColorAt(n,r[e.team[o]]),n++,this.selected.has(o)&&this.rings.setMatrixAt(i++,this.d.matrix)}if(this.discs.count=n,this.rings.count=i,this.discs.instanceMatrix.needsUpdate=!0,this.discs.instanceColor&&(this.discs.instanceColor.needsUpdate=!0),this.rings.instanceMatrix.needsUpdate=!0,this.markerT<1){this.markerT+=t*1.8;let o=this.markerT;this.marker.scale.setScalar(.6+o*1.1),this.marker.material.opacity=Math.max(0,.95*(1-o)),this.marker.visible=o<1}}screenOf(t,e){let n=this.sim;return this.tmp.set(n.wx(t),At(n.wx(t),n.wz(t))+.75*this.crowd.lod,n.wz(t)).project(this.rc.cam),e.x=(this.tmp.x*.5+.5)*innerWidth,e.y=(-this.tmp.y*.5+.5)*innerHeight,this.tmp.z<1}pick(t,e){let n=-1,i=1e9,r={x:0,y:0},a=16*Math.max(.8,40/this.rc.dist*.8+.2);for(let o=0;o<this.sim.count;o++){if(!this.visible(o)||!this.screenOf(o,r))continue;let l=Math.hypot(r.x-t,r.y-e-4);l<a&&l<i&&(i=l,n=o)}return n}setSelection(t,e=!1){e||this.selected.clear(),(t.length||!e)&&(this.ecoV.selBld=-1),this.ecoV.selVillage=-1;for(let n of t)this.sim.team[n]===0&&this.sim.combat.alive[n]&&this.selected.add(n);this.selDirty=!0}boxSelect(t,e,n,i,r){let a=Math.min(t,n),o=Math.max(t,n),l=Math.min(e,i),c=Math.max(e,i),h={x:0,y:0},u=[];for(let p=0;p<this.sim.count;p++)this.sim.team[p]!==0||!this.visible(p)||this.screenOf(p,h)&&h.x>=a&&h.x<=o&&h.y>=l&&h.y<=c&&u.push(p);let d=u.filter(p=>this.sim.type[p]!==0);this.setSelection(d.length&&!this.altKeep?d:u,r)}command(t,e,n=!1){if(!this.selected.size&&this.ecoV.selBld<0)return;let i=this.rc.groundAt(new Tt(t/innerWidth*2-1,-(e/innerHeight)*2+1));if(!i)return;let r=[...this.selected].filter(a=>this.sim.type[a]!==0&&this.sim.combat.alive[a]);if(r.length){let a=this.pick(t,e);if(a>=0&&this.sim.team[a]!==0){this.sim.command({type:"attack",append:n,ids:r,target:a}),this.flash(this.sim.wx(a),this.sim.wz(a));return}let o=this.ecoV.buildingAt(t,e),l=o>=0?this.sim.eco.buildings[o]:null;if(l&&l.team!==0&&!l.dead&&this.sim.fog.at(0,l.x,l.z)>0){this.sim.command({type:"attack",append:n,ids:r,tbld:o}),this.flash(l.x,l.z);return}}this.ecoV.context(t,e,i.x,i.z,n)||this.moveTo(i.x,i.z,n)}flash(t,e){this.marker.position.set(t,At(t,e)+.1,e),this.markerT=0,this.marker.visible=!0}moveTo(t,e,n=!1){this.selected.size&&(this.sim.command({type:"move",append:n,formation:this.formation,ids:[...this.selected].sort((i,r)=>i-r),x:t,z:e}),this.marker.position.set(t,At(t,e)+.1,e),this.markerT=0,this.marker.visible=!0)}groupKey(t){return"g"+t}bind(){this.canvas.addEventListener("mousedown",n=>{if(n.button===0&&this.amoveMode){let i=this.rc.groundAt(new Tt(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1));this.amoveMode=!1,this.canvas.style.cursor="";let r=[...this.selected].filter(a=>this.sim.type[a]!==0);i&&r.length&&(this.sim.command({type:"move",append:n.shiftKey,formation:this.formation,ids:r,x:i.x,z:i.z,amove:!0}),this.flash(i.x,i.z));return}if(n.button===0){if(this.ecoV.tryPlace())return;this.down={x:n.clientX,y:n.clientY,shift:n.shiftKey},this.boxing=!1}else n.button===2&&(this.rdown={x:n.clientX,y:n.clientY})}),addEventListener("mousemove",n=>{if(n.target===this.canvas&&this.ecoV.hover(n.clientX,n.clientY),!!this.down&&(!this.boxing&&Math.hypot(n.clientX-this.down.x,n.clientY-this.down.y)>6&&(this.boxing=!0),this.boxing)){let i=this.box.style;i.display="block",i.left=Math.min(this.down.x,n.clientX)+"px",i.top=Math.min(this.down.y,n.clientY)+"px",i.width=Math.abs(n.clientX-this.down.x)+"px",i.height=Math.abs(n.clientY-this.down.y)+"px"}}),addEventListener("mouseup",n=>{if(n.button===2&&this.rdown){let i=this.rdown;this.rdown=null,!this.rc.wasDrag&&Math.hypot(n.clientX-i.x,n.clientY-i.y)<=7&&this.command(n.clientX,n.clientY,n.shiftKey);return}if(n.button===0&&this.down){let i=this.down;if(this.down=null,this.box.style.display="none",this.altKeep=n.altKey,this.boxing)this.boxSelect(i.x,i.y,n.clientX,n.clientY,i.shift);else{let r=this.pick(n.clientX,n.clientY),a=performance.now();if(r>=0&&this.sim.team[r]===0&&this.sim.team[this.lastTap.id]===0&&a-this.lastTap.t<380&&this.lastTap.id>=0&&this.sim.type[this.lastTap.id]===this.sim.type[r]){let o=[],l={x:0,y:0};for(let c=0;c<this.sim.count;c++)this.sim.team[c]===0&&this.visible(c)&&this.sim.type[c]===this.sim.type[r]&&this.screenOf(c,l)&&l.x>0&&l.y>0&&l.x<innerWidth&&l.y<innerHeight&&o.push(c);this.setSelection(o,i.shift)}else if(r>=0)i.shift&&this.selected.has(r)?(this.selected.delete(r),this.selDirty=!0):this.setSelection([r],i.shift);else{let o=i.shift?-1:this.vv.pick(n.clientX,n.clientY);if(o>=0){this.setSelection([]),this.ecoV.selectVillage(o),this.lastTap={t:a,id:r};return}let l=i.shift?-1:this.ecoV.buildingAt(n.clientX,n.clientY);l>=0&&this.sim.eco.buildings[l].team===0?(this.setSelection([]),this.ecoV.selectBld(l)):i.shift||this.setSelection([])}this.lastTap={t:a,id:r}}this.boxing=!1}}),addEventListener("keydown",n=>{if(!this.started||this.paused||this.over||n.target.tagName==="INPUT")return;let i=/^Digit([1-9])$/.exec(n.code);if(i){let r=+i[1];if(n.ctrlKey||n.metaKey)this.groups[r]=[...this.selected],n.preventDefault();else if(this.groups[r]?.length){let a=performance.now(),o=this.groups[r].filter(l=>this.sim.combat.alive[l]);if(this.setSelection(o,n.shiftKey),this.lastGroupKey===this.groupKey(r)&&a-this.lastGroupT<450){let l=this.centre(o);l&&this.rc.moveTo(l.x,l.z)}this.lastGroupKey=this.groupKey(r),this.lastGroupT=a}}n.code==="KeyC"&&[...this.selected].some(r=>this.sim.type[r]!==0)&&(this.ecoV.cancelPlace(),this.amoveMode=!0,this.canvas.style.cursor="crosshair",this.ecoV.toast("Anfallsmarsch: klicka var de ska g\xE5")),n.code==="KeyX"&&this.selected.size&&this.sim.command({type:"stop",ids:[...this.selected].sort((r,a)=>r-a)}),n.code==="KeyA"&&n.ctrlKey&&(n.preventDefault(),this.boxSelect(0,0,innerWidth,innerHeight,!1))});let e=n=>{let i=this.mini.getBoundingClientRect(),r=(n.clientX-i.left)/i.width,a=(n.clientY-i.top)/i.height;return{x:(r-.5)*2*cn*1.15,z:(a-.5)*2*cn*1.15}};this.mini.addEventListener("mousedown",n=>{n.preventDefault(),n.stopPropagation();let i=e(n);n.button===2?this.moveTo(i.x,i.z,n.shiftKey):(this.miniDrag=!0,this.rc.moveTo(i.x,i.z))}),addEventListener("mousemove",n=>{if(this.miniDrag){let i=e(n);this.rc.moveTo(i.x,i.z)}}),addEventListener("mouseup",()=>{this.miniDrag=!1}),this.mini.addEventListener("contextmenu",n=>n.preventDefault())}centre(t){if(!t.length)return null;let e=0,n=0;for(let i of t)e+=this.sim.wx(i),n+=this.sim.wz(i);return{x:e/t.length,z:n/t.length}}selSig(){let t=Wu.map(()=>0);for(let e of this.selected)t[this.sim.type[e]]++;return t}renderUnitPanel(t,e){let n=this.selSig();if(!this.selected.size){t.innerHTML='<div class="empty">Dra en ruta eller klicka p\xE5 dina enheter eller byggnader. H\xF6gerklick flyttar, samlar eller hj\xE4lper till att bygga. Shift + h\xF6gerklick k\xF6ar n\xE4sta order. En ruta \xF6ver b\xE5de arbetare och soldater v\xE4ljer bara soldaterna (h\xE5ll Alt f\xF6r alla).<br><small>Tangenter: X stopp \xB7 C anfallsmarsch \xB7 H hus \xB7 L lager \xB7 G \xE5ker \xB7 K kasern \xB7 T tr\xE4na \xB7 , lediga soldater \xB7 . lediga arbetare \xB7 - alla soldater \xB7 Ctrl+1..9 grupper \xB7 h\xE5ll h\xF6ger och dra f\xF6r att flytta kartan \xB7 WASD \xB7 Q/E vrid</small></div>';return}let i=`<div class="tot">${this.selected.size} markerade</div><div class="chips">`;for(let a=0;a<Wu.length;a++)n[a]&&(i+=`<span class="chip t${a}">${n[a]} ${Wu[a]}</span>`);let r=[...this.selected].some(a=>this.sim.type[a]!==0);if(i+='</div><div class="btns cmd"><button data-k="KeyX">Stopp <small>X</small></button>'+(r?'<button data-k="KeyC">Anfallsmarsch <small>C</small></button>':"")+"</div>"+e,t.innerHTML=i,r){let a=document.createElement("button"),o=["Kompakt","Linje","Utspridd"];a.textContent=o[this.formation],a.title="V\xE4xla formation f\xF6r n\xE4sta marsch",a.onclick=()=>{this.formation=(this.formation+1)%o.length,a.textContent=o[this.formation]},t.querySelector(".cmd").append(a)}t.querySelectorAll(".cmd button[data-k]").forEach(a=>a.onclick=()=>dispatchEvent(new KeyboardEvent("keydown",{code:a.dataset.k})))}buildMiniBase(){let e=document.createElement("canvas");e.width=e.height=180;let n=e.getContext("2d"),i=n.createImageData(180,180),r=cn*1.15;for(let a=0;a<180;a++)for(let o=0;o<180;o++){let l=(o/180-.5)*2*r,c=(a/180-.5)*2*r,h=At(l,c),u,d,p;if(h<.15){let x=Math.min(1,-h/3);u=34-14*x,d=96-30*x,p=120-25*x}else if(Cn(l,c,-3.5))u=40,d=100,p=118;else{let x=Math.min(1,(h-.5)/12);u=128+70*x,d=140+20*x-30*x*x,p=78+90*x;let m=(At(l-1.5,c-1.5)-At(l+1.5,c+1.5))*10;u+=m,d+=m,p+=m}let f=(a*180+o)*4;i.data[f]=u,i.data[f+1]=d,i.data[f+2]=p,i.data[f+3]=255}n.putImageData(i,0,0),n.fillStyle="#3a2a1a";for(let a of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let o=mi(a),l=a==="hearth"?3.4:2.2;n.fillRect((o.x/r/2+.5)*180-l,(o.z/r/2+.5)*180-l,l*2,l*2)}return e}drawMiniFog(t,e,n){let i=this.sim.fog;if(this.miniFog||(this.miniFog=document.createElement("canvas"),this.miniFog.width=this.miniFog.height=i.n),i.version!==this.miniFogVer){this.miniFogVer=i.version;let a=this.miniFog.getContext("2d"),o=a.createImageData(i.n,i.n),l=i.state[0];for(let c=0;c<l.length;c++)o.data[c*4]=4,o.data[c*4+1]=6,o.data[c*4+2]=10,o.data[c*4+3]=l[c]===0?235:l[c]===1?110:0;a.putImageData(o,0,0)}let r=e/(2*n);t.imageSmoothingEnabled=!0,t.drawImage(this.miniFog,i.n?(-di+n)*r:0,(-di+n)*r,i.n*r,i.n*r)}drawMiniShift(t,e,n){let i=this.sim.skifte;if(!i.diff)return;let r=this.sim.grid.n,a=this.sim.grid;if(this.shiftVer!==i.stage){this.shiftVer=i.stage;let l=this.shiftCv=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),h=c.createImageData(r,r);for(let u=0;u<r*r;u++){let d=i.diff[u];d&&(h.data[u*4]=d>0?40:232,h.data[u*4+1]=d>0?130:200,h.data[u*4+2]=d>0?230:110,h.data[u*4+3]=230)}c.putImageData(h,0,0)}let o=e/(2*n);if(t.imageSmoothingEnabled=!1,t.drawImage(this.shiftCv,(a.ox+n)*o,(a.oz+n)*o,r*o,r*o),this.shiftPulse>0&&i.changed.length){let l=0,c=0;for(let u of i.changed)l+=u.x,c+=u.z;l/=i.changed.length,c/=i.changed.length;let h=this.shiftPulse;t.strokeStyle=`rgba(255,230,140,${Math.min(1,h/3)})`,t.lineWidth=2,t.beginPath(),t.arc((l/n/2+.5)*e,(c/n/2+.5)*e,8+(10-h)*3,0,6.3),t.stroke(),this.shiftPulse=Math.max(0,h-1/60)}}shiftShow(t){if(this.shiftPulse=10,matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=De("skflash");e.style.background=t?"radial-gradient(#ffd27a55,#d98a2a22)":"radial-gradient(#6ab8ff55,#1f5fb022)",e.style.opacity="1",setTimeout(()=>{e.style.opacity="0"},2600)}projectForecast(t,e){let{grid:n,skifte:i}=this.sim;this.projected||(this.projected=new Ot(new le,new Te({transparent:!0,opacity:.48,depthWrite:!1,side:wn})),this.scene.add(this.projected));let r=[];t.forEach((a,o)=>{if(!a)return;let l=n.ox+o%n.n,c=n.oz+Math.floor(o/n.n);for(let[h,u]of[[0,0],[0,1],[1,1],[1,1],[1,0],[0,0]])r.push(l+h,Math.max(At(l+h,c+u),i.sea)+.18,c+u)}),this.projected.geometry.dispose(),this.projected.geometry=new le,this.projected.geometry.setAttribute("position",new Zt(r,3)),this.projected.material.color.setHex(e?16761943:3202559)}drawForecast(t,e,n){let i=this.sim,r=i.skifte,a=r.revealed(0)?r.pending.variant:De("skpop").style.display==="flex"?this.preview:-1,o=e/(n*2),l=d=>(d+n)*o,c=i.eco.startSites[1];if(c&&!i.fog.at(0,c.x,c.z)&&(t.strokeStyle="#ff9274",t.lineWidth=2,t.strokeRect(l(c.x)-4,l(c.z)-4,8,8)),this.projected&&(this.projected.visible=a===0||a===1),a!==0&&a!==1)return;let h=r.stage+"/"+r.sea+"/"+a,u=i.grid;if(h!==this.forecastKey){this.forecastKey=h;let d=this.forecastCanvas;d.width=d.height=u.n;let p=d.getContext("2d");p.fillStyle=a===0?"#3ccfffcc":"#f7d06bd9";let f=r.forecast(a);this.projectForecast(f,a),f.forEach((x,m)=>{x&&p.fillRect(m%u.n,Math.floor(m/u.n),1,1)})}t.drawImage(this.forecastCanvas,l(u.ox),l(u.oz),u.n*o,u.n*o),t.strokeStyle="#ff563f",t.lineWidth=2;for(let d of i.eco.buildings)!d.dead&&!d.team&&r.threatened(a,d.x,d.z)&&(t.beginPath(),t.arc(l(d.x),l(d.z),5,0,2*Math.PI),t.stroke())}drawMini(){let t=this.mini.getContext("2d"),e=this.mini.width,n=cn*1.15;t.clearRect(0,0,e,e),t.drawImage(this.miniBase,0,0,e,e);let i=o=>(o/n/2+.5)*e,r=this.sim;for(let o=0;o<r.count;o++){if(!this.visible(o))continue;t.fillStyle=r.team[o]?"#e0452d":"#3fa6e0";let l=r.type[o]===4?3.4:2.6;t.fillRect(i(r.wx(o))-l/2,i(r.wz(o))-l/2,l,l),this.selected.has(o)&&(t.strokeStyle="#fff",t.lineWidth=1,t.strokeRect(i(r.wx(o))-2.4,i(r.wz(o))-2.4,4.8,4.8))}for(let o of this.sim.eco.buildings)o.dead||o.team&&!r.fog.at(0,o.x,o.z)||o.kind===Z.field&&o.id<11||(t.fillStyle=o.team?"#a0301f":o.kind===Z.field?"#c9ad4c":"#3a2a1a",o.done||(t.globalAlpha=.5),t.fillRect(i(o.x-o.hw*.7),i(o.z-o.hd*.7),Math.max(2,i(o.x+o.hw*.7)-i(o.x-o.hw*.7)),Math.max(2,i(o.z+o.hd*.7)-i(o.z+-o.hd*.7))),t.globalAlpha=1);for(let o of this.sim.villages.on?this.sim.villages.list:[])t.beginPath(),t.arc(i(o.x),i(o.z),4,0,6.3),t.fillStyle=o.owner<0?"#999":"#"+yn[this.folks[o.owner]].color.toString(16).padStart(6,"0"),t.fill(),t.strokeStyle="#fff",t.lineWidth=1,t.stroke();this.drawMiniShift(t,e,n),this.drawMiniFog(t,e,n),this.drawForecast(t,e,n),t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),[[-1,1],[1,1],[1,-1],[-1,-1]].forEach(([o,l],c)=>{let h=this.rc.groundAt(new Tt(o,l));if(!h)return;let u=i(h.x),d=i(h.z);c===0?t.moveTo(u,d):t.lineTo(u,d)}),t.closePath(),t.stroke()}}});var M0={};P0(M0,{mapSeed:()=>ks});function hM(){let s=Ue.getDrawingBufferSize(new Tt),t=new Ye(s.x,s.y,{type:an,samples:4,stencilBuffer:!0});zn=new Zl(Ue,t),zn.addPass(new Jl(Tn,me.cam)),zn.addPass(i0),zn.addPass(h0),zn.addPass(new Ql),zn.setSize(innerWidth,innerHeight),zn.setPixelRatio(Ue.getPixelRatio()),i0.resolution.set(s.x/2,s.y/2)}function Ps(s){hi=s;let t=devicePixelRatio||1;Ue.setPixelRatio(s==="low"?1:s==="med"?Math.min(t,1.5):Math.min(t,2));let e=s==="low"?0:s==="med"?1024:2048;Ue.shadowMap.enabled=e>0,mn.sun.castShadow=e>0,e>0&&(mn.sun.shadow.mapSize.set(e,e),mn.sun.shadow.map?.dispose(),mn.sun.shadow.map=null,mn.sun.shadow.bias=-4e-4,mn.sun.shadow.normalBias=.05,mn.sun.shadow.radius=s==="high"?3:2),Tn.traverse(n=>{let i=n.material;i&&(Array.isArray(i)?i:[i]).forEach(r=>r.needsUpdate=!0)}),Ju.group.children.forEach(n=>{n.isInstancedMesh&&n.material&&n.geometry.attributes.position.count<20}),s==="high"&&(zn||hM(),zn.setPixelRatio(Ue.getPixelRatio()),zn.setSize(innerWidth,innerHeight)),va.uPx.value=Ue.getPixelRatio()*innerHeight/1e3,document.querySelectorAll("#qrow button").forEach(n=>n.classList.toggle("on",n.dataset.q===(Ii?"auto":s)))}function u0(){Ue.setSize(innerWidth,innerHeight,!1),me.resize(innerWidth,innerHeight),zn?.setSize(innerWidth,innerHeight),h0.uniforms.uRes.value.set(innerWidth*Ue.getPixelRatio(),innerHeight*Ue.getPixelRatio()),va.uPx.value=Ue.getPixelRatio()*innerHeight/1e3}function ya(s){Cs=(s%24+24)%24,mn.update(Cs),xt("hour").value=String(Cs);let t=Math.floor(Cs),e=Math.floor((Cs-t)*60);xt("hlab").textContent=String(t).padStart(2,"0")+":"+String(e).padStart(2,"0"),Ue.toneMappingExposure=mn.exposure}function wc(){or.length=0,Mc=1,d0=performance.now(),f0("M\xE4ter i 10 sekunder. R\xF6r inte kameran eller musen.",!1)}function f0(s,t=!0){xt("card").style.display="block",xt("cardtxt").textContent=s,xt("cardcopy").textContent="Kopiera",xt("cardcopy").style.display=t?"inline-block":"none",xt("cardclose").style.display=t?"inline-block":"none";let e=xt("res");e.style.display="block",e.textContent=s}function dM(){Mc=0;let s=[...or].sort((o,l)=>o-l),t=o=>s[Math.min(s.length-1,Math.floor(s.length*o))],e=or.reduce((o,l)=>o+l,0)/or.length,n=Ue.getContext(),i=n.getExtension("WEBGL_debug_renderer_info"),r=i?n.getParameter(i.UNMASKED_RENDERER_WEBGL):"ok\xE4nd",a=`Skiftet \xB7 m\xE4tning
GPU: ${r}
Kvalitet: ${Ii?"auto ("+hi+")":hi}
Uppl\xF6sning: ${Ue.domElement.width}x${Ue.domElement.height}
Enheter: ${yo.count+Lt.crowd.count}
Bildrutor: ${or.length}
Snitt: ${e.toFixed(1)} ms (${(1e3/e).toFixed(0)} fps)
p50: ${t(.5).toFixed(1)} ms  p95: ${t(.95).toFixed(1)} ms  v\xE4rsta: ${s[s.length-1].toFixed(1)} ms`;f0(a),window.__benchResult={gpu:r,avg:e,p50:t(.5),p95:t(.95),worst:s[s.length-1],frames:or.length,quality:hi,units:yo.count+Lt.crowd.count,w:Ue.domElement.width,h:Ue.domElement.height},navigator.clipboard?.writeText(a).catch(()=>{})}function p0(){let s=fM.getDelta(),t=Math.min(s,.1);de.time.value+=t,vc&&ya(Cs+t*.35),va.uNight.value=mn.glow,Fu.uNight.value=mn.glow,ar+=(Lt.sim.skifte.sea-ar)*(window.__seaSnap?1:Math.min(1,t*.35)),a0.position.y=ar,ri.uSea.value=ar;let e=Lt.sim.skifte,n=e.pending,i=n?.variant===0&&e.revealed(0);de.tide.value.set(ar,i?Math.max(0,1-(n.at-Lt.sim.tick)/1200):0),$u?.(s),me.update(t,de.time.value),yo.update(t),$u||Lt.update(t,me.dist);let r=de.time.value;Xu.mesh.visible=hi!=="low"&&!l0.matches,Xu.mesh.visible&&Xu.update(r+de.tide.value.y*6),xc.position.y=ar+.3+Math.sin(r*1.1)*.06,xc.rotation.z=Math.sin(r*.9)*.025,xc.rotation.x=Math.sin(r*.7+1)*.02;let a=r*.012,o=-66+Math.cos(a)*12,l=Math.sin(a)*44;qu.position.set(o,ar+.3+Math.sin(r*1.3)*.07,l),qu.rotation.set(Math.sin(r*.8)*.02,Math.atan2(-Math.cos(a)*44,- -Math.sin(a)*12*-1),Math.sin(r*1)*.045),qu.rotation.y=-Math.atan2(Math.cos(a)*44,-Math.sin(a)*12)+0;let c=tn.clamp(me.dist*.95+16,34,100),h=mn.sun.shadow.camera;if(h.left=-c,h.right=c,h.top=c,h.bottom=-c,h.near=10,h.far=340,h.updateProjectionMatrix(),mn.follow(me.target,2*c/Math.max(512,mn.sun.shadow.mapSize.x)),Ue.toneMappingExposure=mn.exposure,zn&&hi==="high"?zn.render(t):Ue.render(Tn,me.cam),vo+=s,mc++,vo>.5&&(uM.textContent=`${(mc/vo).toFixed(0)} fps \xB7 ${(vo/mc*1e3).toFixed(1)} ms \xB7 ${hi}${Ii?" (auto)":""}`,vo=0,mc=0),Mc&&(or.push(s*1e3),performance.now()-d0>1e4&&dM()),Ii&&!me.introOn&&(bc+=s,ju+=s,Yu++,bc>3)){let u=ju/Yu*1e3;bc=0,ju=0,Yu=0,u>30&&hi!=="low"?(s0=!0,Ps(hi==="high"?"med":"low")):u<9&&hi!=="high"&&!s0&&Ps(hi==="low"?"med":"high")}r0+=s,r0>22&&(xt("hint").style.opacity="0"),window.__frames=(window.__frames??0)+1,requestAnimationFrame(p0)}function bo(s){xt("saveStatus").textContent="",Lt.paused=s,pM.style.display=s?"flex":"none"}var Oe,ba,sM,ks,Ku,Ue,Tn,me,mn,Zu,rM,aM,a0,Ju,oM,o0,RE,Xu,l0,lM,cM,c0,xc,qu,yo,Lt,lr,hi,Ii,i0,h0,zn,xt,uM,yc,vc,Cs,or,Mc,d0,s0,fM,vo,mc,bc,Yu,ju,r0,CE,ar,Qu,m0,gc,$u,td,g0,_c,x0,ed,pM,v0,b0,y0,_0,w0=Nt(()=>{"use strict";Ee();mm();gm();bm();Pu();Mm();ts();Iu();tc();Du();Cm();Dm();ga();ga();Gm();Gu();jm();$m();Xe();pr();rs();Xe();Ms();n0();Oe=new URLSearchParams(location.search),ba=parseInt(Oe.get("camp")??"-1",10),sM=ba>=0&&Vn[ba]?Vn[ba].seed:parseInt(Oe.get("seed")??"",10)||7,ks=Pc(sM);kc();window.__seed=ks;Ku=document.getElementById("c"),Ue=new Ks({canvas:Ku,antialias:!0,stencil:!0,powerPreference:"high-performance"});Ue.outputColorSpace=qe;Ue.toneMapping=to;Ue.shadowMap.enabled=!0;Ue.shadowMap.type=Qa;Tn=new Zr,me=new hc(Ku),mn=new nc(Tn),Zu=parseFloat(Oe.get("t")??"16.4");mn.update(Zu);rM=performance.now(),aM=Np(360);Tn.add(aM);a0=Rm(Fp(512));Tn.add(a0);Ju=Im(Tn,16e3),oM=zm(Tn),o0=[...Ju.ao];for(let s of["hearth","house1","house2","house3","house4","house5","store","barracks","tower"]){let t=mi(s),e=s==="hearth"?8.5:s==="barracks"?7:s==="store"?5.5:s==="tower"?3.6:3.4;o0.push({x:t.x,z:t.z,r:e,a:.5})}Tn.add(Lm(o0));RE=Ym(Tn),Xu=new cc(Tn,12),l0=matchMedia("(prefers-reduced-motion: reduce)"),lM=ai("A"),cM=Fm("A"),c0=()=>{let s=new Ot(cM,lM);return s.castShadow=!0,s.receiveShadow=!0,Tn.add(s),s},xc=c0();xc.position.set(-45.5,.3,13.2);qu=c0(),yo=new xa(Tn,120),Lt=new ki(Tn,me,Ku,oM.objects,Ju.hide),lr=null,hi="high",Ii=!0,i0=new pa(new Tt(512,512),.34,.65,1),h0=new fa({uniforms:{tDiffuse:{value:null},uRes:{value:new Tt(1,1)},uTilt:{value:.55},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
    }`}),zn=null;addEventListener("resize",u0);xt=s=>document.getElementById(s),uM=xt("fps"),yc=xt("panel"),vc=!1,Cs=Zu;xt("gear").onclick=()=>{yc.style.display=yc.style.display==="block"?"none":"block"};addEventListener("keydown",s=>{if(s.code==="F3"&&(xt("fps").style.display=xt("fps").style.display==="none"?"block":"none"),!(!Lt.started||Lt.sim.winner>=0||s.repeat||xt("brief").style.display==="flex")){if(s.code==="KeyP"){bo(!Lt.paused);return}s.code==="Escape"&&(Lt.paused?bo(!1):xt("tracks").hidden?xt("skpop").style.display==="flex"?xt("skpop").style.display="none":Lt.ecoV.placing?Lt.ecoV.cancelPlace():Lt.amoveMode?(Lt.amoveMode=!1,Lt.canvas.style.cursor="",Lt.ecoV.toast("Anfallsmarsch avbruten")):yc.style.display==="block"?yc.style.display="none":bo(!0):xt("tracks").hidden=!0)}});document.querySelectorAll("#qrow button").forEach(s=>s.onclick=()=>{let t=s.dataset.q;t==="auto"?(Ii=!0,bc=0,Ps("med")):(Ii=!1,Ps(t))});xt("hour").oninput=s=>{Cs=parseFloat(s.target.value),ya(Cs)};xt("play").onclick=()=>{vc=!vc,xt("play").classList.toggle("on",vc)};xt("goldn").onclick=()=>ya(17.6);xt("night").onclick=()=>ya(22.5);xt("edge").onclick=()=>{me.edge=!me.edge,xt("edge").classList.toggle("on",me.edge)};xt("intro").onclick=()=>{me.intro=0,me.introOn=!0};xt("stress").onclick=()=>{lr||(lr=Lt.stress(400),me.introOn=!1)};or=[],Mc=0,d0=0;xt("bench").onclick=wc;xt("benchbtn").onclick=wc;xt("cardclose").onclick=()=>{xt("card").style.display="none"};xt("cardcopy").onclick=()=>{navigator.clipboard?.writeText(xt("cardtxt").textContent??"").then(()=>{xt("cardcopy").textContent="Kopierad"}).catch(()=>{})};addEventListener("keydown",s=>{s.code==="KeyM"&&!Mc&&wc()});s0=!1,fM=new ia,vo=0,mc=0,bc=0,Yu=0,ju=0,r0=0,CE=new I,ar=0;Qu=xt("folk");yn.forEach((s,t)=>Qu.add(new Option(s.name,String(t))));m0=()=>{xt("folkinfo").textContent=yn[Qu.selectedIndex].info};Qu.onchange=m0;m0();xt("learn").onclick=()=>{location.href=location.pathname+"?start=1&camp=0"};xt("science").onclick=()=>{let s=xt("tracks"),t=Lt.sim.research;if(!s.hidden){s.hidden=!0;return}xt("skpop").style.display="none",s.textContent="Ett permanent val per inl\xE4rt Skifte. Tv\xE5 steg per inriktning.",Ma.forEach((e,n)=>{let i=t.levels[0][n],r=document.createElement("button");r.disabled=i>=2||!t.available(0),r.textContent=e.title+" \xB7 "+i+"/2";let a=document.createElement("small");a.textContent=e.effects[i]??"F\xE4rdigforskat",r.append(a),r.onclick=()=>{Lt.sim.command({type:"research",ids:[],kind:n}),s.hidden=!0},s.append(r)}),s.hidden=!1};gc=Oe.get("q");gc==="low"||gc==="med"||gc==="high"?(Ii=!1,Ps(gc)):(Ii=!0,Ps("med"));ya(Zu);u0();me.introOn=!l0.matches&&Oe.get("intro")!=="0";Oe.get("measure")==="1"&&!["start","load","stress"].some(s=>Oe.has(s))&&(Ii=!1,xt("menu").style.display="none",Lt.fogV.on=!1,Lt.fogV.update(),$u=Vm(yo,me,Ps));Oe.get("start")&&ba>=0&&Vn[ba]?Lt.startMission(ba,!Oe.get("nobrief")):Oe.get("start")&&(Oe.get("league")&&Lt.enableLeague(),Lt.start(parseInt(Oe.get("ai")??"1",10),parseInt(Oe.get("p")??"0",10),parseInt(Oe.get("f")??"0",10),parseInt(Oe.get("of")??"-1",10)));document.querySelectorAll("#menu [data-lv]").forEach(s=>s.onclick=()=>{xt("leaguechk").checked&&Lt.enableLeague(),Lt.start(parseInt(s.dataset.lv,10),parseInt(xt("persona").value,10),parseInt(xt("folk").value,10))});td=Ce?"&map=1":"";xt("mapsize").value=String(Ce);xt("mapsize").onchange=()=>{location.href=location.pathname+"?seed="+ks+(xt("mapsize").value==="1"?"&map=1":"")};xt("newmap").onclick=()=>{let s=Math.floor(Math.random()*9e4)+10;location.href=location.pathname+"?seed="+s+td};xt("seedtxt").textContent="Karta "+ks;g0=()=>{let s=Lt.save()?"Partiet sparat":"Kunde inte spara. Kontrollera ledigt utrymme.";xt("saveStatus").textContent=s,Lt.ecoV.toast(s)};xt("savebtn").onclick=g0;xt("loadbtn").onclick=()=>{ki.hasSave()||ki.hasSave(!0)?Lt.load(!ki.hasSave()):Lt.ecoV.toast("Inget sparat parti")};Oe.has("load")&&Lt.load(Oe.get("load")==="auto");ki.hasSave()&&(xt("contbtn").style.display="inline-block",xt("contbtn").onclick=()=>Lt.load());ki.hasSave(!0)&&(xt("autoBtn").hidden=!1,xt("autoBtn").onclick=()=>Lt.load(!0));try{localStorage.getItem("skiftet.save")&&(xt("saveError").textContent="En \xE4ldre sparfil finns kvar. Den kr\xE4ver f\xF6reg\xE5ende spelversion.")}catch{xt("saveError").textContent="Webbl\xE4saren till\xE5ter inte lokala sparfiler."}xt("tipx").onclick=()=>{Lt.tipOff=!0,document.querySelectorAll(".guide").forEach(s=>s.classList.remove("guide")),xt("tip2").style.display="none"};xt("again").onclick=()=>{location.href=location.pathname+"?start=1&ai="+Lt.level+"&p="+Lt.persona+"&f="+Lt.folks[0]+"&of="+Lt.folks[1]+"&seed="+ks+td+(Lt.camp>=0?"&camp="+Lt.camp:"")+(Lt.league&&Lt.camp<0?"&league=1":"")};Oe.get("stress")&&(lr=Lt.stress(parseInt(Oe.get("stress"),10)));if(Oe.get("cam")){let[s,t,e,n]=Oe.get("cam").split(",").map(Number);me.target.set(s,2.5,t),me.tT.set(s,2.5,t),me.dist=me.tDist=e,n!==void 0&&(me.yaw=me.tYaw=n),me.introOn=!1}setTimeout(()=>{xt("loading").style.opacity="0",setTimeout(()=>xt("loading").remove(),900)},400);window.__ready=!0;window.__buildMs=performance.now()-rM;window.__setHour=ya;window.__runBench=wc;window.__setQ=s=>{Ii=!1,Ps(s)};window.__crowd=yo;window.__cam=(s,t,e,n)=>{me.target.set(s,2.5,t),me.tT.set(s,2.5,t),me.dist=me.tDist=e,me.yaw=me.tYaw=n,me.introOn=!1};window.__stressPos=()=>lr;window.__stress=s=>(lr||(lr=Lt.stress(s)),lr);window.__view=Lt;window.__bot=(s,t)=>{Lt.sim.ais.push(new zi(Lt.sim,0,Us(s,t)))};p0();addEventListener("pointerdown",()=>{Ke.init(),Ke.startMusic(),(!document.querySelector("#menu").style.display||document.querySelector("#menu").style.display==="none")&&Ke.click()},!0);_c=xt("vol"),x0=xt("mute"),ed=()=>{let s=!1;try{s=localStorage.getItem("skiftet.mute")==="1"}catch{}Ke.set(parseFloat(_c.value),s),x0.textContent=s?"Ljud av":"Ljud p\xE5"};try{_c.value=localStorage.getItem("skiftet.vol")??"0.5"}catch{}_c.oninput=()=>{try{localStorage.setItem("skiftet.vol",_c.value)}catch{}ed()};x0.onclick=()=>{try{localStorage.setItem("skiftet.mute",localStorage.getItem("skiftet.mute")==="1"?"0":"1")}catch{}ed()};ed();pM=xt("pausemenu");window.__setPause=bo;v0=()=>{confirm("Starta om partiet fr\xE5n b\xF6rjan? Ej sparade framsteg g\xE5r f\xF6rlorade.")&&(location.href=location.pathname+"?start=1&ai="+Lt.level+"&p="+Lt.persona+"&f="+Lt.folks[0]+"&of="+Lt.folks[1]+"&seed="+ks+td+(Lt.camp>=0?"&camp="+Lt.camp:"")+(Lt.league&&Lt.camp<0?"&league=1":""))},b0=()=>{confirm("Avsluta partiet och g\xE5 till startmenyn? Spara f\xF6rst om du vill forts\xE4tta senare.")&&(location.href=location.pathname+"?seed="+ks)};xt("pm-resume").onclick=()=>bo(!1);xt("pm-restart").onclick=v0;xt("pm-new").onclick=b0;xt("pm-save").onclick=g0;xt("restartbtn").onclick=v0;xt("newbtn").onclick=b0;xt("tomenu").onclick=()=>{location.href=location.pathname+"?seed="+ks};{let s=ki.campDone(),t=xt("camp");t.innerHTML='<div style="font-size:13px;opacity:.8;margin-bottom:4px">Kampanj</div>'+Vn.map((e,n)=>`<button data-c="${n}" ${n>s?'disabled style="opacity:.4"':""} style="margin:2px">${n+1}. ${e.name}</button>`).join(""),t.querySelectorAll("button").forEach(e=>e.onclick=()=>{let n=parseInt(e.dataset.c,10);n>s||(location.href=location.pathname+`?start=1&camp=${n}`)}),xt("nextm").onclick=()=>{location.href=location.pathname+`?start=1&camp=${Lt.camp+1}`}}y0=xt("music"),_0=()=>{let s=!0;try{s=localStorage.getItem("skiftet.music")!=="0"}catch{}Ke.setMusic(s),y0.textContent=s?"Musik p\xE5":"Musik av"};y0.onclick=()=>{try{localStorage.setItem("skiftet.music",localStorage.getItem("skiftet.music")==="0"?"1":"0")}catch{}_0()};_0();setInterval(()=>{if(!Lt.started)return;let s=Lt.sim,t=0;if(s.skifte.pending)t=2;else for(let e of s.eco.buildings)if(!(e.team!==0||e.dead||e.kind===3)){for(let n=0;n<s.count&&t===0;n++)s.team[n]===1&&s.combat.alive[n]&&s.type[n]!==0&&Math.abs(s.x[n]/256-e.x)<24&&Math.abs(s.z[n]/256-e.z)<24&&(t=1);if(t)break}Ke.setMood(t)},1e3)});new URLSearchParams(location.search).has("coast")?Promise.resolve().then(()=>(pm(),__)):(document.getElementById("coastLaunch").onclick=()=>{location.search="?coast=1"},Promise.resolve().then(()=>(w0(),M0)));})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
