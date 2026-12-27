/* =========================================================================
   TEKSTOPPGAVER – motoren
   Her ligger MATTEN. Ordene (fotball, baking …) ligger i interesser/*.js.
   Hver oppgaveoppskrift har en id (a1, s3 …). Samme id = samme matte i alle
   interesser, så to elever kan ha hver sin interesse og øve på det samme.
   ========================================================================= */
(function(){
'use strict';
const TO=window.TO={VERSJON:2,interesser:{},rekke:[],SK:{}};
TO.leggTil=i=>{TO.interesser[i.id]=i;TO.rekke.push(i.id);};

/* ---------- tilfeldige tall som kan gjentas (samme arkkode = samme ark) ---------- */
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function lagR(seed){let a=seed>>>0;
  const f=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};
  const r={f,i:(x,y)=>x+Math.floor(f()*(y-x+1)),v:l=>l[Math.floor(f()*l.length)],
    bland:l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[l[i],l[j]]=[l[j],l[i]];}return l;},
    navn:k=>r.bland(NAVN).slice(0,k)};
  for(let i=0;i<5;i++)f();return r;}
TO.hash=hash;TO.lagR=lagR;
const NAVN=['Ida','Noah','Amina','Jonas','Sofie','Elias','Mina','Ali','Sara','Oskar','Linnea','Yusuf','Thea','Filip','Zara','Emil','Nora','Leon','Maja','Tobias'];

/* ---------- tall og brøk på norsk ---------- */
const rd=x=>Math.round(x*10000)/10000;
const F=x=>{x=rd(x);const m=x<0?'−':'';let[h,d]=String(Math.abs(x)).split('.');if(h.length>4)h=h.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return m+h+(d?','+d:'');};
const K=x=>{x=rd(x);return Number.isInteger(x)?F(x):F(Math.trunc(x))+','+x.toFixed(2).split('.')[1];};
const br=(t,n)=>`<span class="brok"><i>${t}</i><i>${n}</i></span>`;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const kort=(t,n)=>{const g=gcd(t,n);return[t/g,n/g];};
const bl=(t,n)=>{[t,n]=kort(t,n);const h=Math.floor(t/n),r=t%n;return r===0?F(h):h?F(h)+br(r,n):br(r,n);};
const og=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' og '+l[l.length-1];
Object.assign(TO,{F,K,br,bl,og,rd});
const sum=l=>rd(l.reduce((a,b)=>a+b,0));
const pl=(l,f=F)=>l.map(f).join(' + ')+' = '+f(sum(l));
const P=(q,svar,los,v)=>({q,svar,los,v});
/* tallområde: interessen kan overstyre; lett nivå bruker nedre halvdel */
const om=(w,t,n,std,lo=4)=>{const o=(w.tall||std),[a,b]=o[Math.min(t-lo,o.length-1)];return[a,n?b:Math.round(a+(b-a)*.5)];};
const ulike=(r,k,o)=>{const s=new Set();let v=0;while(s.size<k&&v++<500)s.add(r.i(o[0],o[1]));return[...s];};
/* {N} i en tekst som ikke har fått et navn, byttes med et tilfeldig navn */
const medNavn=(x,r)=>{if(!/\{N\}/.test(x.txt))return x;const n=r.navn(1)[0],b=s=>s.replace(/\{N\}/g,n);x.txt=b(x.txt);x.d.forEach(p=>{p.q=b(p.q);});return x;};
const S=(id,tema,t,ov,feil,lag)=>{TO.SK[id]={id,tema,t,ov,feil,lag:(r,t,n,w)=>medNavn(lag(r,t,n,w),r)};};

/* =================== ADDISJON =================== */
S('a1','add',[4,5],'Legge sammen flere tall','Stiller opp feil, så enere og tiere blandes',(r,t,n,w)=>{
  const x=ulike(r,n?3:2,om(w,t,n,[[120,300],[480,1900]])),s=sum(x),d=[P(w.q,`${F(s)} ${w.e}`,pl(x)+'.',s)];
  if(n===2){const st=t===4?100:500,G=Math.ceil((s+15)/st)*st;d.push(P(w.q2(F(G)),`${F(G-s)} ${w.e}`,`${F(G)} − ${F(s)} = ${F(G-s)}.`,G-s));}
  return{txt:w.t(x.map(F)),d};});
S('a2','add',[4,7],'Legge sammen store tall','Glemmer minnetallet',(r,t,n,w)=>{
  const x=ulike(r,n===1?3:2,om(w,t,n,[[140,480],[620,2400],[2600,9400],[12400,27900]])),s=sum(x);
  if(n===2)return{txt:w.t(x.map(F))+' '+w.x,d:[P(w.q(3),`${F(2*s)} ${w.e}`,`${pl(x)}. ${F(s)} + ${F(s)} = ${F(2*s)}.`,2*s)]};
  return{txt:w.t(x.map(F)),d:[P(w.q(x.length),`${F(s)} ${w.e}`,pl(x)+'.',s)]};});
S('a3','add',[4,7],'Forstå «flere enn» og regne i to steg','Tror tallet i teksten er svaret for den andre personen',(r,t,n,w)=>{
  const[A]=ulike(r,1,om(w,t,n,[[24,90],[110,380],[240,900],[480,1600]])),B=r.i(Math.ceil(A*.15),Math.ceil(A*.6)),C0=r.i(Math.ceil(A*.1),Math.ceil(A*.4)),C=C0===B?B+3:C0,N=r.navn(3),y=A+B,z=y+C;
  const d=[P(w.q(N[n===2?2:1]),`${F(n===2?z:y)} ${w.e}`,n===2?`${N[1]}: ${F(A)} + ${F(B)} = ${F(y)}. ${N[2]}: ${F(y)} + ${F(C)} = ${F(z)}.`:`${F(A)} + ${F(B)} = ${F(y)}.`,n===2?z:y)];
  if(n){const l=n===2?[A,y,z]:[A,y];d.push(P(w.q2(n===2?3:2),`${F(sum(l))} ${w.e}`,pl(l)+'.',sum(l)));}
  return{txt:w.t(N,F(A),F(B),n===2?F(C):''),d};});
S('a4','add',[4,5],'Legge sammen priser','Tar ikke med alle varene',(r,t,n,w)=>{
  const v=r.bland(w.varer).slice(0,n?3:2),s=sum(v.map(x=>x[1])),[N]=r.navn(1),d=[P('Hvor mye koster det til sammen?',`${F(s)} kr`,pl(v.map(x=>x[1]))+'.',s)];
  if(n===2){const H=Math.floor(s/500)*500+500;d.push(P(`${N} har ${F(H)} kr. Hvor mye er igjen etter handelen?`,`${F(H-s)} kr`,`${F(H)} − ${F(s)} = ${F(H-s)}.`,H-s));}
  return{txt:w.t(N,og(v.map(x=>`${x[0]} til ${F(x[1])} kr`))),d};});
S('a5','add',[4,5],'Legge sammen mål','Glemmer enheten i svaret',(r,t,n,w)=>{
  const x=ulike(r,n?3:2,om(w,t,n,[[38,140],[120,460]])),s=sum(x),d=[P(w.q,`${F(s)} ${w.e}`,pl(x)+'.',s)];
  if(n===2)d.push(P(w.q2,`${F(2*s)} ${w.e}`,`${F(s)} + ${F(s)} = ${F(2*s)}.`,2*s));
  return{txt:w.t(x.map(F)),d};});
S('a6','add',[4,7],'Regne baklengs til starten','Ser ordet «solgt» og trekker fra',(r,t,n,w)=>{
  const x=ulike(r,n?3:2,om(w,t,n,[[45,180],[180,900],[900,3400],[1200,6400]])),k=r.i(4,19);if(n===2)x.push(k);const s=sum(x);
  return{txt:w.t(x.map(F),n),d:[P(w.q,`${F(s)} ${w.e}`,pl(x)+'.',s)]};});
S('a7','add',[6,7],'Legge sammen priser med øre','Stiller ikke komma under komma',(r,t,n,w)=>{
  const v=r.bland(w.varer).slice(0,n?3:2),s=sum(v.map(x=>x[1])),[N]=r.navn(1),d=[P('Hvor mye koster det til sammen?',`${K(s)} kr`,pl(v.map(x=>x[1]),K)+'.',s)];
  if(n===2)d.push(P(`${N} betaler med en hundrelapp. Hvor mye får ${N} igjen?`,`${K(100-s)} kr`,`100 − ${K(s)} = ${K(100-s)}.`,rd(100-s)));
  return{txt:w.t(N,og(v.map(x=>`${x[0]} til ${K(x[1])} kr`))),d};});
