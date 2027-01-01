/* Matteklipp – oppgavetypene. Hver type lager innholdet i flaten og gir tilbake
   sjekk() → "riktig" eller navnet på tilbakemeldingen, og laas() som viser løsningen. */
(function(){
  const h=(kl,inn="",navn="div",a="")=>`<${navn} class="${kl}" ${a}>${inn}</${navn}>`;
  const boller=(n,ny)=>Array.from({length:n},(_,j)=>`<i${ny&&j===n-1?' class="ny"':""}></i>`).join("");
  const bolleord=n=>`${n} ${n===1?"bolle":"boller"}`;
  const fokus=(f,q)=>{ const e=q&&f.querySelector(q); e&&e.focus({preventScroll:true}); };

  /* bygg et gangestykke med tallerkener og boller */
  function bygg(flate,[a,b],v){ const bord=[]; let ferdig=false, byttet=false; flate.className="bord";
    const tegn=(fq,ny)=>{ flate.innerHTML=bord.map((n,i)=>`<div class="plass"><button type="button" class="tallerken" data-k="t${i}" ${ferdig?"disabled":""} aria-label="Tallerken ${i+1}, ${bolleord(n)}. Legg på en bolle">${boller(n,ny===i)}</button>${ferdig?`<output>${(i+1)*n}</output>`:`<button type="button" class="bort" data-b="${i}" aria-label="${n?"Ta bort en bolle fra":"Ta bort"} tallerken ${i+1}">Ta bort</button>`}</div>`).join("")+(ferdig||bord.length>=6?"":`<button type="button" class="leggtil" data-k="ny"><span>+</span>Ny tallerken</button>`); fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||ferdig) return;
      if(k.dataset.k==="ny"){ bord.push(0); tegn(bord.length>=6?`[data-k="t5"]`:`[data-k="ny"]`); }
      else if(k.dataset.b!==undefined){ const i=+k.dataset.b; if(bord[i]>0) bord[i]--; else bord.splice(i,1); tegn(`[data-b="${Math.min(i,bord.length-1)}"]`); }
      else { const i=+k.dataset.k.slice(1); if(bord[i]<6) bord[i]++; tegn(`[data-k="t${i}"]`,i); } };
    tegn(); return { sjekk(){ const r=v.vurder([a,b],bord); byttet=r==="bytt"; return byttet?"riktig":r; }, byttet:()=>byttet, laas(){ ferdig=true; tegn(); } }; }

  /* del ut fra en haug. grupper = fast antall tallerkener, eller 0 når eleven selv henter poser */
  function fordel(flate,o,v){ const G=Array(o.grupper||0).fill(0), er=o.grupper?"Tallerken":"Pose"; let ferdig=false; flate.className="fordel";
    const igjen=()=>o.antall-G.reduce((s,x)=>s+x,0);
    const tegn=(fq,ny)=>{ const n=igjen();
      flate.innerHTML=`<div class="haug${ferdig&&n?" rest":""}" role="img" aria-label="${bolleord(n)} igjen">${n?boller(n):ferdig?"":"<em>Tomt!</em>"}${ferdig&&n?`<output>rest ${n}</output>`:""}</div><div class="bord">${G.map((x,i)=>`<div class="plass"><button type="button" class="${o.grupper?"tallerken":"posen"}${x>6?" mange":""}" data-k="${i}" ${ferdig?"disabled":""} aria-label="${er} ${i+1}, ${bolleord(x)}. Legg i en bolle">${boller(x,ny===i)}</button>${ferdig?`<output>${o.grupper?x:i+1}</output>`:`<button type="button" class="bort" data-b="${i}" aria-label="${x?"Ta bort en bolle fra":"Ta bort"} ${er.toLowerCase()} ${i+1}" ${o.grupper&&!x?"disabled":""}>Ta bort</button>`}</div>`).join("")}${o.grupper||ferdig||G.length>=6?"":`<button type="button" class="leggtil firkant" data-k="ny"><span>+</span>Ny pose</button>`}</div>`; fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||ferdig) return;
      if(k.dataset.k==="ny"){ G.push(0); tegn(`[data-k="${G.length-1}"]`); }
      else if(k.dataset.b!==undefined){ const i=+k.dataset.b; if(G[i]>0) G[i]--; else if(!o.grupper) G.splice(i,1); tegn(`[data-k="${Math.max(0,Math.min(i,G.length-1))}"]`); }
      else { const i=+k.dataset.k; if(igjen()&&G[i]<9) { G[i]++; tegn(`[data-k="${i}"]`,i); } } };
    tegn(); return { sjekk:()=>v.vurder(o,G,igjen()), laas(){ ferdig=true; tegn(); } }; }

  /* tallfelter og talltastatur. linjer: [["a","·","b","=","svar"]] der ord i felt{} er felter */
  function skrivdel(rot,linjer,fasit,farger={},par=[]){ const verdi={}; let byttet=false; fasit={...fasit}; farger={...farger}; let aktiv=Object.keys(fasit)[0], laast=false; for(const k in fasit) verdi[k]="";
    const NAVN={a:"første tall",b:"andre tall"};
    const bit=x=>x in fasit?`<button type="button" class="felt${x===aktiv&&!laast?" aktiv":""} ${laast&&farger[x]||""}" data-f="${x}" ${laast?"disabled":""} aria-label="Felt: ${verdi[x]||"tomt"}">${verdi[x]||(laast?"":"&nbsp;")}</button>`:`<span class="${farger[x]||""}">${x}</span>`;
    const tegn=()=>{ rot.innerHTML=`<div class="linjer">${linjer.map(l=>h("regnestykke",l.map(x=>Array.isArray(x)?`<span class="brokfelt">${x.map(bit).join("")}</span>`:bit(x)).join(""))).join("")}</div>${laast?"":`<div class="taster" role="group" aria-label="Tall">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button type="button" data-n="${n}">${n}</button>`).join("")}<button type="button" data-n="slett" class="slett" aria-label="Slett">⌫</button></div>`}`; };
    const tast=n=>{ if(laast||!aktiv) return; verdi[aktiv]=n==="slett"?verdi[aktiv].slice(0,-1):(verdi[aktiv].length<3?verdi[aktiv]+n:verdi[aktiv]); rot.querySelector(`[data-f="${aktiv}"]`).innerHTML=verdi[aktiv]||"&nbsp;"; rot.querySelector(`[data-f="${aktiv}"]`).classList.remove("feil"); };
    const velg=f=>{ aktiv=f; rot.querySelectorAll(".felt").forEach(e=>e.classList.toggle("aktiv",e.dataset.f===f)); };
    rot.onclick=e=>{ const k=e.target.closest("button"); if(!k) return; if(k.dataset.f) velg(k.dataset.f); else if(k.dataset.n) tast(k.dataset.n); };
    tegn();
    return { verdi, tast, neste(){ const f=Object.keys(fasit), i=f.indexOf(aktiv); if(i<f.length-1) velg(f[i+1]); },
      merkFeil(liste){ rot.querySelectorAll(".felt").forEach(e=>e.classList.toggle("feil",liste.includes(e.dataset.f))); if(liste.length) velg(liste[0]); },
      /* 6 · 3 er like riktig som 3 · 6: velg rekkefølgen som passer best med det første paret */
      ordne(){ if(!par.length) return; const [x,y]=par[0], galt=(p,q)=>(+verdi[x]!==p)+(+verdi[y]!==q); if(galt(fasit[y],fasit[x])<galt(fasit[x],fasit[y])){ byttet=!byttet; for(const [p,q] of par){ [fasit[p],fasit[q]]=[fasit[q],fasit[p]]; [farger[p],farger[q]]=[farger[q],farger[p]]; } } }, byttet:()=>byttet,
      gale:()=>Object.keys(fasit).filter(k=>+verdi[k]!==fasit[k]||verdi[k]===""), laas(){ laast=true; for(const k in fasit) verdi[k]=String(fasit[k]); tegn(); } }; }
  const tastatur=(flate,del)=>{ flate.closest(".oppgave").onkeydown=e=>{ if(!del()||e.ctrlKey||e.metaKey||e.altKey) return; if(/^[0-9]$/.test(e.key)) del().tast(e.key); else if(e.key==="Backspace"){ e.preventDefault(); del().tast("slett"); } }; };

  function skriv(flate,o,v){ const s=v.skriv(o); flate.className="skriv"; flate.innerHTML=`${s.bilde?`<div class="bilde">${s.bilde}</div>`:""}<div class="del"></div>`;
    const del=skrivdel(flate.querySelector(".del"),s.linjer,s.fasit,s.farger,s.par); tastatur(flate,()=>del);
    return { byttet:()=>del.byttet(), sjekk(){ del.ordne(); const g=del.gale(); if(!g.length) return "riktig"; const r=s.feil(g), vis=g.filter(k=>s.gjelder[r].includes(k)); del.merkFeil(vis); return r; }, laas(){ del.laas(); const b=flate.querySelector(".bilde"); if(b&&s.bildeFerdig) b.innerHTML=s.bildeFerdig; } }; }

  /* sjokolade i html */
  const plate=(r,k)=>`<div class="plate" style="--k:${k}" role="img" aria-label="Sjokolade med ${r} rader og ${k} biter i hver rad">${"<b></b>".repeat(r*k)}</div>`;
  /* snu en sjokolade og skriv begge gangestykkene */
  function snu(flate,[r,k]){ flate.className="snu"; let snudd=false, laast=false; const f={a:r,b:k,c:k,d:r,s:r*k};
    flate.innerHTML=`<div class="par"><div class="side">${plate(r,k)}</div><div class="side to"><button type="button" class="btn hoved" data-snu>Snu sjokoladen</button></div></div><div class="del"></div>`;
    const farger={a:"a",c:"a",b:"b",d:"b"}; let del=skrivdel(flate.querySelector(".del"),[["a","·","b"]],{a:r,b:k},farger,[["a","b"]]); tastatur(flate,()=>del);
    flate.querySelector("[data-snu]").onclick=()=>{ if(snudd) return; snudd=true; const for_=del.verdi; flate.querySelector(".to").innerHTML=`<div class="vend">${plate(k,r)}</div>`;
      del=skrivdel(flate.querySelector(".del"),[["a","·","b","=","c","·","d","=","s"]],f,farger,[["a","b"],["c","d"]]); ["a","b"].forEach(x=>{ if(for_[x]) { flate.querySelector(`[data-f="${x}"]`).click(); for(const n of for_[x]) del.tast(n); } }); flate.querySelector(`[data-f="${for_.a&&for_.b?"c":for_.a?"b":"a"}"]`).click(); };
    return { sjekk(){ del.ordne(); const g=del.gale(), x=g.some(q=>"ab".includes(q)); if(x){ del.merkFeil(g.filter(q=>"ab".includes(q))); return "rader"; } if(!snudd) return "bytt"; if(!g.length) return "riktig"; const y=g.filter(q=>"cd".includes(q)); del.merkFeil(y.length?y:g); return y.length?"bytt":"svar"; }, laas(){ del.laas(); } }; }

  /* brekk sjokoladen i to, og regn ut hver del */
  function brekk(flate,[a,b]){ flate.className="brekk"; let etter=0, laast=false, del=null, f=null;
    flate.innerHTML=`<div class="plater"></div><div class="del"></div>`; const pl=flate.querySelector(".plater"), d=flate.querySelector(".del"); tastatur(flate,()=>del);
    const tegn=fq=>{ pl.innerHTML=Array.from({length:a},(_,i)=>`<button type="button" class="rad${etter&&i>=etter?" to":""}${i+1===etter?" kant":""}" data-r="${i+1}" ${laast||i===a-1?"disabled":""} aria-label="Brekk etter rad ${i+1}" style="--k:${b}">${"<b></b>".repeat(b)}</button>`).join(""); fokus(pl,fq); };
    pl.onclick=e=>{ const k=e.target.closest("[data-r]"); if(!k||laast) return; const n=+k.dataset.r; if(n===etter) return; etter=n; tegn(`[data-r="${n}"]`); f={x:etter*b,y:(a-etter)*b,s:a*b};
      del=skrivdel(d,[[String(etter),"·",String(b),"=","x"],[String(a-etter),"·",String(b),"=","y"],[String(a),"·",String(b),"=","s"]],f); };
    tegn(); return { sjekk(){ if(!etter) return "brekk"; const g=del.gale(); if(!g.length) return "riktig"; const y=g.filter(q=>q!=="s"); del.merkFeil(y.length?y:g); return y.length?"del":"sum"; }, laas(){ laast=true; tegn(); del.laas(); } }; }

  /* hopp på tallinja */
  function hopp(flate,o){ flate.className="hopp"; const H=[]; let laast=false, gale=[]; const N=o.til-o.fra+1, E=48, X=n=>E/2+(n-o.fra)*E, W=N*E, pos=()=>H.length?H[H.length-1]:o.fra;
    const tegn=(fq)=>{ const rull=flate.querySelector(".rull")?.scrollLeft||0;
      flate.innerHTML=`<div class="rull"><div class="linja" style="width:${W}px"><svg viewBox="0 0 ${W} 120" width="${W}" height="120" aria-hidden="true">${H.map((n,i)=>{ const f=i?H[i-1]:o.fra, m=(X(f)+X(n))/2, hh=Math.min(96,30+(n-f)*16), farge=gale.includes(i)?"#B3261E":"#B8500F"; return `<path d="M${X(f)} 114Q${m} ${114-2*hh} ${X(n)} 114" fill="none" stroke="${farge}" stroke-width="7" stroke-linecap="round"/>`; }).join("")}<circle cx="${X(pos())}" cy="106" r="11" fill="#B8500F" stroke="#fff" stroke-width="3"/></svg><div class="tallene">${Array.from({length:N},(_,i)=>{ const n=o.fra+i, pa=n===o.fra||H.includes(n); return `<button type="button" data-t="${n}" class="${pa?"pa":""}" ${laast||n<=pos()?"disabled":""} aria-label="Hopp til ${n}">${n}</button>`; }).join("")}</div></div></div><div class="angre"><button type="button" class="btn" data-angre ${H.length&&!laast?"":"disabled"}>Angre</button></div>`;
      const r=flate.querySelector(".rull"); r.scrollLeft=rull; const maal=X(pos())-r.clientWidth*.3; if(maal>rull||maal<rull-r.clientWidth*.3) r.scrollTo({left:Math.max(0,maal),behavior:"smooth"}); fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; gale=[]; if(k.dataset.angre!==undefined){ H.pop(); tegn("[data-angre]"); } else { H.push(+k.dataset.t); tegn(`[data-t="${Math.min(o.til,pos()+1)}"]`); } };
    tegn(); return { sjekk(){ gale=H.map((n,i)=>n-(i?H[i-1]:o.fra)!==o.steg?i:-1).filter(i=>i>=0); if(gale.length){ tegn(); return "lengde"; } return H.length===o.antall?"riktig":"antall"; }, laas(){ laast=true; tegn(); } }; }

  /* ---------- brøk ---------- */
  /* figur({form, deler, farget}): strimmel (n eller liste med andeler), pizza, rute ([rader, kolonner]) eller kryss (delt på skrå) */
  function figur({form="strimmel",deler=1,farget=[],hoyde=64}){ const S=`stroke="#7A4A2A" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"`, F=i=>farget.includes(i)?"#E08A3C":"#FBF1E2"; let inn="", H=110;
    if(form==="strimmel"){ const a=Array.isArray(deler)?deler:Array(deler).fill(1/deler); let x=5; H=hoyde; a.forEach((w,i)=>{ inn+=`<rect x="${x}" y="3" width="${w*150}" height="${H-6}" fill="${F(i)}" ${S}/>`; x+=w*150; }); }
    else if(form==="pizza") inn=`<g transform="translate(80 55)">${Array.from({length:deler},(_,i)=>`<path d="${MK.T.sektor(51,i,deler)}" fill="${F(i)}" ${S}/>`).join("")}</g>`;
    else if(form==="rute"){ const [r,k]=deler, s=Math.min(104/r,150/k); inn=Array.from({length:r*k},(_,i)=>`<rect x="${80-k*s/2+(i%k)*s}" y="${3+Math.floor(i/k)*s}" width="${s}" height="${s}" fill="${F(i)}" ${S}/>`).join(""); }
    else inn=`<path d="M10 10H150L10 100Z" fill="${F(0)}" ${S}/><path d="M150 10V100H10Z" fill="${F(1)}" ${S}/>`;
    return `<svg class="figur" viewBox="0 0 160 ${H}" aria-hidden="true">${inn}</svg>`; }

  /* velg alle figurene som passer. Hver figur: {…figur, ok, feil:"ulike"|"antall", navn} */
  function velg(flate,o){ const V=new Set(); let laast=false; flate.className="velg";
    const tegn=()=>{ flate.innerHTML=o.figurer.map((f,i)=>`<button type="button" data-i="${i}" aria-pressed="${V.has(i)}" class="${laast&&!f.ok?"ut":""}" ${laast?"disabled":""} aria-label="${f.navn}">${figur(f)}</button>`).join(""); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; const i=+k.dataset.i; V.has(i)?V.delete(i):V.add(i); k.setAttribute("aria-pressed",V.has(i)); };
    tegn(); return { sjekk(){ const gale=[...V].map(i=>o.figurer[i]).filter(f=>!f.ok); if(gale.length) return gale.some(f=>f.feil==="ulike")?"ulike":"antall"; return o.figurer.every((f,i)=>!f.ok||V.has(i))?"riktig":"mangler"; }, laas(){ laast=true; tegn(); } }; }

  /* trykk brøkene i rekkefølge fra minst til størst */
  function rekke(flate,liste){ const R=[]; let laast=false; flate.className="rekke"; const verdi=([t,n])=>t/n, fasit=[...liste].sort((a,b)=>verdi(a)-verdi(b));
    const tegn=fq=>{ flate.innerHTML=laast?`<div class="fasit">${fasit.map(([t,n])=>MK.brok(t,n)+figur({deler:n,farget:Array.from({length:t},(_,i)=>i),hoyde:26})).join("")}</div>`
      :`<div class="kortene">${liste.map(([t,n],i)=>{ const p=R.indexOf(i); return `<button type="button" data-i="${i}" class="${p>=0?"valgt":""}" aria-label="${t}/${n}${p>=0?`, nummer ${p+1}`:""}">${MK.brok(t,n)}${p>=0?`<em>${p+1}</em>`:""}</button>`; }).join("")}</div>`; fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; const i=+k.dataset.i, p=R.indexOf(i); p>=0?R.splice(p,1):R.push(i); tegn(`[data-i="${i}"]`); };
    tegn(); return { sjekk(){ if(R.length<liste.length) return "alle"; if(R.every((i,p)=>liste[i]===fasit[p])) return "riktig"; return liste.every(x=>x[1]===liste[0][1])?"teller":"nevner"; }, laas(){ laast=true; tegn(); } }; }

  /* finn plassen til t/n på tallinja fra 0 til hele */
  function plasser(flate,[t,n,hele]){ let valgt=null, laast=false; flate.className="plasser"; const N=n*hele, X=i=>50+i*700/N, Y=112;
    const tegn=fq=>{ flate.innerHTML=`<div class="ramme"><svg viewBox="0 0 800 210" aria-hidden="true"><line x1="24" x2="776" y1="${Y}" y2="${Y}" stroke="#6A7B75" stroke-width="5" stroke-linecap="round"/>${Array.from({length:N+1},(_,i)=>{ const hel=i%n===0; return `<line x1="${X(i)}" x2="${X(i)}" y1="${Y-(hel?20:13)}" y2="${Y+(hel?20:13)}" stroke="#6A7B75" stroke-width="${hel?6:4}" stroke-linecap="round"/>${hel?`<text x="${X(i)}" y="190" text-anchor="middle" font-size="44" font-weight="700" font-family="Fredoka, sans-serif" fill="#1B2B27">${i/n}</text>`:""}`; }).join("")}${laast?Array.from({length:t},(_,i)=>`<path d="M${X(i)} ${Y-18}Q${(X(i)+X(i+1))/2} ${Y-118} ${X(i+1)} ${Y-18}" fill="none" stroke="#B8500F" stroke-width="7" stroke-linecap="round"/>`).join(""):""}</svg>${Array.from({length:N+1},(_,i)=>`<button type="button" data-i="${i}" style="left:${X(i)/8}%;width:${Math.min(12,700/N/8)}%" aria-pressed="${valgt===i}" ${laast?"disabled":""} aria-label="Strek ${i+1} av ${N+1}${i%n===0?`, tallet ${i/n}`:""}"></button>`).join("")}</div>`; fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; valgt=+k.dataset.i; tegn(`[data-i="${valgt}"]`); };
    tegn(); return { sjekk:()=>valgt===null?"velg":valgt===t?"riktig":valgt===t-1?"strek":"hopp", laas(){ laast=true; tegn(); } }; }

  /* ta t/n av bollene */
  function ta(flate,[t,n,antall]){ const V=new Set(); let laast=false; flate.className="ta"; const hver=antall/n;
    const tegn=()=>{ flate.innerHTML=laast?`<div class="gruppene">${Array.from({length:n},(_,i)=>`<div class="${i<t?"tatt":""}">${"<i></i>".repeat(hver)}</div>`).join("")}</div>`
      :`<div class="bollene" style="--k:${antall/2}">${Array.from({length:antall},(_,i)=>`<button type="button" data-i="${i}" aria-pressed="${V.has(i)}" aria-label="Bolle ${i+1}"><i></i></button>`).join("")}</div><output aria-live="polite">Du har tatt ${V.size}</output>`; };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; const i=+k.dataset.i; V.has(i)?V.delete(i):V.add(i); k.setAttribute("aria-pressed",V.has(i)); flate.querySelector("output").textContent=`Du har tatt ${V.size}`; };
    tegn(); return { sjekk(){ const s=V.size; return s===t*hver?"riktig":t>1&&s===hver?"teller":s===t||s===n?"tall":"grupper"; }, laas(){ laast=true; tegn(); } }; }

  /* ta bort b av a egg. En full kartong kan åpnes (ti løse) eller tas bort hel */
  function veksle(flate,[a,b]){ let K,L,laast=false; flate.className="veksle"; const start=()=>{ K=Math.floor(a/10); L=a%10; }; start(); const tatt=()=>a-K*10-L, full=`<svg viewBox="-82 -37 164 74" aria-hidden="true">${MK.T.KARTONG(30,"a".repeat(10))}</svg>`, ett=`<svg viewBox="-24 -30 48 58" aria-hidden="true">${MK.T.EGG("a")}</svg>`, ord=(n,e,f)=>`${n} ${n===1?e:f}`;
    const tegn=fq=>{ flate.innerHTML=`<div class="kartonger">${Array.from({length:K},(_,i)=>`<div>${full}${laast?"":`<span><button type="button" data-k="apne" data-i="${i}" aria-label="Åpne kartong ${i+1}">Åpne</button><button type="button" data-k="hel" data-i="${i}" aria-label="Ta bort kartong ${i+1}">Ta bort</button></span>`}</div>`).join("")}${laast?`<output>${ord(K,"tier","tiere")}</output>`:""}</div><div class="lose">${Array.from({length:L},(_,i)=>laast?`<b>${ett}</b>`:`<button type="button" data-k="egg" data-i="${i}" aria-label="Ta bort et løst egg">${ett}</button>`).join("")}${laast?`<output>${ord(L,"ener","enere")}</output>`:""}</div>${laast?"":`<div class="status"><output aria-live="polite">Du har tatt bort ${tatt()} av ${b}</output><button type="button" class="btn" data-k="nytt" ${tatt()||K<Math.floor(a/10)?"":"disabled"}>Begynn på nytt</button></div>`}`; if(fq) fokus(flate,fq); };
    flate.onclick=e=>{ const k=e.target.closest("button"); if(!k||laast) return; const q=k.dataset.k, i=+k.dataset.i; if(q==="apne"){ K--; L+=10; } else if(q==="hel") K--; else if(q==="egg") L--; else start(); tegn(q==="egg"?`[data-k="egg"][data-i="${Math.min(i,L-1)}"]`:`[data-k="${q}"][data-i="${Math.min(i,K-1)}"]`); };
    tegn(); return { sjekk:()=>tatt()===b?"riktig":tatt()<b?"mangler":"formange", laas(){ laast=true; tegn(); } }; }

  MK.figur=figur;
  MK.oppgavetyper={bygg,fordel,skriv,snu,brekk,hopp,velg,rekke,plasser,ta,veksle};
})();
