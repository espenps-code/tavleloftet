/* Video: Gange og deling henger sammen. 15 muffins under lokk: 15 : 3 = ? og 3 · ? = 15. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,tekst,stykke,HUD,HAR,tippLapp,plasser}=MK.T;
  const muffin=f=>{ const g=gr(f); lag(g,"path",{d:"M-21 2H21L15 30H-15Z",fill:"#4C8FB0"}); lag(g,"path",{d:"M-8 4L-6 29M8 4L6 29",stroke:"#fff","stroke-width":3,opacity:.6}); lag(g,"path",{d:"M-27 4A12 12 0 0 1 -21 -14A21 21 0 0 1 21 -14A12 12 0 0 1 27 4Z",fill:"#A9652A"}); [[-10,-12],[4,-20],[12,-6],[-2,-4]].forEach(([x,y])=>lag(g,"circle",{cx:x,cy:y,r:3,fill:"#4A2812"})); return g; };
  MK.videoer["divisjon-gange"]={
    beskrivelse:"Femten muffins står i tre rader under et lokk. Tre ganger fem er femten, derfor er femten delt på tre fem.",
    scener:[{klipp:"divisjon-gange-1"},{klipp:"divisjon-gange-2",stopp:"tipp",hale:.2},{klipp:"divisjon-gange-3",hale:.8},{klipp:"divisjon-gange-4",hale:1.4},{klipp:"divisjon-gange-5",hale:1.2},{klipp:"divisjon-gange-6",hale:1.2},{klipp:"divisjon-gange-7",hale:1.2},{klipp:"divisjon-gange-8",hale:1.4},{klipp:"divisjon-gange-9",hale:.6}],
    tipp:{sporsmal:"Hvor mange i hver rad?",valg:[3,5,12]},
    bygg(svg){ const g=F.GRONN, o=F.ORANSJE, Y=[116,204,292];
      const rader=Y.map((y,r)=>{ const e=gr(svg); lag(e,"rect",{x:-206,y:-40,width:412,height:80,rx:22,fill:F.MINT,stroke:g,"stroke-width":5}); const mu=[0,1,2,3,4].map(c=>{ const q=muffin(e); sett(q,(c-2)*78,-2); return q; }); return {e,y,r,mu}; });
      const nr=Y.map((y,i)=>tekst(svg,"rad "+(i+1),190,y+13,36,g));
      const lokk=gr(svg); lag(lokk,"path",{d:"M-228 150V-10Q-228 -142 -96 -142H96Q228 -142 228 -10V150Z",fill:"#35595A"}); lag(lokk,"path",{d:"M-190 100V-6Q-190 -100 -96 -106",fill:"none",stroke:"#fff","stroke-width":9,"stroke-linecap":"round",opacity:.3}); lag(lokk,"rect",{x:-250,y:136,width:500,height:24,rx:12,fill:"#1D3A3A"}); lag(lokk,"circle",{cy:-154,r:19,fill:"#F4B942"}); const l15=tekst(lokk,"15",0,46,130,"#FFF7E6");
      const spm=tekst(svg,"?",790,250,110,o);
      const D=stykke(svg,[["15"],[" : "],["3",g]],[[" = "],["5",o]],70), G=stykke(svg,[["3",g],[" · "],["?",o],[" = "],["15"]],[],70);
      /* tallene som hører sammen */
      const tre=gr(svg); lag(tre,"path",{d:"M240 130L120 370H360Z",fill:"none",stroke:F.DEMPET,"stroke-width":6,"stroke-linejoin":"round"}); [[240,130,"15",F.BLEKK],[120,370,"3",g],[360,370,"5",o]].forEach(([x,y,n,f])=>{ lag(tre,"circle",{cx:x,cy:y,r:62,fill:"#fff",stroke:f,"stroke-width":7}); tekst(tre,n,x,y+21,60,f); });
      const fire=[[["3",g],[" · "],["5",o],[" = 15"]],[["5",g],[" · "],["3",o],[" = 15"]],[["15 : "],["3",g],[" = "],["5",o]],[["15 : "],["5",g],[" = "],["3",o]]].map(d=>stykke(svg,d,[],66));
      /* 3 : 15 er noe annet */
      const hode=(f,i)=>{ const e=gr(f); lag(e,"circle",{r:14,fill:HUD[i%3]}); lag(e,"path",{d:"M-15 -1Q-15 -17 0 -17T15 -1Q0 -9 -15 -1Z",fill:HAR[i%3]}); [-5,5].forEach(x=>lag(e,"circle",{cx:x,cy:2,r:1.9,fill:F.BLEKK})); return e; };
      const byttes=stykke(svg,[["3",g],[" · "],["5",o],[" = "],["5",g],[" · "],["3",o]],[],92);
      const pv=gr(svg), ph=gr(svg), side=(f,cx,nm,nb)=>{ plasser(nm,5,nm<5?cx+(5-nm)*29:cx,110,58,58).forEach(([x,y])=>sett(muffin(f),x,y,.9)); tekst(f,nm+" muffins",cx,300,32,F.DEMPET); plasser(nb,8,nb<8?cx+(8-nb)*21:cx,346,42,40).forEach(([x,y],i)=>sett(hode(f,i),x,y,1.1)); tekst(f,nb+" barn",cx,430,32,F.DEMPET); };
      side(pv,236,3,15); side(ph,724,15,3); const E1=stykke(svg,[["3 : 15",F.BLEKK]],[],68), E2=stykke(svg,[["15 : 3",F.BLEKK]],[],68), ulik=tekst(svg,"≠",480,515,84,F.ROD);
      const bob=gr(svg); lag(bob,"rect",{x:-235,y:-72,width:470,height:140,rx:60,fill:F.MINT,stroke:g,"stroke-width":5}); [[-120,-104,17],[-80,-142,11]].forEach(([x,y,r])=>lag(bob,"circle",{cx:x,cy:y,r,fill:F.MINT,stroke:g,"stroke-width":5})); sett(bob,480,360); const H=stykke(svg,[["15"],[" : "],["3",g],[" = "]],[["5",o]],96), tenk=stykke(svg,[["3",g],[" · "],["5",o],[" = 15"]],[],72);
      const tipp=tippLapp(svg);
      const S={ alt:spor(1,[6,0,.5,0]), lokk:spor(0,[4,m("fem",-.4),.9,1]), nr:spor(0,[0,m("rader",-.3),.4,1],[4,m("fem",-.4),.4,0]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]), D:spor(0,[2,m("delt",-.1),.4,1],[6,0,.4,0]), Dh:spor(0,[4,m("svar",-.1),.4,1]), G:spor(0,[3,m("gange",-.1),.4,1],[6,0,.4,0]),
        gap:spor(0,[5,0,.6,1],[5,m("sammen",-.3),.7,0],[5,m("fra",-.3),.7,1]), tre:spor(0,[6,.1,.5,1],[7,0,.4,0]), fire:["g1","g2","d1","d2"].map(n=>spor(0,[6,m(n,-.1),.4,1],[7,0,.4,0])),
        byttes:spor(0,[7,.3,.4,1],[7,m("feil",-.7),.3,0]), pv:spor(0,[7,m("feil",-.3),.4,1],[8,0,.4,0]), ph:spor(0,[7,m("riktig",-.3),.4,1],[8,0,.4,0]), H:spor(0,[8,.2,.4,1]), bob:spor(0,[8,m("husk",-.2),.5,1]), Hh:spor(0,[8,m("husk",.9),.4,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), alt=v(S.alt), gap=v(S.gap), l=v(S.lokk), inn=s?1:sprett(klem((t+.1)/.6));
        rader.forEach(q=>{ op(q.e,(s<4||(s===4&&l<=0)?0:1)*alt); let b=s===5?puls(t,k.sammen+.3,.6)+puls(t,k.fra+.3+q.r*.12,.6):0; sett(q.e,480,q.y+(q.r-1)*(gap*18-8)-gap*6,1+b*.03); q.mu.forEach((u,c)=>sett(u,(c-2)*78,-2-(s===4?puls(t,k.fem+.1+c*.1,.4)*12:0))); });
        op(lokk,(s>4?0:1-l)*alt); sett(lokk,480,196-l*230-(1-inn)*40,1,l*8); l15.setAttribute("font-size",130*(1+(s===0?puls(t,k.femten,.8)*.15:0)));
        nr.forEach((e,i)=>op(e,v(S.nr)*(s?1:klem((t-k.rader+.3-i*.2)/.3)))); op(spm,v(S.spm));
        D.vis(250,480,v(S.D),v(S.Dh)); G.vis(710,480,v(S.G)); G.d[2].textContent=s>4||(s===4&&t>k.fem-.1)?"5":"?"; if(s===4){ G.puls(2,puls(t,k.fem,.9)); D.pulsHale(puls(t,k.svar,.9)); } if(s===5){ const a=puls(t,k.sammen-.1,1),b=puls(t,k.fra-.1,1); [0,2,4].forEach(i=>G.puls(i,a*.7)); [0,2].forEach(i=>D.puls(i,b*.7)); D.pulsHale(b*.7); }
        op(tre,v(S.tre)); fire.forEach((u,i)=>u.vis(690,[118,212,340,434][i],v(S.fire[i])));
        byttes.vis(480,280,v(S.byttes)); op(pv,v(S.pv)); op(ph,v(S.ph)); E1.vis(236,508,v(S.pv)); E2.vis(724,508,v(S.ph)); op(ulik,v(S.ph));
        H.vis(480,190,v(S.H),v(S.Hh)); op(bob,v(S.bob)); tenk.vis(480,384,v(S.bob));
        tipp(svar,s>1&&s<4); }; },
    oppgave:{ type:"skriv", liste:[[20,4],[18,3],[14,2]], tittel:([n,a])=>`${n} : <span class="a">${a}</span>`, klipp:([n,a])=>["o",`r-${n}-${a}`] },
    skriv:([n,a])=>{ const tr=x=>`<svg class="trekant" viewBox="0 0 220 170" role="img" aria-label="${n}, ${a} og ${x} hører sammen"><path d="M110 40L44 132H176Z" fill="none" stroke="#6A7B75" stroke-width="4"/>${[[110,40,n,F.BLEKK],[44,132,a,F.GRONN],[176,132,x,F.ORANSJE]].map(([cx,cy,t,f])=>`<circle cx="${cx}" cy="${cy}" r="33" fill="#fff" stroke="${f}" stroke-width="4"/><text x="${cx}" y="${cy+11}" text-anchor="middle" font-size="32" font-weight="700" font-family="Fredoka, sans-serif" fill="${f}">${t}</text>`).join("")}</svg>`;
      return { bilde:tr("?"), bildeFerdig:tr(n/a), linjer:[[String(a),"·","g","=",String(n)],[String(n),":",String(a),"=","d"]], fasit:{g:n/a,d:n/a}, farger:{g:"b",d:"b"}, feil:f=>f.includes("g")?"gange":"samme", gjelder:{gange:["g"],samme:["d"]} }; }
  };
})();