S('a8','add',[6,7],'Legge sammen desimaltall med ulikt antall desimaler','Stiller opp etter siste siffer: 2,4 + 1,75 = 1,99',(r,t,n,w)=>{
  const u=r.i(11,38);let x=[u/10,(r.i(10,38)*10+r.i(1,9))/100],tx=x.map(v=>`${F(v)} ${w.e}`),los='';
  if(n===1){const y=r.i(6,29)/10;x.push(y);tx.push(`${F(y)} ${w.e}`);}
  if(n===2){const m=r.v([150,250,350,450,550,650,750,850]);x.push(m/1000);tx.push(`${m} ${w.liten}`);los=`${m} ${w.liten} = ${F(m/1000)} ${w.e}. `;}
  const s=sum(x);return{txt:w.t(tx),d:[P(w.q,`${F(s)} ${w.e}`,los+pl(x)+'.',s)]};});
S('a9','add',[6,7],'Legge sammen flere desimaltall','Regner heltall og desimaler hver for seg',(r,t,n,w)=>{
  const x=[];while(x.length<n+2){const v=rd(r.i(Math.round(w.r[0]/w.r[2]),Math.round(w.r[1]/w.r[2]))*w.r[2]);if(!x.includes(v)&&!Number.isInteger(v))x.push(v);}
  const s=sum(x);return{txt:w.t(x.map(F),r.navn(x.length)),d:[P(w.q,`${F(s)} ${w.e}`,pl(x)+'.',s)]};});

/* =================== SUBTRAKSJON =================== */
S('s1','sub',[4,5],'Finne hvor mye som er igjen','Trekker minste siffer fra største i hver kolonne',(r,t,n,w)=>{
  const A=r.i(...om(w,t,n,[[260,900],[1200,4800]])),x=[r.i(Math.ceil(A*.25),Math.ceil(A*.45))];if(n)x.push(r.i(Math.ceil(A*.1),Math.ceil(A*.25)));if(n===2)x.push(r.i(12,48));
  const s=A-sum(x);return{txt:w.t(F(A),x.map(F)),d:[P(w.q,`${F(s)} ${w.e}`,`${[A,...x].map(F).join(' − ')} = ${F(s)}.`,s)]};});
S('s2','sub',[4,7],'Finne forskjellen mellom to tall','Legger sammen fordi det står «flere»',(r,t,n,w)=>{
  const o=om(w,t,n,[[240,890],[1200,4900],[4200,9800],[12500,27900]]);let x=ulike(r,n===2?3:2,o);while(Math.max(...x)-Math.min(...x)<o[0]*.1)x=ulike(r,x.length,o);
  if(n===0)x.sort((a,b)=>b-a);if(n===1)x.sort((a,b)=>a-b);
  const h=Math.max(...x),l=Math.min(...x),i=x.indexOf(h),j=x.indexOf(l);
  return{txt:w.t(x.map(F)),d:[P(n===2?w.q3:w.q(i,j),`${F(h-l)} ${w.e}`,`${F(h)} − ${F(l)} = ${F(h-l)}.`,h-l)]};});
S('s3','sub',[4,7],'Finne hvor mye som mangler',['Legger sammen i stedet for å finne det som mangler','Glemmer å legge sammen det de har først','Glemmer å legge sammen det de har først'],(r,t,n,w)=>{
  const G=[r.i(8,15)*100,r.i(6,18)*500,r.i(8,24)*1000,r.i(15,60)*1000][t-4],a=[];let rest=Math.round(G*r.i(55,85)/100);
  for(let i=0;i<n;i++){const v=Math.round(rest*r.i(30,48)/100);a.push(v);rest-=v;}a.push(rest);
  const s=sum(a),m=G-s;return{txt:w.t(F(G),a.map(F)),d:[P(w.q,`${F(m)} kr`,(n?pl(a)+'. ':'')+`${F(G)} − ${F(s)} = ${F(m)}.`,m)]};});
S('s4','sub',[4,5],'Regne ut vekslepenger','Svarer med prisen i stedet for det som blir igjen',(r,t,n,w)=>{
  const v=r.bland(w.varer).slice(0,n?2:1),[N]=r.navn(1),to=n===2,l=to?[v[0][1],v[0][1],v[1][1]]:v.map(x=>x[1]),s=sum(l),B=s<200?200:s<500?500:s<1000?1000:s<1500?1500:2000;
  const hva=to?`to ${v[0][2]} til ${F(v[0][1])} kr stykket og ${v[1][0]} til ${F(v[1][1])} kr`:og(v.map(x=>`${x[0]} til ${F(x[1])} kr`));
  return{txt:w.t(N,hva,F(B)),d:[P(`Hvor mye får ${N} igjen?`,`${F(B-s)} kr`,(n?pl(l)+'. ':'')+`${F(B)} − ${F(s)} = ${F(B-s)}.`,B-s)]};});
S('s5','sub',[4,7],'Forstå «det er … flere enn»','Ser ordet «flere» og legger sammen',(r,t,n,w)=>{
  const A=r.i(...om(w,t,n,[[60,180],[180,600],[420,1400],[900,3200]])),B=r.i(Math.ceil(A*.15),Math.ceil(A*.45)),y=A-B,C=r.i(Math.ceil(y*.15),Math.ceil(y*.4)),z=y-C,N=r.navn(3),d=[];
  if(n<2)d.push(P(w.q(N[1]),`${F(y)} ${w.e}`,`${F(A)} − ${F(B)} = ${F(y)}.`,y));
  if(n===1)d.push(P(w.q2,`${F(A+y)} ${w.e}`,`${F(A)} + ${F(y)} = ${F(A+y)}.`,A+y));
  if(n===2)d.push(P(w.q(N[2]),`${F(z)} ${w.e}`,`${N[1]}: ${F(A)} − ${F(B)} = ${F(y)}. ${N[2]}: ${F(y)} − ${F(C)} = ${F(z)}.`,z));
  return{txt:w.t(N,F(A),F(B),n===2?F(C):''),d};});
S('s6','sub',[4,5],'Finne endringen når start og slutt er kjent','Svarer med det som er igjen',(r,t,n,w)=>{
  const A=r.i(...om(w,t,n,[[180,800],[900,4200]])),L=r.i(Math.ceil(A*.08),Math.ceil(A*.3)),x=[];for(let i=0;i<n;i++)x.push(r.i(Math.ceil(A*.12),Math.ceil(A*.25)));
  const s=A-L-sum(x);return{txt:w.t(F(A),F(L),x.map(F)),d:[P(w.q(n),`${F(s)} ${w.e}`,`${[A,L,...x].map(F).join(' − ')} = ${F(s)}.`,s)]};});
S('s7','sub',[6,7],'Vekslepenger med øre','Veksler feil over kommaet',(r,t,n,w)=>{
  const v=r.bland(w.varer).slice(0,n?2:1),[N]=r.navn(1),to=n===2,l=to?[v[0][1],v[0][1],v[1][1]]:v.map(x=>x[1]),s=sum(l),B=s<100?100:200;
  const hva=to?`to ${v[0][2]} til ${K(v[0][1])} kr stykket og ${v[1][0]} til ${K(v[1][1])} kr`:og(v.map(x=>`${x[0]} til ${K(x[1])} kr`));
  return{txt:w.t(N,hva,F(B)),d:[P(`Hvor mye får ${N} igjen?`,`${K(B-s)} kr`,(n?pl(l,K)+'. ':'')+`${B} − ${K(s)} = ${K(B-s)}.`,rd(B-s))]};});
