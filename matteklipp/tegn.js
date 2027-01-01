/* Matteklipp – felles tegneverktøy for videoene.
   Fast fargekode: grønt = antall grupper, oransje = hvor mange i hver, fiolett = rest, rødt = tankefeil. */
(function(){
  const {klem,puls}=MK, ns="http://www.w3.org/2000/svg";
  const F={GRONN:"#0F6E63",ORANSJE:"#B8500F",BLEKK:"#1B2B27",DEMPET:"#6A7B75",ROD:"#B3261E",MINT:"#E3F4F1",FIOL:"#6B3FA0"};
  const lag=(f,navn,a={},t)=>{const e=document.createElementNS(ns,navn);for(const k in a)e.setAttribute(k,a[k]);if(t!==undefined)e.textContent=t;f.appendChild(e);return e;};
  const gr=(f,a={})=>lag(f,"g",a);
  /* tidspunkt fra lydmerke: m("navn", pluss) */
  const m=(navn,pluss=0)=>k=>(k[navn]??0)+pluss;
  const op=(e,v)=>{e.setAttribute("opacity",klem(v));e.style.display=v<=.001?"none":"";};
  const sett=(e,x,y,k=1,r=0)=>e.setAttribute("transform",`translate(${x} ${y})${r?` rotate(${r})`:""}${k!==1?` scale(${Math.max(0,k)})`:""}`);
  const lerp=(a,b,p)=>a+(b-a)*p;
  const blend=(a,b,p)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-p)+parseInt(b.substr(i,2),16)*p).toString(16).padStart(2,"0")).join("");
  const FONT="Fredoka, Nunito, sans-serif";
  const tekst=(f,t,x,y,fs,farge=F.BLEKK,a={})=>lag(f,"text",{x,y,"font-size":fs,"font-weight":700,"text-anchor":"middle",fill:farge,"font-family":FONT,...a},t);

  /* regnestykke: deler [[tekst, farge]], og en hale som «= 12» som kan komme etterpå. Holder seg midtstilt. */
  function stykke(f,deler,hale=[],fs=72){
    const g=gr(f), t=lag(g,"text",{"font-size":fs,"font-weight":700,"text-anchor":"middle","font-family":FONT}), ny=([s,farge])=>lag(t,"tspan",{fill:farge||F.BLEKK},s.replace(/ /g,"\u00a0"));
    const d=deler.map(ny), h=hale.map(ny), strek=lag(g,"line",{stroke:F.ROD,"stroke-width":9,"stroke-linecap":"round",style:"display:none"});
    const u={g,d,h,
      vis(x,y,o,hp=1,k=1){ op(g,o); if(o<=.001) return; h.forEach(e=>e.setAttribute("fill-opacity",klem(hp)));
        const w=h.length&&hp<1?h.reduce((s,e)=>s+e.getComputedTextLength(),0):0; sett(g,x+w*(1-klem(hp))/2*k,y,k); },
      puls(i,p){ d[i].setAttribute("font-size",fs*(1+.24*p)); }, pulsHale(p){ h.forEach(e=>e.setAttribute("font-size",fs*(1+.2*p))); },
      stryk(p){ op(strek,p>0?1:0); if(p<=0) return; const w=t.getComputedTextLength()/2+14; strek.setAttribute("x1",-w); strek.setAttribute("x2",-w+2*w*p); strek.setAttribute("y1",-fs*.34); strek.setAttribute("y2",-fs*.34); } };
    return u; }

  /* en bolle, tegnet med radius 34 og skalert */
  function bolleFarge(svg){ const g=lag(lag(svg,"defs"),"radialGradient",{id:"mk-bolle",cx:"38%",cy:"32%",r:"75%"}); lag(g,"stop",{offset:"0","stop-color":"#F0BE74"}); lag(g,"stop",{offset:".7","stop-color":"#D08A3C"}); lag(g,"stop",{offset:"1","stop-color":"#A9652A"}); }
  function bolle(f){ const g=gr(f); lag(g,"ellipse",{cx:2,cy:6,rx:34,ry:33,fill:F.BLEKK,opacity:.13}); lag(g,"circle",{r:34,fill:"url(#mk-bolle)"});
    [[-11,-9],[9,-13],[2,5],[-15,11],[15,9]].forEach(([a,b],k)=>lag(g,"ellipse",{cx:a,cy:b,rx:3.6,ry:2.8,fill:"#5B3418",transform:`rotate(${k*37} ${a} ${b})`}));
    lag(g,"ellipse",{cx:-12,cy:-19,rx:9,ry:4.5,fill:"#fff",opacity:.4,transform:"rotate(-28 -12 -19)"}); return g; }
  function tallerken(f,r){ const g=gr(f); lag(g,"circle",{cy:8,r,fill:F.BLEKK,opacity:.1}); lag(g,"circle",{r,fill:"#fff",stroke:"#C9D6D8","stroke-width":3}); lag(g,"circle",{r:r*.82,fill:"none",stroke:"#DCE6E7","stroke-width":3}); return g; }
  function pose(f,b,h){ const g=gr(f), x=-b/2, y=-h/2;
    const kropp=lag(g,"path",{d:`M${x+10} ${y+22}H${-x-10}L${-x} ${-y-20}Q${-x} ${-y} ${-x-20} ${-y}H${x+20}Q${x} ${-y} ${x} ${-y-20}Z`,fill:F.MINT,stroke:F.GRONN,"stroke-width":5,"stroke-linejoin":"round"});
    const topp=lag(g,"path",{d:`M${x+10} ${y+22}${Array.from({length:8},(_,i)=>`l${(b-20)/16} -14l${(b-20)/16} 14`).join("")}`,fill:F.MINT,stroke:F.GRONN,"stroke-width":5,"stroke-linejoin":"round"});
    g.stiplet=p=>{ kropp.setAttribute("stroke-dasharray",p>.5?"12 11":"none"); [kropp,topp].forEach(e=>e.setAttribute("fill-opacity",p>.5?0:1)); topp.setAttribute("stroke-opacity",p>.5?.45:1); }; return g; }
  /* sjokolade med midtpunkt i 0,0 */
  function sjokolade(f,rader,kol,p){ const g=gr(f), biter=[];
    for(let r=0;r<rader;r++) for(let c=0;c<kol;c++){ const b=gr(g), x=(c-(kol-1)/2)*p, y=(r-(rader-1)/2)*p; const ytre=lag(b,"rect",{x:-p/2+1,y:-p/2+1,width:p-2,height:p-2,rx:p*.12,fill:"#6B3F22"}); const indre=lag(b,"rect",{x:-p*.34,y:-p*.34,width:p*.68,height:p*.68,rx:p*.1,fill:"#8A5631"});
      sett(b,x,y); biter.push({g:b,ytre,indre,r,c,x,y}); }
    return {g,biter}; }
  /* barn: hode, hår og munn. humor: 1 = glad, 0 = lei seg */
  const HUD=["#F2C9A1","#C98F62","#8D5A3A"], HAR=["#5B3418","#1F1A17","#2B1D16"], GENSER=["#E3A33B","#4C8FB0","#B65C7A"];
  function barn(f,i){ const g=gr(f); lag(g,"path",{d:"M-62 118Q-62 52 0 52T62 118Z",fill:GENSER[i%3]}); const h=gr(g);
    if(i%3===0) lag(h,"path",{d:"M-52 8Q-58 -58 0 -58T52 8L50 44H-50Z",fill:HAR[0]});
    lag(h,"circle",{r:46,fill:HUD[i%3]}); lag(h,"path",{d:i%3===1?"M-46 -4Q-44 -52 0 -52T46 -4Q30 -26 0 -26T-46 -4Z":i%3===2?"M-45 -10a16 16 0 0 1 8 -26a18 18 0 0 1 26 -14a18 18 0 0 1 24 0a18 18 0 0 1 24 14a16 16 0 0 1 8 26Q24 -26 0 -26T-45 -10Z":"M-46 -2Q-44 -50 0 -50T46 -2Q20 -14 6 -32Q-14 -10 -46 -2Z",fill:HAR[i%3]});
    [-16,16].forEach(x=>lag(h,"circle",{cx:x,cy:2,r:5,fill:"#1B2B27"})); const munn=lag(h,"path",{fill:"none",stroke:"#1B2B27","stroke-width":4,"stroke-linecap":"round"});
    g.humor=p=>munn.setAttribute("d",`M-14 ${lerp(26,18,p)}Q0 ${lerp(14,32,p)} 14 ${lerp(26,18,p)}`); g.humor(1); return g; }
  /* tallinje med hopp */
  function tallinje(f,{x0,enhet,fra,til,merk=()=>true,hopp,y=0,hoyde=100,etikett="",farge=F.ORANSJE,visBall=true}){ const g=gr(f), X=n=>x0+(n-fra)*enhet;
    lag(g,"line",{x1:X(fra)-34,x2:X(til)+34,y1:y,y2:y,stroke:F.DEMPET,"stroke-width":5,"stroke-linecap":"round"}); const tall={};
    for(let n=fra;n<=til;n++){ const st=merk(n); lag(g,"line",{x1:X(n),x2:X(n),y1:y-(st?13:7),y2:y+(st?13:7),stroke:F.DEMPET,"stroke-width":st?5:3,"stroke-linecap":"round"}); if(st) tall[n]=tekst(g,n,X(n),y+56,34,F.DEMPET); }
    const buer=hopp.map(([a,b,fl=farge])=>{ const h=Math.min(hoyde,hoyde*.4+Math.abs(b-a)*enhet*.45), e=lag(g,"path",{d:`M${X(a)} ${y-8}Q${(X(a)+X(b))/2} ${y-8-2*h} ${X(b)} ${y-8}`,fill:"none",stroke:fl,"stroke-width":8,"stroke-linecap":"round",pathLength:1,"stroke-dasharray":"1 1"});
      return {e,a,b,h,fl,lapp:tekst(g,etikett,(X(a)+X(b))/2,y-h-26,38,fl)}; });
    const ball=lag(g,"circle",{r:15,fill:farge,stroke:"#fff","stroke-width":4}); if(!visBall) ball.style.display="none";
    return {g,buer,tall, sett(p,lapp=0,pu=0){ let bx=X(hopp[0][0]),by=y-8;
      buer.forEach((o,i)=>{ const q=klem(p-i); op(o.e,q>0?1:0); o.e.setAttribute("stroke-dashoffset",1-q); o.e.setAttribute("stroke-width",8+pu*5); op(o.lapp,q>=1?lapp:0); if(q>0){ bx=lerp(X(o.a),X(o.b),q); by=y-8-4*o.h*q*(1-q); } });
      const naadd=new Set([p>0||lapp?hopp[0][0]:null,...hopp.filter((_,i)=>p>=i+.95).map(h=>h[1])]);
      for(const n in tall){ const pa=naadd.has(+n); tall[n].setAttribute("fill",pa?F.BLEKK:F.DEMPET); tall[n].setAttribute("font-size",pa?46:34); }
      ball.setAttribute("cx",bx); ball.setAttribute("cy",by-12); } }; }
  /* lappen «Du tippet 7» */
  function tippLapp(svg){ const g=gr(svg,{opacity:0}); const r=lag(g,"rect",{x:762,y:14,width:180,height:44,rx:22,fill:F.MINT}); const t=lag(g,"text",{x:852,y:44,"font-size":24,"font-weight":700,"text-anchor":"middle",fill:F.GRONN,"font-family":"Nunito, sans-serif"},"");
    return (svar,vis,ord="Du tippet")=>{ if(svar!==null){ const s=ord+" "+svar, w=Math.max(180,s.length*12.4+40); t.textContent=s; r.setAttribute("width",w); r.setAttribute("x",942-w); t.setAttribute("x",942-w/2); } op(g,svar!==null&&vis?1:0); }; }
  /* flytt i bue fra a til b */
  const bue=(a,b,p,h=70)=>[lerp(a[0],b[0],p),lerp(a[1],b[1],p)-Math.sin(Math.PI*klem(p))*h];
  /* rad med plasser midtstilt om cx */
  const plasser=(n,perRad,cx,y0,dx,dy)=>Array.from({length:n},(_,i)=>[cx+((i%perRad)-(perRad-1)/2)*dx,y0+Math.floor(i/perRad)*dy]);
  /* brøk med midtstrek i 0,0: teller oransje, nevner grønn */
  function brok(f,t,n,fs=72,ft=F.ORANSJE,fn=F.GRONN){ const g=gr(f), o=tekst(g,t,0,-fs*.2,fs,ft), u=tekst(g,n,0,fs*.92,fs,fn), b=fs*(.34*Math.max(String(t).length,String(n).length)+.2);
    const l=lag(g,"line",{x1:-b,x2:b,y1:0,y2:0,stroke:F.BLEKK,"stroke-width":fs*.085,"stroke-linecap":"round"});
    return {g,o,u,l,b, vis(x,y,v=1,k=1){ op(g,v); sett(g,x,y,k); }, deler(a,s,c){ op(o,a); op(l,s); op(u,c); }, sett(a,c){ o.textContent=a; u.textContent=c; },
      puls(i,p){ const e=i?u:o, q=fs*(1+.26*p); e.setAttribute("font-size",q); e.setAttribute("y",i?fs*.92+fs*.05*p:-fs*.2); } }; }
  /* rekke av tekst og brøker på én linje, midtstilt. deler: "=" eller [teller, nevner] eller {t:"9",f:farge} */
  function rekke(f,deler,fs=72,luft=.3){ const g=gr(f), d=deler.map(x=>{ if(Array.isArray(x)) return {b:brok(g,x[0],x[1],fs,x[2],x[3])}; const e=tekst(g,x.t??x,0,fs*.35,fs,x.f||F.BLEKK); return {e}; });
    const bredde=x=>x.b?x.b.b*2:x.e.getComputedTextLength()||fs*.6*x.e.textContent.length;
    return {g,d, vis(x,y,v,fram=99,k=1){ op(g,v); if(v<=.001) return; const w=d.map(bredde), sum=w.reduce((s,a)=>s+a,0)+(d.length-1)*fs*luft; let p=-sum/2; d.forEach((q,i)=>{ const m=p+w[i]/2; p+=w[i]+fs*luft; if(q.b) q.b.vis(m,0,klem(fram-i)); else { q.e.setAttribute("x",m); op(q.e,klem(fram-i)); } }); sett(g,x,y,k); } }; }
  /* strimmel med midtpunkt i 0,0, delt i n like deler (eller i gitte andeler). sjoko = tegnet som sjokolade */
  function strimmel(f,{b,h,n,andeler,sjoko=false,tom="#F6E7D3",fyll="#E08A3C",kant="#7A4A2A"}){ const g=gr(f), a=andeler||Array(n).fill(1/n), del=[]; let p=-b/2;
    a.forEach((w,i)=>{ const e=gr(g), W=w*b, x=p+W/2; p+=W; const r=lag(e,"rect",{x:-W/2+1.5,y:-h/2,width:W-3,height:h,rx:Math.min(9,h*.12),fill:sjoko?"#6B3F22":tom,stroke:sjoko?"none":kant,"stroke-width":sjoko?0:4});
      const ik=sjoko?lag(e,"rect",{x:-W/2+10,y:-h/2+9,width:Math.max(2,W-20),height:h-18,rx:6,fill:"#8A5631"}):null; sett(e,x,0); del.push({g:e,x,w:W,r,ik}); });
    return {g,del, flytt(i,dx=0,dy=0,k=1){ sett(del[i].g,del[i].x+dx,dy,k); }, fyll(i,v){ const q=del[i]; if(sjoko){ q.ik.setAttribute("fill",blend("#8A5631","#E08A3C",klem(v))); q.r.setAttribute("fill",blend("#6B3F22","#B8500F",klem(v))); } else q.r.setAttribute("fill",blend(tom,fyll,klem(v))); }, svak(i,v){ del[i].g.setAttribute("opacity",v); } }; }
  /* kakestykker (sirkel) med spissen i 0,0 */
  const sektor=(r,i,n,g0=-90)=>{ const v=x=>(g0+360*x/n)*Math.PI/180, a=v(i), b=v(i+1); return `M0 0L${r*Math.cos(a)} ${r*Math.sin(a)}A${r} ${r} 0 ${n<2?1:0} 1 ${r*Math.cos(b)} ${r*Math.sin(b)}Z`; };
  function pizza(f,r,n){ const g=gr(f), del=Array.from({length:n},(_,i)=>{ const e=gr(g), m=(-90+360*(i+.5)/n)*Math.PI/180, p=(d,v=0)=>[d*r*Math.cos(m+v),d*r*Math.sin(m+v)];
      lag(e,"path",{d:sektor(r,i,n),fill:"#C98A45",stroke:"#FFFBF1","stroke-width":5,"stroke-linejoin":"round"}); lag(e,"path",{d:sektor(r*.87,i,n),fill:"#F3C24B"});
      [[.42,.08],[.68,-.2],[.7,.22]].forEach(([d,v])=>{ const [x,y]=p(d,v); lag(e,"circle",{cx:x,cy:y,r:r*.075,fill:"#C5402F"}); }); return {g:e,m,midt:p(.6)}; }); return {g,del}; }
  /* ---------- pluss og minus: egg, kartong med plass til ti, frosk. Tekstbiter, så oppgavene og kortene kan bruke de samme ---------- */
  /* egg med midtpunkt i 0,0, ca. 40 × 52. farge "a" = brunt (oransje tall), "b" = hvitt (grønne tall) */
  const EGG=(farge="a",x=0,y=0,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -27C13 -27 20 -6 20 6C20 18 11 25 0 25S-20 18 -20 6C-20 -6 -13 -27 0 -27Z" fill="${farge==="a"?"#DFA469":"#F4FBF8"}" stroke="${farge==="a"?"#9C6430":F.GRONN}" stroke-width="3"/><ellipse cx="-7" cy="-9" rx="4" ry="7" transform="rotate(18 -7 -9)" fill="#fff" opacity="${farge==="a"?.45:.9}"/></g>`;
  const plassI=(i,p)=>[(i%5-2)*p,(Math.floor(i/5)-.5)*p];
  /* kartong med to rader på fem, midtpunkt i 0,0. egg = "aaaaaaabbb" */
  const KARTONG=(p,egg="",x=0,y=0)=>`<g transform="translate(${x} ${y})"><rect x="${-2.65*p}" y="${-1.15*p}" width="${5.3*p}" height="${2.3*p}" rx="${.26*p}" fill="#A9BBBE" stroke="#5E767A" stroke-width="${Math.max(2.5,p*.05)}"/>${Array.from({length:10},(_,i)=>{ const [a,b]=plassI(i,p); return `<circle cx="${a}" cy="${b}" r="${.41*p}" fill="#7C9498"/>`+(egg[i]?EGG(egg[i],a,b,p/62):""); }).join("")}</g>`;
  const FROSK=(farge="#5B9A4B",mork="#3C6E31")=>`<ellipse cx="-26" cy="-8" rx="17" ry="9" fill="${mork}"/><ellipse cx="26" cy="-8" rx="17" ry="9" fill="${mork}"/><path d="M-32 -20Q-32 -56 0 -56T32 -20Q30 0 0 0T-32 -20Z" fill="${farge}"/><ellipse cy="-14" rx="18" ry="12" fill="#EAF2CF"/><circle cx="-17" cy="-56" r="13" fill="${farge}"/><circle cx="17" cy="-56" r="13" fill="${farge}"/><circle cx="-17" cy="-57" r="8.500" fill="#fff"/><circle cx="17" cy="-57" r="8.500" fill="#fff"/><circle cx="-16" cy="-56" r="4.500" fill="${F.BLEKK}"/><circle cx="16" cy="-56" r="4.500" fill="${F.BLEKK}"/><path d="M-15 -34Q0 -23 15 -34" fill="none" stroke="${F.BLEKK}" stroke-width="3.500" stroke-linecap="round"/>`;
  const av=(f,html)=>{ const g=gr(f); g.innerHTML=html; return g; };
  const egg=(f,farge)=>av(f,EGG(farge)), kartong=(f,p,e)=>av(f,KARTONG(p,e)), frosk=(f,a,b)=>av(f,FROSK(a,b));
  /* tre tall som hører sammen: helheten øverst, delene nederst */
  const trekant=(n,a,x)=>`<svg class="trekant" viewBox="0 0 220 170" role="img" aria-label="${n}, ${a} og ${x} hører sammen"><path d="M110 40L44 132H176Z" fill="none" stroke="#6A7B75" stroke-width="4"/>${[[110,40,n,F.BLEKK],[44,132,a,F.GRONN],[176,132,x,F.ORANSJE]].map(([cx,cy,t,f])=>`<circle cx="${cx}" cy="${cy}" r="33" fill="#fff" stroke="${f}" stroke-width="4"/><text x="${cx}" y="${cy+11}" text-anchor="middle" font-size="32" font-weight="700" font-family="Fredoka, sans-serif" fill="${f}">${t}</text>`).join("")}</svg>`;
  /* tid i korte trekk. i(a,b): synlig fra scene a til og med b. e(n,merke): 0→1 fra merket i scene n, og 1 i scenene etter */
  const tid=(s,t,k)=>({ i:(a,b=a)=>s<a||s>b+1?0:s===b+1?1-klem(t/.35):s===a?klem((t-.05)/.4):1,
    e:(n,merke,pluss=-.1,d=.4)=>s>n?1:s<n?0:klem((t-(typeof merke==="number"?merke:k[merke])-pluss)/d), p:(n,merke,pluss=-.1,d=.8)=>s===n?puls(t,k[merke]+pluss,d):0 });
  MK.T={EGG,KARTONG,FROSK,egg,kartong,frosk,plassI,trekant,tid,brok,rekke,strimmel,sektor,pizza,F,lag,gr,m,op,sett,lerp,blend,tekst,stykke,bolleFarge,bolle,tallerken,pose,sjokolade,barn,tallinje,tippLapp,bue,plasser,HUD,HAR};
})();
