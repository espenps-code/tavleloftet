/* Valgene på siden */
(function(){
const TO=window.TO,$=id=>document.getElementById(id),nyttFro=()=>Math.floor(Math.random()*65536),BOKST='ABCDEFGHI',LAGER='tekstoppgaver-valg';
/* valgte: hvor mange ark av hver interesse. bytte: hvilke oppgaver læreren har byttet (nummer → variant) */
const S={trinn:5,temaer:[],valgte:{fotball:1},vises:'fotball',niva:1,antall:4,luring:false,egen:true,seed:nyttFro(),bytte:{},fasit:false,stor:false,tosidig:false,bok:false};
const ider=()=>TO.rekke.filter(i=>S.valgte[i]);
const v=i=>({trinn:S.trinn,temaer:S.temaer.slice(),interesse:i,niva:S.niva,antall:S.antall,luring:S.luring&&TO.kanLure(S),egen:S.egen,seed:S.seed});
/* Arket slik det skal se ut, også med oppgavene som er byttet. Alle interesser får samme bytte. */
function lag(i,bytte=S.bytte,w=v(i)){const ark=Object.assign(TO.lagArk(w),{bok:S.bok}),k=Object.keys(bytte).filter(k=>ark.oppg[k]).sort();
  for(const n of k){const gml=ark.oppg[n],brukt=ark.oppg.map(o=>o.id);let igjen=bytte[n];
    for(let s=1;s<60&&igjen;s++){const o=TO.lagArk({...w,temaer:[gml.tema],luring:false,seed:(w.seed+997*s)%65536}).oppg.find(x=>x.tema===gml.tema&&(!brukt.includes(x.id)||s>30));if(o){brukt.push(o.id);igjen--;ark.oppg[n]={...o,nr:+n+1,luring:gml.luring};}}}
  ark.kode+=k.map(n=>'-'+(+n+1)+BOKST[bytte[n]-1]).join('');return ark;}
/* ---------- knappene ---------- */
const TEGN={blandet:'M5 13h7c10 0 12 20 22 20h6M5 33h7c4 0 7-4 9-8M26 17c2-3 5-4 8-4h6M35 7l6 6-6 6M35 27l6 6-6 6',add:'M23 7v32M7 23h32',sub:'M7 23h32',mul:'M23 20.5a2.5 2.5 0 1 0 .01 0Z',div:'M23 9.5a2.5 2.5 0 1 0 .01 0ZM23 31.5a2.5 2.5 0 1 0 .01 0Z',brok:'M9 23h28M19 6.5 24 3v13M18.5 32.5c0-6 9.5-6 9.5-.5 0 4-6 6.5-9.5 11H28.5',data:'M6 40h34M12 39V26M23 39V8M34 39V18'};
const bilde=(i,kl)=>`<svg class="${kl}" viewBox="0 0 96 46" aria-hidden="true">${TO.interesser[i].hode.replace(/"nett"|#nett/g,m=>m.replace('nett','nettk'))}</svg>`;
const kn=(kl,html,fn)=>{const b=document.createElement('button');b.type='button';b.className=kl;b.innerHTML=html;b.onclick=fn;return b;};
const paa=(b,x,av)=>{b.setAttribute('aria-pressed',!!x);if(av!==undefined)b.disabled=av;};
const sett=o=>{Object.assign(S,{bytte:{}},o);tegn();};
const K={trinn:{},antall:{},niva:{},tema:{},int:{},ekstra:{}};
const ny=(gr,id,b)=>{K[gr][id]=b;$(gr).append(b);};
[4,5,6,7].forEach(t=>ny('trinn',t,kn('kort',`<b>${t}.</b>trinn`,()=>sett({trinn:t,temaer:S.temaer.filter(x=>TO.tema(x).t<=t)}))));
TO.ANTALL.forEach(n=>ny('antall',n,kn('kort',`${n}<i aria-hidden="true" style="--k:${n===4?2:3}">${'<u></u>'.repeat(n)}</i>`,()=>sett({antall:n}))));
TO.NIVA.forEach((n,q)=>ny('niva',q,kn('trinn',`${n}<svg viewBox="0 0 26 30" aria-hidden="true"><path d="M4 1v29" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M5.5 2.5 24 8.500 5.500 15Z" fill="#E2542B"/></svg>`,()=>sett({niva:q}))));
const orden=l=>TO.TEMA.filter(x=>l.includes(x.id)).map(x=>x.id);
[{id:'blandet',navn:'Blandet'},...TO.TEMA].forEach(x=>ny('tema',x.id,kn('kort',`<svg viewBox="0 0 46 46" stroke-width="${x.id==='brok'?3.6:x.id==='blandet'?5:5.5}" aria-hidden="true"><path d="${TEGN[x.id]}"/></svg><span>${x.navn.replace('likasjon','li&shy;kasjon')}</span>`,()=>sett({temaer:x.id==='blandet'?[]:orden(S.temaer.includes(x.id)?S.temaer.filter(y=>y!==x.id):[...S.temaer,x.id])}))));
[['bok','For skrivebok','Tar bort skrivefeltene'],['egen','Lag din egen oppgave','Elevene lager én selv til slutt'],['luring','Legg inn en luring','']].forEach(([id,n,om])=>ny('ekstra',id,kn('hake',`<i aria-hidden="true"><svg viewBox="0 0 42 42"><path d="M8 24l9 10L37 7"/></svg></i><span><b>${n}</b><span>${om}</span></span>`,()=>sett(id!=='luring'?{[id]:!S[id],bytte:S.bytte}:{luring:!S.luring}))));
TO.rekke.forEach(i=>ny('int',i,kn('flis',`${bilde(i,'b')}<span>${TO.interesser[i].navn.replace('Verdensr','Verdens&shy;r')}</span><svg class="ok" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.500 7.500l3 3 6-7"/></svg>`,()=>{
  if(S.valgte[i]){if(ider().length===1)return;delete S.valgte[i];if(S.vises===i)S.vises=ider()[0];}else{S.valgte[i]=1;S.vises=i;}tegn();})));
/* rader som kommer og går: behold tastaturfokus når de tegnes på nytt */
function rader(id,l){const e=$(id),n=document.activeElement&&e.contains(document.activeElement)&&document.activeElement.dataset.n;e.replaceChildren(...l);if(n){const f=e.querySelector(`[data-n="${n}"]`);if(f)f.focus({preventScroll:true});}}
function kontroller(){const kan=TO.kanLure(S),l=ider();
  for(const t in K.trinn)paa(K.trinn[t],+t===S.trinn);for(const n in K.antall)paa(K.antall[n],+n===S.antall);for(const n in K.niva)paa(K.niva[n],+n===S.niva);for(const i in K.int)paa(K.int[i],S.valgte[i]);
  paa(K.tema.blandet,!S.temaer.length);TO.TEMA.forEach(x=>paa(K.tema[x.id],S.temaer.includes(x.id),x.t>S.trinn));K.tema.brok.querySelector('span').textContent=S.trinn<5?'Brøk fra 5. trinn':'Brøk';
  paa(K.ekstra.egen,S.egen);paa(K.ekstra.bok,S.bok);paa(K.ekstra.luring,S.luring&&kan,!kan);K.ekstra.luring.querySelector('span span').textContent=kan?'Én oppgave har en annen regneart':'Velg bare én regneart først';
  rader('faner',l.map(i=>{const b=kn('fane',bilde(i,'')+TO.interesser[i].navn,()=>{S.vises=i;tegn();});b.dataset.n=i;paa(b,S.vises===i);return b;}));
  rader('bunke',l.map(i=>{const d=document.createElement('div'),n=TO.interesser[i].navn,e=(t,s,a,av)=>{const b=kn('',t,()=>{S.valgte[i]=Math.max(1,Math.min(40,S.valgte[i]+s));tegn();});b.dataset.n=i+s;b.setAttribute('aria-label',a);b.disabled=av;return b;};
    d.className='bu';d.innerHTML=`<span>${n}</span><b>${S.valgte[i]}</b>`;d.insertBefore(e('−',-1,'Ett færre ark med '+n,S.valgte[i]<=1),d.lastChild);d.append(e('+',1,'Ett ark til med '+n,S.valgte[i]>=40));return d;}));
  $('pelev').textContent=`Skriv ut ${l.reduce((a,i)=>a+S.valgte[i],0)} ark`;
  $('snu').lastElementChild.textContent=S.fasit?'Snu tilbake til elevarket':'Snu og se fasiten';$('snu').setAttribute('aria-pressed',S.fasit);
  $('stor').lastElementChild.textContent=S.stor?'Vis mindre':'Forstørr';$('stor').setAttribute('aria-pressed',S.stor);$('tosidig').checked=S.tosidig;$('rutetips').hidden=S.bok;}
/* ---------- arket på tavla ---------- */
let snur=false,venter=0,sist='',nOppg=0;
function skala(){const e=$('ut'),b=e.clientWidth-40,bred=b>640,n=e.querySelectorAll('.side').length,k=bred&&!S.stor?(n===1?1.3:2):1;$('stor').hidden=!bred;e.style.setProperty('--z',Math.min(1,(b-(k===2?46:0)-2)/k/(210*96/25.4)).toFixed(3));if(!venter)venter=requestAnimationFrame(merker);}
/* «Bytt»-lappene står på arkkanten, ved hver sin oppgave */
function merker(){venter=0;if(snur)return;const e=$('ut'),o=e.getBoundingClientRect();
  rader('merker',S.fasit?[]:[...e.querySelectorAll('.opg')].slice(0,nOppg).map((x,k)=>{const a=x.getBoundingClientRect(),p=x.closest('.side').getBoundingClientRect(),b=kn('bytt','<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M15 7A6.3 6.3 0 0 0 3.6 5.6M3 11a6.3 6.3 0 0 0 11.4 1.4M3.3 2v3.8h3.8M14.7 16v-3.8h-3.8"/></svg>Bytt',()=>{const u=o=>o.txt+o.d.map(p=>p.q).join()+(o.fig||''),foer=u(lag(S.vises).oppg[k]);for(let n=0;n<8;n++){S.bytte={...S.bytte,[k]:(S.bytte[k]||0)%9+1};if(u(lag(S.vises).oppg[k])!==foer)break;}tegn();});
    b.dataset.n=k+1;b.setAttribute('aria-label','Bytt oppgave '+(k+1));b.style.left=Math.round(p.right-o.left-6)+'px';b.style.top=Math.round(a.top-o.top)+'px';return b;}));}
function tegn(){kontroller();const a=lag(S.vises),f=S.fasit?'f':'e',nokkel=f+a.kode+(S.bok?'+':'');nOppg=a.oppg.length;$('visk').textContent=a.kode;
  if(nokkel!==sist){const snudd=sist&&sist[0]!==f&&sist.slice(1)===nokkel.slice(1);sist=nokkel;$('ut').innerHTML=S.fasit?TO.fasit(a):TO.sider(a);
    if(snudd&&$('ut').animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){snur=true;$('merker').replaceChildren();setTimeout(()=>{snur=false;skala();},340);for(const x of $('ut').children)x.animate([{transform:'perspective(1400px) rotateY(-90deg)'},{transform:'perspective(1400px) rotateY(0deg)'}],{duration:320,easing:'ease-out'});}}
  skala();try{localStorage.setItem(LAGER,JSON.stringify({trinn:S.trinn,temaer:S.temaer,valgte:S.valgte,vises:S.vises,niva:S.niva,antall:S.antall,luring:S.luring,egen:S.egen,seed:S.seed,bytte:S.bytte,tosidig:S.tosidig,bok:S.bok}));}catch(e){}}
/* ---------- arkkode ---------- */
function hent(s,stille){const r=s.toUpperCase().replace(/[^0-9A-Z]/g,''),o=TO.lesKode(r.slice(0,10)),h=r.slice(10),ok=o&&/^([1-6][A-I])*$/.test(h);$('kodefeil').hidden=!!ok||!!stille;
  if(!ok){$('kodefeil').textContent='Fant ikke arket. Sjekk at koden er riktig skrevet av.';return false;}
  const bytte={};(h.match(/../g)||[]).forEach(x=>bytte[x[0]-1]=BOKST.indexOf(x[1])+1);const{interesse,...resten}=o;
  Object.assign(S,resten,{valgte:{[interesse]:S.valgte[interesse]||1},vises:interesse,bytte,fasit:false});tegn();return true;}
$('hentform').onsubmit=e=>{e.preventDefault();hent($('kode').value);};$('kode').oninput=()=>$('kodefeil').hidden=true;
/* ---------- resten av knappene ---------- */
$('ny').onclick=()=>{let s;do{s=nyttFro();}while(s===S.seed);sett({seed:s});};
$('snu').onclick=()=>{S.fasit=!S.fasit;tegn();};$('stor').onclick=()=>{S.stor=!S.stor;kontroller();skala();};$('tosidig').onchange=e=>{S.tosidig=e.target.checked;tegn();};
/* ---------- utskrift: ett sett sider per elev ---------- */
function trykk(fasit){$('trykk').innerHTML=ider().map(i=>{const a=lag(i);if(fasit)return TO.fasit(a);const h=TO.sider(a),n=(h.match(/<section/g)||[]).length;return(h+(S.tosidig&&n%2?'<div class="blank"></div>':'')).repeat(S.valgte[i]);}).join('');}
$('pelev').onclick=()=>{trykk(false);window.print();};$('pfasit').onclick=()=>{trykk(true);window.print();};
/* Ctrl+P skriver ut elevarkene */
addEventListener('beforeprint',()=>{if(!$('trykk').innerHTML)trykk(false);});addEventListener('afterprint',()=>{$('trykk').innerHTML='';});
addEventListener('resize',skala);
/* ---------- start ---------- */
function husk(){try{const o=JSON.parse(localStorage.getItem(LAGER));if(!o||![4,5,6,7].includes(o.trinn)||!TO.NIVA[o.niva]||!TO.ANTALL.includes(o.antall)||!Array.isArray(o.temaer))return;
  const val={};TO.rekke.forEach(i=>{const n=o.valgte&&+o.valgte[i];if(n>0)val[i]=Math.min(40,Math.round(n));});const l=Object.keys(val);if(!l.length)return;const by={};for(const k in o.bytte||{})if(k<6&&o.bytte[k]>0&&o.bytte[k]<10)by[k]=o.bytte[k];
  Object.assign(S,{trinn:o.trinn,niva:o.niva,antall:o.antall,temaer:orden(o.temaer).filter(x=>TO.tema(x).t<=o.trinn),valgte:val,vises:val[o.vises]?o.vises:l[0],luring:!!o.luring,egen:!!o.egen,seed:(o.seed&65535)||nyttFro(),bytte:by,tosidig:!!o.tosidig,bok:!!o.bok});}catch(e){}}
window.TOside={S,tegn,hent,v,lag,trykk};
husk();
const skrift=document.fonts&&document.fonts.load?Promise.all(['400 16px Lexend','700 16px Lexend',...TO.rekke.map(i=>`${TO.interesser[i].fv||400} 16px '${TO.interesser[i].font}'`)].map(f=>document.fonts.load(f,'Aåø').catch(()=>0))):Promise.resolve();
Promise.race([skrift,new Promise(r=>setTimeout(r,4000))]).then(()=>{if(!(location.hash.length>5&&hent(location.hash.slice(1),true)))tegn();});
})();
