/* Video: Minus på tallinja. En frosk hopper tilbake, og to frosker viser forskjellen. */
(function(){
  const {klem,puls,sprett,myk}=MK, {F,lag,gr,op,sett,tekst,stykke,frosk,tallinje,tid,tippLapp}=MK.T, O=F.ORANSJE, G=F.GRONN;
  MK.videoer["minus-tallinje"]={
    beskrivelse:"En frosk hopper tre tilbake fra tolv og havner på ni. To frosker på ni og tolv har forskjellen tre mellom seg.",
    scener:[{klipp:"minus-tallinje-1"},{klipp:"minus-tallinje-2",stopp:"tipp",hale:.2},{klipp:"minus-tallinje-3",hale:.8},{klipp:"minus-tallinje-4",hale:1.1},{klipp:"minus-tallinje-5",hale:1},{klipp:"minus-tallinje-6",hale:1.2},{klipp:"minus-tallinje-7",hale:1.4},{klipp:"minus-tallinje-8",hale:1.2}],
    tipp:{sporsmal:"Hvor havner frosken?",valg:[8,9,10]},
    bygg(svg){
      const Y=380, X=n=>78+n*62, linje=h=>tallinje(svg,{x0:78,enhet:62,fra:0,til:13,y:Y,hopp:h,hoyde:200,visBall:false});
      const a=linje([[12,11],[11,10],[10,9]]), b=linje([[9,10,G],[10,11,G],[11,12,G]]), f1=frosk(svg), f2=frosk(svg,"#E0A53A","#A87318");
      const E1=stykke(svg,[["12"],[" − "],["3",O]],[[" = 9"]],96), E2=stykke(svg,[["12"],[" − "],["9"]],[[" = "],["3",G]],96), spm=tekst(svg,"3 tilbake",0,0,46,O), sp2=tekst(svg,"?",X(10.5),270,96,G);
      const pil=lag(svg,"path",{d:`M${X(12)-20} 244H${X(9)}M${X(9)+26} 222L${X(9)-2} 244L${X(9)+26} 266`,fill:"none",stroke:O,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"});
      const c=tallinje(svg,{x0:120,enhet:90,fra:46,til:54,y:Y,hopp:[[48,50,G],[50,52,G]],hoyde:120,etikett:"+2",visBall:false}), E3=stykke(svg,[["52"],[" − "],["48"]],[[" = "],["4",G]],96), c1=frosk(svg), c2=frosk(svg,"#E0A53A","#A87318");
      const H=[[190,"Gå tilbake","12 − 3",[[12,11],[11,10],[10,9]],O,8],[440,"Finn forskjellen","12 − 9",[[9,10,G],[10,11,G],[11,12,G]],G,8]].map(([y,n,s,h,f])=>{ const g=gr(svg); tekst(g,n,40,y-62,46,f,{"text-anchor":"start"}); tekst(g,s,40,y+6,56,F.BLEKK,{"text-anchor":"start"}); const l=tallinje(g,{x0:500,enhet:74,fra:8,til:13,y:y-20,hopp:h,hoyde:84,visBall:false}); return {g,l}; });
      const tipp=tippLapp(svg);
      return (s,t,k,svar)=>{ const T=tid(s,t,k), N=n=>T.e(2,"n"+n,-.2,.6), h=s===3?T.e(3,"tilbake",-.5,.5)+T.e(3,"tilbake",.05,.5)+T.e(3,"tilbake",.6,.5):s>3?3:N(1)+N(2)+N(3), hopp=p=>Math.sin(Math.PI*(p%1))*64;
        op(a.g,s<4?(s?1:klem((t+.1)/.4)):T.i(3,3)); a.sett(s===2||s===3?h:0,s<4?1:0);
        const inn=s?1:sprett(klem((t-k.tolv+.7)/.5)); op(f1,s===0?(t>k.tolv-.7?1:0):T.i(0,5)); sett(f1,s<4?X(12-h):X(12),Y-4-(s===2||s===3?hopp(h):0)-(1-inn)*120-(T.p(3,"tolv")+T.p(4,"tolv"))*22,1.25);
        op(spm,s===1?klem((t-k.sporsmal+.1)/.4):s===2?1-klem((t-k.n1+.3)/.2):0); spm.setAttribute("x",X(10.5)); spm.setAttribute("y",206); op(pil,s===1?klem((t-k.sporsmal+.1)/.4):s===2?1-klem((t-k.n1+.3)/.2):0);
        E1.vis(480,130,T.i(3)*T.e(3,"stykke"),1);
        op(b.g,T.i(4,5)); b.sett(s===5?T.e(5,"tre",-.5,.4)+T.e(5,"tre",-.1,.4)+T.e(5,"tre",.3,.4):s>5?3:0,s===4&&t>k.ni?1:s===5?1:0,T.p(5,"forskjell")); b.tall[12].setAttribute("fill",F.BLEKK); b.tall[12].setAttribute("font-size",46);
        op(f2,s===4?klem((t-k.ni+.2)/.3):s===5?1:s===6?1-klem(t/.35):0); sett(f2,X(9),Y-4-T.p(4,"ni")*22,1.25);
        op(sp2,s===4?klem((t-k.mellom+.1)/.4):s===5?1-klem((t-k.tre+.6)/.2):0); E2.vis(480,130,T.i(5)*T.e(5,"svar",-.9),s===5?klem((t-k.svar+.1)/.4):1);
        op(c.g,T.i(6)); c.sett(T.e(6,"h1",-.1,.7)+T.e(6,"h2",-.1,.7),1,T.p(6,"svar")); [[c1,52],[c2,48]].forEach(([e,n])=>{ op(e,T.i(6)); sett(e,120+(n-46)*90,Y-4,1.25); }); E3.vis(480,130,T.i(6)*T.e(6,"stykke"),s===6?klem((t-k.svar+.1)/.4):1);
        H.forEach((q,i)=>{ const mk=["tilbake","forskjell"][i], st=s===7?klem((t-k[mk]+.5)/.4):0; op(q.g,st); q.l.sett(s===7?klem((t-k[mk]+.1)/.4)+klem((t-k[mk]-.3)/.4)+klem((t-k[mk]-.7)/.4):0,0); });
        tipp(svar,s===2||s===3); }; },
    oppgave:{ type:"skriv", liste:[[11,4,3,13],[21,18,14,24],[63,58,55,65]], tittel:([a,b])=>`${a} − ${b}`, klipp:([a,b])=>["o",`r-${a}-${b}`] },
    skriv:([a,b,fra,til])=>{ const naer=a-b<b, E=640/(til-fra), X=n=>40+(n-fra)*E, Y=150, start=naer?b:a, n=naer?a-b:b, r=naer?1:-1;
      const bilde=ferdig=>`<svg class="linjebilde" viewBox="0 0 720 206" role="img" aria-label="Tallinje fra ${fra} til ${til}"><path d="M14 ${Y}H706" stroke="#6A7B75" stroke-width="5" stroke-linecap="round"/>${Array.from({length:til-fra+1},(_,i)=>`<path d="M${X(fra+i)} ${Y-12}V${Y+12}" stroke="#6A7B75" stroke-width="4" stroke-linecap="round"/><text x="${X(fra+i)}" y="${Y+46}" text-anchor="middle" font-size="27" font-weight="700" font-family="Fredoka, sans-serif" fill="${ferdig&&(fra+i===a||fra+i===start+r*n)||fra+i===a||(naer&&fra+i===b)?F.BLEKK:"#6A7B75"}">${fra+i}</text>`).join("")}${ferdig?Array.from({length:n},(_,i)=>{ const p=X(start+r*i), q=X(start+r*(i+1)); return `<path d="M${p} ${Y-14}Q${(p+q)/2} ${Y-86} ${q} ${Y-14}" fill="none" stroke="${naer?F.GRONN:F.ORANSJE}" stroke-width="7" stroke-linecap="round"/>`; }).join(""):""}<g transform="translate(${X(ferdig&&!naer?a-b:a)} ${Y-4})">${MK.T.FROSK()}</g>${naer?`<g transform="translate(${X(b)} ${Y-4})">${MK.T.FROSK("#E0A53A","#A87318")}</g>`:""}</svg>`;
      return { bilde:bilde(false), bildeFerdig:bilde(true), linjer:[[String(a),"−",String(b),"=","x"]], fasit:{x:a-b}, farger:{x:"b"}, feil(){ const x=+document.querySelector(".oppgave [data-f=x]").textContent; return Math.abs(x-(a-b))===1?"strek":"tell"; }, gjelder:{strek:["x"],tell:["x"]} }; }
  };
})();
