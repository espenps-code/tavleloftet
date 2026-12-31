/* Video: Når noe blir til overs. 14 boller på 4 tallerkener → 14 : 4 = 3, rest 2. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,bolleFarge,bolle,tallerken,tippLapp,bue,plasser,HUD,HAR}=MK.T;
  MK.videoer["rest"]={
    beskrivelse:"Fjorten boller deles på fire tallerkener. Hver får tre, og to blir til overs. Det som blir til overs, heter rest.",
    scener:[{klipp:"rest-1"},{klipp:"rest-2",stopp:"tipp",hale:.2},{klipp:"rest-3",hale:1.5},{klipp:"rest-4",hale:1},{klipp:"rest-5",hale:1.2},{klipp:"rest-6",hale:1.4},{klipp:"rest-7",hale:1.8},{klipp:"rest-8",hale:.6}],
    tipp:{sporsmal:"Hvor mange til overs?",valg:[1,2,6]},
    bygg(svg){ bolleFarge(svg);
      const X=[132,364,596,828], Y=300, R=88, HAUG=plasser(14,7,480,42,56,54), PL=[[-32,-22],[32,-22],[0,32]], g=F.GRONN, o=F.ORANSJE, r_=F.FIOL;
      const alt=gr(svg), T=X.map(x=>{ const e=tallerken(alt,R); sett(e,x,Y); return e; }), ring=lag(alt,"rect",{rx:38,fill:"#EFE7F8",stroke:r_,"stroke-width":6});
      const boller=HAUG.map((p,n)=>{ const c=n%4, r=Math.floor(n/4), rest=n>11; return {g:bolle(alt),n,c,r,rest,fra:p,til:rest?p:[X[c]+PL[r][0],Y+PL[r][1]],p:rest?()=>0:spor(0,[2,m("r"+(r+1),-.1+c*.2),.6,1],...(r===2?[[5,.05,.6,0],[5,m("mer",.7+c*.18),.6,1]]:[]))}; });
      const lapp=tekst(alt,"rest",760,106,52,r_), ant6=tekst(alt,"6 igjen",776,106,46,r_), mindre=stykke(alt,[["2",r_],[" < "],["4",g]],[],60), spm=tekst(svg,"?",480,480,100,r_);
      const U=stykke(svg,[["14"],[" : "],["4",g]],[[" = "],["3",o]],84), Ur=tekst(svg,"rest 2",0,0,62,r_), tipp=tippLapp(svg);
      /* bilene */
      const veg=gr(svg); lag(veg,"line",{x1:0,x2:960,y1:404,y2:404,stroke:"#C9D6D8","stroke-width":8}); const barn14=tekst(veg,"14 barn, 4 i hver bil",480,92,46,F.BLEKK);
      const FB=["#4C8FB0","#5B8C5A","#E3A33B","#B65C7A"], BX=[130,360,590,820];
      const hode=(f,i)=>{ const e=gr(f); lag(e,"circle",{r:17,fill:HUD[i%3]}); lag(e,"path",{d:"M-18 -1Q-18 -20 0 -20T18 -1Q0 -10 -18 -1Z",fill:HAR[i%3]}); lag(e,"path",{d:"M-6 6Q0 12 6 6",fill:"none",stroke:F.BLEKK,"stroke-width":2.5,"stroke-linecap":"round"}); return e; };
      const biler=BX.map((x,i)=>{ const e=gr(veg); lag(e,"path",{d:"M-74 -58Q-70 -92 -44 -92H38Q60 -92 70 -58Z",fill:"#DDF0F4",stroke:FB[i],"stroke-width":9,"stroke-linejoin":"round"}); const h=Array.from({length:i<3?4:2},(_,j)=>{ const q=hode(e,i*4+j); sett(q,-48+j*31,-68); return q; }); lag(e,"path",{d:"M-98 -20Q-98 -54 -70 -54H74Q98 -50 98 -20V-4H-98Z",fill:FB[i]}); lag(e,"rect",{x:-6,y:-92,width:7,height:40,fill:FB[i]}); [-54,54].forEach(w=>{ lag(e,"circle",{cx:w,cy:0,r:22,fill:F.BLEKK}); lag(e,"circle",{cx:w,cy:0,r:9,fill:"#C9D6D8"}); }); const n=tekst(e,i<3?"4":"2",0,96,52,i<3?o:r_); return {e,h,n,x,i}; });
      const vent=[0,1].map(i=>{ const e=gr(veg); lag(e,"path",{d:"M-20 58Q-20 20 0 20T20 58Z",fill:FB[i+2]}); hode(e,12+i); return e; });
      const S={ alt:spor(1,[6,0,.4,0],[7,0,.4,1]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]), ring:spor(0,[3,m("to",-.2),.4,1],[5,0,.3,0],[5,m("mindre",-.3),.4,1]), lapp:spor(0,[3,m("rest",-.1),.4,1],[5,0,.3,0],[7,.3,.4,1]), U:spor(0,[4,m("stykke",-.1),.4,1],[5,0,.3,0],[7,.3,.4,1]), Ur:spor(0,[4,m("r",-.1),.4,1],[5,0,.3,0],[7,.3,.4,1]),
        seks:spor(0,[5,m("seks",-.1),.4,1],[5,m("mer",.5),.3,0]), mindre:spor(0,[5,m("mindre",-.1),.4,1],[6,0,.3,0]), veg:spor(0,[6,.4,.5,1],[7,0,.4,0]), bil4:spor(0,[6,m("bil",-.7),1,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k); op(alt,v(S.alt));
        T.forEach((e,i)=>{ const st=(k.tallerkener??0)-.4+i*.16, p=s?1:sprett(klem((t-st)/.5)); op(e,s||t>st?1:0); sett(e,X[i],Y+(1-p)*50); });
        const vid=s===5&&t<k.mindre-.4; op(ring,v(S.ring)); ring.setAttribute("x",572-(vid?0:0)); ring.setAttribute("y",60); ring.setAttribute("width",100); ring.setAttribute("height",72); 
        boller.forEach(q=>{ const st=(k.boller??0)-.6+q.n*.06, inn=s?1:sprett(klem((t-st)/.4)), p=v(q.p), [x,y]=bue(q.fra,q.til,p,20); let b=0; if(q.rest) b=(s===3?puls(t,k.to,.8):0)+(s===4?puls(t,k.r,.8):0)+(s===7?puls(t,k.husk,.9):0); if(s===5&&q.n>7) b=puls(t,k.seks+(q.n-8)*.06,.5); op(q.g,s||t>st?1:0); sett(q.g,x,y,lerp(.72,.9,p)*inn*(1+b*.16)); });
        op(lapp,v(S.lapp)); op(ant6,v(S.seks)); mindre.vis(786,116,v(S.mindre)); op(spm,v(S.spm));
        const ur=v(S.Ur); U.vis(480-ur*110,496,v(S.U)); Ur.setAttribute("x",700); Ur.setAttribute("y",494); op(Ur,ur); if(s===7) Ur.setAttribute("font-size",62*(1+.2*puls(t,k.husk,.9)));
        op(veg,v(S.veg)); const b4=v(S.bil4); biler.forEach(q=>{ const st=.5+q.i*.35, inn=q.i<3?(s===6?MK.myk(klem((t-st)/1)):1):b4; sett(q.e,q.i<3?lerp(-140,q.x,inn):lerp(1100,q.x,b4),382-Math.abs(Math.sin(t*9+q.i))*(inn<1?3:0)); if(q.i===3){ q.h.forEach(h=>op(h,klem((b4-.96)*30))); op(q.n,klem((b4-.96)*30)); } else op(q.n,klem((inn-.96)*30)); });
        op(barn14,s===6?klem((t-k.barn+.1)/.4):1); vent.forEach((e,i)=>{ op(e,s===6&&t>k.barn-.2?1-klem((b4-.9)*12):0); sett(e,780+i*58,334-klem((b4-.75)*4)*20); });
        tipp(svar,s===3); }; },
    oppgave:{ type:"fordel", liste:[{antall:11,grupper:3},{antall:13,grupper:4},{antall:17,grupper:5}], tittel:o=>`${o.antall} : <span class="a">${o.grupper}</span>`, klipp:o=>[`o-${o.antall}-${o.grupper}`,`r-${o.antall}-${o.grupper}`] },
    vurder:(o,G,igjen)=>igjen>=o.grupper?"runde":G.every(x=>x===G[0])?"riktig":"ulik"
  };
})();
