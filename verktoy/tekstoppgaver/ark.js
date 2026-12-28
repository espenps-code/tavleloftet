/* Tegner arkene: ruter, sider og fasit */
(function(){
const TO=window.TO,BOK=['a)','b)','c)'];
const LP={4:{alle:'lage regneuttrykk til praktiske situasjoner',div:'utforske deling i praktiske situasjoner'},5:{alle:'utvikle strategier for regning med positive tall',brok:'representere brøk og løse brøkproblemer'},6:{alle:'strategier for regning med desimaltall',brok:'løse problemer med desimaltall, brøk og prosent'},7:{alle:'strategier for regning med brøk, desimaltall og prosent',data:'lese av data i tabeller og diagram, og regne ut sentralmål'}};
const RB=7,RH=10,KOL=25; /* rutene er RB mm brede og RH mm høye, og KOL ruter fyller arkbredden (175 mm) */
TO.rute=(kol,rad,lab,svar,f)=>{const w=kol*RB,h=rad*RH;let l='';for(let x=1;x<kol;x++)l+=`M${x*RB} 0V${h}`;for(let y=1;y<rad;y++)l+=`M0 ${y*RH}H${w}`;
  let s=`<path d="${l}" stroke="#A9BCCB" stroke-width=".2" fill="none"/>`;
  if(svar)s+=`<rect x=".1" y="${h-9.9}" width="13.8" height="9.8" fill="#fff"/><text x="1.6" y="${h-3.4}" font-size="4.2" font-weight="700" fill="${f}">Svar:</text><path d="M0 ${h-10}H${w}" stroke="${f}" stroke-width=".45"/>`;
  if(lab)s+=`<rect x=".1" y=".1" width="6.8" height="9.8" fill="#fff"/><text x="1.3" y="6.7" font-size="4.6" font-weight="700" fill="${f}">${lab}</text>`;
  return`<svg class="rute" style="width:${w}mm;height:${h}mm" viewBox="0 0 ${w} ${h}">${s}<rect x=".2" y=".2" width="${w-.4}" height="${h-.4}" fill="none" stroke="${f}" stroke-width=".4"/></svg>`;};
const merke=(nr,I)=>`<svg class="merke" viewBox="0 0 18 18">${I.merke(nr)}</svg>`;
const basis=(o,t)=>o.tema==='data'?4:o.tema==='mul'&&t>4||o.tema==='div'&&t>4?6:5;
function felt(o,rad,I){if(!rad)return'';const n=o.d.length,k=n===1?[KOL]:o.tema==='data'?[12,12]:[13,11];return`<div class="rad">${o.d.map((p,i)=>TO.rute(k[i],rad,n>1?BOK[i]:'',true,I.farge)).join('')}</div>`;}
function oppg(o,rad,ark){const I=ark.I,flere=o.d.length>1||o.pst&&o.pst.length,q=o.d.map((p,i)=>`<p class="q${flere?' inn':''}">${flere?`<b>${BOK[i]}</b> `:''}${p.q}</p>`).join('');
  const pst=o.pst&&o.pst.length?`<div class="pst"><p class="q"><b>${BOK[o.d.length]}</b> ${rad?'Kryss av: riktig':'Riktig'} eller galt?</p>${o.pst.map((p,i)=>rad?`<p class="ps"><span>${p.t}</span><i></i>Riktig<i></i>Galt</p>`:`<p class="ps"><span>${i+1}. ${p.t}</span></p>`).join('')}</div>`:'';
  return o.fig?`<div class="tekst">${merke(o.nr,I)}<div><p>${o.txt}</p></div></div><div class="dia"><div>${o.fig}</div><div>${q}</div></div>${felt(o,rad,I)}${pst}`
   :`<div class="tekst">${merke(o.nr,I)}<div><p>${o.txt}</p>${q}</div>${o.bilde||''}</div>${felt(o,rad,I)}`;}
const egen=(ark,nr,rad)=>`<div class="tekst">${merke(nr,ark.I)}<div><p class="lag">Lag din egen oppgave</p><p>${ark.egen.txt}</p></div></div>${rad?`<div class="rad">${TO.rute(KOL,rad,'',false,ark.I.farge)}</div>`:''}`;
/* Pakker oppgavene på sider og fyller tom plass med flere ruter.
   ark.bok = for skrivebok: ingen skrivefelt, bare oppgavene (0 rader betyr ingen ruter) */
/* #maal er en halv mm smalere enn arket, så en linje som så vidt får plass ikke sprenger siden */
TO.sider=ark=>{const M=document.getElementById('maal'),t=ark.v.trinn,I=ark.I,bok=!!ark.bok,TOT=270.6;
  M.classList.toggle('bok',bok);M.style.setProperty('--f1',I.farge);M.style.setProperty('--f2',I.farge2);
  const pxmm=()=>M.getBoundingClientRect().width/174.5;
  const el=ark.oppg.map(o=>({rad:bok?0:basis(o,t),maks:bok?0:o.tema==='data'?6:8,lag(r){return oppg(o,r,ark);}}));
  if(ark.egen)el.push({rad:bok?0:5,maks:bok?0:10,lag(r){return egen(ark,ark.oppg.length+1,r);}});
  M.innerHTML=el.map(e=>`<div class="opg">${e.lag(e.rad)}</div>`).join('');const k=pxmm();[...M.children].forEach((d,i)=>el[i].h=d.getBoundingClientRect().height/k);M.innerHTML='';
  const del=G=>{const sider=[];let s={l:[],br:43};for(const e of el){if(s.l.length&&s.br+G+e.h>TOT){sider.push(s);s={l:[],br:0};}s.br+=e.h+(s.br?G:0);s.l.push(e);}sider.push(s);return sider;};
  /* for skrivebok: trekk oppgavene litt tettere hvis det sparer et ark */
  let G=bok?9:6,sider=del(G);if(bok)for(const g of[7,5.5,4.5]){const x=del(g);if(x.length<sider.length){G=g;sider=x;}}
  return sider.map((s,i)=>{let rest=TOT-s.br,gikk=true;while(rest>=10&&gikk){gikk=false;for(const e of s.l)if(rest>=10&&e.rad<e.maks){e.rad++;rest-=10;gikk=true;}}
    const hode=i?'':`<div class="ahode"><div><p class="kick">Tekstoppgaver</p><h1 style="font-family:'${I.font}';font-size:${I.fs}pt;font-weight:${I.fv||400};${I.stor?'text-transform:uppercase;letter-spacing:.3mm':'margin:1.5mm 0 2.5mm'}">${I.navn}</h1>${bok?'<p class="ibok">Løs oppgavene i skriveboka. Vis hvordan du tenker.</p>':'<p class="navn"><span>Navn</span><u></u><span>Dato</span><u class="k"></u></p>'}</div><svg class="hode" viewBox="0 0 96 46">${I.hode}</svg></div>`;
    return`<section class="side elev${bok?' bok':rest<16?' tett':''}" style="--f1:${I.farge};--f2:${I.farge2};--ft:${I.tittel||I.farge}${bok?`;gap:${G}mm`:''}">${hode}${s.l.map(e=>`<div class="opg">${e.lag(e.rad)}</div>`).join('')}<div class="bunn"><span>Tavleloftet · Tekstoppgaver</span><span>Arkkode ${ark.kode}</span><span>Side ${i+1} av ${sider.length}</span></div></section>`;}).join('');};
TO.fasit=ark=>{const v=ark.v,t=v.trinn,tn=v.temaer.length?v.temaer.map(x=>TO.tema(x).navn).join(', '):'Blandet',m=[...new Set(ark.oppg.map(o=>LP[t][o.tema]||(o.tema==='data'?null:LP[t].alle)).filter(Boolean))],data=ark.oppg.some(o=>o.tema==='data')&&!LP[t].data;
  const rad=ark.oppg.map(o=>{const fl=o.d.length>1||o.pst&&o.pst.length;return`<tr><td>${o.nr}</td><td class="sv">${o.d.map((p,i)=>`<p>${fl?BOK[i]+' ':''}<b>${p.svar}</b>. ${p.los}</p>`).join('')}${o.pst&&o.pst.length?`<p>${BOK[o.d.length]} <b>${o.pst.map(p=>p.ok?'Riktig':'Galt').join(', ')}</b></p>`:''}</td><td>${o.ov}${o.luring?`<br><span class="lurm">Luring: ${TO.tema(o.tema).navn.toLowerCase()}</span>`:''}</td><td>${o.feil}</td></tr>`;}).join('')+(ark.egen?`<tr><td>${ark.oppg.length+1}</td><td class="sv">${ark.egen.svar}</td><td>Lage en egen oppgave</td><td>${ark.egen.feil||'Skriver bare regnestykket, uten en situasjon'}</td></tr>`:'');
  return`<section class="side fas"><div class="info"><div><p><b>Til læreren</b></p><h1>Fasit</h1></div><dl><dt>Ark</dt><dd>${ark.I.navn}, ${t}. trinn</dd><dt>Tema</dt><dd>${tn}</dd><dt>Nivå</dt><dd>${TO.NIVA[v.niva]}</dd><dt>Arkkode</dt><dd>${ark.kode}</dd></dl></div>
  <table class="ftab"><tr><th></th><th>Svar og utregning</th><th>Øver på</th><th>Vanlig feil</th></tr>${rad}</table>
  <p><b>Læreplanen (MAT01-06, etter ${t}. trinn, med egne ord):</b> ${m.length?m.join('; ')+'.':''}${data?` Tabeller og diagram er ikke et eget mål på ${t}. trinn, men er vanlig på nasjonale prøver.`:''}</p>
  <div class="maalestrek"><svg viewBox="0 0 52 8"><path d="M1 1V6M51 1V6M1 3.5H51" stroke="#222" stroke-width=".4" fill="none"/></svg><p><b>Kontroller utskriften:</b> Streken skal være 5 cm. Er den kortere, velg «Faktisk størrelse» eller 100 % i utskriftsvinduet.</p></div>
  <div class="bunn"><span>Tavleloftet · Tekstoppgaver</span><span>Fasit til ${ark.kode}</span><span></span></div></section>`;};
})();
