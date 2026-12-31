/* Video: Brøker som er like mye. En halv er det samme som to firedeler. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,tekst,brok,strimmel,tippLapp}=MK.T;
  MK.videoer["like-mye"]={
    beskrivelse:"En halv sjokolade og to firedeler av en like stor sjokolade er like mye. Teller og nevner er ganget med det samme tallet.",
    scener:[{klipp:"like-mye-1"},{klipp:"like-mye-2",stopp:"tipp",hale:.2},{klipp:"like-mye-3",hale:1.1},{klipp:"like-mye-4",hale:1},{klipp:"like-mye-5",hale:1.2},{klipp:"like-mye-6",hale:1.2},{klipp:"like-mye-7",hale:1.2},{klipp:"like-mye-8",hale:1}],
    tipp:{sporsmal:"Hvem får mest?",valg:[{v:1,t:"Jeg"},{v:2,t:"Vennen min"},{v:3,t:"Like mye"}]},
    bygg(svg){
      const X=520, B=640, Y=[150,350], rad=[2,4].map(n=>strimmel(svg,{b:B,h:120,n,sjoko:true})), b=[brok(svg,1,2,84),brok(svg,2,4,84)], hvem=["Du","Vennen din"].map(t=>tekst(svg,t,0,0,34,F.DEMPET,{"text-anchor":"start"}));
      const linje=lag(svg,"line",{x1:X,x2:X,y1:70,y2:430,stroke:F.GRONN,"stroke-width":7,"stroke-dasharray":"13 11","stroke-linecap":"round"}), lik=tekst(svg,"like mye",X,488,46,F.GRONN);
      /* halvparten brekkes */
      const en=strimmel(svg,{b:B,h:150,n:4,sjoko:true}), snitt=lag(svg,"line",{y1:-96,y2:96,stroke:F.ROD,"stroke-width":7,"stroke-dasharray":"12 10","stroke-linecap":"round"}), ef=[brok(svg,1,2,110),brok(svg,2,4,110)], er=tekst(svg,"=",480,478,80,F.BLEKK);
      /* stor likning med piler */
      const L=(t,n)=>{ const g=gr(svg), a=brok(g,1,2,150), c=brok(g,t,n,150), e=tekst(g,"=",0,52,120,F.BLEKK); a.vis(-190,0); c.vis(190,0); const p=[-1,1].map(q=>{ const h=gr(g); lag(h,"path",{d:q<0?"M-150 -128Q0 -205 146 -134M122 -152L148 -133L120 -114":"M-150 172Q0 249 146 178M120 158L148 177L122 196",fill:"none",stroke:q<0?F.ORANSJE:F.GRONN,"stroke-width":7,"stroke-linecap":"round","stroke-linejoin":"round"}); const tx=tekst(h,"· "+t,0,q<0?-182:262,48,q<0?F.ORANSJE:F.GRONN); return {h,tx}; }); return {g,a,c,e,p}; };
      const L2=L(2,4), L3=L(3,6), s6=[strimmel(svg,{b:360,h:84,n:2}),strimmel(svg,{b:360,h:84,n:6})]; s6[0].fyll(0,1); [0,1,2].forEach(i=>s6[1].fyll(i,1));
      const f=[strimmel(svg,{b:B,h:110,n:2}),strimmel(svg,{b:B,h:110,n:3})]; f[0].fyll(0,1); f[1].fyll(0,1); f[1].fyll(1,1); const fb=[brok(svg,1,2,84),brok(svg,2,3,84)], fl=lag(svg,"line",{y1:62,y2:428,x1:X,x2:X,stroke:F.ROD,"stroke-width":6,"stroke-dasharray":"12 10","stroke-linecap":"round"}), ul=tekst(svg,"≠",110,262,64,F.ROD), gn=tekst(svg,"Gang, ikke legg til",480,500,46,F.GRONN);
      const slutt=[["1","2"],["2","4"],["3","6"]].map(([t,n])=>brok(svg,t,n,120)), sl=[0,1].map(()=>tekst(svg,"=",0,0,96,F.BLEKK)), ss=[2,4,6].map(n=>{ const q=strimmel(svg,{b:230,h:64,n}); for(let i=0;i<n/2;i++) q.fyll(i,1); return q; }), tipp=tippLapp(svg);
      const S={ rad:spor(1,[3,0,.4,0]), b1:spor(0,[0,m("halv",-.1),.5,1]), b2:spor(0,[0,m("to",-.1),.5,1]), saml:spor(0,[2,m("side",-.1),.8,1]), svar:spor(0,[2,m("svar",-.1),.4,1],[3,0,.3,0]), en:spor(0,[3,.05,.4,1],[4,0,.4,0]), snitt:spor(0,[3,m("del",-.1),.6,1],[3,m("del",1.4),.3,0]), gap:spor(0,[3,m("del",.5),.7,1]), er:spor(0,[3,m("samme",-.1),.4,1],[4,0,.4,0]),
        L2:spor(0,[4,.05,.5,1],[5,0,.4,0]), p1:spor(0,[4,m("teller",-.1),.4,1]), p2:spor(0,[4,m("nevner",-.1),.4,1]), L3:spor(0,[5,.1,.5,1],[6,0,.4,0]), t3:spor(0,[5,m("tre",-.1),.4,1]), s6:spor(0,[5,m("halv",-.8),.5,1],[6,0,.4,0]), f:spor(0,[6,.1,.5,1],[7,0,.4,0]), f2:spor(0,[6,m("feil",-.1),.5,1]), mer:spor(0,[6,m("mer",-.1),.4,1]), gn:spor(0,[6,m("gang",-.1),.4,1]), sl:spor(0,[7,.1,.5,1]) };
      return (s,t,k,svar)=>{ const v=q=>q(s,t,k), inn=s?1:klem((t+.1)/.5), sa=v(S.saml), R=v(S.rad)*inn;
        rad.forEach((r,i)=>{ const q=v(i?S.b2:S.b1), y=Y[i]+(i?-1:1)*sa*0; op(r.g,R); sett(r.g,X,y); r.del.forEach((d,j)=>{ const mitt=j<(i?2:1); r.svak(j,mitt?1:1-.72*q); r.flytt(j,0,mitt&&s<2?-9*Math.sin(Math.PI*q):0,1); r.fyll(j,0); }); b[i].vis(110,y-2,R*q,1+(s===0?puls(t,[k.halv,k.to][i],.7)*.16:0)); hvem[i].setAttribute("x",200); hvem[i].setAttribute("y",y-74); op(hvem[i],R); });
        op(linje,v(S.svar)); op(lik,v(S.svar));
        const g=v(S.gap); op(en.g,v(S.en)); sett(en.g,480,200); en.del.forEach((d,j)=>{ en.svak(j,j>1?.25:1); en.flytt(j,j<2?(j?1:-1)*(g*12-0)+(j?-1.5:1.5)*(1-g):0,s===3&&j<2?-puls(t,k.samme+j*.15,.6)*10:0); }); op(snitt,v(S.snitt)); sett(snitt,480-B/4,200); ef[0].vis(370,420,v(S.en)); ef[1].vis(590,420,v(S.er)); op(er,v(S.er)); er.setAttribute("y",448);
        op(L2.g,v(S.L2)); sett(L2.g,480,245); L2.p.forEach((p,i)=>op(p.h,v(i?S.p2:S.p1))); if(s===4){ L2.c.puls(0,puls(t,k.teller+.3,.8)); L2.c.puls(1,puls(t,k.nevner+.3,.8)); }
        op(L3.g,v(S.L3)); sett(L3.g,265,245,.86); L3.p.forEach(p=>op(p.h,1)); op(L3.c.g,v(S.t3)); s6.forEach((q,i)=>{ op(q.g,v(S.s6)); sett(q.g,740,190+i*110); });
        f.forEach((q,i)=>{ const o=v(S.f)*(i?v(S.f2):1); op(q.g,o); sett(q.g,X,130+i*230); fb[i].vis(110,126+i*230,o); }); op(fl,v(S.mer)*v(S.f)); op(ul,v(S.mer)*v(S.f)); if(s===6) f[1].del[1].g.setAttribute("opacity",1-puls(t,k.mer,.9)*.45); op(gn,v(S.gn)*v(S.f));
        slutt.forEach((q,i)=>{ const o=s===7?klem((t-.1-i*.25)/.4):0; q.vis(190+i*290,200,o,1+(s===7?puls(t,k.husk+i*.35,.7)*.1:0)); op(ss[i].g,o); sett(ss[i].g,190+i*290,400); if(i){ op(sl[i-1],o); sl[i-1].setAttribute("x",45+i*290); sl[i-1].setAttribute("y",236); } });
        tipp(["","jeg","vennen min","like mye"][svar]??svar,s===2,"Du svarte"); }; },
    oppgave:{ type:"skriv", liste:[[1,3,2],[1,2,4],[3,4,2]], tittel:()=>"Finn en brøk som er like stor", klipp:([t,n])=>["o",`r-${t}-${n}`] },
    skriv:([t,n,g])=>{ const F1=(d,f)=>MK.figur({deler:d,farget:Array.from({length:f},(_,i)=>i),hoyde:26}); return { bilde:F1(n,t)+F1(n*g,0), bildeFerdig:F1(n,t)+F1(n*g,t*g), linjer:[[[String(t),String(n)],"=",["t",String(n*g)]]], fasit:{t:t*g}, farger:{t:"b"},
      feil(){ const x=+document.querySelector(".oppgave [data-f=t]").textContent; return x===t+n*g-n?"pluss":"teller"; }, gjelder:{pluss:["t"],teller:["t"]} }; }
  };
})();
