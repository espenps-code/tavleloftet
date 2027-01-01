/* Video: Over tieren. 8 + 5: fyll kartongen først, så ligger det tre igjen. */
(function(){
  const {klem,puls,sprett,myk}=MK, {F,lag,gr,op,sett,lerp,tekst,stykke,egg,kartong,plassI,bue,tallinje,tid,tippLapp}=MK.T, A=F.ORANSJE, B=F.GRONN;
  /* bord(a,b): a brune egg i kartongen, b hvite på bordet. fly(i) = 0..1 for hvert hvitt egg som går i kartongen */
  function bord(svg,a,b){ const P=88, KX=300, KY=205, g=gr(svg); sett(kartong(g,P),KX,KY); lag(g,"rect",{x:590,y:92,width:330,height:226,rx:34,fill:"#F6EBD3"});
    const hel=(i,p=P)=>{ const [x,y]=plassI(i,p); return [KX+x,KY+y]; }, ut=i=>{ const r=i<3?0:1, n=r?b-3:Math.min(3,b), j=r?i-3:i; return [755+(j-(n-1)/2)*92,r?262:152]; };
    const brune=Array.from({length:a},(_,i)=>({g:egg(gr(g),"a").parentNode,i,pos:hel(i)})), hvite=Array.from({length:b},(_,i)=>({g:egg(gr(g),"b").parentNode,i,fra:ut(i),til:a+i<10?hel(a+i):null}));
    return {g,brune,hvite, vis(fly,innA,innB,pulsA=()=>0,pulsB=()=>0){ brune.forEach(q=>{ const p=innA(q.i); op(q.g,p>0?1:0); sett(q.g,q.pos[0],q.pos[1]-(1-sprett(p))*50,P/62*(1+pulsA(q.i)*.14)); });
      hvite.forEach(q=>{ const p=innB(q.i), f=q.til?myk(fly(q.i)):0, [x,y]=q.til?bue(q.fra,q.til,f,90):q.fra; op(q.g,p>0?1:0); sett(q.g,x,y-(1-sprett(p))*50,P/62*(1+pulsB(q.i)*.14)); }); }}; }
  MK.videoer["over-tieren"]={
    beskrivelse:"Åtte egg ligger i kartongen og fem på bordet. To egg fyller kartongen, og tre blir igjen. Ti pluss tre er tretten.",
    scener:[{klipp:"over-tieren-1"},{klipp:"over-tieren-2",stopp:"tipp",hale:.2},{klipp:"over-tieren-3",hale:.7},{klipp:"over-tieren-4",hale:1.3},{klipp:"over-tieren-5",hale:1.2},{klipp:"over-tieren-6",hale:1.3},{klipp:"over-tieren-7",hale:1.4},{klipp:"over-tieren-8",hale:1}],
    tipp:{sporsmal:"Hvor mange til sammen?",valg:[12,13,14]},
    bygg(svg){
      const U=bord(svg,8,5), V=bord(svg,9,6), E=stykke(svg,[["8",A],[" + "],["5",B]],[],92), E2=stykke(svg,[["8",A],[" + "],["2",B],[" = 10"]],[],92), E3=stykke(svg,[["10"],[" + "],["3",B]],[[" = 13"]],92), spm=tekst(svg,"?",480,0,1,F.BLEKK);
      const L=tallinje(svg,{x0:70,enhet:55,fra:0,til:15,y:400,hopp:[[8,10,B],[10,13,B]],hoyde:120,farge:A}); L.buer[0].lapp.textContent="+2"; L.buer[1].lapp.textContent="+3"; const EL=stykke(svg,[["8",A],[" + "],["5",B]],[[" = 13"]],92);
      const W=stykke(svg,[["9",A],[" + "],["6",B]],[],92), W2=stykke(svg,[["10"],[" + "],["5",B]],[[" = 15"]],92);
      const steg=["Fyll opp til 10","Legg til resten"].map((x,i)=>{ const g=gr(svg); lag(g,"circle",{r:30,fill:B}); tekst(g,i+1,0,13,38,"#fff"); tekst(g,x,48,15,46,F.BLEKK,{"text-anchor":"start"}); return g; });
      const tipp=tippLapp(svg);
      return (s,t,k,svar)=>{ const T=tid(s,t,k), slutt=s===7; op(spm,0);
        op(U.g,slutt?klem((t-.05)/.4):T.i(0,4)); const fly=i=>slutt?klem((t-k.fyll+.1-i*.2)/.7):T.e(3,"flytt",i*.25,.8);
        U.vis(fly,i=>s?1:klem((t-k.atte+.5-i*.06)/.35),i=>s?1:klem((t-k.fem+.4-i*.09)/.35),i=>T.p(4,"full",i*.03,.5),i=>i<2?T.p(3,"mangler",.2,.8)+T.p(4,"full",.25,.5):T.p(4,"tre",0,.8)+(slutt?puls(t,k.rest,.9):0));
        E.vis(480,455,s===0?klem((t-k.fem-.5)/.4):s<3?1:s===3?1-klem((t-k.mangler+.1)/.3):0); E2.vis(480,455,s===3?klem((t-k.mangler-.3)/.4):s===4?1-klem((t-k.tre+.2)/.3):0); E3.vis(480,455,s===4?klem((t-k.tre-.2)/.4):s===5?1-klem(t/.3):0,s===4?klem((t-k.svar+.1)/.4):1);
        op(L.g,T.i(5)); L.sett(T.e(5,"h1",-.1,.7)+T.e(5,"h2",-.1,.7),1); EL.vis(480,120,T.i(5),T.e(5,"h2",.8,.4));
        op(V.g,T.i(6)); V.vis(i=>i<1?T.e(6,"en",0,.8):0,()=>1,()=>1,()=>0,i=>i<1?T.p(6,"en",-.1,.6):T.p(6,"fem",(i-1)*.06,.6)); W.vis(480,455,T.i(6)*T.e(6,"stykke")*(1-T.e(6,"fem",.5,.3))); W2.vis(480,455,T.i(6)*T.e(6,"fem",.9,.4),s===6?klem((t-k.svar+.1)/.4):1);
        steg.forEach((e,i)=>{ op(e,slutt?klem((t-k[["fyll","rest"][i]]+.1)/.4):0); sett(e,[86,560][i],440); });
        tipp(svar,s>1&&s<5); }; },
    oppgave:{ type:"skriv", liste:[[9,4],[8,6],[7,5]], tittel:([a,b])=>`<span class="b">${a}</span> + <span class="a">${b}</span>`, klipp:([a,b])=>["o",`r-${a}-${b}`] },
    skriv:([a,b])=>{ const f=10-a, bilde=(inne,ute)=>`<svg class="eggbilde" viewBox="-160 -72 320 ${ute?210:210}" role="img" aria-label="${a} egg i kartongen og ${b} på bordet">${MK.T.KARTONG(58,"a".repeat(a)+"b".repeat(inne))}${Array.from({length:ute},(_,i)=>MK.T.EGG("b",(i-(ute-1)/2)*48,106,.92)).join("")}</svg>`;
      return { bilde:bilde(0,b), bildeFerdig:bilde(f,b-f), linjer:[[String(a),"+","f","=","10"],["10","+","r","=","s"]], fasit:{f,r:b-f,s:a+b}, farger:{f:"a",r:"a",[a]:"b"}, feil:g=>g.includes("f")?"fyll":g.includes("r")?"igjen":"sum", gjelder:{fyll:["f"],igjen:["r"],sum:["s"]} }; }
  };
})();
