/* Video: Minus med veksling. 52 − 27: åpne en kartong når det er for få løse egg. */
(function(){
  const {klem,puls,sprett,myk}=MK, {F,lag,gr,op,sett,lerp,tekst,stykke,kartong,egg,plassI,bue,tid,tippLapp}=MK.T, G=F.GRONN, O=F.ORANSJE, P=30;
  MK.videoer["minus-veksling"]={
    beskrivelse:"Femtito egg er fem kartonger og to løse. En kartong åpnes, så det blir fire kartonger og tolv løse. Sju løse og to kartonger tas bort, og tjuefem er igjen.",
    scener:[{klipp:"minus-veksling-1"},{klipp:"minus-veksling-2",stopp:"tipp",hale:.2},{klipp:"minus-veksling-3",hale:1},{klipp:"minus-veksling-4",hale:1.2},{klipp:"minus-veksling-5",hale:1},{klipp:"minus-veksling-6",hale:1.4},{klipp:"minus-veksling-7",hale:1.6},{klipp:"minus-veksling-8",hale:1.2}],
    tipp:{sporsmal:"Hva gjør vi?",valg:[{v:1,t:"Åpne en kartong"},{v:2,t:"Regne 7 − 2"}]},
    bygg(svg){
      const alt=gr(svg), E=stykke(svg,[["5",G],["2",O],[" − "],["2",G],["7",O]],[[" = "],["2",G],["5",O]],84), POS=[[135,170],[315,170],[135,262],[315,262],[225,354]];
      const K=POS.map((pos,i)=>({g:kartong(alt,P,i===4?"":"a".repeat(10)),pos,i})), LM=i=>[560+(i%5)*76,166+Math.floor(i/5)*82], lose=Array.from({length:12},(_,i)=>{ const j=i-2, p=j>=0?plassI(j,P):null; return {g:egg(gr(alt),"a").parentNode,i,fra:p?[POS[4][0]+p[0],POS[4][1]+p[1]]:null,til:LM(i)}; });
      const tT=tekst(alt,"",225,494,50,G), tE=tekst(alt,"",712,494,50,O), spm=tekst(svg,"?",712,350,120,O), antall=tekst(alt,"52 egg",480,92,72,F.BLEKK), lik=stykke(svg,[["50 + 2"],[" = "],["40",G],[" + "],["12",O]],[],64);
      const feil=gr(svg), F1=stykke(feil,[["52 − 27 = "],["35",F.ROD]],[],92), F2=stykke(feil,[["7 − 2 = 5",F.ROD]],[],60), F3=stykke(feil,[["Sjekk: 35 + 27 = 62"]],[],64), F4=stykke(feil,[["52 − 27 = 25",G]],[],80);
      const h=gr(svg); sett(kartong(h,46,"a".repeat(10)),-230,0); tekst(h,"1 tier",-230,128,56,G); lag(h,"path",{d:"M-66 0H26M0 -24L28 0L0 24",fill:"none",stroke:F.BLEKK,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"}); const h10=Array.from({length:10},(_,i)=>{ const [x,y]=plassI(i,62); const g=egg(gr(h),"a").parentNode; return {g,x:230+x,y,i}; }), h10t=tekst(h,"10 enere",230,128,56,O);
      const tipp=tippLapp(svg), ord=(n,e,f)=>n+" "+(n===1?e:f);
      return (s,t,k,svar)=>{ const T=tid(s,t,k), ap=T.e(2,"apne",0,.9); op(alt,T.i(0,5));
        K.forEach(q=>{ const v=s?1:klem((t-k.fem+.4-q.i*.09)/.35), bort=q.i===2||q.i===3?myk(T.e(5,"to",(q.i-2)*.2,.7)):0, tom=q.i===4?1-klem((ap*1.6-1.2)/.4):1; op(q.g,v*(1-bort)*tom); sett(q.g,q.pos[0]-bort*200,q.pos[1]+bort*40,1+(q.i===4?T.p(2,"apne",-.2,.5)*.1:0)+T.p(2,"fire",q.i*.05,.5)*(q.i<4?.07:0)+T.p(5,"igjen",0,.7)*(q.i<2?.08:0)); });
        lose.forEach(q=>{ let x,y,k0=1,v; if(q.fra){ const p=myk(klem((ap*1.7-.25-(q.i-2)*.07)/.7)), a=bue(q.fra,q.til,s>2?1:p,60); [x,y]=a; k0=lerp(P/62,1,s>2?1:p); v=s?1:klem((t-k.fem+.4-.36)/.35); } else { [x,y]=q.til; v=s?1:klem((t-k.to+.3-q.i*.12)/.3); k0=1+(T.p(0,"to")+T.p(1,"bare"))*.18; }
          const bort=q.i>4?T.e(4,"sju",(q.i-5)*.1,.5):0; if(q.i<5) k0*=1+T.p(4,"fem",q.i*.05,.6)*.16; if(s===2) k0*=1+puls(t,k.tolv+q.i*.03,.5)*.12; op(q.g,v*(1-bort)); sett(q.g,x+bort*70,y+bort*50,k0); });
        const nT=s<2||(s===2&&t<k.apne+.3)?5:s<5||(s===5&&t<k.to+.4)?4:2, nE=s<2||(s===2&&t<k.apne+.8)?2:s<4||(s===4&&t<k.sju+.8)?12:5; tT.textContent=ord(nT,"tier","tiere"); tE.textContent=ord(nE,"ener","enere"); op(tT,s?1:T.e(0,"fem",.5)); op(tE,s?1:T.e(0,"to",.2)); tE.setAttribute("font-size",50*(1+T.p(1,"bare")*.25));
        op(spm,s===1?klem((t-k.sporsmal+.1)/.3):s===2?1-klem((t-k.apne+.2)/.3):0);
        const ferdig=s===5?klem((t-k.svar+.1)/.4):0; E.vis(480,86,s===0?0:s===1?T.e(1,"stykke"):s<6?1:s===6?1-klem(t/.3):0,ferdig); if(s===4) E.puls(4,T.p(4,"sju")); if(s===5) E.puls(3,T.p(5,"to")); if(s===1) E.puls(4,T.p(1,"bare",-1.4));
        op(antall,s===0?T.e(0,"femtito"):s===1?1-T.e(1,"stykke",-.4,.3):0); const lv=s===3?klem((t-k.veksle+.1)/.4):s===4?1-klem(t/.3):0; lik.vis(480,416,lv);
        op(feil,T.i(6)); F2.vis(480,96,s===6?klem((t-k.snu+.1)/.4):1); F1.vis(480,232,s===6?klem((t-k.feil+.5)/.4):1); F1.stryk(s===6?klem((t-k.mye+.1)/.4):1); F3.vis(480,350,s===6?klem((t-k.mye+.1)/.4):1); F4.vis(480,480,s===6?klem((t-k.mye-.7)/.4):1);
        op(h,T.i(7)); sett(h,480,230); h10.forEach(q=>{ const st=s===7?k.veksle-.1+q.i*.05:0, p=s===7?klem((t-st)/.3):1; op(q.g,p); sett(q.g,q.x,q.y,.95*sprett(p)); }); op(h10t,s===7?klem((t-k.veksle-.3)/.4):1);
        tipp(["","åpne","7 − 2"][svar]??svar,s===2&&t>k.apne+1.2,"Du svarte"); }; },
    oppgave:{ type:"veksle", liste:[[32,15],[41,26],[53,28]], tittel:([a,b])=>`${a} − ${b}`, klipp:([a,b])=>["o",`r-${a}-${b}`] }
  };
})();
