/* Video: Dele opp gangestykker. 7 · 6 brekkes i 5 · 6 og 2 · 6. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,blend,tekst,stykke,sjokolade,tippLapp}=MK.T;
  MK.videoer["dele-opp"]={
    beskrivelse:"En sjokolade med sju rader og seks biter i hver rad brekkes etter fem rader. Fem ganger seks er tretti, to ganger seks er tolv, og til sammen blir det førtito.",
    scener:[{klipp:"dele-opp-1"},{klipp:"dele-opp-2",stopp:"tipp",hale:.2},{klipp:"dele-opp-3",hale:1},{klipp:"dele-opp-4",hale:1},{klipp:"dele-opp-5",hale:1.2},{klipp:"dele-opp-6",hale:1.2},{klipp:"dele-opp-7",hale:1},{klipp:"dele-opp-8",hale:.5}],
    tipp:{sporsmal:"Hvor vil du brekke?",ord:"Du valgte",valg:[{v:3,t:"Etter 3 rader"},{v:5,t:"Etter 5 rader"},{v:6,t:"Etter 6 rader"}]},
    bygg(svg){
      const P=46, X0=290, Y0=74, sj=sjokolade(svg,7,6,P), g=F.GRONN, o=F.ORANSJE; sett(sj.g,0,0);
      const radnr=Array.from({length:7},(_,r)=>tekst(svg,r+1,X0-3*P-28,0,28,g));
      const b6=[0,1].map(()=>{ const e=gr(svg); lag(e,"path",{d:`M${-3*P+4} 8V-4H${3*P-4}V8`,fill:"none",stroke:o,"stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"}); return e; }), t6=tekst(svg,"6",X0,52,40,o);
      const U=(a,b,h,fs=62)=>stykke(svg,[[a,g],[" · "],[b,o]],[[" = "],[h]],fs);
      const Q=U("7","6","42",72), A=U("5","6","30"), B=U("2","6","12"), C=U("3","6","18"), D=U("4","6","24"), S1=stykke(svg,[["30 + 12"]],[[" = 42"]],72), S2=stykke(svg,[["18 + 24"]],[[" = 42"]],72), tipp=tippLapp(svg);
      const S={ g5:spor(0,[2,m("brekk",-.1),.6,1],[5,m("andre",-.6),.4,0],[6,.1,.5,1]), g3:spor(0,[5,m("andre",-.1),.6,1],[6,.1,.4,0]), nr:spor(0,[0,m("rader",-.2),.5,1],[6,m("ett",-.3),.4,1]),
        A:spor(0,[2,m("fem",-.1),.4,1],[5,m("andre",-.7),.3,0],[6,.4,.4,1]), B:spor(0,[2,m("to",-.1),.4,1],[5,m("andre",-.7),.3,0],[6,.4,.4,1]), ha:spor(0,[3,m("tretti",-.1),.4,1]), hb:spor(0,[3,m("tolv",-.1),.4,1]),
        S1:spor(0,[4,m("sum",-.1),.4,1],[5,m("andre",-.7),.3,0],[7,m("husk",.4),.4,1]), h1:spor(0,[4,m("sum",.9),.4,1]), hq:spor(0,[4,m("svar",-.1),.4,1]),
        C:spor(0,[5,m("andre",.3),.4,1],[6,0,.3,0]), S2:spor(0,[5,m("atten",-.1),.4,1],[6,0,.3,0]), h2:spor(0,[5,m("atten",1.3),.4,1]), b6:spor(0,[6,m("seks",-.2),.4,1],[7,0,.4,0]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), g5=v(S.g5), g3=v(S.g3), y=r=>Y0+r*P+P/2+(r>=5?g5*30:0)+(r>=3?g3*30:0), inn=s?1:klem((t+.1)/.5);
        op(sj.g,inn); sj.biter.forEach(b=>{ const d=(b.r>=5?g5:0)+(b.r>=3?g3:0); let q=0; if(s===0) q=puls(t,k.rader-.1+b.r*.15,.4); if(s===6) q=puls(t,k.seks-.1+b.c*.09,.5)*(b.r===0||b.r===5?1:0);
          sett(b.g,X0+(b.c-2.5)*P,y(b.r),1+q*.08); b.indre.setAttribute("fill",blend("#8A5631","#C98A55",klem(d))); b.ytre.setAttribute("fill",blend("#6B3F22","#A9703E",klem(d))); });
        radnr.forEach((e,r)=>{ e.setAttribute("y",y(r)+10); op(e,v(S.nr)*.95); });
        b6.forEach((e,i)=>{ sett(e,X0,y(i?5:0)-P/2-12); op(e,v(S.b6)); }); op(t6,v(S.b6));
        Q.vis(655,68,s?1:klem((t-k.stykke+.1)/.4),v(S.hq)); if(s===4) Q.pulsHale(puls(t,k.svar,.9)); if(s===6){ Q.puls(0,puls(t,k.ett,.9)); A.puls(0,puls(t,k.ett+.2,.9)); B.puls(0,puls(t,k.ett+.4,.9)); [Q,A,B].forEach((u,i)=>u.puls(2,puls(t,k.seks+i*.15,.9))); }
        A.vis(655,210,v(S.A),v(S.ha)); B.vis(655,402,v(S.B),v(S.hb)); C.vis(655,180,v(S.C)); D.vis(655,358,v(S.C)); S1.vis(480,512,v(S.S1),v(S.h1)); S2.vis(480,512,v(S.S2),v(S.h2));
        tipp(svar,s===2,"Du valgte"); }; },
    oppgave:{ type:"brekk", liste:[[6,4],[8,3],[7,5]], tittel:([a,b])=>`Regn ut <span class="a">${a}</span> · <span class="b">${b}</span>`, klipp:([a,b])=>["o",`r-${a}-${b}`] }
  };
})();
