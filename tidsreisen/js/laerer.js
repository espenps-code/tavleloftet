// Lærersiden for tidsreisene. Felles for alle reisene. Innholdet ligger i laerer-<reise>.js.
(()=>{'use strict'
const L=window.LAERER,$=i=>document.getElementById(i),A=L.aktiviteter,F=L.fag
const e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'),liste=(l,t='ul')=>`<${t}>${l.map(x=>`<li>${e(x)}</li>`).join('')}</${t}>`
const trinn=w=>+((w||'').match(/etter (\d)\. trinn/)||[0,7])[1]
const udir=(f,tr=7)=>'https://www.udir.no/lk20/'+(f==='mat'&&tr<7?F.mat.kv.replace(/kv\d+/,tr===5?'kv1024':'kv1025'):F[f].kv)+'?lang=nob'
const IK={nor:'M4 20l4-1L20 7l-3-3L5 16ZM14 7l3 3M4 20h9',saf:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18',khv:'M12 3a9 9 0 0 0 0 18c2 0 2-2 1-3s0-3 2-3h3c2 0 3-2 3-4c0-5-4-8-9-8M7.500 11v.1M10 7.500v.1M14.500 7.500v.1',mhe:'M4 11h16a8 8 0 0 1-16 0M9 7c-1-1 1-2 0-4M13 7c-1-1 1-2 0-4M8 21h8',mat:'M5 7h6M8 4v6M14 7h5M5 17l5-5M5 12l5 5M14 14h5M14 17h5',nat:'M9 3h6M10 3v6L4 19a1.500 1.500 0 0 0 1 2h14a1.500 1.500 0 0 0 1-2L14 9V3M7 15h10',kro:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M5 6c4 3 4 9 0 12M19 6c-4 3-4 9 0 12',rle:'M5 21h14M7 21v-8h10v8M4 13h16M12 9c-2-2 0-3 0-6c0 3 2 4 0 6M10 17h4'}
const ikon=f=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[f]||IK.nor}"/></svg>`

// Et bilde som kan bli levende. Filmen lastes først når den skal spilles.
const film=(id,liten)=>L.film?`<span class="film" data-id="${id}"${liten?' data-liten="1"':''}><img src="${L.film}${id}.webp" alt="" loading="lazy" onerror="this.parentNode.remove()"></span>`:''

// ───── ELEVARK ─────
const linjer=n=>'<div class="lin"></div>'.repeat(n||0)
function rute(k,r,m,mm=9){let s='';const f={'#':'#8c5a2b','o':'#1d1d1d','.':'none'}
 for(let y=0;y<r;y++)for(let x=0;x<k;x++)s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="${m?f[m[y][x]]||'none':'none'}" ${m&&m[y][x]==='#'?'fill-opacity=".28"':''}/>`
 return `<svg class="ruter" viewBox="-.05 -.05 ${k+.1} ${r+.1}" style="width:${k*mm}mm;height:${r*mm}mm" stroke="#8a8a8a" stroke-width=".035">${s}</svg>`}
const runer=t=>[...t].map(c=>L.runer[c]||c).join('')
const K={h:t=>`<h2>${e(t)}</h2>`,p:t=>`<p>${e(t)}</p>`,l:linjer,o:(t,n)=>`<p class="opp">${e(t)}</p>${linjer(n)}`,
 s:(l,n=1)=>l.map(t=>`<p class="start">${e(t)}</p>${linjer(n-1)}`).join('')+'<div style="height:3mm"></div>',
 w:l=>`<div class="ord">${l.map(t=>`<span>${e(t)}</span>`).join('')}</div>`,k:l=>`<ul class="sjekk">${l.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`,
 t:(h,r,mm=10)=>{const lang=r.some(x=>x[0].length>34)&&h.length>2;return `<table class="${lang?'bred':''}"><tr>${h.map(x=>`<th>${e(x)}</th>`).join('')}</tr>${r.map(x=>`<tr style="height:${mm}mm">${x.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</table>`},
 b:(t,mm)=>`<div class="boks" style="height:${mm}mm">${e(t)}</div>`,
 ru:t=>`<p class="runer" lang="non">${runer(t)}</p>`,
 rn:()=>`<div class="nokkel">${Object.entries(L.runer).map(([b,r])=>`<span${b===' '?' class="mellom"':''}><b class="runer">${r}</b>${b===' '?'mellomrom':b}</span>`).join('')}</div>`,
 r:(i,s)=>`<div class="oppskrift"><div><b>Dere trenger</b>${liste(i)}</div><div><b>Slik gjør dere</b>${liste(s,'ol')}</div></div>`,rute}
const NIVA=['I','II','III'],NIVANAVN=['Lett','Middels','Utfordring']
const ark=(a,n)=>`<div class="ark"><div class="arkhode"><h1><small>Tidsreisen · ${e(L.navn)}</small>${e(a.navn)}</h1>${L.film?`<img src="${L.film}${a.id}.webp" alt="">`:''}<i>${NIVA[n]}</i></div><p class="navn"><span>Navn:</span><span>Dato:</span></p>${a.ark[n].map(([t,...x])=>K[t](...x)).join('')}</div>`

// ───── LISTEN MED AKTIVITETER ─────
let valgtFag='',valgtTid=0
function kort(){const v=A.filter(a=>(!valgtFag||a.fag===valgtFag)&&(!valgtTid||a.tid===valgtTid))
 $('kort').innerHTML=v.map(a=>`<a class="kort" href="#a-${a.id}" style="--f:${F[a.fag].farge}"><span class="fag">${ikon(a.fag)}${F[a.fag].navn}<b>${a.tid} min</b></span>${film(a.id,1)}<h3>${e(a.navn)}</h3><p>${e(a.kort)}</p><small>${e(a.dag)}</small></a>`).join('')
 $('antall').textContent=v.length===A.length?'':`Viser ${v.length} av ${A.length}.`;finnFilmer()
 document.querySelectorAll('#filter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f!==undefined?b.dataset.f===valgtFag:+b.dataset.t===valgtTid))}
$('filter').innerHTML=`<button data-f="">Alle fag</button>${Object.entries(F).map(([k,f])=>`<button data-f="${k}">${f.navn}</button>`).join('')}<span class="skille"></span><button data-t="0">All tid</button><button data-t="60">60 min</button><button data-t="120">120 min</button>`
$('filter').onclick=x=>{const b=x.target.closest('button');if(!b)return;if(b.dataset.f!==undefined)valgtFag=b.dataset.f;else valgtTid=+b.dataset.t;kort()}

// ───── ÉN AKTIVITET ─────
const maal=a=>a.maal.map(([f,t,s,w])=>`<div class="maal"><span class="styrke ${s?'':'delvis'}">${s?'Direkte':'Delvis'}</span><b>${F[f].navn}</b> <q>${e(t)}</q><small>${e(w)} <a href="${udir(f,trinn(w))}" target="_blank" rel="noopener">${F[f].kode}</a></small></div>`).join('')
const plan=a=>`<ol class="plan">${a.plan.map(([m,t])=>`<li><b>${m} min</b><span>${e(t)}</span></li>`).join('')}</ol>`
const kjenn=a=>`<table class="side"><tr><th>På vei</th><th>God</th><th>Svært god</th></tr><tr>${a.kjenn.map(k=>`<td style="font-weight:400">${e(k)}</td>`).join('')}</tr></table>`
function vis(a){
 $('detalj').style.setProperty('--f',F[a.fag].farge);const i=A.indexOf(a)
 $('detalj').innerHTML=`<button class="tilbake" id="tilbake">← Alle aktivitetene</button>
 <div class="hode"><div><span class="merke">${ikon(a.fag)}${F[a.fag].navn}</span><h2 tabindex="-1" id="dNavn">${e(a.navn)}</h2><p class="kortom">${e(a.kort)}</p><p class="tid"><b>${a.tid} minutter</b> · ${e(a.dag)}</p></div>${film(a.id)}</div>
 <div class="arkrad"><p><b>Elevark</b>I er lettest, III er mest krevende.</p>${NIVA.map((n,j)=>`<button data-ark="${j}">Ark ${n} · ${NIVANAVN[j]}</button>`).join('')}<button class="stille" id="skrivplan">Skriv ut opplegget</button></div>
 <div class="to"><div><h3>Slik gjør dere</h3>${plan(a)}<h3>Snakk sammen</h3>${liste(a.samtale)}<h3>Kjennetegn på måloppnåelse</h3><div class="rull">${kjenn(a)}</div><details><summary>Fasit og hjelp til vurdering</summary><p>${e(a.fasit)}</p></details></div>
 <aside><h3>Dere trenger</h3>${liste(a.utstyr)}${a.allergi?`<div class="obs"><b>${a.fag==='mhe'||a.id==='trigon'?'Allergi':'Sikkerhet'}</b>${e(a.allergi)}</div>`:''}<h3>Tips</h3><p>${e(a.tips)}</p><h3>Læreplanen</h3>${maal(a)}</aside></div>`
 $('tilbake').onclick=()=>{location.hash='#aktiviteter'}
 $('detalj').querySelectorAll('[data-ark]').forEach(b=>b.onclick=()=>visArk(a,+b.dataset.ark));$('skrivplan').onclick=()=>skriv(laererark(a));finnFilmer()}
const laererark=a=>`<div class="laererark"><h1>${e(a.navn)}</h1><p><b>${F[a.fag].navn} · ${a.tid} minutter · ${e(a.dag)}</b><br>${e(a.kort)}</p><h3>Dere trenger</h3>${liste(a.utstyr)}${a.allergi?`<p><b>Viktig:</b> ${e(a.allergi)}</p>`:''}<h3>Slik gjør dere</h3>${plan(a)}<h3>Tips</h3><p>${e(a.tips)}</p><h3>Snakk sammen</h3>${liste(a.samtale)}<h3>Kjennetegn</h3><p><b>På vei:</b> ${e(a.kjenn[0])}<br><b>God:</b> ${e(a.kjenn[1])}<br><b>Svært god:</b> ${e(a.kjenn[2])}</p><h3>Fasit</h3><p>${e(a.fasit)}</p><h3>Læreplanen</h3>${maal(a)}</div>`

// ───── ARKVISNING OG UTSKRIFT ─────
let na=null,nn=0
function skaler(){const d=$('visark').firstElementChild;if(!d)return;d.style.transform='none';d.style.width='210mm';const b=d.offsetWidth,s=Math.min(1,($('visark').clientWidth-36)/b);d.style.transform=`scale(${s})`;d.style.marginLeft=Math.max(0,($('visark').clientWidth-36-b*s)/2)+'px';d.style.height=d.firstElementChild.offsetHeight*s+'px'}
function visArk(a,n){na=a;nn=n;$('visark').innerHTML=`<div>${ark(a,n)}</div>`;$('arkvalg').innerHTML=NIVA.map((x,j)=>`<button data-n="${j}" aria-pressed="${j===n}">Ark ${x}</button>`).join('')
 if(!$('arkdialog').open)$('arkdialog').showModal();$('visark').scrollTop=0;skaler()}
$('arkvalg').onclick=x=>{const b=x.target.closest('button');if(b)visArk(na,+b.dataset.n)}
$('skrivett').onclick=()=>skriv(ark(na,nn));$('skrivalle').onclick=()=>skriv(NIVA.map((_,j)=>ark(na,j)).join(''));$('arklukk').onclick=()=>$('arkdialog').close()
function skriv(html){$('utskrift').innerHTML=html;const klar=Promise.all([...(document.fonts&&document.fonts.load?['700 20px Saga','400 20px Atkinson','700 20px Atkinson'].map(f=>document.fonts.load(f)).concat(L.runer?document.fonts.load('20px Runer','ᚠ'):[]):[]).map(p=>p.catch(()=>0)),document.fonts?document.fonts.ready:0,...[...$('utskrift').querySelectorAll('img')].map(i=>i.decode?i.decode().catch(()=>i.remove()):0)]);klar.then(()=>setTimeout(()=>window.print(),60))}
addEventListener('resize',()=>{if($('arkdialog').open)skaler()})

// ───── RESTEN AV SIDEN ─────
$('hero').style.backgroundImage=`url(${L.bilde})`;$('navn').textContent=L.navn;$('aar').textContent=L.tid;$('ingress').textContent=L.ingress;$('spill').href=L.spill
$('ukekort').innerHTML=L.uke.map(([d,sp,t,l])=>`<div class="dag"><h3>${d}</h3><b class="spilldag">Spill: ${e(sp)}</b>${l.map(id=>{const a=A.find(x=>x.id===id);return `<a href="#a-${id}" style="--f:${F[a.fag].farge}">${film(id,1)}<span><b>${e(a.navn)}</b><small>${F[a.fag].navn}, ${a.tid} min</small></span></a>`}).join('')}<p>${e(t)}</p></div>`).join('')
$('forbered').innerHTML=L.forbered.map(t=>`<li>${e(t)}</li>`).join('')
$('dagtabell').innerHTML='<tr><th>Dag</th><th>Det skjer</th><th>Vær klar over</th></tr>'+L.dager.map(r=>`<tr>${r.map((c,i)=>`<td>${i||!/^\d$/.test(c)?e(c):`<span class="nr">${c}</span>`}</td>`).join('')}</tr>`).join('')
$('etterpaa').innerHTML=L.etterpaa.map(([q,s])=>`<details><summary>${e(q)}</summary><p>${e(s)}</p></details>`).join('')
$('idag').innerHTML=L.idag.map(t=>`<li>${e(t)}</li>`).join('')
$('ektetabell').innerHTML='<tr><th></th><th>Dette vet vi</th><th>Dette er usikkert</th><th>Dette er diktet</th></tr>'+L.ekte.map(r=>`<tr>${r.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')
{const m={};A.forEach(a=>a.maal.forEach(([f,t,s,w])=>{((m[f]=m[f]||{})[t]=m[f][t]||[]).push([a,s,trinn(w)])}))
$('plantabell').innerHTML=Object.keys(F).filter(f=>m[f]).map(f=>`<details><summary>${F[f].navn} (${F[f].kode}) · ${Object.keys(m[f]).length} mål</summary>${Object.entries(m[f]).map(([t,l])=>`<p><q>${e(t)}</q>${l[0][2]<7?' (etter '+l[0][2]+'. trinn)':''}<br>${l.map(([a,s])=>`<span class="styrke ${s?'':'delvis'}">${s?'Direkte':'Delvis'}</span><a href="#a-${a.id}">${e(a.navn)}</a>`).join(' &nbsp; ')}</p>`).join('')}<p><a href="${udir(f)}" target="_blank" rel="noopener">Se hele planen på udir.no</a></p></details>`).join('')}
$('kildeliste').innerHTML=L.kilder.map(([n,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${e(n)}</a></li>`).join('')

// ───── LIV PÅ SIDEN ─────
// Knappen i menyen stopper alt. Valget huskes. Har brukeren bedt enheten om mindre bevegelse, er alt av fra start.
let liv=!matchMedia('(prefers-reduced-motion:reduce)').matches
try{const v=localStorage.getItem('tidsreisen-laerer-liv');if(v)liv=v==='1'}catch(x){}
const synlig=new Set(),pekt=new Set();let vakne=[]
const ser=new IntersectionObserver(l=>{l.forEach(x=>x.isIntersecting?synlig.add(x.target):synlig.delete(x.target));styr()},{threshold:.35})
function finnFilmer(){document.querySelectorAll('.film').forEach(f=>{if(f.klar)return;f.klar=1;ser.observe(f)});for(const f of [...synlig,...pekt])if(!f.isConnected){synlig.delete(f);pekt.delete(f)}}
function spill(f){let v=f.querySelector('video')
 if(!v){v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.src=L.film+f.dataset.id+(f.dataset.liten?'-liten':'')+'.mp4';v.addEventListener('playing',()=>f.classList.add('gar'));f.append(v)}
 if(v.paused){const p=v.play();if(p)p.catch(()=>{})}}
function hvil(f){f.classList.remove('gar');const v=f.querySelector('video');if(v)v.pause()}
// Store bilder spiller når de synes. Blant de små kortene våkner to om gangen, og det du peker på.
function styr(){document.querySelectorAll('.film').forEach(f=>{const paa=liv&&!document.hidden&&synlig.has(f)&&(!f.dataset.liten||vakne.includes(f)||pekt.has(f));paa?spill(f):hvil(f)})}
function vekk(){const smaa=[...synlig].filter(f=>f.dataset.liten&&!vakne.includes(f));vakne=[];for(let i=0;i<2&&smaa.length;i++)vakne.push(smaa.splice(Math.floor(Math.random()*smaa.length),1)[0]);styr()}
setInterval(()=>{if(liv&&!document.hidden)vekk()},9000);setTimeout(vekk,900);document.addEventListener('visibilitychange',styr)
for(const [n,paa] of [['pointerover',1],['pointerout',0],['focusin',1],['focusout',0]])document.addEventListener(n,x=>{const k=x.target.closest&&x.target.closest('.kort,.dag a');if(!k||x.pointerType==='touch')return;const f=k.querySelector('.film');if(!f)return;paa?pekt.add(f):pekt.delete(f);styr()})
// Figurene som går. Hvert bilde har tolv steg på rad.
const FIG=L.figurer||[]
function lagFigur(navn,sk){const d=FIG.find(x=>x[0]===navn);if(!d)return null;const [n,w,h,sier]=d,f=document.createElement('div');f.className='fig'
 f.innerHTML=`<i style="width:${w*sk}px;height:${h*sk}px;--b:${-w*sk*12}px;background:url(bilder/figurer/${n}.webp) 0 0/${w*sk*12}px 100%"></i>`;f.bredde=w*sk
 f.onclick=()=>{if(f.querySelector('b'))return;const b=document.createElement('b');b.textContent=sier;f.append(b);if(f.tur)f.tur.pause();f.classList.add('staar');setTimeout(()=>{b.remove();f.classList.remove('staar');if(f.tur&&liv)f.tur.play()},1700)}
 return f}
function tur(boks,f,fra,til,fart){boks.append(f);if(til<fra)f.firstChild.style.transform='scaleX(-1)';f.tur=f.animate([{transform:`translateX(${fra}px)`,opacity:0},{opacity:1,offset:.06},{opacity:1,offset:.94},{transform:`translateX(${til}px)`,opacity:0}],{duration:Math.abs(til-fra)/fart*1000,fill:'both'});f.tur.onfinish=()=>f.remove()}
const stier=new IntersectionObserver(l=>l.forEach(x=>{const s=x.target;if(!x.isIntersecting||!liv||s.childElementCount||Date.now()-(s.sist||0)<25000)return;s.sist=Date.now();const f=lagFigur(s.dataset.fig,.42);if(!f)return;const h=s.previousElementSibling,m=document.createRange();m.selectNodeContents(h);const x0=m.getBoundingClientRect().width+14,x1=s.clientWidth-f.bredde;if(x1-x0>160)setTimeout(()=>tur(s,f,x0,x1,46),500)}),{threshold:.9})
document.querySelectorAll('.sti').forEach(s=>stier.observe(s))
let gateSynes=false,nr=0
if(L.gate&&FIG.length){const g=$('gate');g.hidden=false;g.style.backgroundImage=`url(${L.gate})`;new IntersectionObserver(l=>{gateSynes=l[0].isIntersecting;if(gateSynes&&liv&&!g.childElementCount)for(let i=0;i<Math.min(5,innerWidth/240);i++)gate(.12+i*.19)}).observe(g);setInterval(()=>{if(gateSynes&&liv&&!document.hidden&&g.childElementCount<innerWidth/190)gate()},3400)}
function gate(start){const g=$('gate'),f=lagFigur(FIG[nr++%FIG.length][0],.5);if(!f)return;const v=nr%3?1:-1,b=g.clientWidth,a=-f.bredde-10;tur(g,f,v>0?a:b+10,v>0?b+10:a,44+nr*7%20);f.style.bottom=5+nr*5%11+'px';f.style.zIndex=20-nr*5%11;if(start)f.tur.currentTime=f.tur.effect.getTiming().duration*start}
function settLiv(){document.body.classList.toggle('stille',!liv);const k=$('livknapp');k.hidden=!L.film;k.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${liv?'M8 5v14M16 5v14':'M8 5l11 7-11 7Z'}"/></svg><span>${liv?'Stopp bevegelse':'Start bevegelse'}</span>`;k.setAttribute('aria-label',liv?'Stopp bevegelse':'Start bevegelse');document.querySelectorAll('.fig').forEach(f=>{if(f.tur)liv?f.tur.play():f.tur.pause()});styr()}
$('livknapp').onclick=()=>{liv=!liv;try{localStorage.setItem('tidsreisen-laerer-liv',liv?'1':'0')}catch(x){}settLiv()}
if(L.film){$('hero').insertAdjacentHTML('afterbegin',film('hero'));document.querySelectorAll('.banner').forEach(b=>b.insertAdjacentHTML('afterbegin',film(b.dataset.film)))}

// ───── ADRESSEN BESTEMMER HVA SOM VISES ─────
function rut(){const m=location.hash.match(/^#a-(\w+)/),a=m&&A.find(x=>x.id===m[1]);$('detalj').hidden=!a;$('oversikt').hidden=!!a
 if($('arkdialog').open)$('arkdialog').close()
 if(a){vis(a);document.title=`${a.navn} | ${L.navn} for læreren`;const y=$('hero').offsetHeight;scrollTo({top:y,behavior:'instant'});$('dNavn').focus({preventScroll:true})}
 else{document.title=`${L.navn} for læreren | Tidsreisen`;const h=location.hash.slice(1);if(h&&$(h))$(h).scrollIntoView({behavior:'instant'})}}
addEventListener('hashchange',rut);kort();finnFilmer();settLiv();rut()
window.LARK={ark,laererark,A}
})()