S('s8','sub',[6,7],'Finne forskjellen mellom desimaltall','Tror 9,85 er mye mer enn 9,9 fordi 85 er større enn 9',(r,t,n,w)=>{
  const[a,b]=w.r;let x;do{x=n===0?[r.i(a*10,b*10)/10,r.i(a*10,b*10)/10]:[r.i(a*10,b*10)/10,r.i(a*100,b*100)/100];if(n===2)x.push(r.i(a*100,b*100)/100);}
  while(new Set(x).size<x.length||x.some(Number.isInteger)||(n&&Number.isInteger(rd(x[1]*10)))||Math.max(...x)-Math.min(...x)<.15||rd(Math.max(...x)-Math.min(...x))===1);
  x=r.bland(x);const h=Math.max(...x),l=Math.min(...x),N=r.navn(x.length),s=rd(h-l);
  return{txt:w.t(N,x.map(F)),d:[P(n===2?w.q3:w.q(N[x.indexOf(h)],N[x.indexOf(l)]),`${F(s)} ${w.e}`,`${F(h)} − ${F(l)} = ${F(s)}.`,s)]};});
S('s9','sub',[6,7],'Trekke fra desimaltall i flere steg','Glemmer nullene bak komma i starttallet',(r,t,n,w)=>{
  const A=r.v(w.start),x=[(r.i(20,38)*10+r.i(1,9))/100];if(n)x.push(r.i(11,26)/10);let los='',tx='';
  if(n===2){const m=w.liten.gen(r);x.push(m/w.liten.per);tx=`${m} ${w.liten.e}`;los=`${tx} = ${F(m/w.liten.per)} ${w.e}. `;}
  const s=rd(A-sum(x));return{txt:w.t(F(A),x.map(F),tx),d:[P(w.q,`${F(s)} ${w.e}`,los+`${[A,...x].map(F).join(' − ')} = ${F(s)}.`,s)]};});

/* =================== MULTIPLIKASJON =================== */
S('m1','mul',[4,5],'Regne ut like store grupper','Legger sammen i stedet for å gange',(r,t,n,w)=>{
  const g=r.i(...(t===4?[6,9]:n?[14,26]:[11,15])),k=r.i(...w.k),e=w.eks,p=r.i(2,4),tot=k+e;
  if(n===0)return{txt:w.t(g,k,0),d:[P(w.q,`${F(g*k)} ${w.e}`,`${g} · ${k} = ${F(g*k)}.`,g*k)]};
  const a=g*tot,d=[P(w.q1,`${F(a)} ${w.e1}`,`${k} + ${e} = ${tot}. ${g} · ${tot} = ${F(a)}.`,a)];
  if(n===2)d.push(P(w.q2(p),`${F(a*p)} ${w.e2}`,`${F(a)} · ${p} = ${F(a*p)}.`,a*p));
  return{txt:w.t(g,k,e),d};});
S('m2','mul',[4,5],'Gange pris med antall','Ganger bare tierne eller bare enerne',(r,t,n,w)=>{
  const o=t===4?[4,9]:[12,24],[v1,v2]=r.bland(w.varer),a=r.i(...o),p=r.i(...(t===4?[25,60]:[45,98])),b=r.i(3,8),q=r.i(...(t===4?[20,50]:[35,90])),s1=a*p,s2=b*q;
  if(!n)return{txt:w.t(`${a} ${v1} til ${p} kr stykket`),d:[P('Hvor mye koster det til sammen?',`${F(s1)} kr`,`${a} · ${p} = ${F(s1)}.`,s1)]};
  const s=s1+s2,d=[P('Hvor mye koster det til sammen?',`${F(s)} kr`,`${a} · ${p} = ${F(s1)}. ${b} · ${q} = ${F(s2)}. ${F(s1)} + ${F(s2)} = ${F(s)}.`,s)];
  if(n===2){const B=Math.ceil((s+40)/500)*500;d.push(P(w.q2(F(B)),`${F(B-s)} kr`,`${F(B)} − ${F(s)} = ${F(B-s)}.`,B-s));}
  return{txt:w.t(`${a} ${v1} til ${p} kr stykket og ${b} ${v2} til ${q} kr stykket`),d};});
S('m3','mul',[4,7],'Forstå «ganger så mange»','Legger til 3 i stedet for å gange med 3',(r,t,n,w)=>{
  const A=r.i(...om(w,t,n,[[23,48],[124,260],[240,680],[1250,2400]])),f=r.i(...(t<6?[3,6]:[4,9])),y=A*f,l1=`${F(A)} · ${f} = ${F(y)}.`,d=[];
  if(n<2)d.push(P(w.q,`${F(y)} ${w.e}`,l1,y));
  if(n)d.push(P(w.q2,`${F(A+y)} ${w.e}`,(n===2?l1+' ':'')+`${F(A)} + ${F(y)} = ${F(A+y)}.`,A+y));
  return{txt:w.t(F(A),f),d};});
S('m4','mul',[4,7],'Gange to tall i rader og rekker','Glemmer nullen i andre linje i oppstillingen',(r,t,n,w)=>{
  const a=r.i(...[[6,9],[12,24],[24,38],[36,64]][t-4]),b=r.i(...[[14,28],[22,36],[36,58],[48,92]][t-4]),p=a*b,u=r.i(Math.ceil(p*.5),Math.ceil(p*.85));
  if(n===2)return{txt:w.t2(a,b,F(u)),d:[P(w.q2,`${F(2*p-u)} ${w.e2}`,`${a} · ${b} = ${F(p)}. 2 · ${F(p)} = ${F(2*p)}. ${F(2*p)} − ${F(u)} = ${F(2*p-u)}.`,2*p-u)]};
  const d=[P(w.q,`${F(p)} ${w.e}`,`${a} · ${b} = ${F(p)}.`,p)];if(n)d.push(P(w.x(F(u))+' '+w.q2,`${F(p-u)} ${w.e2}`,`${F(p)} − ${F(u)} = ${F(p-u)}.`,p-u));
  return{txt:w.t(a,b),d};});
S('m5','mul',[4,7],'Gange i flere steg','Glemmer ett av tallene',(r,t,n,w)=>{
  let f,m,u;do{f=r.i(2,4);m=r.v(t===4?[30,45,60]:[45,60,75,90]);u=r.i(...[[3,5],[6,12],[18,30],[30,42]][t-4]);}while(n===2&&f*m*u%60);
  const[N]=r.navn(1),uke=f*m,tot=uke*u;
  if(t===4&&!n)return{txt:w.t(N,f,m),d:[P(w.q(N,0),`${uke} minutter`,`${f} · ${m} = ${uke}.`,uke)]};
  const d=[P(w.q(N,u),`${F(tot)} minutter`,`${f} · ${m} = ${uke}. ${uke} · ${u} = ${F(tot)}.`,tot)];
  if(n===2)d.push(P('Hvor mange timer blir det?',`${F(tot/60)} timer`,`${F(tot)} : 60 = ${F(tot/60)}.`,tot/60));
  return{txt:w.t(N,f,m),d};});
S('m6','mul',[4,7],'Finne antall kombinasjoner','Legger sammen antallene i stedet for å gange',(r,t,n,w)=>{
  const a=r.i(...(t<6?[3,5]:[5,8])),b=r.i(...(t<6?[2,4]:[3,6])),c=n?r.i(2,4):0,x=a*b*(c||1),d=[P(w.q,`${x} ${w.e}`,`${[a,b,...(c?[c]:[])].join(' · ')} = ${x}.`,x)];
  if(n===2){const y=(a+1)*b*c;d.push(P(w.q2,`${y} ${w.e}`,`${a+1} · ${b} · ${c} = ${y}.`,y));}
  return{txt:w.t(a,b,c),d};});
S('m7','mul',[6,7],'Gange desimaltall med et helt tall','Setter kommaet på feil plass',(r,t,n,w)=>{
  const[v1,v2]=r.bland(w.varer),o=t===6?[4,9]:[12,35],a=r.i(...o),b=r.i(...o),s1=rd(a*v1[1]),s2=rd(b*v2[1]);
  if(!n)return{txt:w.t(`${a} ${v1[0]} til ${K(v1[1])} kr stykket`),d:[P(w.q,`${K(s1)} kr`,`${a} · ${K(v1[1])} = ${K(s1)}.`,s1)]};
  const s=rd(s1+s2),d=[P(w.q,`${K(s)} kr`,`${a} · ${K(v1[1])} = ${K(s1)}. ${b} · ${K(v2[1])} = ${K(s2)}. ${K(s1)} + ${K(s2)} = ${K(s)}.`,s)];
  if(n===2){const U=Math.max(20,Math.round(s*r.i(20,45)/100));d.push(P(w.q2(F(U)),`${K(s-U)} kr`,`${K(s)} − ${F(U)} = ${K(s-U)}.`,rd(s-U)));}
  return{txt:w.t(`${a} ${v1[0]} til ${K(v1[1])} kr stykket og ${b} ${v2[0]} til ${K(v2[1])} kr stykket`),d};});
