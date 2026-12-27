/* =========================================================================
   Gjør en enkel tekstliste om til oppgaver.
   Én linje per oppgave, feltene skilles med |
     {0} {1} {2}  tallene     {N} {M} {K}  navn     {a} {b}  brøker     {h}  det som kjøpes
     [2: … ]      tas bare med når tall nummer 2 finnes (vanskeligere nivå)
   Rekkefølgen på feltene står i FELT under.
   ========================================================================= */
(function(){
const TO=window.TO,og=TO.og,L=s=>s.split(';').map(x=>x.trim()),T3=['','','to','tre','fire'];
const f=(s,a={})=>s.replace(/\[(\w+):([^\]]*)\]/g,(_,k,t)=>a[k]===undefined||a[k]===''||a[k]===0||a[k]===null?'':t).replace(/\{(\w+)\}/g,(m,k)=>a[k]===undefined?m:a[k]);
const nv=N=>({N:N[0],M:N[1],K:N[2]}),tl=l=>Object.assign({},l),num=s=>s.split(',').map(Number);
TO.fyll=f;
/* {0_} = gruppenavnet med liten forbokstav, til bruk inne i en setning */
const sm=(...l)=>{const o={};l.forEach((x,i)=>{o[i]=x;o[i+'_']=x[0].toLowerCase()+x.slice(1);});return o;},st=s=>s[0].toUpperCase()+s.slice(1);
const FELT={
a1:'e t q q2',a2:'e t x q2 q3',a3:'e t q q2 q3',a4:'t',a5:'e t q q2',a6:'e t0 t1 q',a7:'t',a8:'e liten t q',a9:'e r lab t q',
s1:'e t q',s2:'e t t3 lab q q3',s3:'t pre src',s4:'t',s5:'e t q q2',s6:'e t q q1',s7:'t',s8:'e r t per q q3',s9:'e start liten t q',
m1:'e k eks e1 e2 t0 t1 q q1 q2',m2:'v t q2',m3:'e t q q2',m4:'e e2 t q x q2 t2',m5:'t q0 q',m6:'e t0 t1 q q2',m7:'t q q2',m8:'e6 t6 q6 g6 t7 v7 e7',
d1:'e s1 s2 ekstra del rest q',d2:'e t1 t2 pakk q q2',d3:'e e2 kap t1 t2 q q2',d4:'e e1 t q1 q q2',d5:'t0 t1 q q2',d6:'e t q q2 t2 q3',d7:'t0 t1 t2 gave q',d8:'e r t0 t q',
b1:'e e2 t q q2 m',b2:'e t q1 q t2',b3:'e t q q2 m',b4:'t q q2',b5:'t per q',b6:'e t q q2',b7:'t q q2',
v1:'e gr ser y t q1 q2 p1 p2 p3 minus',v2:'gr t q',v3:'gr kol0 kol t q1 q2 q3 poeng',v4:'t',v5:'e y gr t opp ned q2 q3 q4',v6:'kol0 gr kol t'};
const LAG={
a1:x=>({t:v=>f(x.t,tl(v)),q:x.q,q2:g=>f(x.q2,{0:g})}),
a2:x=>({t:v=>f(x.t,tl(v)),x:x.x,q:k=>k===3?x.q3:x.q2}),
a3:x=>({t:(N,A,B,C)=>f(x.t,{...nv(N),0:A,1:B,2:C}),q:n=>f(x.q,{N:n}),q2:k=>k===3?x.q3:x.q2}),
a4:(x,i)=>({varer:i.utstyr,t:(N,h)=>f(x.t,{N,h})}),
a5:x=>({t:v=>f(x.t,tl(v)),q:x.q,q2:x.q2}),
a6:x=>({t:(v,n)=>f(n?x.t1:x.t0,tl(v)),q:x.q}),
a7:(x,i)=>({varer:i.varer.map(v=>[v[0],v[4],v[1]]),t:(N,h)=>f(x.t,{N,h})}),
a8:x=>({liten:x.liten,t:v=>f(x.t,tl(v)),q:x.q}),
a9:x=>({r:num(x.r),t:(v,N)=>st(f(x.t,{k:T3[v.length],L:og(v.map((y,i)=>{const l=L(x.lab);return f(l[i%l.length],{v:y,N:N[i]});}))})),q:x.q}),
s1:x=>({t:(A,v)=>f(x.t,{0:A,1:v[0],2:v[1],3:v[2]}),q:x.q}),
s2:x=>({t:v=>f(v[2]?x.t3:x.t,tl(v)),q:(i,j)=>f(x.q,{i:L(x.lab)[i],j:L(x.lab)[j]}),q3:x.q3}),
s3:x=>({t:(G,a)=>f(x.t,{0:G})+' '+x.pre+' '+og(a.map((v,i)=>`${v} kr ${L(x.src)[i]}`))+'.',q:'Hvor mye mangler de?'}),
s4:(x,i)=>({varer:i.utstyr,t:(N,h,p)=>f(x.t,{N,h,0:p})}),
s5:x=>({t:(N,A,B,C)=>f(x.t,{...nv(N),0:A,1:B,2:C}),q:n=>f(x.q,{N:n}),q2:x.q2}),
s6:x=>({t:(A,l,v)=>f(x.t,{0:A,1:l,2:v[0],3:v[1]}),q:n=>n?x.q1:x.q}),
s7:(x,i)=>({varer:i.varer.map(v=>[v[0],v[4],v[1]]),t:(N,h,p)=>f(x.t,{N,h,0:p})}),
s8:x=>({r:num(x.r),t:(N,v)=>(x.t+' '+N.map((n,i)=>f(x.per,{N:n,v:v[i]})).join(' ')).trim(),q:(H,l)=>f(x.q,{H,L:l}),q3:x.q3}),
s9:x=>{const[e,per,lo,hi,st]=x.liten.split(',');return{start:num(x.start),liten:{e,per:+per,gen:r=>r.i(+lo,+hi)*+st},t:(A,v,s)=>f(x.t,{0:A,1:v[0],2:v[1],s}),q:x.q};},
m1:x=>({k:num(x.k),eks:+x.eks,e1:x.e1,e2:x.e2,t:(g,k,e)=>f(e?x.t1:x.t0,{0:g,1:k,2:e}),q:x.q,q1:x.q1,q2:p=>f(x.q2,{0:p})}),
m2:x=>({varer:L(x.v),t:h=>f(x.t,{h}),q2:b=>f(x.q2,{0:b})}),
m3:x=>({t:(A,k)=>f(x.t,{0:A,1:k}),q:x.q,q2:x.q2}),
m4:x=>({e2:x.e2,t:(a,b)=>f(x.t,{0:a,1:b}),q:x.q,x:u=>f(x.x,{0:u}),q2:x.q2,t2:(a,b,u)=>f(x.t2,{0:a,1:b,2:u})}),
m5:x=>({t:(N,k,m)=>f(x.t,{N,0:k,1:m}),q:(N,u)=>f(u?x.q:x.q0,{N,0:u})}),
m6:x=>({t:(a,b,c)=>f(c?x.t1:x.t0,{0:a,1:b,2:c}),q:x.q,q2:x.q2}),
m7:(x,i)=>({varer:i.varer.map(v=>[v[1],v[4]]),t:h=>f(x.t,{h}),q:x.q,q2:u=>f(x.q2,{0:u})}),
m8:x=>({e6:x.e6,e7:x.e7||'kg',t6:(N,v,k,y)=>f(x.t6,{N,0:v,1:k,2:y}),q6:N=>f(x.q6,{N}),g6:(N,G)=>f(x.g6,{N,0:G}),t7:h=>f(x.t7,{h}),varer7:L(x.v7).map(v=>{const[a,b]=v.split(':');return[a,+b];})}),
d1:x=>({t:(v,b,m)=>[f(v.length>1?x.s2:x.s1,tl(v)),m?f(x.ekstra,{0:m}):'',f(m?x.rest:x.del,{0:b})].filter(Boolean).join(' '),q:x.q}),
d2:x=>({t:(v,b)=>f(v.length>1?x.t2:x.t1,tl(v))+' '+f(x.pakk,{0:b}),q:x.q,q2:p=>f(x.q2,{0:p})}),
d3:x=>({e:()=>x.e,e2:x.e2,kap:x.kap.split('/').map(num),t:(v,c)=>f(v.length>1?x.t2:x.t1,{...tl(v),c}),q:()=>x.q,q2:x.q2}),
d4:x=>({e1:x.e1,t:(A,c)=>f(x.t,{0:A,1:c}),q1:x.q1,q:x.q,q2:x.q2}),
d5:x=>({t:(k,T,fr)=>f(fr?x.t1:x.t0,{0:k,1:T,2:fr}),q:x.q,q2:j=>f(x.q2,{0:j})}),
d6:x=>({t:(A,k)=>f(x.t,{0:A,1:k}),q:x.q,q2:x.q2,t2:(T,k)=>f(x.t2,{0:T,1:k}),q3:x.q3}),
d7:x=>({t:(p,v,D)=>[f(x.t0,{0:p}),f(v.length>1?x.t2:x.t1,tl(v)),D?f(x.gave,{0:D}):''].filter(Boolean).join(' '),q:x.q}),
d8:x=>({r:num(x.r),t0:(N,T,k)=>f(x.t0,{N,0:T,1:k}),t:(N,v)=>f(x.t,{N,k:T3[v.length],L:og(v.map(y=>y+' '+x.e))}),q:N=>f(x.q,{N})}),
b1:x=>({e2:x.e2,m:x.m?num(x.m):undefined,t:(A,b)=>f(x.t,{0:A,b}),q:x.q,q2:b=>f(x.q2,{b})}),
b2:x=>({t:(A,b)=>f(x.t,{0:A,b}),q1:x.q1,q:x.q,t2:(A,a,b)=>f(x.t2,{0:A,a,b})}),
b3:x=>({m:x.m?num(x.m):undefined,t:(A,b)=>f(x.t,{0:A,b}),q:x.q,q2:x.q2}),
b4:x=>({t:(N,a,b)=>f(x.t,{...nv(N),a,b}),q:x.q+' Skriv svaret som brøk.',q2:x.q2}),
b5:x=>({t:(N,b)=>(x.t+' '+N.map((n,i)=>f(x.per,{N:n,b:b[i]})).join(' ')).trim(),q:x.q}),
b6:x=>({t:(g,b)=>f(x.t,{0:g,b}),q:x.q,q2:x.q2}),
b7:x=>({t:(A,a)=>f(x.t,{0:A,1:a}),q:x.q+' Forkort brøken så mye du kan.',q2:x.q2+' Forkort.'}),
v1:x=>({grupper:L(x.gr),serier:L(x.ser),y:x.y,t:x.t,q1:(a,b)=>f(x.q1,sm(a,b)),q2:x.q2,p1:(a,b)=>st(f(x.p1,sm(a,b))),p2:(a,b,c)=>st(f(x.p2,sm(a,b,c))),p3:x.p3,minus:!!x.minus}),
v2:(x,i)=>{const lav=s=>(i.egennavn||[]).includes(s)||s.includes('.')?s:s.toLowerCase();return{lav,grupper:L(x.gr),t:x.t,q:(a,b)=>f(x.q||'Hvor mange flere valgte {0} enn {1}?',{0:lav(a),1:lav(b)})};},
v3:x=>({grupper:L(x.gr),kol0:x.kol0,kol:L(x.kol),t:x.t,q1:a=>f(x.q1,{0:a}),q2:x.q2,q3:x.q3,poeng:x.poeng?num(x.poeng):[3,1]}),
v4:(x,i)=>({varer:i.varer.map(v=>[v[2],Math.round(v[4]),v[4],v[3]]),t:x.t}),
v5:x=>({y:x.y,grupper:L(x.gr),t:x.t,q1:u=>u?x.opp:x.ned,q2:x.q2,q3:x.q3,q4:x.q4}),
v6:x=>({kol0:x.kol0,grupper:r=>r.bland(L(x.gr)).slice(0,3),kol:L(x.kol),t:x.t})};
TO.nyInteresse=i=>{
  i.varer=L(i.varer).map(v=>{const a=v.split(',');a[4]=+a[4];return a;});i.utstyr=L(i.utstyr).map(v=>{const a=v.split(',');return[a[0],+a[2],a[1]];});i.ord={};
  for(const linje of i.tekst.trim().split('\n')){const[id,b,...r]=linje.trim().split('|'),navn=FELT[id];if(!navn)throw Error(i.id+': ukjent linje '+linje);const x={};navn.split(' ').forEach((k,n)=>x[k]=(r[n]||'').trim());
    const bilde=b?i.bilder[b]:'';if(bilde===undefined)throw Error(`${i.id} ${id}: mangler bildet ${b}`);if(r.length>navn.split(' ').length)throw Error(`${i.id} ${id}: for mange felt`);
    const w=LAG[id](x,i);if(x.e&&!w.e)w.e=x.e;w.b=bilde;if(i.tall&&i.tall[id])w.tall=i.tall[id];i.ord[id]=w;}
  i.merke=nr=>`<path d="${i.form}" fill="${i.merkefarge||i.farge2}"/><text x="${i.mx||9}" y="${i.my||12.4}" font-size="${i.ms||7.6}" font-weight="700" fill="${i.mt||'#fff'}" text-anchor="middle">${nr}</text>`;
  i.diagram=i.diagram||[i.farge,i.farge2];TO.leggTil(i);};
})();
