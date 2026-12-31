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
    const tegn=()=>{ rot.innerHTML=`<div class="linjer">${linjer.map(l=>h("regnestykke",l.map(x=>x in fasit?`<button type="button" class="felt${x===aktiv&&!laast?" aktiv":""} ${laast&&farger[x]||""}" data-f="${x}" ${laast?"disabled":""} aria-label="Felt: ${verdi[x]||"tomt"}">${verdi[x]||(laast?"":"&nbsp;")}</button>`:`<span class="${farger[x]||""}">${x}</span>`).join(""))).join("")}</div>${laast?"":`<div class="taster" role="group" aria-label="Tall">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button type="button" data-n="${n}">${n}</button>`).join("")}<button type="button" data-n="slett" class="slett" aria-label="Slett">⌫</button></div>`}`; };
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

  MK.oppgavetyper={bygg,fordel,skriv,snu,brekk,hopp};
})();