S('m8','mul',[6,7],'Gange med desimaltall i mål','Tror svaret alltid blir større når vi ganger',(r,t,n,w)=>{
  if(t===6){const x=r.v([.15,.25,.35,.45,.65]),k=r.i(6,12),p=rd(x*k),[N]=r.navn(1);
    if(!n)return{txt:w.t6(N,F(x),k,''),d:[P(w.q6(N),`${F(p)} ${w.e6}`,`${k} · ${F(x)} = ${F(p)}.`,p)]};
    const y=r.i(11,29)/10,s=rd(p+y),d=[P(w.q6(N),`${F(s)} ${w.e6}`,`${k} · ${F(x)} = ${F(p)}. ${F(p)} + ${F(y)} = ${F(s)}.`,s)];
    if(n===2){const G=Math.ceil(s+1);d.push(P(w.g6(N,G),`${F(G-s)} ${w.e6}`,`${G} − ${F(s)} = ${F(G-s)}.`,rd(G-s)));}
    return{txt:w.t6(N,F(x),k,F(y)),d};}
  const E7=w.e7||'kg',[v1,v2]=r.bland(w.varer7),kg=()=>{let k;do{k=r.i(12,48);}while(k%10===0);return k/10;},a=kg(),b=kg(),s1=rd(a*v1[1]),s2=rd(b*v2[1]);if(n===2&&s1+s2>480)return TO.SK.m8.lag(r,t,n,w);
  if(!n)return{txt:w.t7(`${F(a)} ${E7} ${v1[0]} til ${K(v1[1])} kr per ${E7}`),d:[P('Hvor mye koster det?',`${K(s1)} kr`,`${F(a)} · ${K(v1[1])} = ${K(s1)}.`,s1)]};
  const s=rd(s1+s2),d=[P('Hvor mye koster det til sammen?',`${K(s)} kr`,`${F(a)} · ${K(v1[1])} = ${K(s1)}. ${F(b)} · ${K(v2[1])} = ${K(s2)}. ${K(s1)} + ${K(s2)} = ${K(s)}.`,s)];
  if(n===2)d.push(P('De betaler med en femhundrelapp. Hvor mye får de igjen?',`${K(500-s)} kr`,`500 − ${K(s)} = ${K(500-s)}.`,rd(500-s)));
  return{txt:w.t7(`${F(a)} ${E7} ${v1[0]} til ${K(v1[1])} kr per ${E7} og ${F(b)} ${E7} ${v2[0]} til ${K(v2[1])} kr per ${E7}`),d};});

/* =================== DIVISJON =================== */
const dv=(r,t,n)=>t===4?[r.i(3,n?9:6),r.i(4,n?11:9)]:t===5?[r.i(4,9),r.i(14,n?48:28)]:t===6?[n===2?r.i(11,15):r.i(4,9),r.i(48,n?160:90)]:[r.i(12,n?24:15),r.i(18,n?65:35)];
S('d1','div',[4,5],'Dele likt',['Blander sammen gange og deling','Deler før alt er lagt sammen','Hopper over et av stegene før delingen'],(r,t,n,w)=>{
  const[b,k]=dv(r,t,n),A=b*k,m=n===2?r.i(3,9)*(t===4?1:5):0,T=A+m,x=n?[Math.round(T*r.i(35,65)/100)]:[T];if(n)x.push(T-x[0]);
  const los=(n?pl(x)+'. ':'')+(m?`${F(T)} − ${m} = ${F(A)}. `:'')+`${F(A)} : ${b} = ${k}.`;
  return{txt:w.t(x.map(F),b,m),d:[P(w.q,`${k} ${w.e}`,los,k)]};});
S('d2','div',[4,7],'Finne hvor mange grupper det blir','Ganger i stedet for å dele',(r,t,n,w)=>{
  const[b,k]=dv(r,t,n),A=b*k,x=n===2?[Math.round(A*.4)]:[A];if(n===2)x.push(A-x[0]);
  const d=[P(w.q,`${F(k)} ${w.e}`,(n===2?pl(x)+'. ':'')+`${F(A)} : ${b} = ${F(k)}.`,k)];
  if(n){const p=r.v([30,40,50,60]);d.push(P(w.q2(p),`${F(k*p)} kr`,`${F(k)} · ${p} = ${F(k*p)}.`,k*p));}
  return{txt:w.t(x.map(F),b),d};});
S('d3','div',[4,7],'Tolke resten: runde opp','Glemmer resten og svarer for lite',(r,t,n,w)=>{
  const c=r.v(w.kap[t-4]);let A;do{A=r.i(c*2,c*(t===4?8:t===5?14:12));}while(A%c===0||A%c===c-1);
  const h=Math.ceil(A/c),q=h-1,rest=A%c,x=n===2?[Math.round(A*.8)]:[A];if(n===2)x.push(A-x[0]);
  const d=[P(w.q(c),`${h} ${w.e(c)}`,(n===2?pl(x)+'. ':'')+`${F(A)} : ${c} = ${q}, rest ${rest}. Vi trenger én til.`,h)];
  if(n)d.push(P(w.q2,`${h*c-A} ${w.e2}`,`${h} · ${c} = ${F(h*c)}. ${F(h*c)} − ${F(A)} = ${h*c-A}.`,h*c-A));
  return{txt:w.t(x.map(F),c),d};});
S('d4','div',[4,7],'Tolke resten: resten er svaret','Svarer med antall grupper i stedet for resten',(r,t,n,w)=>{
  const c=r.i(...[[4,9],[6,9],[8,12],[15,24]][t-4]),q=r.i(...[[4,11],[20,60],[40,90],[30,80]][t-4]),rest=r.i(2,c-2),A=c*q+rest,dl=`${F(A)} : ${c} = ${q}, rest ${rest}.`,d=[];
  if(n)d.push(P(w.q1,`${q} ${w.e1}`,dl,q));
  if(n<2)d.push(P(w.q,`${rest} ${w.e}`,dl,rest));else d.push(P(w.q2,`${c-rest} ${w.e}`,`Resten er ${rest}. ${c} − ${rest} = ${c-rest}.`,c-rest));
  return{txt:w.t(F(A),c),d};});
S('d5','div',[4,5],'Finne prisen for én',['Deler feil i tieroverganger','Finner prisen for én, men glemmer b)','Glemmer å trekke fra frakten først'],(r,t,n,w)=>{
  const k=r.i(3,n?9:6),p=r.i(...(t===4?[24,60]:[79,190])),f=n===2?r.v([49,59,79]):0,T=k*p+f,j=r.v([2,3,10]),d=[P(w.q,`${p} kr`,(f?`${F(T)} − ${f} = ${F(T-f)}. `:'')+`${F(T-f)} : ${k} = ${p}.`,p)];
  if(n===1)d.push(P(w.q2(j),`${F(j*p)} kr`,`${j} · ${p} = ${F(j*p)}.`,j*p));
  return{txt:w.t(k,F(T),f),d};});
S('d6','div',[4,7],'Forstå «ganger så mange» baklengs','Ganger fordi det står «ganger»',(r,t,n,w)=>{
  const y=r.i(...om(w,t,n,[[12,30],[45,150],[120,420],[350,1200]])),f=r.i(...(t===4?[3,5]:[3,8])),A=y*f,T=A+y;
  if(n===2)return{txt:w.t2(F(T),f),d:[P(w.q,`${F(y)} ${w.e}`,`${f} + 1 = ${f+1} like deler. ${F(T)} : ${f+1} = ${F(y)}.`,y),P(w.q3,`${F(A)} ${w.e}`,`${F(y)} · ${f} = ${F(A)}.`,A)]};
  const d=[P(w.q,`${F(y)} ${w.e}`,`${F(A)} : ${f} = ${F(y)}.`,y)];if(n)d.push(P(w.q2,`${F(T)} ${w.e}`,`${F(A)} + ${F(y)} = ${F(T)}.`,T));
  return{txt:w.t(F(A),f),d};});
