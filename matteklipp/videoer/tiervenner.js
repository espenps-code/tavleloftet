/* Video: Tiervenner. En eggekartong med ti plasser: sju egg, tre mangler. */
(function(){
  const {klem,puls,sprett}=MK, {F,gr,op,sett,lerp,tekst,stykke,egg,kartong,plassI,tid,tippLapp}=MK.T, A=F.ORANSJE, B=F.GRONN;
  MK.videoer["tiervenner"]={
    beskrivelse:"En eggekartong har plass til ti egg. Sju egg ligger i den, og tre mangler. Sju og tre er tiervenner.",
    scener:[{klipp:"tiervenner-1"},{klipp:"tiervenner-2",stopp:"tipp",hale:.2},{klipp:"tiervenner-3",hale:.9},{klipp:"tiervenner-4",hale:1},{klipp:"tiervenner-5",hale:1.2},{klipp:"tiervenner-6",hale:1.2},{klipp:"tiervenner-7",hale:1.4},{klipp:"tiervenner-8",hale:.8}],
    tipp:{sporsmal:"Hvor mange mangler?",valg:[2,3,4]},
    bygg(svg){
      const P=116, stor=gr(svg); kartong(stor,P); const e7=Array.from({length:10},(_,i)=>{ const g=gr(stor), [x,y]=plassI(i,P); egg(g,i<7?"a":"b"); return {g,i,x,y}; });
      const spm=[7,8,9].map(i=>{ const [x,y]=plassI(i,P); return tekst(stor,"?",x,y+22,64,"#fff"); }), nr=[7,8,9].map((i,j)=>{ const [x,y]=plassI(i,P); return tekst(stor,j+1,x,y+24,70,"#fff"); });
      const ti=tekst(svg,"10 plasser",480,470,62,F.BLEKK), E1=stykke(svg,[["7",A],[" + "],["3",B]],[[" = 10"]],92), E2=stykke(svg,[["3",B],[" + "],["7",A],[" = 10"]],[],92), venner=tekst(svg,"tiervenner",480,72,56,F.BLEKK);
      const par=[[9,1],[8,2],[6,4],[5,5]].map(([a,b],i)=>{ const g=gr(svg); kartong(g,56,"a".repeat(a)+"b".repeat(b)); const u=stykke(g,[[String(a),A],[" + "],[String(b),B]],[],56); u.vis(0,118,1); return {g,x:i%2?710:250,y:i<2?110:372}; });
      const hundre=Array.from({length:10},(_,i)=>{ const g=gr(svg); kartong(g,31,(i<7?"a":"b").repeat(10)); return {g,i,x:480+(i%5-2)*172,y:i<5?100:200}; }), E3=stykke(svg,[["70",A],[" + "],["30",B]],[[" = 100"]],92);
      const tipp=tippLapp(svg);
      return (s,t,k,svar)=>{ const T=tid(s,t,k), snu=T.e(4,"snu",-.1,1.1), sm=MK.myk(snu), slutt=s===7;
        op(stor,s===7?klem((t-.05)/.4):T.i(0,4)); sett(stor,480,slutt?255:242,slutt?.86:1-(s===4?.32*Math.sin(Math.PI*sm):0),s===4?180*sm:0);
        e7.forEach(q=>{ let v=0,dy=0,b=0; if(q.i<7){ const st=(s===1?k.sju-.5+q.i*.09:0), p=s===0?0:s>1?1:sprett(klem((t-st)/.4)); v=s===0||(s===1&&t<st)?0:1; dy=(1-p)*-60; }
          else if(s===3){ const st=k.stykke-.1+(q.i-7)*.25, p=sprett(klem((t-st)/.4)); v=t>st?1:0; dy=(1-p)*-60; } else v=s>3?1:0;
          if(slutt) b=puls(t,k.husk+(q.i<7?.1:.6),.7)*.12; if(s===4) b=T.p(4,"tre",q.i>6?-.1:.5,.6)*.14; op(q.g,v); sett(q.g,q.x,q.y+dy,P/62*(1+b),s===4?-180*sm:0); });
        spm.forEach((e,i)=>{ op(e,s===1?klem((t-k.sporsmal+.1-i*.1)/.3):s===2?1-klem((t-(k["n"+(i+1)]-.2))/.15):0); });
        nr.forEach((e,i)=>{ const st=k["n"+(i+1)]-.1; op(e,s===2?klem((t-st)/.2):s===3?1-klem((t-k.stykke+.1-i*.25)/.2):0); e.setAttribute("font-size",70*(1+(s===2?puls(t,st,.6)*.35:0))); });
        op(ti,s===0?klem((t-k.ti+.1)/.4):0); if(s===0) ti.setAttribute("font-size",62*(1+puls(t,k.ti,.7)*.2));
        E1.vis(480,470,s===3?klem((t-k.stykke+.1)/.4):s===4?1-klem((t-k.snu+.1)/.3):slutt?klem((t-.05)/.4):0,s===3?klem((t-k.stykke-.7)/.4):1); E2.vis(480,470,s===4?klem((t-k.tre+.1)/.4):s===5?1-klem(t/.3):0);
        op(venner,s===3?klem((t-k.venner+.1)/.3):s===4?1-klem(t/.3):slutt?klem((t-k.husk+.1)/.4):0); venner.setAttribute("font-size",56*(1+(s===3?puls(t,k.venner,.8)*.2:0)));
        par.forEach((q,i)=>{ const st=s===5?k["v"+(i+1)]-.2:0, p=s===5?klem((t-st)/.4):1; op(q.g,s===5?p:s===6?1-klem(t/.35):0); sett(q.g,q.x,q.y+(1-MK.myk(p))*24); });
        hundre.forEach(q=>{ const st=s===6?(q.i<7?k.sju-.2+q.i*.09:k.tre-.1+(q.i-7)*.16):0, p=s===6?klem((t-st)/.35):1; op(q.g,s===6?p:s===7?1-klem(t/.35):0); sett(q.g,q.x,q.y+90-(1-p)*24); });
        E3.vis(480,470,T.i(6)*T.e(6,"svar",-.1),s===6?klem((t-k.svar-.9)/.4):1);
        tipp(svar,s===2); }; },
    oppgave:{ type:"skriv", liste:[6,8,3], tittel:n=>`<span class="b">${n}</span> + ? = 10`, klipp:n=>["o","r-"+n] },
    skriv:n=>{ const b=e=>`<svg class="eggbilde" viewBox="-160 -72 320 144" role="img" aria-label="Kartong med ${n} egg">${MK.T.KARTONG(58,e)}</svg>`;
      return { bilde:b("a".repeat(n)), bildeFerdig:b("a".repeat(n)+"b".repeat(10-n)), linjer:[[String(n),"+","x","=","10"]], fasit:{x:10-n}, farger:{x:"a",[n]:"b"}, feil:()=>"tom", gjelder:{tom:["x"]} }; }
  };
})();
