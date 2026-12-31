/* Video: Like grupper (3 · 4). Boller på tallerkener → grupper med brikker → regnestykke.
   Fast fargekode: grønt = antall grupper, oransje = hvor mange i hver gruppe. */
(function(){
  const {spor,puls,klem,sprett}=MK;
  const GRONN="#0F6E63", ORANSJE="#B8500F", BLEKK="#1B2B27", DEMPET="#6A7B75", ROD="#B3261E";
  const X=[190,480,770], Y=238, R=112, D=43;
  const ns="http://www.w3.org/2000/svg";
  const lag=(f,navn,a={},tekst)=>{const e=document.createElementNS(ns,navn);for(const k in a)e.setAttribute(k,a[k]);if(tekst!==undefined)e.textContent=tekst;f.appendChild(e);return e;};
  const m=(navn,pluss=0)=>k=>(k[navn]??0)+pluss;
  const blend=(a,b,p)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-p)+parseInt(b.substr(i,2),16)*p).toString(16).padStart(2,"0")).join("");

  MK.videoer["like-grupper"]={
    beskrivelse:"Tre tallerkener med fire boller på hver blir til tre grupper med fire i hver, og til regnestykket tre ganger fire er tolv.",
    scener:[
      {klipp:"like-grupper-1"},
      {klipp:"like-grupper-2",stopp:"tipp",hale:.2},
      {klipp:"like-grupper-3"},{klipp:"like-grupper-4"},{klipp:"like-grupper-5",hale:1.2},
      {klipp:"like-grupper-6",hale:1.4},{klipp:"like-grupper-7",hale:1},{klipp:"like-grupper-8",hale:.4}
    ],
    tipp:{ sporsmal:"Hvor mange boller?", valg:[7,10,12] },

    bygg(svg){
      const defs=lag(svg,"defs"), g1=lag(defs,"radialGradient",{id:"mk-bolle",cx:"38%",cy:"32%",r:"75%"});
      lag(g1,"stop",{offset:"0","stop-color":"#F0BE74"}); lag(g1,"stop",{offset:".7","stop-color":"#D08A3C"}); lag(g1,"stop",{offset:"1","stop-color":"#A9652A"});

      /* tallerkener som blir til grupper */
      const tall=X.map(x=>{ const g=lag(svg,"g"); const skygge=lag(g,"ellipse",{cx:0,cy:10,rx:R,ry:R,fill:"#1B2B27",opacity:.1});
        const flate=lag(g,"circle",{r:R,fill:"#FFFFFF",stroke:"#C9D6D8","stroke-width":3}); const kant=lag(g,"circle",{r:R-20,fill:"none",stroke:"#DCE6E7","stroke-width":3});
        return {g,skygge,flate,kant,x}; });
      const boller=[]; X.forEach((x,i)=>{ for(let j=0;j<4;j++){ const g=lag(svg,"g"); const bolle=lag(g,"g");
        lag(bolle,"ellipse",{cx:2,cy:6,rx:34,ry:33,fill:"#1B2B27",opacity:.13}); lag(bolle,"circle",{r:34,fill:"url(#mk-bolle)"});
        [[-11,-9],[9,-13],[2,5],[-15,11],[15,9]].forEach(([a,b],k)=>lag(bolle,"ellipse",{cx:a+(j%2)*2,cy:b,rx:3.6,ry:2.8,fill:"#5B3418",transform:`rotate(${k*37} ${a} ${b})`}));
        lag(bolle,"ellipse",{cx:-12,cy:-19,rx:9,ry:4.5,fill:"#fff",opacity:.4,transform:"rotate(-28 -12 -19)"});
        const brikke=lag(g,"circle",{r:30,fill:ORANSJE});
        boller.push({g,bolle,brikke,i,j,x:x+(j%2?D:-D),y:Y+(j>1?D:-D)}); } });

      svg.appendChild(boller[1].g); /* den som flyttes i scene 6, ligger øverst */

      const tekst=(t,x,y,fs,farge,a={})=>lag(svg,"text",{x,y,"font-size":fs,"font-weight":700,"text-anchor":"middle",fill:farge,"font-family":"Fredoka, Nunito, sans-serif",opacity:0,...a},t);
      const sporsmal=tekst("?",480,470,96,GRONN);
      const lapp3=tekst("3 grupper",290,70,42,GRONN), lapp4=tekst("4 i hver gruppe",570,70,42,ORANSJE);
      const antall=X.map(x=>tekst("4",x,400,40,ORANSJE)), sum=[4,8,12].map((n,i)=>tekst(n,X[i],405,48,BLEKK));
      /* regnestykket: 3 · 4 = 12 */
      const st=lag(svg,"g",{opacity:0}); const st_=(t,x,f)=>lag(st,"text",{x,y:0,"font-size":84,"font-weight":700,"text-anchor":"middle",fill:f,"font-family":"Fredoka, Nunito, sans-serif"},t);
      const tre=st_("3",-62,GRONN); st_("·",0,BLEKK); const fire=st_("4",62,ORANSJE);
      const lik=lag(st,"g",{opacity:0}); [["=",134],["12",226]].forEach(([t,x])=>lag(lik,"text",{x,y:0,"font-size":84,"font-weight":700,"text-anchor":"middle",fill:BLEKK,"font-family":"Fredoka, Nunito, sans-serif"},t));
      const stryk=lag(st,"line",{x1:-100,x2:100,y1:-28,y2:-28,stroke:ROD,"stroke-width":9,"stroke-linecap":"round","stroke-dasharray":200,"stroke-dashoffset":200});
      /* tankefeilen */
      const feil=lag(svg,"g",{opacity:0,transform:"translate(480 494)"}); lag(feil,"text",{"font-size":76,"font-weight":700,"text-anchor":"middle",fill:DEMPET,"font-family":"Fredoka, Nunito, sans-serif"},"3 + 4 = 7");
      const feilStrek=lag(feil,"line",{x1:-190,x2:190,y1:-26,y2:-26,stroke:ROD,"stroke-width":9,"stroke-linecap":"round","stroke-dasharray":380,"stroke-dashoffset":380});
      const tipp=lag(svg,"g",{opacity:0}); lag(tipp,"rect",{x:762,y:14,width:180,height:44,rx:22,fill:"#E3F4F1"}); const tippT=lag(tipp,"text",{x:852,y:44,"font-size":24,"font-weight":700,"text-anchor":"middle",fill:GRONN,"font-family":"Nunito, sans-serif"},"");

      /* sporene: [scene, tidspunkt, varighet, verdi] */
      const S={
        modell:spor(0,[2,m("gruppe",-.3),.9,1]), brikke:spor(0,[2,m("fire",-.7),.9,1]),
        lapp3:spor(0,[2,m("tre",-.1),.4,1],[3,m("stykke",.9),.5,0]), lapp4:spor(0,[2,m("fire",-.1),.4,1],[3,m("stykke",.9),.5,0]),
        spm:spor(0,[1,.1,.4,1],[2,0,.4,0]),
        st:spor(0,[3,m("stykke"),.5,1],[6,m("sju",-.2),.4,0],[6,m("antall",-.7),.5,1]),
        lik:spor(0,[4,m("svar",-.1),.4,1],[5,m("passer",-.6),.3,0],[7,m("husk"),.4,1]),
        stX:spor(480,[4,m("svar",-.5),.6,400],[5,m("passer",-.6),.4,480],[7,m("husk",-.3),.5,400]),
        sum:[0,1,2].map(i=>spor(0,[4,m(["t4","t8","t12"][i],-.1),.3,1],[5,m("flytt",-.9),.4,0])),
        antall:spor(0,[5,m("flytt",-.5),.4,1],[6,0,.4,0]),
        flytt:spor(0,[5,m("flytt",.2),1.3,1],[5,m("tilbake",.1),1,0]),
        stryk:spor(200,[5,m("passer",.3),.5,0],[5,m("tilbake",.3),.3,200]),
        feil:spor(0,[6,m("sju",-.2),.4,1],[6,m("antall",-1),.3,0]), feilStrek:spor(380,[6,m("ikke",-1.2),.6,0]),
        demp:spor(1,[6,m("ikke",-.1),.5,.16],[7,0,.5,1])
      };
      const op=(e,v)=>{e.setAttribute("opacity",klem(v));e.style.display=v<=.001?"none":"";};
      const midt=(x,y,k)=>`translate(${x} ${y}) scale(${k})`;

      return (s,t,k,svar)=>{
        const v=f=>f(s,t,k), mo=v(S.modell), br=v(S.brikke), fl=v(S.flytt);
        tall.forEach((o,i)=>{ const p=s>0?1:sprett(klem((t-k.tallerkener-i*.28)/.55)), inn=s>0?1:klem((t-k.tallerkener-i*.28)/.25);
          let b=0; if(s===2) b=puls(t,k.gruppe+.1+i*.22,.6)+puls(t,k.tre+i*.16,.5); if(s===3) b=puls(t,k.forste+.9+i*.4,.6); if(s===6) b=puls(t,k.antall+i*.12,.8);
          o.g.setAttribute("transform",midt(o.x,Y+(1-p)*60,1+b*.07)); op(o.g,inn);
          o.flate.setAttribute("fill",blend("#FFFFFF","#E3F4F1",mo)); o.flate.setAttribute("stroke",blend("#C9D6D8",GRONN,mo)); o.flate.setAttribute("stroke-width",3+mo*4+b*3);
          op(o.kant,1-mo); op(o.skygge,.1*(1-mo)); });
        boller.forEach((o,n)=>{ const start=(k.boller??0)-.5+o.j*.13+o.i*.16, p=s>0?1:sprett(klem((t-start)/.4));
          let x=o.x,y=o.y,b=0; if(o.i===0&&o.j===1&&fl>0){ const mx=X[2], my=Y; x=o.x+(mx-o.x)*fl; y=o.y+(my-o.y)*fl-Math.sin(Math.PI*fl)*120; }
          if(s===2) b=puls(t,k.fire+o.j*.14,.45); if(s===3) b=puls(t,k.andre+1+o.j*.3,.5); if(s===4) b=puls(t,[k.t4,k.t8,k.t12][o.i],.6);
          o.g.setAttribute("transform",midt(x,y,Math.max(0,p)*(1+b*.2))); op(o.g,(s===0&&t<start?0:1)*v(S.demp)); op(o.bolle,1-br); op(o.brikke,br); });
        op(sporsmal,v(S.spm)); op(lapp3,v(S.lapp3)); op(lapp4,v(S.lapp4));
        const a=v(S.antall); antall.forEach((e,i)=>{ e.textContent=[fl>.6?3:4,4,fl>.6?5:4][i]; op(e,a); e.setAttribute("fill",fl>.6&&i!==1?ROD:ORANSJE); });
        sum.forEach((e,i)=>op(e,v(S.sum[i])));
        op(st,v(S.st)); st.setAttribute("transform",`translate(${v(S.stX)} 500)`); op(lik,v(S.lik)); stryk.setAttribute("stroke-dashoffset",v(S.stryk));
        const p3=(s===3?puls(t,k.forste,1.1):0)+(s===6?puls(t,k.antall,.9):0), p4=s===3?puls(t,k.andre,1.1):0;
        tre.setAttribute("font-size",84+p3*22); fire.setAttribute("font-size",84+p4*22);
        op(feil,v(S.feil)); feilStrek.setAttribute("stroke-dashoffset",v(S.feilStrek));
        if(svar!==null&&s>1) tippT.textContent="Du tippet "+svar; op(tipp,svar!==null&&s>1&&s<5?1:0);
      };
    },

    /* ----- oppgaven: bygg gangestykket ----- */
    oppgave:{ type:"bygg", liste:[[4,2],[2,5],[5,3]], tittel:([a,b])=>`Lag <span class="a">${a}</span> · <span class="b">${b}</span>`, hjelp:"Legg fram tallerkener. Trykk på en tallerken for å legge på en bolle.", klipp:([a,b])=>[`o-${a}-${b}`,`r-${a}-${b}`,`b-${a}-${b}`] },
    vurder([a,b],t){ const n=t.length;
      if(n===a&&t.every(x=>x===b)) return "riktig";
      if(!n||!t.some(x=>x)) return "grupper";
      if(!t.every(x=>x===t[0])) return "ulik";
      if(n===b&&t[0]===a) return "bytt";
      return n!==a?"grupper":"ihver"; }
  };
})();
