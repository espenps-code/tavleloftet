/* Video: Gange. 4 kurver med 5 epler → 5 + 5 + 5 + 5 → 4 · 5. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,tippLapp}=MK.T;
  MK.videoer["gange"]={
    beskrivelse:"Fire kurver med fem epler i hver. Fem pluss fem pluss fem pluss fem blir til gangestykket fire ganger fem.",
    scener:[{klipp:"gange-1"},{klipp:"gange-2",stopp:"tipp",hale:.2},{klipp:"gange-3",hale:1},{klipp:"gange-4",hale:1},{klipp:"gange-5",hale:1},{klipp:"gange-6",hale:1},{klipp:"gange-7",hale:1},{klipp:"gange-8",hale:.5}],
    tipp:{sporsmal:"Hvor mange epler?",valg:[9,15,20]},
    bygg(svg){
      const EPLE=[[-28,-64],[28,-64],[-54,-24],[0,-24],[54,-24]];
      const kurver=Array.from({length:10},(_,i)=>{ const g=gr(svg), epler=EPLE.map(([x,y],j)=>{ const e=gr(g); lag(e,"circle",{r:27,fill:"#C8372D"}); lag(e,"ellipse",{cx:-9,cy:-10,rx:7,ry:5,fill:"#fff",opacity:.45}); lag(e,"path",{d:"M0 -24q2 -9 8 -12",fill:"none",stroke:"#5B3418","stroke-width":4,"stroke-linecap":"round"}); lag(e,"path",{d:"M4 -30q12 -9 18 1q-11 7 -18 -1z",fill:"#5B8C5A"}); return {g:e,x,y,j}; });
        const k=gr(g); lag(k,"path",{d:"M-84 4H84L66 72Q64 80 54 80H-54Q-64 80 -66 72Z",fill:"#C99A5B"}); lag(k,"path",{d:"M-78 28H78M-72 52H72",stroke:"#A97B40","stroke-width":5}); lag(k,"path",{d:"M-44 8L-36 78M0 8V78M44 8L36 78",stroke:"#A97B40","stroke-width":4}); lag(k,"rect",{x:-90,y:-4,width:180,height:16,rx:8,fill:"#B5854A"});
        return {g,epler,i,x4:150+180*Math.min(i,3)+(i>3?90*(i-3):0),x10:75+90*i}; });
      const femmere=kurver.map(()=>tekst(svg,"5",0,0,80,F.ORANSJE)), plusser=kurver.slice(1).map(()=>tekst(svg,"+",0,0,80,F.BLEKK));
      const sum=tekst(svg,"= 20",838,352,72,F.BLEKK), spm=tekst(svg,"?",480,430,110,F.GRONN);
      const ant=tekst(svg,"4 femmere",420,440,46,F.GRONN), G=stykke(svg,[["4",F.GRONN],[" · "],["5",F.ORANSJE]],[[" = "],["20"]],92);
      const teller=[1,2,3,4].map((n,i)=>{ const g=gr(svg); lag(g,"circle",{r:25,fill:F.GRONN}); lag(g,"text",{y:11,"font-size":32,"font-weight":700,"text-anchor":"middle",fill:"#fff","font-family":"Fredoka, sans-serif"},n); sett(g,150+180*i,40); return g; });
      const tipp=tippLapp(svg);
      const S={ ned:spor(75,[1,0,.6,0]), skyv:spor(60,[2,m("p1",-.7),.5,0]), ti:spor(0,[3,m("ti",-.4),.8,1],[4,0,.7,0]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]),
        sum:spor(0,[2,m("sum",-.1),.3,1],[3,m("ti",-.6),.3,0],[5,m("samme",-.3),.4,1]),
        ant:spor(0,[4,m("fire",-.1),.4,1],[4,m("stykke",-.3),.3,0]), G:spor(0,[4,m("stykke",-.1),.4,1],[6,m("feil",-.4),.3,0],[6,m("n4",.6),.4,1]), hale:spor(0,[5,m("svar",-.1),.4,1]),
        mangler:spor(0,[6,m("feil",-.2),.5,1],[6,m("n4",-.1),.4,0]), demp:spor(1,[7,m("husk",-.3),.6,.3]), stor:spor(1,[7,m("husk",-.2),.6,1.2]), tel:spor(0,[6,0,0,1],[7,0,.3,0]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), ti=v(S.ti), sk=v(S.skyv), mg=v(S.mangler), d=v(S.demp);
        kurver.forEach((o,i)=>{ const st=(k.kurver??0)-.3+i*.18, p=s?1:sprett(klem((t-st)/.5)), x=lerp(o.x4,o.x10,ti)+sk*(1-ti); let b=0;
          if(s===4) b=puls(t,k.fire+i*.16,.6); if(s===2&&i<4) b=puls(t,k["p"+(i+1)]-.1,.6); if(s===6&&i<4) b=puls(t,k["n"+(i+1)]-.1,.6);
          sett(o.g,x,lerp(165,200,ti)+(1-p)*50+v(S.ned),lerp(.93,.48,ti)*(1+b*.07)); op(o.g,(i<4?(s||t>st?1:0):ti)*(i===3?1-mg*.85:1)*d);
          o.epler.forEach(e=>{ const es=(k.epler??0)-.4+e.j*.12+i*.1, q=s?1:sprett(klem((t-es)/.4)); op(e.g,s||t>es?1:0); sett(e.g,e.x,e.y-(1-q)*50); });
          const p5=s<2?0:s===2?(i<4?klem((t-k["p"+(i+1)]+.12)/.25):0):1, fs=lerp(80,44,ti); femmere[i].setAttribute("font-size",fs*(1+b*.2)); femmere[i].setAttribute("x",x); femmere[i].setAttribute("y",lerp(352,330,ti)); op(femmere[i],(i<4?p5:ti)*(i===3?1-mg*.85:1)*d);
          if(i){ const e=plusser[i-1]; e.setAttribute("x",x-lerp(90,45,ti)); e.setAttribute("y",lerp(350,329,ti)); e.setAttribute("font-size",lerp(64,38,ti)); op(e,(i<4?p5:ti)*(i===3?1-mg*.85:1)*d); } });
        op(spm,v(S.spm)); op(sum,v(S.sum)*d); sum.textContent=mg>.5?"= 15":"= 20"; sum.setAttribute("fill",mg>.5?F.ROD:F.BLEKK);
        op(ant,v(S.ant)); G.vis(lerp(420,480,klem((v(S.stor)-1)*5)),lerp(480,470,klem((v(S.stor)-1)*5)),v(S.G),v(S.hale),v(S.stor)); if(s===5){ G.pulsHale(puls(t,k.svar,.8)); sum.setAttribute("font-size",72*(1+.2*puls(t,k.svar,.8))); }
        teller.forEach((e,i)=>op(e,s===6?klem((t-k["n"+(i+1)]+.1)/.2):s===7?v(S.tel):0));
        tipp(svar,s>1&&s<4); }; },
    oppgave:{ type:"skriv", liste:[[5,3],[3,6],[6,2]], tittel:()=>"Fra pluss til gange", klipp:([a,b])=>["o",`r-${a}-${b}`,`b-${a}-${b}`] },
    skriv:([a,b])=>({ bilde:`<div class="plusstykke">${Array.from({length:a},()=>`<span><b>${b}</b><small>${"<i></i>".repeat(b)}</small></span>`).join("<em>+</em>")}</div>`,
      linjer:[["a","·","b","=","s"]], fasit:{a,b,s:a*b}, farger:{a:"a",b:"b"}, par:[["a","b"]], feil:g=>g.some(x=>x!=="s")?"stykke":"svar", gjelder:{stykke:["a","b"],svar:["s"]} })
  };
})();
