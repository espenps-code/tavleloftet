/* Video: Pluss med store tall. 28 + 35 med fulle kartonger (tiere) og løse egg (enere). */
(function(){
  const {klem,puls,sprett,myk}=MK, {F,lag,gr,op,sett,lerp,tekst,stykke,egg,kartong,plassI,bue,barn,tid,tippLapp}=MK.T, G=F.GRONN, O=F.ORANSJE, P=30;
  MK.videoer["store-pluss"]={
    beskrivelse:"Maja har tjueåtte egg og Emil har trettifem. Fem fulle kartonger og tretten løse egg blir seks kartonger og tre løse. Det er sekstitre.",
    scener:[{klipp:"store-pluss-1"},{klipp:"store-pluss-2",stopp:"tipp",hale:.2},{klipp:"store-pluss-3",hale:.8},{klipp:"store-pluss-4",hale:1},{klipp:"store-pluss-5",hale:1},{klipp:"store-pluss-6",hale:1.2},{klipp:"store-pluss-7",hale:1.4},{klipp:"store-pluss-8",hale:1.2}],
    tipp:{sporsmal:"Hvor mange til sammen?",valg:[53,63,73]},
    bygg(svg){
      const alt=gr(svg), hode=[["Maja",[["2",G],["8",O]],0],["Emil",[["3",G],["5",O]],1]].map(([n,d,i])=>{ const g=gr(alt); sett(barn(g,i),0,0,.62); tekst(g,n,60,2,34,F.DEMPET,{"text-anchor":"start"}); const u=stykke(g,d,[],80); return {g,u,x:i?560:80}; });
      const skille=lag(alt,"line",{x1:480,x2:480,y1:40,y2:490,stroke:"#E3D8BC","stroke-width":5,"stroke-linecap":"round"});
      /* kartonger: [fra, til] */
      const MAAL=[[135,95],[315,95],[135,185],[315,185],[135,275],[315,275]], K=[[115,206],[115,296],[595,206],[595,296],[595,386]].map((fra,i)=>({g:kartong(alt,P,"a".repeat(10)),fra,til:MAAL[i],i}));
      const ny=kartong(alt,P); sett(ny,...MAAL[5]);
      const LM=i=>[560+(i%5)*76,100+Math.floor(i/5)*84], fraL=i=>i<8?[262+(i%3)*66,206+Math.floor(i/3)*76]:[742+((i-8)%3)*66,206+Math.floor((i-8)/3)*76];
      const lose=Array.from({length:13},(_,i)=>{ const [x,y]=plassI(i,P); return {g:egg(gr(alt),"a").parentNode,i,fra:fraL(i),til:LM(i),inn:i<10?[MAAL[5][0]+x,MAAL[5][1]+y]:null}; });
      const tT=tekst(alt,"50",225,425,96,G), tE=tekst(alt,"13",715,425,96,O), pl=tekst(alt,"+",480,425,80,F.BLEKK), sum=stykke(alt,[["6",G],["3",O]],[],120);
      const linjer=[[["20",G],[" + "],["30",G],[" = "],["50",G]],[["8",O],[" + "],["5",O],[" = "],["13",O]],[["50",G],[" + "],["13",O],[" = "],["63"]]].map(d=>stykke(svg,d,[],80)), topp=stykke(svg,[["2",G],["8",O],[" + "],["3",G],["5",O]],[],64), strek=lag(svg,"line",{x1:300,x2:660,y1:322,y2:322,stroke:"#D9CDAE","stroke-width":5,"stroke-linecap":"round"});
      const h1=gr(svg), h2=gr(svg), h3=gr(svg); sett(kartong(h1,40,"a".repeat(10)),0,0); tekst(h1,"tiere",0,104,52,G); [[-46,0],[0,0],[46,0]].forEach(([x,y])=>sett(egg(gr(h2),"a").parentNode,x,y,1)); tekst(h2,"enere",0,104,52,O);
      Array.from({length:10},(_,i)=>{ const [x,y]=plassI(i,42); sett(egg(gr(h3),"a").parentNode,-230+x,y,.7); }); lag(h3,"path",{d:"M-90 0H-10M-34 -22L-8 0L-34 22",fill:"none",stroke:F.BLEKK,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"}); sett(kartong(h3,40,"a".repeat(10)),140,0);
      const tipp=tippLapp(svg);
      return (s,t,k,svar)=>{ const T=tid(s,t,k); op(alt,T.i(0,5));
        hode.forEach((q,i)=>{ op(q.g,s<2?(s?1:klem((t-k[i?"b":"a"]+.7)/.4)):1-T.e(2,"to",-.4,.3)); sett(q.g,q.x,76); q.u.vis(260,26,s?1:klem((t-k[i?"b":"a"]+.1)/.3)); }); op(skille,s<2?1:1-T.e(2,"to",-.4,.3));
        K.forEach(q=>{ const st=s?0:k[q.i<2?"a":"b"]-.3+(q.i%3)*.12, v=s?1:klem((t-st)/.35), p=myk(T.e(2,"to",(q.i<2?-.1:-.6)+(q.i%3)*.08,.7)), [x,y]=bue(q.fra,q.til,p,30); op(q.g,v); sett(q.g,x,y,1+T.p(5,"seks",q.i*.05,.5)*.08); });
        const fy=T.e(4,"fyll",-.2,.4); op(ny,fy); 
        lose.forEach(q=>{ const st=s?0:k[q.i<8?"a":"b"]+(q.i%8)*.06, v=s?1:klem((t-st)/.3), p=myk(T.e(2,"to",-.3+q.i*.03,.7)), f=q.inn?myk(T.e(4,"fyll",.2+q.i*.09,.6)):0; let [x,y]=bue(q.fra,q.til,p,30); if(q.inn){ const a=bue([x,y],q.inn,f,60); x=a[0]; y=a[1]; }
          const b=(s===3?puls(t,k.lose+q.i*.04,.6)*.16+puls(t,k.tretten,.8)*.12:0)+(q.inn?0:(T.p(4,"tre",0,.8)+T.p(5,"tre",0,.7))*.16); op(q.g,v); sett(q.g,x,y,lerp(1,P/62,f)*(1+b)); });
        const byttet=s>4||(s===4&&t>k.tre-.1); tT.textContent=s>4||(s===4&&t>k.fyll+1.5)?"60":"50"; tE.textContent=byttet?"3":"13"; const ts=s===5?klem((t-k.svar+.1)/.4):s>5?1:0;
        op(tT,T.e(2,"femti")*(1-ts)); op(tE,T.e(3,"tretten")*(1-ts)); op(pl,T.e(3,"tretten")*(1-ts)); tT.setAttribute("font-size",96*(1+(s===4?puls(t,k.fyll+1.5,.7):0)*.25)); tE.setAttribute("font-size",96*(1+T.p(4,"tre",-.1,.7)*.25)); sum.vis(480,450,ts,1,1+(s===5?puls(t,k.svar+.1,.8)*.12:0));
        topp.vis(480,86,T.i(6)); op(strek,T.i(6)*T.e(6,"l3")); linjer.forEach((u,i)=>u.vis(480,[196,292,420][i],T.i(6)*T.e(6,"l"+(i+1))));
        op(h1,s===7?klem((t-k.tiere+.1)/.4):0); sett(h1,270,120); op(h2,s===7?klem((t-k.enere+.1)/.4):0); sett(h2,700,120); op(h3,s===7?klem((t-k.enere-1)/.4):0); sett(h3,520,400,1+(s===7?puls(t,k.ny,.8)*.06:0));
        tipp(svar,s>1&&s<6); }; },
    oppgave:{ type:"skriv", liste:[[27,15],[36,28],[45,37]], tittel:([a,b])=>`${a} + ${b}`, klipp:([a,b])=>["o",`r-${a}-${b}`] },
    skriv:([a,b])=>{ const T=x=>x-x%10, tall=(n,y)=>{ const t=Math.floor(n/10), e=n%10; return Array.from({length:t},(_,i)=>MK.T.KARTONG(16,"a".repeat(10),46+(i%2)*92,y+20+Math.floor(i/2)*42)).join("")+Array.from({length:e},(_,i)=>MK.T.EGG("a",216+(i%5)*26,y+18+Math.floor(i/5)*34,.56)).join(""); };
      const b0=`<svg class="eggbilde" viewBox="0 0 340 196" role="img" aria-label="${a} egg og ${b} egg i kartonger og løse">${tall(a,4)}<path d="M4 98H336" stroke="#E3D8BC" stroke-width="3"/>${tall(b,106)}</svg>`;
      return { bilde:b0, linjer:[[String(T(a)),"+",String(T(b)),"=","t"],[String(a%10),"+",String(b%10),"=","e"],[String(a),"+",String(b),"=","s"]], fasit:{t:T(a)+T(b),e:a%10+b%10,s:a+b}, farger:{t:"a",e:"b"}, feil:g=>g.includes("t")?"tiere":g.includes("e")?"enere":"sum", gjelder:{tiere:["t"],enere:["e"],sum:["s"]} }; }
  };
})();