S('d7','div',[6,7],'Dele så svaret blir et desimaltall','Stopper ved resten i stedet for å dele videre',(r,t,n,w)=>{
  const p=r.v([4,5,8]);let q;do{q=t===6?r.i(90,480)/2:r.i(900,4800)/20;}while(Number.isInteger(q)||rd(q*p*100)%10);
  const A=rd(q*p),D=n===2?r.v([50,100,150]):0,T=rd(A+D),x=n?[r.v([.3,.4,.6].map(u=>Math.round(T*u)))]:[T];if(n)x.push(rd(T-x[0]));
  return{txt:w.t(p,x.map(K),D),d:[P(w.q,`${K(q)} kr`,(n?pl(x,K)+'. ':'')+(D?`${K(T)} − ${D} = ${K(A)}. `:'')+`${K(A)} : ${p} = ${K(q)}.`,q)]};});
S('d8','div',[6,7],'Regne ut gjennomsnitt','Glemmer å dele på antallet',(r,t,n,w)=>{
  const k=n===0?r.i(3,6):n+2,g=()=>{let v;do{v=r.i(Math.round(w.r[0]*10),Math.round(w.r[1]*10));}while(v%10===0);return v;},[N]=r.navn(1);
  if(!n){const m=g()/10,T=rd(m*k);return{txt:w.t0(N,F(T),k),d:[P(w.q(N),`${F(m)} ${w.e}`,`${F(T)} : ${k} = ${F(m)}.`,m)]};}
  let x,s;do{x=Array.from({length:k},g);s=x.reduce((a,b)=>a+b,0);}while(s%k||new Set(x).size<k);x=x.map(v=>v/10);const T=sum(x),m=rd(T/k);
  return{txt:w.t(N,x.map(F)),d:[P(w.q(N),`${F(m)} ${w.e}`,`${pl(x)}. ${F(T)} : ${k} = ${F(m)}.`,m)]};});

/* =================== BRØK =================== */
const NEV=t=>t===5?[3,4,5,6,8]:[4,5,6,8,10,12];
const ekte=(r,n,lo=2)=>{const l=[];for(let k=lo;k<n;k++)if(gcd(k,n)===1)l.push(k);return l.length?r.v(l):1;};
const mm=(r,t,w)=>w.m?r.v(w.m):r.i(...[[2,8],[5,15],[8,25]][t-5]);
S('b1','brok',[5,7],'Finne en brøkdel av en mengde','Finner bare én del og stopper der',(r,t,n,w)=>{
  const N=r.v(NEV(t)),k=t===5&&!n?1:ekte(r,N);let m=mm(r,t,w),T=N*m,a=k*m;
  const l=k>1?`${F(T)} : ${N} = ${F(m)}. ${k} · ${F(m)} = ${F(a)}.`:`${F(T)} : ${N} = ${F(m)}.`,d=[P(w.q,`${F(a)} ${w.e}`,l,a)];
  if(n===2){let e=[2,3,4,5].filter(x=>a%x===0&&a/x>=2);if(!e.length)return TO.SK.b1.lag(r,t,n,w);const z=r.v(e);d.push(P(w.q2(br(1,z)),`${F(a/z)} ${w.e2}`,`${F(a)} : ${z} = ${F(a/z)}.`,a/z));}
  return{txt:w.t(F(T),br(k,N)),d};});
S('b2','brok',[5,7],'Finne det som er igjen når en brøkdel er brukt','Svarer med det som er brukt',(r,t,n,w)=>{
  const N=r.v(NEV(t).filter(x=>x>3)),m=mm(r,t,w)+2,T=N*m;
  if(n===2){let a,b;do{a=r.i(1,N-2);b=r.i(1,N-2);}while(a+b>=N||a===b);const c=N-a-b,s=c*m,la=kort(a,N),lb=kort(b,N);
    return{txt:w.t2(F(T),br(...la),br(...lb)),d:[P(w.q,`${F(s)} ${w.e}`,`${br(...la)} + ${br(...lb)} = ${br(a+b,N)}. Da er ${br(c,N)} igjen. ${F(T)} : ${N} = ${F(m)}.${c>1?` ${c} · ${F(m)} = ${F(s)}.`:''}`,s)]};}
  const k=ekte(r,N),a=k*m,d=[];if(n)d.push(P(w.q1,`${F(a)} ${w.e}`,`${F(T)} : ${N} = ${F(m)}. ${k} · ${F(m)} = ${F(a)}.`,a));
  d.push(P(w.q,`${F(T-a)} ${w.e}`,(n?'':`${F(T)} : ${N} = ${F(m)}. ${k} · ${F(m)} = ${F(a)}. `)+`${F(T)} − ${F(a)} = ${F(T-a)}.`,T-a));
  return{txt:w.t(F(T),br(k,N)),d};});
S('b3','brok',[5,7],'Finne det hele når vi kjenner en del','Finner brøkdelen av tallet i stedet for det hele',(r,t,n,w)=>{
  const N=r.v(NEV(t)),k=n?ekte(r,N):1,m=mm(r,t,w)+(w.m?0:1),a=k*m,T=N*m,d=[P(w.q,`${F(T)} ${w.e}`,(k>1?`${F(a)} : ${k} = ${F(m)}. `:'')+`${N} · ${F(m)} = ${F(T)}.`,T)];
  if(n===2)d.push(P(w.q2,`${F(T-a)} ${w.e}`,`${F(T)} − ${F(a)} = ${F(T-a)}.`,T-a));
  return{txt:w.t(F(a),br(k,N)),d};});
S('b4','brok',[5,7],'Legge sammen brøker','Legger sammen både tellere og nevnere',(r,t,n,w)=>{
  let N,a,b,A,B;const ulik=t===7||(t===6&&n===2);
  if(ulik){const l=t===6?[[1,2,1,4],[1,4,3,8],[1,3,1,6],[1,2,1,6],[2,5,3,10],[1,2,3,8]]:[[1,2,1,3],[1,3,1,4],[1,4,2,5],[1,2,2,5],[1,3,2,5],[1,4,1,6],[3,8,1,6],[1,6,3,4]];const[p,q,u,v]=r.v(l);N=q*v/gcd(q,v);a=p*N/q;b=u*N/v;A=[p,q];B=[u,v];}
  else{N=r.v(t===5?[5,6,8,10]:[8,10,12]);do{a=r.i(1,N-2);b=r.i(1,N-2);}while(a+b>=N||a===b);A=[a,N];B=[b,N];}
  if(r.i(0,1)){[a,b]=[b,a];[A,B]=[B,A];}
  const s=a+b,sk=kort(s,N),e=N-s,ek=kort(e,N),Nv=r.navn(2),qn=q=>q.replace(/\{N\}/g,Nv[0]);
  const om2=ulik?`${br(...A)} = ${br(a,N)} og ${br(...B)} = ${br(b,N)}. `:'',fk=(x,y)=>x!==y?` = ${br(y,sk[1])}`:'';
  const los=om2+`${br(a,N)} + ${br(b,N)} = ${br(s,N)}`+(sk[1]!==N?` = ${br(...sk)}`:'')+'.',d=[P(qn(w.q),br(...sk),los,s/N)];
  if(n)d.push(P(qn(w.q2),br(...ek),`${br(N,N)} − ${br(s,N)} = ${br(e,N)}`+(ek[1]!==N?` = ${br(...ek)}`:'')+'.',e/N));
  return{txt:w.t(Nv,br(...A),br(...B)),d};});
S('b5','brok',[5,7],'Sammenligne brøker','Tror brøken med størst tall er størst',(r,t,n,w)=>{
  const k=n===2?3:2,n0=t===5?[[2,4],[3,6],[4,8],[5,10],[2,6],[2,8]]:[[3,4],[4,5],[3,5],[4,6],[5,6],[6,8],[4,10]],[x,y]=r.v(n0);let l,M=x*y/gcd(x,y),v=0;
  do{l=[[ekte(r,x,1),x],[ekte(r,y,1),y]];if(k===3)l.push([ekte(r,M<=12?M:x,1),M<=12?M:x]);v++;}while((new Set(l.map(q=>q[0]/q[1])).size<k||l.some(q=>q[0]/q[1]<.3))&&v<300);
  if(new Set(l.map(q=>q[0]/q[1])).size<k)return TO.SK.b5.lag(r,t,n,w);
  l=r.bland(l);const N=r.navn(k),u=l.map(q=>q[0]*M/q[1]),i=u.indexOf(Math.max(...u));
  return{txt:w.t(N,l.map(q=>br(...q))),d:[P(w.q+' Vis hvordan du tenker.',N[i],l.map((q,j)=>q[1]===M?`${N[j]}: ${br(...q)}`:`${N[j]}: ${br(...q)} = ${br(u[j],M)}`).join('. ')+'. '+`${br(u[i],M)} er størst.`,N[i])]};});
