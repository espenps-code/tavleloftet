/* Video: Bytte rekkefølge. En sjokolade snus: 3 · 4 og 4 · 3 blir like mye. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,sjokolade,pose,tippLapp}=MK.T;
  MK.videoer["bytte"]={
    beskrivelse:"En sjokolade med tre rader og fire biter i hver rad snus, slik at den får fire rader med tre biter. Det er fortsatt tolv biter.",
    scener:[{klipp:"bytte-1"},{klipp:"bytte-2",stopp:"tipp",hale:.2},{klipp:"bytte-3",hale:1},{klipp:"bytte-4",hale:1},{klipp:"bytte-5",hale:1},{klipp:"bytte-6",hale:1.2},{klipp:"bytte-7",hale:1.2},{klipp:"bytte-8",hale:.5}],
    tipp:{sporsmal:"Hvor mange biter?",valg:[7,12,16]},
    bygg(svg){
      const P=72, sj=sjokolade(svg,3,4,P), rad=[0,1,2].map(i=>lag(sj.g,"rect",{x:-2*P-4,y:(i-1.5)*P-1,width:4*P+8,height:P+2,rx:14,fill:"none",stroke:F.GRONN,"stroke-width":8})), kol=[0,1,2,3].map(i=>lag(sj.g,"rect",{x:(i-2)*P-1,y:-1.5*P-4,width:P+2,height:3*P+8,rx:14,fill:"none",stroke:F.GRONN,"stroke-width":8}));
      const l3=tekst(svg,"3 rader",190,262,42,F.GRONN), l4=tekst(svg,"4 i hver rad",480,110,42,F.ORANSJE), spm=tekst(svg,"?",790,300,110,F.GRONN);
      const g=F.GRONN,o=F.ORANSJE, U1=stykke(svg,[["3",g],[" · "],["4",o]],[[" = 12"]],60), U2=stykke(svg,[["4",g],[" · "],["3",o]],[[" = 12"]],60);
      const lagPoser=(xs,b,n,pl)=>xs.map(x=>{ const p=pose(svg,b,170); pl.forEach(([a,c])=>lag(p,"circle",{cx:a,cy:c+8,r:15,fill:o})); return {g:p,x}; });
      const V=lagPoser([95,225,355],112,4,[[-22,-22],[22,-22],[-22,22],[22,22]]), H=lagPoser([565,675,785,895],96,3,[[-18,-22],[18,-22],[0,16]]);
      const U3=stykke(svg,[["3",g],[" · "],["4",o]],[[" = "],["12"]],64), U4=stykke(svg,[["4",g],[" · "],["3",o]],[[" = "],["12"]],64);
      const pr=gr(svg), pp=Array.from({length:18},(_,i)=>lag(pr,"circle",{cx:(i%2-.5)*40,cy:(Math.floor(i/2)-4)*40,r:16,fill:o}));
      const U5=stykke(svg,[["9",g],[" · "],["2",o]],[],72), U6=stykke(svg,[["2",g],[" · "],["9",o]],[],72), U7=stykke(svg,[["9",o],[" + "],["9",o]],[[" = 18"]],84);
      const lik=stykke(svg,[["3",g],[" · "],["4",o],[" = "],["4",g],[" · "],["3",o]],[],72), tipp=tippLapp(svg);
      const S={ sj:spor(1,[5,0,.5,0],[7,.2,.5,1]), rot:spor(0,[3,m("snu",-.2),1.1,90]), l3:spor(0,[0,m("rader",-.2),.4,1],[2,0,.3,0]), l4:spor(0,[0,m("biter",-.2),.4,1],[2,0,.3,0]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]),
        U1:spor(0,[2,m("a",-.1),.4,1],[5,0,.3,0]), h1:spor(0,[2,m("tolv",-.1),.4,1]), U2:spor(0,[3,m("b",-.1),.4,1],[5,0,.3,0]), h2:spor(0,[4,m("tolv",-.1),.4,1]),
        V:spor(0,[5,m("venstre",-.3),.5,1],[6,0,.3,0]), H:spor(0,[5,m("hoyre",-.3),.5,1],[6,0,.3,0]), h34:spor(0,[5,m("likt",-.1),.4,1]),
        pr:spor(0,[6,m("ni",-.5),.5,1],[7,0,.3,0]), prr:spor(0,[6,m("to",-.8),.9,90]), U5:spor(0,[6,m("ni",-.1),.4,1],[7,0,.3,0]), U6:spor(0,[6,m("to",-.1),.4,1],[7,0,.3,0]), U7:spor(0,[6,m("pluss",-.1),.4,1],[7,0,.3,0]), h7:spor(0,[6,m("atten",-.1),.4,1]), lik:spor(0,[7,m("husk",-.2),.5,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), r=v(S.rot);
        op(sj.g,v(S.sj)*(s?1:klem((t+.1)/.4))); sett(sj.g,480,s===7?215:252,1,r+(s===1?Math.sin(t*3)*5:0));
        sj.biter.forEach(b=>{ let q=0; if(s===0&&b.r===0) q=puls(t,k.biter-.1+b.c*.2,.5); if(s===4) q=puls(t,.2+(b.c*3+b.r)*.16,.4)*.7; b.indre.setAttribute("fill",MK.T.blend("#8A5631","#E08A3C",klem(q))); sett(b.g,b.x,b.y,1+q*.06); });
        rad.forEach((e,i)=>op(e,s===0?puls(t,k.rader-.1+i*.3,.9)*1.4:s===2?puls(t,k.a-.1+i*.2,1)*1.4:0)); kol.forEach((e,i)=>op(e,s===3?puls(t,k.rader-.1+i*.28,1)*1.4:0));
        op(l3,v(S.l3)); op(l4,v(S.l4)); op(spm,v(S.spm)); U1.vis(168,272,v(S.U1),v(S.h1)); U2.vis(792,272,v(S.U2),v(S.h2)); if(s===4){ U1.pulsHale(puls(t,k.tolv,.8)); U2.pulsHale(puls(t,k.tolv,.8)); }
        V.forEach((p,i)=>{ op(p.g,v(S.V)); sett(p.g,p.x,190,1+(s===5?puls(t,k.venstre-.1+i*.2,.6)*.08:0)); }); H.forEach((p,i)=>{ op(p.g,v(S.H)); sett(p.g,p.x,190,1+(s===5?puls(t,k.hoyre-.1+i*.18,.6)*.08:0)); });
        U3.vis(225,390,v(S.V),v(S.h34)); U4.vis(730,390,v(S.H),v(S.h34));
        op(pr,v(S.pr)); sett(pr,480,215,1,v(S.prr)); const venst=v(S.U6); U5.vis(210,240,v(S.U5)*(1-venst*.7)); U6.vis(790,240,venst); U7.vis(480,470,v(S.U7),v(S.h7)); lik.vis(480,480,v(S.lik));
        tipp(svar,s>1&&s<4); }; },
    oppgave:{ type:"snu", liste:[[2,6],[3,5],[4,6]], tittel:()=>"Snu sjokoladen", klipp:([a,b])=>["o",`r-${a}-${b}`] }
  };
})();
