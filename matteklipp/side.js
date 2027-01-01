/* Matteklipp – forsiden, søket, videosiden og oppgaven */
(function(){
  const T=window.MK_TEMAER, O=window.MK_OMRADER, side=document.getElementById("side");
  const minne={ les(k,d){try{return JSON.parse(sessionStorage.getItem("mk-"+k))??d;}catch(e){return d;}}, skriv(k,v){try{sessionStorage.setItem("mk-"+k,JSON.stringify(v));}catch(e){}} };
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  let voksen=minne.les("voksen",false), spiller=null, sok="";

  /* ----- små tegninger til kortene ----- */
  const G="#0F6E63",R="#D9772B",B="#5E7A74",P=(x,y,r=6,f=R)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
    ring=(x,y,r,n=[])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E3F4F1" stroke="${G}" stroke-width="3"/>`+n.map(([a,b])=>P(x+a,y+b)).join(""),
    fire=[[-9,-9],[9,-9],[-9,9],[9,9]], tre=[[0,-10],[-9,7],[9,7]],
    tx=(t,x,y,s=30,f=B)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}" font-family="Fredoka,sans-serif">${t}</text>`,
    br=(t,n,x)=>tx(t,x,38,30,"#B8500F")+`<path d="M${x-15} 46h30" stroke="#1B2B27" stroke-width="4" stroke-linecap="round"/>`+tx(n,x,76,30,G),
    rute=(x,y,k,r,s,f=R)=>Array.from({length:k*r},(_,i)=>P(x+(i%k)*s,y+Math.floor(i/k)*s,5,f)).join("");
  const BILDE={
    "tiervenner":MK.T.KARTONG(26,"aaaaaaabbb",80,45),
    "over-tieren":MK.T.KARTONG(18,"aaaaaaaa",56,45)+[[122,24],[142,24],[118,60],[134,60],[150,60]].map(([x,y])=>MK.T.EGG("b",x,y,.36)).join(""),
    "store-pluss":[20,46,72].map(y=>MK.T.KARTONG(10,"a".repeat(10),38,y)).join("")+tx("+",80,53,24,B)+[104,122,140].map(x=>MK.T.EGG("a",x,32,.34)+MK.T.EGG("a",x,58,.34)).join(""),
    "minus-tallinje":`<path d="M12 66H148" stroke="${B}" stroke-width="3"/>`+[0,1,2,3].map(i=>`<path d="M${26+i*36} 60v12" stroke="${B}" stroke-width="3"/>`).join("")+[0,1,2].map(i=>`<path d="M${26+i*36} 58q18-34 36 0" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`).join("")+`<g transform="translate(26 65) scale(.5)">${MK.T.FROSK()}</g>`,
    "pluss-minus-sammen":`<path d="M8 66H152" stroke="#8C7A5E" stroke-width="3"/>`+[0,1,2,3].map(i=>`<rect x="${10+i*23}" y="44" width="20" height="16" rx="3" fill="${G}"/><circle cx="${15+i*23}" cy="62" r="3.500" fill="${B}"/><circle cx="${25+i*23}" cy="62" r="3.500" fill="${B}"/>`).join("")+`<path d="M98 68V52Q104 16 130 18T156 68Z" fill="#7FA06F"/>`+tx("?",130,56,28,"#fff"),
    "minus-veksling":MK.T.KARTONG(11,"a".repeat(10),36,45)+`<path d="M72 45H88M81 38l8 7l-8 7" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`+[0,1,2,3,4,5,6,7,8,9].map(i=>MK.T.EGG("a",101+(i%5)*12.500,33+Math.floor(i/5)*24,.28)).join(""),
    "telle-hopp":`<path d="M14 62H146" stroke="${B}" stroke-width="3"/>`+[0,1,2,3].map(i=>`<path d="M${20+i*30} 56q15-36 30 0" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`).join("")+[0,1,2,3,4].map(i=>`<path d="M${20+i*30} 56v12" stroke="${B}" stroke-width="3"/>`+tx(i*2,20+i*30,83,14)).join(""),
    "like-grupper":[32,80,128].map(x=>ring(x,45,21,fire)).join(""),
    "gange":[32,80,128].map(x=>ring(x,28,17,[[-7,-7],[7,-7],[-7,7],[7,7]])).join("")+tx(`<tspan fill="${G}">3</tspan> · <tspan fill="#B8500F">4</tspan>`,80,80,30),
    "bytte":rute(17,29,4,3,15)+rute(108,22,3,4,15)+`<path d="M76 40q8-12 16 0m0 0l-1-8m1 8l-8-1" fill="none" stroke="${G}" stroke-width="3" stroke-linecap="round"/>`,
    "dele-opp":`<rect x="22" y="18" width="72" height="54" rx="4" fill="#BFE3DC" stroke="${G}" stroke-width="3"/><rect x="100" y="18" width="38" height="54" rx="4" fill="#F7D3B0" stroke="${R}" stroke-width="3"/>`+tx("5",58,53,24,G)+tx("2",119,53,24,"#B8500F"),
    "dele-likt":rute(53,13,4,1,18)+[40,120].map(x=>`<path d="M${x<80?66:94} 24L${x} 36" stroke="${B}" stroke-width="3" stroke-linecap="round"/>`+ring(x,60,21,[[-8,0],[8,0]])).join(""),
    "hvor-mange-grupper":[14,62].map(x=>`<rect x="${x}" y="24" width="38" height="44" rx="9" fill="#E3F4F1" stroke="${G}" stroke-width="3"/>`+fire.map(([a,b])=>P(x+19+a,46+b)).join("")).join("")+`<rect x="110" y="24" width="38" height="44" rx="9" fill="none" stroke="${G}" stroke-width="3" stroke-dasharray="6 5"/>`+tx("?",129,56,28,G),
    "divisjon-gange":`<path d="M80 34L44 62M80 34L116 62M50 68H110" stroke="${B}" stroke-width="3"/>`+[[80,24,"12",B],[38,68,"3",G],[122,68,"4","#B8500F"]].map(([x,y,t,f])=>`<circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="${f}" stroke-width="3"/>`+tx(t,x,y+7,20,f)).join(""),
    "rest":[34,82].map(x=>ring(x,45,21,tre)).join("")+P(122,38,7,"#6B3FA0")+P(140,52,7,"#6B3FA0"),
    "hva-er-brok":[0,1,2,3].map(i=>`<rect x="${20+i*31}" y="${i?26:16}" width="27" height="46" rx="4" fill="${i?"#F3DDBF":R}" stroke="#7A4A2A" stroke-width="2.500"/>`).join(""),
    "teller-nevner":[0,1,2,3,4,5,6,7].map(i=>`<path transform="translate(50 45)" d="${MK.T.sektor(34,i,8)}" fill="${i<5?R:"#F3DDBF"}" stroke="#fff" stroke-width="2.500"/>`).join("")+br(5,8,122),
    "storst-brok":[[3,18],[4,50]].map(([n,y])=>Array.from({length:n},(_,i)=>`<rect x="${18+i*124/n}" y="${y}" width="${124/n-3}" height="24" rx="4" fill="${i?"#F3DDBF":R}" stroke="#7A4A2A" stroke-width="2.500"/>`).join("")).join(""),
    "brok-tallinje":`<path d="M14 58H146" stroke="${B}" stroke-width="3"/>`+[0,1,2,3,4].map(i=>`<path d="M${24+i*28} ${i%4?53:49}v${i%4?10:18}" stroke="${B}" stroke-width="3"/>`).join("")+[0,1,2].map(i=>`<path d="M${24+i*28} 52q14-30 28 0" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/>`).join("")+tx("0",24,83,15)+tx("1",136,83,15),
    "like-mye":[[2,18,1],[4,50,2]].map(([n,y,k])=>Array.from({length:n},(_,i)=>`<rect x="${18+i*124/n}" y="${y}" width="${124/n-3}" height="24" rx="4" fill="${i<k?R:"#F3DDBF"}" stroke="#7A4A2A" stroke-width="2.500"/>`).join("")).join(""),
    "brok-av-antall":[0,1,2,3].map(i=>`<circle cx="${i%2?56:22+0}" cy="${i<2?25:65}" r="16" fill="#E3F4F1" stroke="${G}" stroke-width="2.500"/>`+[[0,-6],[-5,4],[5,4]].map(([a,b])=>P((i%2?56:22)+a,(i<2?25:65)+b,3.6,i?"#E8C9A6":R)).join("")).join("")+br(1,4,118) };
  const bilde=(id,kl="")=>`<svg class="${kl}" viewBox="0 0 160 90" aria-hidden="true">${BILDE[id]||""}</svg>`;
  const IK={ spill:'<path d="M8 5v14l11-7z" fill="currentColor"/>', pause:'<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>', igjen:'<path d="M5 12a7 7 0 1 0 2.3-5.2M5 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    lyd:'<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    stille:'<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>', venstre:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', sok:'<circle cx="10.500" cy="10.500" r="6.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M15.500 15.500L21 21" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' };
  const ik=(n,s=28)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;

  /* ----- søk: tåler skrivefeil, 3x4, 12:4 og «3. trinn» ----- */
  const STOPPORD=new Set("å og i på med til er en et jeg vi hva hvordan om for det den som kan matte video lære av regne".split(" "));
  function avstand(a,b){ if(Math.abs(a.length-b.length)>2) return 9; let r=Array.from({length:b.length+1},(_,i)=>i),forrige=null;
    for(let i=1;i<=a.length;i++){ const n=[i]; for(let j=1;j<=b.length;j++){ n[j]=Math.min(r[j]+1,n[j-1]+1,r[j-1]+(a[i-1]!==b[j-1])); if(forrige&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) n[j]=Math.min(n[j],forrige[j-2]+1); } forrige=r; r=n; } return r[b.length]; }
  function ordTreff(q,ord){ if(q===ord) return 6; if(q.length>=2&&ord.startsWith(q)) return 4; if(ord.length>=4&&q.startsWith(ord)) return 3; if(q.length>=4&&ord.includes(q)) return 2;
    const d=q.length>=4?avstand(q,ord):9; return d===1?3:(d===2&&q.length>=6?2:0); }
  function finn(tekst){ let s=tekst.toLowerCase().trim(), trinn=null, tillegg=[];
    s=s.replace(/([1-7])\.?\s*(trinn|klasse|klassetrinn)/,(_,n)=>{trinn=+n;return " ";});
    if(/\d+\s*[x*·•×]\s*\d*/.test(s)){ tillegg.push("gange"); s=s.replace(/\d+\s*[x*·•×]\s*\d*/g," "); }
    s=s.replace(/(\d+)\s*\/\s*(\d+)/g,(x,a,b)=>+a<+b?(tillegg.push("brøk")," "):x);
    if(/\d+\s*[:÷/]\s*\d*/.test(s)){ tillegg.push("deling"); s=s.replace(/\d+\s*[:÷/]\s*\d*/g," "); }
    if(/\d+-?\s?gangen/.test(s)&&!/^(2|5|10)-?\s?gangen/.test(s)) { tillegg.push("gangetabell"); s=s.replace(/\d+-?\s?gangen/," "); }
    const q=[...s.replace(/[^a-zæøå0-9-]+/g," ").split(" ").filter(w=>w&&!STOPPORD.has(w)),...tillegg];
    const poeng=(navn,ord)=>q.reduce((sum,w)=>sum+Math.max(0,...navn.toLowerCase().replace(/[?!.,]/g,"").split(/\s+/).map(o=>ordTreff(w,o)*1.4),...ord.flatMap(o=>o.split(" ")).map(o=>ordTreff(w,o)))+(ord.includes(w)?1:0),0);
    const temaer=Object.entries(T).filter(([,t])=>!trinn||t.trinn===trinn).map(([id,t],i)=>({id,p:q.length?poeng(t.navn,t.ord):1,i,klar:t.klar})).filter(x=>x.p>1.5||!q.length&&trinn).map(x=>({...x,p:x.p+(x.klar&&x.p>2.5?9:0)-x.i*.05})).sort((a,b)=>b.p-a.p);
    const omrade=O.filter(o=>!o.klar).map(o=>({o,p:q.length?poeng(o.navn,o.ord):0})).sort((a,b)=>b.p-a.p)[0];
    return {temaer:omrade.p>(temaer[0]?.p||0)?[]:temaer.map(x=>x.id),kommer:omrade.p>1.5&&omrade.p>(temaer[0]?.p||0)?omrade.o:null,trinn}; }

  /* ----- forsiden ----- */
  const tema=id=>{ const t=T[id]; return `<li class="tema${t.klar?"":" kommer"}">
    <a href="#${id}">${bilde(id,"bilde")}${voksen?`<span class="trinn">${t.trinn}. trinn</span>`:""}<span class="navn">${t.navn}</span><span class="kort">${MK.pen(t.kort.replace(/ ([·:+]) /g,"\u00a0$1\u00a0"))}</span></a>
    <span class="spillmerke">${t.klar?ik("spill",18)+(minne.les("sett",[]).includes(id)?"Sett":"Se video"):"Kommer"}</span>
    <button type="button" class="hor" data-si="tema-${id}" aria-label="Les opp: ${t.navn}">${ik("lyd",26)}</button></li>`; };
  function forside(){ document.title="Matteklipp – Tavleloftet";
    side.innerHTML=`<section class="start"><h1>Hva jobber du med?</h1>
      <div class="sok">${ik("sok",26)}<input type="search" id="sok" aria-label="Søk etter tema" placeholder="Skriv for eksempel gange" autocomplete="off" autocapitalize="off" enterkeyhint="search"><button type="button" id="tom" aria-label="Tøm søket" hidden>×</button></div></section>
      <div id="treff" aria-live="polite"></div><div id="alle">${O.filter(o=>o.klar).map(o=>`<section class="omrade"><h2>${o.navn}</h2>${o.stier.map(s=>`<div class="sti"><h3>${s.navn}</h3><ul class="rad">${s.temaer.map(tema).join("")}</ul></div>`).join("")}</section>`).join("")}
      <section class="senere"><h2>Kommer senere</h2><p>${O.filter(o=>!o.klar).map(o=>o.navn).join(", ").replace(/, ([^,]*)$/," og $1")}.</p></section></div>`;
    const inn=document.getElementById("sok"), tom=document.getElementById("tom"), treff=document.getElementById("treff"), alle=document.getElementById("alle");
    const kjor=()=>{ sok=inn.value; const q=sok.trim(); tom.hidden=!q; alle.hidden=false; treff.innerHTML=""; if(q.length<2) return;
      const r=finn(q);
      if(r.temaer.length){ alle.hidden=true; treff.innerHTML=`<section class="omrade"><h2>Dette passer til «${esc(q)}»</h2><ul class="rad" style="margin-top:20px">${r.temaer.map(tema).join("")}</ul></section>`; }
      else if(r.kommer) treff.innerHTML=`<p class="svar">Det er ingen videoer om ${r.kommer.navn.toLowerCase()} ennå. De kommer senere.</p>`;
      else treff.innerHTML=`<p class="svar">Fant ikke «${esc(q)}». Prøv et annet ord, eller velg et bilde under.</p>`; };
    inn.value=sok; inn.oninput=kjor; tom.onclick=()=>{inn.value="";kjor();inn.focus();}; if(sok) kjor(); }

  /* ----- veien videre ----- */
  const vei=(id,over,kl)=>{ const t=T[id]; return `<a class="vei ${kl}" href="#${id}" data-fra="${kl}">${bilde(id)}<span><small>${over}</small><strong>${t.navn}</strong>${t.klar?"":"<em>Ikke laget ennå</em>"}</span></a>`; };
  const videre=id=>{ const t=T[id]; return `<nav class="videre" aria-label="Flere videoer">${t.lettere.map(l=>vei(l,"Var det vanskelig? Se denne først","lettere")).join("")}${t.neste?vei(t.neste,"Vil du videre? Neste video","neste"):""}</nav>`; };
  function lys(kl){ side.querySelectorAll(".vei").forEach(v=>v.classList.toggle("lys",v.classList.contains(kl))); }

  function voksenboks(id){ const t=T[id],v=t.voksen; return `<section class="papir"><h2>For voksne</h2><div class="to">
      <div><h3>Læreplanen</h3><p>${t.trinn}. trinn: «${t.maal}»</p>${v?`<p class="liten">${MK.pen(v.fordi)}</p>`:""}<p class="liten"><a href="https://www.udir.no/lk20/mat01-06?lang=nob">Læreplan i matematikk (MAT01-06)</a></p></div>
      ${v?`<div><h3>Pass på dette</h3><p>${MK.pen(v.tankefeil)}</p>${v.kilder?`<p class="liten">Kilde: ${v.kilder.map(([n,u])=>`<a href="${u}">${n}</a>`).join(" og ")}</p>`:""}</div>
      <div><h3>Prøv med ekte ting: ${v.konkret.tittel}</h3><p>Du trenger ${v.konkret.utstyr}.</p><ol>${v.konkret.steg.map(s=>`<li>${MK.pen(s)}</li>`).join("")}</ol></div>
      <div><h3>Snakk sammen</h3><ul>${v.snakk.map(s=>`<li>${MK.pen(s)}</li>`).join("")}</ul></div>`:""}</div></section>`; }

  /* ----- videosiden ----- */
  function klippside(id){ const t=T[id], retur=minne.les("retur",null); document.title=t.navn+" – Matteklipp";
    const kanFull=document.fullscreenEnabled||document.webkitFullscreenEnabled;
    side.innerHTML=`<article class="klipp"><div class="hode"><a class="tilbake" href="#">${ik("venstre",20)}Alle temaer</a><h1>${t.navn}</h1>${retur&&retur!==id&&T[retur]?`<a class="retur" href="#${retur}">Tilbake til ${T[retur].navn}</a>`:""}</div>
      <div class="boks" id="boks">${t.klar?`<div id="film"><div class="lerret"><div id="lerret"></div><button type="button" class="startknapp" id="start"><span>${ik("spill",34)}Spill av</span></button></div>
      <div class="tekst" id="tekst"></div>
      <div class="styring"><button type="button" class="spill" id="spill"></button><button type="button" id="igjen" aria-label="Si det igjen" title="Si det igjen">${ik("igjen")}</button><div class="linje" id="linje"></div><button type="button" id="lyd"></button>${kanFull?`<button type="button" id="full" aria-label="Fullskjerm" title="Fullskjerm">${ik("full",26)}</button>`:""}</div></div>
      <div id="oppgave" hidden></div>`:`<div class="ikkeklar">${bilde(id)}<div><h2>Denne videoen er ikke laget ennå</h2><p>${MK.pen(t.kort)}</p></div></div>`}</div>
      <div id="videre">${videre(id)}</div><div id="voksenboks">${voksen?voksenboks(id):""}</div></article>`;
    if(retur===id) minne.skriv("retur",null);
    side.querySelectorAll(".vei.lettere").forEach(a=>a.addEventListener("click",()=>{ if(!minne.les("retur",null)) minne.skriv("retur",id); }));
    if(t.klar) film(id); }

  function film(id){ const v=MK.videoer[id], $=x=>document.getElementById(x), tekst=$("tekst");
    const deler=v.scener.map((_,i)=>{ const b=document.createElement("button"); b.type="button"; b.className="del"; b.setAttribute("aria-label",`Del ${i+1} av ${v.scener.length}`); b.innerHTML="<i><b></b></i>"; b.onclick=()=>{start();spiller.hopp(i);}; $("linje").appendChild(b); return b; });
    const start=()=>{ $("start").hidden=true; };
    const vislyd=()=>{ $("lyd").innerHTML=ik(MK.lydPaa?"lyd":"stille"); $("lyd").setAttribute("aria-label",MK.lydPaa?"Slå av lyden":"Slå på lyden"); };
    spiller=new MK.Spiller(v,$("lerret"),{
      tid(s,p){ deler.forEach((d,i)=>{ d.querySelector("b").style.transform=`scaleX(${i<s?1:i===s?p:0})`; }); },
      tilstand(g){ $("spill").innerHTML=ik(g?"pause":"spill",32); $("spill").setAttribute("aria-label",g?"Pause":"Spill av"); },
      tekst(x){ tekst.innerHTML=`<span>${MK.pen(x)}</span>`; },
      stopp(){ tekst.innerHTML=`<div class="valg" role="group" aria-label="${v.tipp.sporsmal} Hva tror du?">${v.tipp.valg.map(n=>`<button type="button" data-v="${n.v??n}"${n.t?' class="ord"':""}>${MK.pen(n.t??n)}</button>`).join("")}</div>`;
        tekst.querySelectorAll("button").forEach(b=>b.onclick=()=>spiller.svarGitt(+b.dataset.v)); },
      ferdig(){ const s=minne.les("sett",[]); if(!s.includes(id)) minne.skriv("sett",[...s,id]); oppgave(id,0); } });
    $("spill").innerHTML=ik("spill",32); $("spill").setAttribute("aria-label","Spill av"); spiller.vis(); spiller.plakat(); vislyd();
    $("start").onclick=()=>{start();spiller.spill();};
    $("spill").onclick=()=>{ start(); if(spiller.gaar) spiller.pause(); else if(spiller.scene.stopp&&spiller.t>=spiller.lengde()) spiller.hopp(spiller.S); else spiller.spill(); };
    $("igjen").onclick=()=>{start();spiller.hopp(spiller.S);};
    $("lyd").onclick=()=>{ MK.lydPaa=!MK.lydPaa; vislyd(); };
    if($("full")) $("full").onclick=()=>{ const b=$("boks"); if(document.fullscreenElement||document.webkitFullscreenElement) (document.exitFullscreen||document.webkitExitFullscreen).call(document); else (b.requestFullscreen||b.webkitRequestFullscreen).call(b); }; }

  /* ----- oppgaven: rammen er felles, innholdet kommer fra oppgaver.js ----- */
  function oppgave(id,nr){ const v=MK.videoer[id], t=T[id], O=v.oppgave, opg=O.liste[nr%O.liste.length], [kO,kR,kB]=O.klipp(opg).map(k=>`${id}-${k}`), M=window.MK_TEKST.klipp; let feil=0, ferdig=false;
    const film=document.getElementById("film"), gammel=document.getElementById("oppgave"), o=gammel.cloneNode(false); gammel.replaceWith(o); film.hidden=true; o.hidden=false;
    o.className="oppgave"; o.innerHTML=`<h2 tabindex="-1">${O.tittel(opg)}</h2><p class="hjelp">${MK.pen(O.hjelp||M[kO].vis)}</p><div class="flate"></div><div class="melding" aria-live="polite"></div>
      <div class="knapper"><button type="button" class="btn hoved" id="sjekk">Sjekk</button><button type="button" class="btn" id="hor">Hør oppgaven</button><button type="button" class="btn" id="seigjen">Se videoen igjen</button></div>`;
    const meld=o.querySelector(".melding"), sjekk=o.querySelector("#sjekk"), her=()=>meld.isConnected&&!o.hidden, melding=k=>{meld.innerHTML=`<span>${MK.pen(M[k].vis)}</span>`;return MK.si(k);};
    const flate=o.querySelector(".flate"), brett=MK.oppgavetyper[O.type](flate,opg,v);
    flate.addEventListener("click",e=>{ if(!ferdig&&e.target.closest("button")) meld.textContent=""; });
    o.querySelector("#hor").onclick=()=>MK.si(kO);
    o.querySelector("#seigjen").onclick=()=>{ MK.stopp(); o.hidden=true; film.hidden=false; lys(""); spiller.svar=null; spiller.hopp(0); };
    sjekk.onclick=async()=>{ if(ferdig){ lys(""); oppgave(id,nr+1); return; }
      const r=brett.sjekk();
      if(r==="riktig"){ ferdig=true; brett.laas(); o.querySelector(".hjelp").textContent=""; sjekk.textContent="Ny oppgave"; sjekk.focus({preventScroll:true}); o.querySelector("#hor").hidden=true; const lett=feil<2; lys(lett||!t.lettere.length?"neste":"lettere");
        await melding(kB&&brett.byttet&&brett.byttet()?kB:kR); if(her()&&lett) MK.si(t.neste?"slutt-bra":"slutt-sti"); }
      else { feil++; if(feil===2) lys("lettere"); const k=`${id}-f-${r}`; await melding(M[k]?k:`like-grupper-f-${r}`); if(feil===2&&!ferdig&&her()) MK.si(t.lettere.length?"slutt-vanskelig":"slutt-forst"); } };
    o.querySelector("h2").focus({preventScroll:true}); MK.si(kO); }

  /* ----- navigasjon ----- */
  side.addEventListener("click",e=>{ const k=e.target.closest("[data-si]"); if(k) MK.si(k.dataset.si); });
  document.addEventListener("keydown",e=>{ if(!spiller||document.getElementById("film")?.hidden!==false||e.target.closest("button,input,a")) return;
    if(e.key===" "){ e.preventDefault(); document.getElementById("spill").click(); } if(e.key==="ArrowRight") spiller.hopp(spiller.S+1); if(e.key==="ArrowLeft") spiller.hopp(spiller.S-1); });
  const vk=document.getElementById("voksen");
  vk.onclick=()=>{ voksen=!voksen; minne.skriv("voksen",voksen); vk.setAttribute("aria-pressed",voksen); const id=location.hash.slice(1), b=document.getElementById("voksenboks"); if(b) b.innerHTML=voksen?voksenboks(id):""; else forside(); };
  function vis(){ if(spiller){ spiller.slutt(); spiller=null; } MK.stopp(); const id=decodeURIComponent(location.hash.slice(1)); if(T[id]) klippside(id); else forside(); scrollTo(0,0); }
  vk.setAttribute("aria-pressed",voksen); addEventListener("hashchange",vis); vis();
  window.MK.finn=finn; window.MK.spillerNaa=()=>spiller;
})();