S('b6','brok',[5,7],'Gange en brøk med et helt tall','Ganger både teller og nevner',(r,t,n,w)=>{
  const N=r.v(t===5?[2,4,5]:[3,4,5,8]),k=N===2?1:ekte(r,N);let g,v=0;do{g=r.i(...(t===5?[4,12]:[6,24]));v++;}while((n===0?g*k%N:g*k%N===0)&&v<200);
  const a=k*g,ek=a%N===0?F(a/N):bl(a,N),l1=`${g} · ${br(k,N)} = ${br(a,N)} = ${ek}.`,d=[P(w.q,`${ek} ${w.e}`,l1,a/N)];
  if(n===2)d.push(P(w.q2,`${bl(2*a,N)} ${w.e}`,`2 · ${br(a,N)} = ${br(2*a,N)} = ${bl(2*a,N)}.`,2*a/N));
  return{txt:w.t(g,br(k,N)),d};});
S('b7','brok',[5,7],'Skrive en andel som brøk og forkorte','Skriver delen over resten i stedet for over det hele',(r,t,n,w)=>{
  const pr=n===2&&t>5,N=r.v(pr?[4,5,10]:NEV(t)),k=ekte(r,N),m=r.i(...(n?[3,t===5?6:9]:[2,3])),a=k*m,T=N*m,d=[P(w.q,br(k,N),`${br(a,T)} = ${br(k,N)}. Vi har delt teller og nevner på ${m}.`,k/N)];
  if(pr)d.push(P('Hvor mange prosent er det?',`${F(100*k/N)} %`,`100 : ${N} = ${F(100/N)}. ${k} · ${F(100/N)} = ${F(100*k/N)}.`,100*k/N));
  else if(n)d.push(P(w.q2,br(N-k,N),`${T} − ${a} = ${T-a}. ${br(T-a,T)} = ${br(N-k,N)}.`,(N-k)/N));
  return{txt:w.t(T,a),d};});

/* =================== TABELLER OG DIAGRAM =================== */
const ps=(t,ok)=>({t,ok});
S('v1','data',[4,7],'Lese søylediagram med to serier','Leser av feil søyle, eller ser bare på den høyeste',(r,t,n,w)=>{
  const g=t<6?2:5,L=w.grupper,lag=()=>L.map(()=>[r.i(3,t<6?13:11)*g,r.i(3,t<6?13:11)*g]);let D,sc,v=0;
  const best=d=>d.map(x=>w.minus?x[0]-x[1]:x[0]+x[1]);
  do{D=lag();if(w.minus){const df=sum(D.map(x=>x[0]))-sum(D.map(x=>x[1]));D[3][1]+=df;}sc=best(D);v++;}
  while((D[3][1]<2*g||D[3][1]>13*g||new Set(D.map(x=>x[0])).size<4||sc.filter(x=>x===Math.max(...sc)).length>1||sc.indexOf(Math.max(...sc))===D.map(x=>x[0]).indexOf(Math.max(...D.map(x=>x[0]))))&&v<4000);
  const o=[0,1,2,3].sort((a,b)=>D[b][0]-D[a][0]),i=o[r.i(0,1)],j=o[r.i(2,3)],df=D[i][0]-D[j][0],bi=sc.indexOf(Math.max(...sc)),q1=P(w.q1(L[i],L[j]),`${df} ${w.e}`,`${D[i][0]} − ${D[j][0]} = ${df}.`,df);
  const so=w.minus?' − ':' + ',q2=P(w.q2,L[bi],L.map((l,x)=>`${l}: ${D[x][0]}${so}${D[x][1]} = ${F(sc[x])}`).join('. ')+'.',L[bi]);
  const pst=[];if(n){const dob=D[o[0]][0]===2*D[o[3]][0];pst.push(ps(w.p1(L[o[0]],L[o[3]]),dob));const a=o[2],b=o[3];pst.push(ps(w.p2(L[a],L[b],L[o[0]]),D[a][0]+D[b][0]>D[o[0]][0]));if(n===2)pst.push(ps(w.p3,D.every(x=>x[0]>x[1])));}
  return{txt:w.t,fig:TO.soyle(L,D,w.serier,w.y,g),d:n?[q1,q2]:[q1],pst};});
S('v2','data',[4,7],'Lese søylediagram og regne med alle svarene','Teller søyler i stedet for svar',(r,t,n,w)=>{
  const L=w.grupper,T=t===4?r.i(20,28):t===5?r.v([20,24,30]):r.v([20,25,40]);let x;do{x=L.map(()=>r.i(2,Math.round(T*.45)));}while(sum(x)!==T||new Set(x).size<4||Math.max(...x)-[...x].sort((a,b)=>b-a)[2]<2);
  const o=[0,1,2,3].sort((a,b)=>x[b]-x[a]),i=o[0],j=o[2],df=x[i]-x[j],k=o[r.i(0,2)],A=P('Hvor mange elever svarte til sammen?',`${T} elever`,pl(x)+'.',T),B=P(w.q(L[i],L[j]),`${df} elever`,`${x[i]} − ${x[j]} = ${df}.`,df),bk=kort(x[k],T);
  const C=P(`Hvor stor brøkdel av elevene valgte ${(w.lav||(s=>s.toLowerCase()))(L[k])}?`,br(...bk),`${pl(x)}. ${br(x[k],T)}${bk[1]!==T?` = ${br(...bk)}`:''}.`,x[k]/T),pc=100*x[k]/T,E=P(`Hvor mange prosent av elevene valgte ${(w.lav||(s=>s.toLowerCase()))(L[k])}?`,`${F(pc)} %`,`${pl(x)}. ${br(x[k],T)} = ${br(F(pc),100)}.`,pc);
  return{txt:w.t,fig:TO.soyle(L,x.map(v=>[v]),null,'Antall elever',1),d:t===4?(n?[A,B]:[B]):!n?[A,B]:n===1||t===5?[B,C]:[C,E]};});
S('v3','data',[4,7],'Hente tall fra en tabell og regne poeng','Leser av feil rad eller kolonne',(r,t,n,w)=>{
  const L=w.grupper,K0=r.i(...(t<6?[8,10]:[12,18])),V=w.poeng;let D,s,v=0;
  do{D=L.map(()=>{const a=r.i(1,K0-3),b=r.i(1,K0-a);return[a,b,K0-a-b];});s=D.map(x=>x[0]*V[0]+x[1]*V[1]);v++;}while((new Set(s).size<4||Math.max(...s)-[...s].sort((a,b)=>b-a)[1]>4)&&v<3000);
  const i=r.i(0,3),rg=k=>`${D[k][0]} · ${V[0]} + ${D[k][1]} · ${V[1]} = ${s[k]}`,b=s.indexOf(Math.max(...s)),l=s.indexOf(Math.min(...s)),d=[P(w.q1(L[i]),`${s[i]} poeng`,rg(i)+'.',s[i])];
  if(n===1)d.push(P(w.q2,L[b],L.map((x,k)=>`${x}: ${rg(k)}`).join('. ')+'.',L[b]));
  if(n===2)d.push(P(w.q3,`${s[b]-s[l]} poeng`,L.map((x,k)=>`${x}: ${rg(k)}`).join('. ')+`. ${s[b]} − ${s[l]} = ${s[b]-s[l]}.`,s[b]-s[l]));
  return{txt:w.t,fig:TO.tabell([w.kol0,...w.kol],L.map((x,k)=>[x,...D[k]])),d};});
