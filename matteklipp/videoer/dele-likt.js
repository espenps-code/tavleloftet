/* Video: Dele likt. 12 boller på 3 barn, én runde om gangen → 12 : 3 = 4. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,bolleFarge,bolle,tallerken,barn,tippLapp,bue,plasser}=MK.T;
  MK.videoer["dele-likt"]={
    beskrivelse:"Tolv boller deles ut til tre barn, én til hver om gangen. Alle får fire. Det skrives tolv delt på tre er fire.",
    scener:[{klipp:"dele-likt-1"},{klipp:"dele-likt-2",stopp:"tipp",hale:.2},{klipp:"dele-likt-3",hale:1.9},{klipp:"dele-likt-4",hale:.8},{klipp:"dele-likt-5",hale:1.2},{klipp:"dele-likt-6",hale:1.2},{klipp:"dele-likt-7",hale:.6}],
    tipp:{sporsmal:"Hvor mange får hver?",valg:[3,4,9]},
    bygg(svg){ bolleFarge(svg);
      const X=[190,480,770], Y=418, R=88, D=33, HAUG=plasser(12,6,480,42,56,54);
      const B=X.map((x,i)=>{ const g=barn(svg,i); sett(g,x,232); return g; }), T=X.map(x=>{ const g=tallerken(svg,R); sett(g,x,Y); return g; });
      const boller=HAUG.map((p,n)=>{ const c=n%3, r=Math.floor(n/3); return {g:bolle(svg),n,c,r,fra:p,til:[X[c]+(r%2?D:-D),Y+(r>1?D:-D)]}; });
      const spm=X.map(x=>tekst(svg,"?",x+88,262,64,F.ORANSJE)), ant=X.map(x=>tekst(svg,"4",x+88,262,64,F.ORANSJE));
      const U=stykke(svg,[["12"],[" : "],["3",F.GRONN]],[[" = "],["4",F.ORANSJE]],92), tipp=tippLapp(svg);
      const gang=(c,r)=>r<2?m("r"+(r+1),-.1+c*.28):m("r3",(r-2)*1.1+c*.28);
      boller.forEach(o=>o.p=spor(0,[2,gang(o.c,o.r),.6,1]));
      const S={ spm:spor(0,[1,.1,.4,1],[2,0,.3,0]), ant:spor(0,[3,m("fire",-.2),.4,1],[4,0,.4,0],[5,.2,.4,1],[6,0,.4,0]), U:spor(0,[4,m("stykke",-.1),.4,1],[5,0,.4,0],[6,.3,.4,1]), fl:spor(0,[5,m("fem",-.7),.9,1],[5,m("likt",-.7),.9,0]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), fl=v(S.fl);
        B.forEach((g,i)=>{ const st=(k.barn??0)-.4+i*.22, p=s?1:sprett(klem((t-st)/.5)); let b=s===4?puls(t,k.tre+i*.18,.7):0; op(g,s||t>st?1:0); sett(g,X[i],232+(1-p)*50-b*10,1+b*.05); g.humor(s===5?[1,1-fl*.5,1-fl][i]:1); op(T[i],s||t>st?1:0); });
        boller.forEach(o=>{ const st=(k.boller??0)-.6+o.n*.07, inn=s?1:sprett(klem((t-st)/.4)), p=v(o.p); let [x,y]=bue(o.fra,o.til,p,30), b=0;
          if(s===4) b=puls(t,k.alle+o.n*.03,.6)+puls(t,k.hver+o.r*.12,.6); if(s===3) b=puls(t,k.fire+o.r*.1,.5);
          let kr=1; if(o.c===0&&fl>0){ const u=klem(fl*1.6); x=X[0]+(x-X[0])*(1+u*.32); y=Y+(y-Y)*(1+u*.32); kr=1-u*.2; } if(o.n===11&&fl>0){ [x,y]=bue(o.til,[X[0],Y],fl,110); kr=1-fl*.2; }
          op(o.g,s||t>st?1:0); sett(o.g,x,y,lerp(.72,.86,p)*inn*kr*(1+b*.16)); });
        spm.forEach(e=>op(e,v(S.spm))); const tall=fl>.6?[5,4,3]:[4,4,4]; ant.forEach((e,i)=>{ e.textContent=tall[i]; e.setAttribute("fill",tall[i]===4?F.ORANSJE:F.ROD); op(e,v(S.ant)); });
        U.vis(480,120,v(S.U)); if(s===4){ U.puls(0,puls(t,k.alle,.9)); U.puls(2,puls(t,k.tre,.9)); U.h[1].setAttribute("font-size",92*(1+.24*puls(t,k.hver,.9))); }
        tipp(svar,s===3); }; },
    oppgave:{ type:"fordel", liste:[{antall:10,grupper:2},{antall:12,grupper:4},{antall:15,grupper:3}], tittel:o=>`${o.antall} : <span class="a">${o.grupper}</span>`, klipp:o=>[`o-${o.antall}-${o.grupper}`,`r-${o.antall}-${o.grupper}`] },
    vurder:(o,G,igjen)=>igjen?"igjen":G.every(x=>x===G[0])?"riktig":"ulik"
  };
})();
