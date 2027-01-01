/* Video: Pluss og minus henger sammen. Et tog med 13 vogner kjører inn i en tunnel. 8 er utenfor. */
(function(){
  const {klem,puls,sprett,myk}=MK, {F,lag,gr,op,sett,lerp,blend,tekst,stykke,tid,tippLapp}=MK.T, G=F.GRONN, O=F.ORANSJE, W=56, X=i=>62+i*W, Y=300, NOY="#6F8F9C";
  MK.videoer["pluss-minus-sammen"]={
    beskrivelse:"Et tog har tretten vogner. Åtte er utenfor tunnelen, og fem er inni. Åtte pluss fem er tretten, og tretten minus åtte er fem.",
    scener:[{klipp:"pluss-minus-sammen-1",hale:1.2},{klipp:"pluss-minus-sammen-2",stopp:"tipp",hale:.2},{klipp:"pluss-minus-sammen-3",hale:1.2},{klipp:"pluss-minus-sammen-4",hale:1.4},{klipp:"pluss-minus-sammen-5",hale:1.2},{klipp:"pluss-minus-sammen-6",hale:1.2},{klipp:"pluss-minus-sammen-7",hale:2.2}],
    tipp:{sporsmal:"Hvor mange er i tunnelen?",valg:[4,5,6]},
    bygg(svg){
      const tog=gr(svg), skinne=lag(tog,"line",{x1:-20,x2:980,y1:Y+34,y2:Y+34,stroke:"#8C7A5E","stroke-width":7}), sviller=Array.from({length:22},()=>lag(tog,"rect",{y:Y+37,width:24,height:9,rx:3,fill:"#B9A27C"}));
      const hjul=(g,x)=>{ const e=lag(g,"circle",{cx:x,cy:22,r:9,fill:F.BLEKK}); return e; };
      const vogner=Array.from({length:13},(_,i)=>{ const g=gr(tog); lag(g,"path",{d:"M-28 14H28",stroke:F.BLEKK,"stroke-width":5}); const r=lag(g,"rect",{x:-24,y:-26,width:48,height:40,rx:8,fill:NOY}); hjul(g,-12); hjul(g,12); const n=tekst(g,i<8?i+1:i-7,0,4,27,"#fff"); return {g,r,n,i}; });
      const lok=gr(tog); lag(lok,"path",{d:"M-30 14V-46H4V-26H40Q52 -26 52 -8V14Z",fill:"#B65C7A"}); lag(lok,"rect",{x:-22,y:-38,width:18,height:16,rx:3,fill:"#FFF7E6"}); lag(lok,"rect",{x:24,y:-46,width:14,height:22,rx:3,fill:F.BLEKK}); [-14,12,36].forEach(x=>hjul(lok,x));
      const fjell=gr(tog); const bakke=lag(fjell,"path",{d:`M0 ${Y+38}V200Q30 70 190 60T420 130T560 ${Y+38}Z`,fill:"#7FA06F"}); lag(fjell,"path",{d:`M0 ${Y+38}V${Y-46}Q0 ${Y-96} 0 ${Y-46}`,fill:"none"}); const portal=lag(fjell,"path",{d:`M-16 ${Y+38}V${Y-44}Q-16 ${Y-74} 14 ${Y-74}H26V${Y+38}Z`,fill:"#5A6B6D"}), spm=tekst(fjell,"?",200,230,130,"#fff");
      const klamme=(x1,x2,y,ned)=>`M${x1} ${y}Q${x1} ${y+ned} ${x1+16} ${y+ned}H${x2-16}Q${x2} ${y+ned} ${x2} ${y}`, k13=gr(tog); lag(k13,"path",{d:klamme(X(0)-24,X(12)+24,Y-44,-20),fill:"none",stroke:F.BLEKK,"stroke-width":6,"stroke-linecap":"round"}); tekst(k13,"13",(X(0)+X(12))/2,Y-82,72,F.BLEKK);
      const k8=gr(tog); lag(k8,"path",{d:klamme(X(0)-24,X(7)+22,Y-44,-20),fill:"none",stroke:G,"stroke-width":6,"stroke-linecap":"round"}); tekst(k8,"8",(X(0)+X(7))/2,Y-82,72,G);
      const E=stykke(svg,[["8",G],[" + "],["?",O],[" = 13"]],[],84), M=stykke(svg,[["13"],[" − "],["8",G]],[[" = "],["5",O]],84);
      /* hele og deler */
      const mod=gr(svg), del=(x,y,n,f,b)=>{ const g=gr(mod); lag(g,"rect",{width:n*W-6,height:96,rx:16,fill:b,stroke:f,"stroke-width":6}); tekst(g,n,(n*W-6)/2,70,64,f); sett(g,x,y); return {g,x,y,w:n*W-6}; }, hel=del(119,40,13,F.BLEKK,"#fff"), d8=del(119,150,8,G,F.MINT), d5=del(119+8*W,150,5,O,"#FBE3CC");
      const fire=[[["8",G],[" + "],["5",O],[" = 13"]],[["5",O],[" + "],["8",G],[" = 13"]],[["13 − "],["5",O],[" = "],["8",G]],[["13 − "],["8",G],[" = "],["5",O]]].map(d=>stykke(svg,d,[],72));
      const H=stykke(svg,[["13"],[" − "],["8",G],[" = "]],[["5",O]],104), bob=gr(svg); lag(bob,"rect",{x:-250,y:-78,width:500,height:150,rx:62,fill:F.MINT,stroke:G,"stroke-width":5}); [[-130,-108,17],[-92,-146,11]].forEach(([x,y,r])=>lag(bob,"circle",{cx:x,cy:y,r,fill:F.MINT,stroke:G,"stroke-width":5})); sett(bob,480,390); const B=stykke(svg,[["8",G],[" + "],["?",O],[" = 13"]],[],84);
      const tipp=tippLapp(svg);
      return (s,t,k,svar)=>{ const T=tid(s,t,k); op(tog,T.i(0,3)*(s?1:1));
        const kjor=s?1:MK.myk(klem((t-k.tunnel+.9)/2)), fart=s===0?Math.min(t,k.tunnel+1.1):0, vind=s===0&&t<k.tunnel+1.1?1:0; sviller.forEach((e,i)=>e.setAttribute("x",((i*46-fart*150)%1012+1012)%1012-30));
        const F8=T.e(1,"atte"), F5=T.e(2,"fem"), aap=T.e(2,"fem",-.2,.6);
        vogner.forEach(q=>{ const ute=q.i<8, inn=s?1:sprett(klem((t-k.tretten+.6-q.i*.04)/.4)); op(q.g,s||t>k.tretten-.6+q.i*.04?1:0); q.r.setAttribute("fill",blend(NOY,ute?G:O,ute?F8*(s===1?klem((t-k.atte+.2-q.i*.06)/.2):1):F5)); op(q.n,ute?(s===1?klem((t-k.atte+.2-q.i*.06)/.2):s>1?1:0):s===2?klem((t-k.fem-.1-(q.i-8)*.12)/.2):s>2?1:0); sett(q.g,X(q.i),Y-(1-inn)*30+Math.sin(t*14+q.i)*1.2*vind-(s===2&&!ute?puls(t,k.fem+(q.i-8)*.12,.5)*12:0)); });
        sett(lok,X(13)+8,Y+Math.sin(t*14)*1.2*vind); op(fjell,1); sett(fjell,lerp(1010,X(7)+36,kjor),0); [bakke,portal].forEach((e,i)=>e.setAttribute("opacity",1-aap*(i?.86:.8))); op(spm,s===1?klem((t-k.sporsmal+.1)/.3):s===2?1-aap:0);
        op(k13,s===0?klem((t-k.tretten-.5)/.3)*(1-klem((t-k.tunnel+.7)/.3)):s===3?klem((t-.05)/.4):0); op(k8,s===1?klem((t-k.atte-.5)/.3):s===2?1:0);
        E.vis(480,480,s===2?klem((t-k.noe+.1)/.4):0); E.d[2].textContent=s===2&&t>k.fem-.1?"5":"?"; if(s===2) E.puls(2,puls(t,k.fem,.8)); M.vis(480,480,s===3?klem((t-k.minus+.1)/.4):s===4?1-klem(t/.3):0,s===3?klem((t-k.svar+.1)/.4):1);
        op(mod,T.i(4,5)); [[hel,s===4?klem((t-k.hele+.1)/.4):1],[d8,s===4?klem((t-k.deler+.1)/.4):1],[d5,s===4?klem((t-k.deler-.4)/.4):1]].forEach(([q,v],i)=>{ op(q.g,v); const ned=(1-(s===4?0:s===5?MK.myk(klem(t/.5)):1))*110, b=(s===5?(puls(t,k[i?"p1":"m1"]??0,.01)):0); sett(q.g,q.x,q.y+ned-(1-v)*20+b); });
        fire.forEach((u,i)=>u.vis(i%2?710:250,i<2?356:470,T.i(5)*T.e(5,["p1","p2","m1","m2"][i])));
        const lost=s===6?klem((t-k.husk-1.4)/.4):0; H.vis(480,190,T.i(6),lost); op(bob,s===6?klem((t-k.husk+.3)/.4):0); B.vis(480,418,s===6?klem((t-k.husk+.3)/.4):0); B.d[2].textContent=s===6&&t>k.husk+1.3?"5":"?"; if(s===6) B.puls(2,puls(t,k.husk+1.3,.7));
        tipp(svar,s===2||s===3); }; },
    oppgave:{ type:"skriv", liste:[[14,9],[12,7],[16,9]], tittel:([n,a])=>`${n} − <span class="a">${a}</span>`, klipp:([n,a])=>["o",`r-${n}-${a}`] },
    skriv:([n,a])=>({ bilde:MK.T.trekant(n,a,"?"), bildeFerdig:MK.T.trekant(n,a,n-a), linjer:[[String(a),"+","g","=",String(n)],[String(n),"−",String(a),"=","d"]], fasit:{g:n-a,d:n-a}, farger:{g:"b",d:"b",[a]:"a"}, feil:f=>f.includes("g")?"pluss":"samme", gjelder:{pluss:["g"],samme:["d"]} })
  };
})();