S('v4','data',[4,7],'Bruke pris og antall fra en tabell',['Leser av feil rad','Svarer med det det ble solgt flest av','Glemmer en av varene når alt skal legges sammen'],(r,t,n,w)=>{
  const v=r.bland(w.varer).slice(0,4),dz=t>5;let D,s,u=0;do{D=v.map(x=>[dz?x[2]:x[1],r.i(...(t===4?[6,19]:[14,48]))]);s=D.map(x=>rd(x[0]*x[1]));u++;}
  while((new Set(s).size<4||new Set(D.map(x=>x[1])).size<4||s.indexOf(Math.max(...s))===D.map(x=>x[1]).indexOf(Math.max(...D.map(x=>x[1]))))&&u<3000);
  const i=r.i(0,3),b=s.indexOf(Math.max(...s)),rg=k=>`${D[k][1]} · ${K(D[k][0])} = ${K(s[k])}`,d=[P(`Hvor mye penger kom inn fra ${v[i][3]}?`,`${K(s[i])} kr`,rg(i)+'.',s[i])];
  if(n===1)d.push(P('Hvilken vare kom det inn mest penger fra?',v[b][0],v.map((x,k)=>`${x[0]}: ${rg(k)}`).join('. ')+'.',v[b][0]));
  if(n===2){const T=sum(s);d.push(P('Hvor mye penger kom inn til sammen?',`${K(T)} kr`,v.map((x,k)=>`${x[0]}: ${rg(k)}`).join('. ')+`. ${pl(s,K)}.`,T));}
  return{txt:w.t,fig:TO.tabell(['Vare','Pris','Antall solgt'],v.map((x,k)=>[x[0],K(D[k][0])+' kr',D[k][1]])),d};});
S('v5','data',[4,7],'Lese utvikling over tid',['Svarer med ett av tallene i stedet for forskjellen','Svarer med det høyeste punktet i stedet for den største økningen','Svarer med det høyeste punktet i stedet for den største økningen'],(r,t,n,w)=>{
  const L=w.grupper;let x,u=[],v=0;do{x=L.map(()=>r.i(3,14)*10);u=x.slice(1).map((y,i)=>y-x[i]);v++;}
  while((new Set(x).size<5||u.filter(y=>y===Math.max(...u)).length>1||x.indexOf(Math.max(...x))===u.indexOf(Math.max(...u))+1||Math.abs(x[4]-x[0])<20||(t===7&&sum(x)%5))&&v<5000);
  const h=Math.max(x[0],x[4]),l=Math.min(x[0],x[4]),i=u.indexOf(Math.max(...u)),s=sum(x),A=P(w.q1(x[4]>x[0]),`${h-l} ${w.e}`,`${h} − ${l} = ${h-l}.`,h-l),B=P(w.q2,`Fra ${L[i].toLowerCase()} til ${L[i+1].toLowerCase()}`,`Økningen er ${x[i+1]} − ${x[i]} = ${u[i]}.`,L[i]),C=P(w.q3,`${F(s)} ${w.e}`,pl(x)+'.',s),G=P(w.q4,`${F(s/5)} ${w.e}`,`${pl(x)}. ${F(s)} : 5 = ${F(s/5)}.`,s/5);
  return{txt:w.t,fig:t<6?TO.soyle(L,x.map(y=>[y]),null,w.y,10):TO.linje(L,x,w.y,10),d:!n?[A]:n===1?[A,B]:t===7?[B,G]:[B,C]};});
S('v6','data',[4,7],'Finne tall som mangler i en tabell','Legger sammen alle tallene i raden',(r,t,n,w)=>{
  const o=[[12,48],[45,190],[180,640],[420,1900]][t-4],c=n===2?3:2,L=w.grupper(r),D=L.map(()=>Array.from({length:c},()=>r.i(...o))),s=D.map(sum),mi=r.i(0,2),mk=r.i(0,c-1);let m2=(mi+r.i(1,2))%3;
  const rad=D.map((x,i)=>[L[i],...x.map((y,k)=>i===mi&&k===mk?(n?'A':'?'):F(y)),n&&i===m2?'B':F(s[i])]),a=D[mi][mk],an=D[mi].filter((_,k)=>k!==mk),d=[P(n?'Hvilket tall skal stå på plass A?':'Hvilket tall mangler i tabellen?',F(a),`${[s[mi],...an].map(F).join(' − ')} = ${F(a)}.`,a)];
  if(n)d.push(P('Hvilket tall skal stå på plass B?',F(s[m2]),pl(D[m2])+'.',s[m2]));
  return{txt:w.t,fig:TO.tabell([w.kol0,...w.kol.slice(0,c),'Til sammen'],rad),d};});

