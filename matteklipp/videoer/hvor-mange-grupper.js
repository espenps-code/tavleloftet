/* Video: Hvor mange grupper? 12 boller i poser med 4 i hver → 12 : 4 = 3. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,bolleFarge,bolle,tallerken,pose,tippLapp,bue,plasser}=MK.T;
  MK.videoer["hvor-mange-grupper"]={
    beskrivelse:"Tolv boller pakkes i poser med fire i hver. Det blir tre poser. Det skrives tolv delt på fire er tre.",
    scener:[{klipp:"hvor-mange-grupper-1"},{klipp:"hvor-mange-grupper-2",stopp:"tipp",hale:.2},{klipp:"hvor-mange-grupper-3",hale:1.3},{klipp:"hvor-mange-grupper-4",hale:1},{klipp:"hvor-mange-grupper-5",hale:1.2},{klipp:"hvor-mange-grupper-6",hale:1.2},{klipp:"hvor-mange-grupper-7",hale:1.2},{klipp:"hvor-mange-grupper-8",hale:.8}],
    tipp:{sporsmal:"Hvor mange poser?",valg:[3,4,6]},
    bygg(svg){ bolleFarge(svg);
      const X=[190,480,770], Y=340, D=37, HAUG=plasser(12,6,480,42,56,54), g=F.GRONN, o=F.ORANSJE;
      const P=X.map(x=>{ const e=pose(svg,184,210); sett(e,x,Y); return e; });
      const boller=HAUG.map((p,n)=>{ const c=Math.floor(n/4), j=n%4; return {g:bolle(svg),n,c,j,fra:p,til:[X[c]+(j%2?D:-D),Y+14+(j>1?D:-D)],p:spor(0,[2,m("p"+(c+1),-.1+j*.16),.6,1])}; });
      const l4=tekst(svg,"4 i hver pose",480,208,44,o), spm=tekst(svg,"?",770,372,110,g), nr=X.map((x,i)=>tekst(svg,i+1,x,506,58,g));
      const U=stykke(svg,[["12"],[" : "],["4",o]],[[" = "],["3",g]],92), ringer=boller.map(q=>lag(svg,"circle",{cx:q.til[0],cy:q.til[1],r:35,fill:"none",stroke:o,"stroke-width":7})), tipp=tippLapp(svg);
      /* de to spørsmålene */
      const v1=gr(svg), v2=gr(svg), strek=lag(svg,"line",{x1:480,x2:480,y1:50,y2:490,stroke:"#C9D6D8","stroke-width":4,"stroke-linecap":"round"});
      tekst(v1,"Hvor mange får hver?",236,82,38,o); tekst(v2,"Hvor mange grupper?",724,82,38,g);
      const pr=[[-16,-16],[16,-16],[-16,16],[16,16]], prikk=(f,x,y)=>lag(f,"circle",{cx:x,cy:y,r:12,fill:o});
      const V=[96,236,376].map(x=>{ const e=gr(v1), t=tallerken(e,62); sett(e,x,220); const sp=tekst(e,"?",0,20,56,o), d=gr(e); pr.forEach(([a,b])=>prikk(d,a,b)); return {sp,d}; });
      const H=[584,724,864].map((x,i)=>{ const e=gr(v2), p=pose(e,106,130); sett(e,x,220); const d=gr(e); pr.forEach(([a,b])=>prikk(d,a,b+8)); return {e,p,d,i}; }), sp2=tekst(v2,"?",794,250,100,g);
      const E1=stykke(svg,[["12 : "],["3",g]],[[" = "],["4",o]],68), E2=stykke(svg,[["12 : "],["4",o]],[[" = "],["3",g]],68);
      const S={ l4:spor(0,[0,m("fire",-.2),.4,1],[3,m("tre",-.6),.4,0]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]), nr:[0,1,2].map(i=>spor(0,[3,m("tre",-.9+i*.3),.3,1],[6,0,.3,0])), U:spor(0,[4,m("stykke",-.1),.4,1],[6,0,.3,0]), ring:spor(0,[5,m("ihver",-.2),.4,1],[6,0,.3,0]),
        alt:spor(1,[6,0,.5,0]), v1:spor(0,[6,m("hver",-.3),.5,1]), v2:spor(0,[6,m("grupper",-.3),.5,1]), svar:spor(0,[7,m("husk",.1),.6,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), alt=v(S.alt);
        P.forEach((e,i)=>{ const inn=s===0?(i===0?klem((t-k.fire+.4)/.5):0):s===1?(i===0?1:0):1, full=boller[i*4+3], fylt=v(full.p)>.6; let b=s===2?puls(t,k["p"+(i+1)]+.8,.5):s===3?puls(t,k.tre-.9+i*.3,.5):s===4?puls(t,k.poser+i*.2,.7):s===5?puls(t,k.antall-.1+i*.25,.8)*1.5:0;
          op(e,(s===2&&i?klem((t-k["p"+(i+1)]+.7)/.4):inn)*alt); e.stiplet(fylt?0:1); sett(e,X[i],Y,1+b*.06); });
        boller.forEach(q=>{ const st=(k.boller??0)-.6+q.n*.07, inn=s?1:sprett(klem((t-st)/.4)), p=v(q.p), [x,y]=bue(q.fra,q.til,p,30); let b=s===4?puls(t,k.hver+q.j*.1,.6):s===5?puls(t,k.ihver+q.j*.12,.6)*.7:0; op(q.g,(s||t>st?1:0)*alt); sett(q.g,x,y,lerp(.72,.94,p)*inn*(1+b*.16)); });
        op(l4,v(S.l4)); l4.setAttribute("y",208); op(spm,v(S.spm)); nr.forEach((e,i)=>{ op(e,v(S.nr[i])); e.setAttribute("font-size",58*(1+(s===5?puls(t,k.antall-.1+i*.25,.8)*.35:0))); }); ringer.forEach(e=>op(e,v(S.ring)));
        U.vis(480,120,v(S.U)); if(s===4){ U.puls(2,puls(t,k.hver,.9)); U.h[1].setAttribute("font-size",92*(1+.24*puls(t,k.poser,.9))); }
        if(s===5){ U.h[1].setAttribute("font-size",92*(1+.28*puls(t,k.antall-.1,1.2))); U.puls(2,puls(t,k.ihver-.1,1.1)); }
        const a=v(S.svar), a1=v(S.v1), a2=v(S.v2); op(v1,a1); op(v2,a2); op(strek,a2); V.forEach(e=>{ op(e.sp,1-a); op(e.d,a); }); H.forEach(e=>{ op(e.e,e.i?a:1); e.p.stiplet(0); }); op(sp2,1-a);
        E1.vis(236,410,a1,a); E2.vis(724,410,a2,a);
        tipp(svar,s===3); }; },
    oppgave:{ type:"fordel", liste:[{antall:10,ihver:5},{antall:12,ihver:3},{antall:8,ihver:2}], tittel:o=>`${o.antall} : <span class="b">${o.ihver}</span>`, klipp:o=>[`o-${o.antall}-${o.ihver}`,`r-${o.antall}-${o.ihver}`] },
    vurder:(o,G,igjen)=>G.some(x=>x!==o.ihver)?"ihver":igjen?"igjen":"riktig"
  };
})();
