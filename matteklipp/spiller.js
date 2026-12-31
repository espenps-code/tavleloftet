/* Matteklipp – videospilleren.
   En video er en liste med scener. Hver scene har ett lydklipp og kan ha tidsmerker (se tekst/nb.js).
   Tegningen er en ren funksjon av (scene, tid). Derfor virker pause, spoling og hopp mellom scener alltid. */
(function(){
  const lyd = new Audio(); lyd.preload = "auto";
  const klippUrl = id => `lyd/${window.MK_TEKST.sprak}/${id}.mp3`;
  const info = id => (window.MK_LYD && window.MK_LYD[id]) || { v: 5 };

  /* ----- enkelttale: titler, oppgave og tilbakemelding ----- */
  let lydPaa = true, spilling = 0;
  function si(id){ const n = ++spilling; if(!lydPaa || !window.MK_TEKST.klipp[id]) return Promise.resolve();
    aktiv && aktiv.pause();
    return new Promise(ferdig=>{ lyd.onended = lyd.onerror = ()=>{ if(n===spilling) ferdig(); };
      lyd.src = klippUrl(id); lyd.play().catch(()=>ferdig()); }); }
  function stopp(){ spilling++; lyd.onended = lyd.onerror = null; lyd.pause(); }

  /* ----- hjelpere til tegningene ----- */
  const klem = (x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  const myk = x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  const sprett = x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
  /* spor(start, [scene, tidspunkt, varighet, verdi, kurve?], …): verdien blir stående til neste steg */
  function spor(start,...steg){ return (S,t,m)=>{ let v=start;
    for(const [s,naar,d,til,kurve] of steg){ if(s>S) break; if(s<S){ v=til; continue; }
      const t0=typeof naar==="number"?naar:naar(m); if(t<t0) break;
      const p=d?klem((t-t0)/d):1; v=v+(til-v)*(p>=1?1:(kurve||myk)(p)); }
    return v; }; }
  /* en kort bølge 0→1→0 */
  const puls = (t,t0,d=.7)=>t<t0||t>t0+d?0:Math.sin(Math.PI*(t-t0)/d);

  /* ----- spilleren ----- */
  let aktiv = null;
  class Spiller{
    constructor(video,rot,hendelser){
      this.video=video; this.rot=rot; this.h=hendelser||{}; this.S=0; this.t=0; this.gaar=false; this.svar=null;
      rot.innerHTML="";
      this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
      this.svg.setAttribute("viewBox","0 0 960 540"); this.svg.setAttribute("role","img");
      this.svg.setAttribute("aria-label",video.beskrivelse);
      rot.appendChild(this.svg); this.tegning=video.bygg(this.svg); aktiv=this; this.tegn();
    }
    get scene(){ return this.video.scener[this.S]; }
    lengde(i=this.S){ return info(this.video.scener[i].klipp).v + (this.video.scener[i].hale??.7); }
    merker(){ return info(this.scene.klipp).m||{}; }
    tegn(){ this.tegning(this.S,this.t,this.merker(),this.svar); this.h.tid&&this.h.tid(this.S,klem(this.t/this.lengde())); }
    spill(){ if(this.gaar) return; stopp(); aktiv=this; this.gaar=true; this.h.tilstand&&this.h.tilstand(true); this.startLyd(); this.sist=performance.now();
      const loop=n=>{ if(!this.gaar) return;
        const dt=Math.min(.1,(n-this.sist)/1000); this.sist=n;
        const v=info(this.scene.klipp).v;
        if(this.venterLyd){ if(lyd.currentTime>this.fra+.01||performance.now()-this.ventet>2500) this.venterLyd=false; }
        else { this.t+=dt; if(this.lydGaar&&!lyd.paused&&!lyd.ended&&this.t<v){ const avvik=lyd.currentTime-this.t; if(Math.abs(avvik)>.12) this.t=lyd.currentTime; } }
        if(this.t>=this.lengde()){ this.t=this.lengde(); this.tegn(); if(!this.sceneFerdig()) return; }
        else this.tegn();
        requestAnimationFrame(loop); };
      requestAnimationFrame(loop); }
    startLyd(){ this.lydGaar=false; this.venterLyd=false; this.vis(); const v=info(this.scene.klipp).v;
      if(!lydPaa||this.t>=v-.05) { lyd.pause(); return; }
      lyd.onended=null; lyd.onerror=()=>{ this.lydGaar=false; this.venterLyd=false; };
      const url=klippUrl(this.scene.klipp); this.fra=this.t; this.venterLyd=true; this.ventet=performance.now();
      if(!lyd.src.endsWith(url)) lyd.src=url;
      try{ lyd.currentTime=this.t; }catch(e){}
      lyd.play().then(()=>{ this.lydGaar=true; }).catch(e=>{ if(e.name!=="AbortError"){ this.venterLyd=false; } }); }
    /* returnerer false når avspillingen stopper */
    sceneFerdig(){
      if(this.scene.stopp&&this.svar===null){ this.pause(); this.h.stopp&&this.h.stopp(this.scene.stopp); return false; }
      if(this.S===this.video.scener.length-1){ this.pause(); this.h.ferdig&&this.h.ferdig(); return false; }
      this.S++; this.t=0; this.startLyd(); this.tegn(); return true; }
    svarGitt(v){ this.svar=v; this.t=this.lengde(); this.S++; this.t=0; this.spill(); }
    pause(){ if(!this.gaar) return; this.gaar=false; lyd.pause(); this.h.tilstand&&this.h.tilstand(false); }
    hopp(i,spillVidere=true){ const g=this.gaar; this.gaar=false; lyd.pause(); this.S=klem(i,0,this.video.scener.length-1); this.t=0; this.vis(); this.tegn(); if(spillVidere) this.spill(); else if(g) this.h.tilstand&&this.h.tilstand(false); }
    vis(){ this.h.tekst&&this.h.tekst(window.MK_TEKST.klipp[this.scene.klipp].vis); }
    /* stillbilde før start: slutten av første scene */
    plakat(){ this.tegning(0,this.lengde(0),info(this.video.scener[0].klipp).m||{},null); }
    settLyd(){ if(this.gaar){ this.gaar=false; lyd.pause(); this.spill(); } }
    slutt(){ this.gaar=false; stopp(); if(aktiv===this) aktiv=null; }
  }
  /* 3/4 i teksten blir vist som en brøk med strek */
  const brok = (t,n)=>`<span class="br" role="math" aria-label="${t}/${n}"><span>${t}</span><span>${n}</span></span>`;
  const pen = s=>String(s).replace(/(^|[^\d/])(\d{1,2})\/(\d{1,3})(?![\d/])/g,(_,f,t,n)=>f+brok(t,n));
  window.MK = { lyd, Spiller, brok, pen, si, stopp, spor, puls, klem, myk, sprett, info, videoer:{},
    get lydPaa(){ return lydPaa; }, set lydPaa(v){ lydPaa=v; if(aktiv) aktiv.settLyd(); if(!v&&!(aktiv&&aktiv.gaar)) stopp(); } };
})();