/* ---------- figurer ---------- */
const FA=()=>TO.farger||['#1F6B40','#C8401B'];
TO.soyle=(L,D,ser,y,g)=>{const[c1,c2]=FA(),W=104,H=ser?62:56,x0=13,y0=50,yt=5,id='skr'+c2.slice(1),st=g;let mx=Math.max(...D.flat());const lab=g===1?2:g===2?4:g===5?10:20;mx=Math.ceil((mx+.1)/lab)*lab;const sk=(y0-yt)/mx;let s='';
  for(let v=0;v<=mx;v+=st){const Y=(y0-v*sk).toFixed(2),st2=v%lab===0;s+=`<line x1="${x0}" y1="${Y}" x2="${W}" y2="${Y}" stroke="${st2?'#8b98a3':'#cfd8df'}" stroke-width="${st2?.25:.2}"/>`;if(st2)s+=`<text x="${x0-1.6}" y="${(+Y+1.2).toFixed(2)}" text-anchor="end" font-size="3.5">${v}</text>`;}
  const G=(W-x0)/L.length;L.forEach((l,i)=>{const cx=x0+G*(i+.5),b=ser?7.6:10;D[i].forEach((v,k)=>{const x=ser?(k?cx+.4:cx-8):cx-b/2;s+=`<rect x="${x.toFixed(2)}" y="${(y0-v*sk).toFixed(2)}" width="${b}" height="${(v*sk).toFixed(2)}" fill="${k?`url(#${id})`:c1}"${k?` stroke="${c2}" stroke-width=".4"`:''}/>`;});s+=`<text x="${cx}" y="${y0+4.6}" text-anchor="middle" font-size="${L.some(q=>q.length>10)?3.1:L.some(q=>q.length>7)?3.5:3.8}" font-weight="700">${l}</text>`;});
  s+=`<line x1="${x0}" y1="${y0}" x2="${W}" y2="${y0}" stroke="#222" stroke-width=".5"/><text x="3" y="27.5" font-size="3.6" text-anchor="middle" transform="rotate(-90 3 27.5)">${y}</text>`;
  if(ser)s+=`<rect x="${x0+4}" y="57.6" width="4" height="4" fill="${c1}"/><text x="${x0+9.6}" y="61" font-size="3.8">${ser[0]}</text><rect x="${x0+44}" y="57.6" width="4" height="4" fill="url(#${id})" stroke="${c2}" stroke-width=".4"/><text x="${x0+49.6}" y="61" font-size="3.8">${ser[1]}</text>`;
  return`<svg style="width:${W}mm;height:${H}mm" viewBox="0 0 ${W} ${H}" role="img"><defs><pattern id="${id}" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.6" height="1.6" fill="#fff"/><rect width=".8" height="1.6" fill="${c2}"/></pattern></defs>${s}</svg>`;};
TO.linje=(L,x,y,g)=>{const[c1]=FA(),W=104,H=56,x0=13,y0=50,yt=5,mx=Math.ceil((Math.max(...x)+1)/20)*20,sk=(y0-yt)/mx;let s='';
  for(let v=0;v<=mx;v+=g){const Y=(y0-v*sk).toFixed(2),b=v%20===0;s+=`<line x1="${x0}" y1="${Y}" x2="${W}" y2="${Y}" stroke="${b?'#8b98a3':'#cfd8df'}" stroke-width="${b?.25:.2}"/>`;if(b)s+=`<text x="${x0-1.6}" y="${(+Y+1.2).toFixed(2)}" text-anchor="end" font-size="3.5">${v}</text>`;}
  const G=(W-x0)/L.length,p=x.map((v,i)=>[x0+G*(i+.5),y0-v*sk]);s+=p.map((q,i)=>`<line x1="${q[0]}" y1="${y0}" x2="${q[0]}" y2="${y0+1}" stroke="#222" stroke-width=".4"/><text x="${q[0]}" y="${y0+5}" text-anchor="middle" font-size="${L.some(q=>q.length>7)?3.4:3.6}" font-weight="700">${L[i]}</text>`).join('');
  s+=`<polyline points="${p.map(q=>q.map(z=>z.toFixed(2)).join()).join(' ')}" fill="none" stroke="${c1}" stroke-width="1"/>`+p.map(q=>`<circle cx="${q[0]}" cy="${q[1].toFixed(2)}" r="1.5" fill="${c1}" stroke="#fff" stroke-width=".4"/>`).join('');
  s+=`<line x1="${x0}" y1="${y0}" x2="${W}" y2="${y0}" stroke="#222" stroke-width=".5"/><text x="3" y="27.5" font-size="3.6" text-anchor="middle" transform="rotate(-90 3 27.5)">${y}</text>`;
  return`<svg style="width:${W}mm;height:${H}mm" viewBox="0 0 ${W} ${H}" role="img">${s}</svg>`;};
TO.tabell=(h,rad)=>`<table class="tab"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rad.map(x=>`<tr>${x.map((y,i)=>i?`<td>${y}</td>`:`<th>${y}</th>`).join('')}</tr>`).join('')}</table>`;

/* =================== TEMAER =================== */
TO.TEMA=[{id:'add',navn:'Addisjon',t:4,bit:0},{id:'sub',navn:'Subtraksjon',t:4,bit:1},{id:'mul',navn:'Multiplikasjon',t:4,bit:2},{id:'div',navn:'Divisjon',t:4,bit:3},{id:'brok',navn:'Brøk',t:5,bit:4},{id:'data',navn:'Tabeller og diagram',t:4,bit:5}];
const tema=id=>TO.TEMA.find(x=>x.id===id);TO.tema=tema;
TO.NIVA=['Lett','Middels','Utfordring'];TO.ANTALL=[3,4,6];

/* ---------- arkkode: 10 tegn som husker alle valgene ---------- */
const AL='23456789ABCDEFGHJKLMNPQRSTUVWXYZ',FELT=[['ver',3],['int',5],['t',2],['n',2],['tema',18],['ant',2],['lur',1],['egen',1],['seed',16]];
TO.kode=v=>{const o={ver:TO.VERSJON,int:TO.rekke.indexOf(v.interesse),t:v.trinn-4,n:v.niva,tema:v.temaer.reduce((a,x)=>a|1<<tema(x).bit,0),ant:TO.ANTALL.indexOf(v.antall),lur:+v.luring,egen:+v.egen,seed:v.seed};
  let x=0n;for(const[k,b]of FELT)x=x<<BigInt(b)|BigInt(o[k]);let s='';for(let i=0;i<10;i++){s=AL[Number(x&31n)]+s;x>>=5n;}return s.slice(0,5)+'-'+s.slice(5);};
TO.lesKode=s=>{s=s.toUpperCase().replace(/[^0-9A-Z]/g,'');if(s.length!==10||[...s].some(c=>!AL.includes(c)))return null;let x=0n;for(const c of s)x=x<<5n|BigInt(AL.indexOf(c));const o={};for(const[k,b]of[...FELT].reverse()){o[k]=Number(x&(1n<<BigInt(b))-1n);x>>=BigInt(b);}
  if(o.ver!==TO.VERSJON||!TO.rekke[o.int]||o.n>2||!TO.ANTALL[o.ant])return null;const l=TO.TEMA.filter(q=>o.tema>>q.bit&1);if(l.some(q=>q.t>o.t+4)||o.tema>=1<<TO.TEMA.length)return null;
  return{interesse:TO.rekke[o.int],trinn:o.t+4,niva:o.n,temaer:l.map(q=>q.id),antall:TO.ANTALL[o.ant],luring:!!o.lur,egen:!!o.egen,seed:o.seed};};

/* ---------- velge oppskrifter. Avhenger IKKE av interessen ---------- */
const MOT={add:'sub',sub:'add',mul:'div',div:'mul'};
TO.kanLure=v=>v.temaer.length===1&&!!MOT[v.temaer[0]];
TO.plan=v=>{const r=lagR(hash(`plan|${v.seed}|${v.trinn}|${v.niva}|${v.temaer.join()}|${v.antall}`)),lager={},blandet=!v.temaer.length;
  const hent=t=>{if(!lager[t])lager[t]=r.bland(Object.values(TO.SK).filter(s=>s.tema===t&&s.t[0]<=v.trinn&&s.t[1]>=v.trinn).map(s=>s.id));return lager[t].pop();};
  const alle=TO.TEMA.filter(x=>x.t<=v.trinn).map(x=>x.id),l=blandet?['data',...r.bland(alle.filter(x=>x!=='data'))]:r.bland(v.temaer);let ko=[];while(ko.length<v.antall)ko.push(...l);ko=ko.slice(0,v.antall);
  let ut=r.bland(ko).map(t=>({id:hent(t),luring:false})).filter(x=>x.id);
  if(v.luring&&TO.kanLure(v)){const p=r.i(1,ut.length-1);ut[p]={id:hent(MOT[v.temaer[0]]),luring:true};}
  const h=o=>{const d=o.id[0]==='v';return!d?80:'v1'===o.id?(v.niva?146:122):'v2v5'.includes(o.id)?120:104;};
  const sidene=[];let rest=222,ko2=ut.slice(),side=[];while(ko2.length){const i=ko2.findIndex(o=>h(o)<=rest);if(i<0){sidene.push(...side);side=[];rest=271;continue;}rest-=h(ko2[i]);side.push(...ko2.splice(i,1));}
  return[...sidene,...side];};
/* hardt mellomrom mellom tall og enhet, så de ikke havner på hver sin linje */
const fast=s=>s.replace(/(\d) (kr|km|kg|g|L|dL|m)(?![a-zæøå])/g,'$1\u00a0$2');
TO.lagArk=v=>{const I=TO.interesser[v.interesse];TO.farger=I.diagram;
  const o=TO.plan(v).map((p,i)=>{const s=TO.SK[p.id],w=I.ord[p.id];if(!w)throw Error(`${I.id} mangler ord for ${p.id}`);const x=s.lag(lagR(hash(`${v.seed}|${p.id}|${v.trinn}|${v.niva}|${I.id}`)),v.trinn,v.niva,w);return{...x,nr:i+1,id:p.id,tema:s.tema,luring:p.luring,ov:s.ov,feil:Array.isArray(s.feil)?s.feil[v.niva]:s.feil,bilde:w.b,txt:fast(x.txt),d:x.d.map(p=>({...p,q:fast(p.q)}))};});
  return{v,I,kode:TO.kode(v),oppg:o,egen:v.egen?egen(v,I):null};};
function egen(v,I){const r=lagR(hash('egen|'+v.seed+I.id)),t=v.trinn;let m=(v.temaer.length?v.temaer:TO.TEMA.filter(x=>x.t<=t).map(x=>x.id)).filter(x=>x!=='data');
  if(!m.length)return{txt:`Lag en tabell om ${I.om} med minst fire tall. Skriv to spørsmål som en annen kan svare på ved å lese tabellen.`,svar:'Åpen oppgave. Se etter at spørsmålene kan besvares ut fra tabellen.',feil:'Stiller spørsmål som tabellen ikke gir svar på'};
  let e,s;switch(lagR(hash('egentema|'+v.seed)).v(m)){
    case'add':{const[a,b]=t<6?[r.i(120,480),r.i(110,390)]:[r.i(120,480)/10,r.i(1010,3990)/100];e=`${F(a)} + ${F(b)}`;s=a+b;break;}
    case'sub':{const[a,b]=t<6?[r.i(420,900),r.i(110,390)]:[r.i(420,900)/10,r.i(1010,3990)/100];e=`${F(a)} − ${F(b)}`;s=a-b;break;}
    case'mul':{const[a,b]=t===4?[r.i(4,8),r.i(12,25)]:t===5?[r.i(6,9),r.i(24,85)]:[r.i(4,9),r.i(2,8)+r.i(1,9)/10];e=`${a} · ${F(b)}`;s=a*b;break;}
    case'div':{const b=r.i(4,8),k=t===4?r.i(5,11):r.i(12,40);e=`${b*k} : ${b}`;s=k;break;}
    default:{const n=r.v([3,4,5,6]),k=ekte(r,n),g=r.i(3,8);return{txt:`Lag en tekstoppgave om ${I.om} der den som løser den, må finne ${br(k,n)} av ${n*g}. Bytt med en i klassen, og løs hverandres oppgaver.`,svar:`Svaret på elevens oppgave skal bli ${k*g}.`};}}
  return{txt:`Lag en tekstoppgave om ${I.om} som passer til regnestykket ${e}. Bytt med en i klassen, og løs hverandres oppgaver.`,svar:`Svaret på elevens oppgave skal bli ${F(s)}.`};}
})();
