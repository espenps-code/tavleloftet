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
  function tallinje(f,{x0,enhet,fra,til,merk=()=>true,hopp,y=0,hoyde=100,etikett="",farge=F.ORANSJE}){ const g=gr(f), X=n=>x0+(n-fra)*enhet;
    lag(g,"line",{x1:X(fra)-34,x2:X(til)+34,y1:y,y2:y,stroke:F.DEMPET,"stroke-width":5,"stroke-linecap":"round"}); const tall={};
    for(let n=fra;n<=til;n++){ const st=merk(n); lag(g,"line",{x1:X(n),x2:X(n),y1:y-(st?13:7),y2:y+(st?13:7),stroke:F.DEMPET,"stroke-width":st?5:3,"stroke-linecap":"round"}); if(st) tall[n]=tekst(g,n,X(n),y+56,34,F.DEMPET); }
    const buer=hopp.map(([a,b,fl=farge])=>{ const h=Math.min(hoyde,hoyde*.4+Math.abs(b-a)*enhet*.45), e=lag(g,"path",{d:`M${X(a)} ${y-8}Q${(X(a)+X(b))/2} ${y-8-2*h} ${X(b)} ${y-8}`,fill:"none",stroke:fl,"stroke-width":8,"stroke-linecap":"round",pathLength:1,"stroke-dasharray":"1 1"});
      return {e,a,b,h,fl,lapp:tekst(g,etikett,(X(a)+X(b))/2,y-h-26,38,fl)}; });
    const ball=lag(g,"circle",{r:15,fill:farge,stroke:"#fff","stroke-width":4});
    return {g,buer,tall, sett(p,lapp=0,pu=0){ let bx=X(hopp[0][0]),by=y-8;
      buer.forEach((o,i)=>{ const q=klem(p-i); op(o.e,q>0?1:0); o.e.setAttribute("stroke-dashoffset",1-q); o.e.setAttribute("stroke-width",8+pu*5); op(o.lapp,q>=1?lapp:0); if(q>0){ bx=lerp(X(o.a),X(o.b),q); by=y-8-4*o.h*q*(1-q); } });
      const naadd=new Set([p>0||lapp?hopp[0][0]:null,...hopp.filter((_,i)=>p>=i+.95).map(h=>h[1])]);
      for(const n in tall){ const pa=naadd.has(+n); tall[n].setAttribute("fill",pa?F.BLEKK:F.DEMPET); tall[n].setAttribute("font-size",pa?46:34); }
      ball.setAttribute("cx",bx); ball.setAttribute("cy",by-12); } }; }
  /* lappen «Du tippet 7» */
  function tippLapp(svg){ const g=gr(svg,{opacity:0}); lag(g,"rect",{x:762,y:14,width:180,height:44,rx:22,fill:F.MINT}); const t=lag(g,"text",{x:852,y:44,"font-size":24,"font-weight":700,"text-anchor":"middle",fill:F.GRONN,"font-family":"Nunito, sans-serif"},"");
    return (svar,vis,ord="Du tippet")=>{ if(svar!==null) t.textContent=ord+" "+svar; op(g,svar!==null&&vis?1:0); }; }
  /* flytt i bue fra a til b */
  const bue=(a,b,p,h=70)=>[lerp(a[0],b[0],p),lerp(a[1],b[1],p)-Math.sin(Math.PI*klem(p))*h];
  /* rad med plasser midtstilt om cx */
  const plasser=(n,perRad,cx,y0,dx,dy)=>Array.from({length:n},(_,i)=>[cx+((i%perRad)-(perRad-1)/2)*dx,y0+Math.floor(i/perRad)*dy]);
  MK.T={F,lag,gr,m,op,sett,lerp,blend,tekst,stykke,bolleFarge,bolle,tallerken,pose,sjokolade,barn,tallinje,tippLapp,bue,plasser,HUD,HAR};
})();
