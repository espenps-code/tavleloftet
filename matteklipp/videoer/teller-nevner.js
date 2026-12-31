/* Video: Teller og nevner. Fem åttedeler av en pizza er igjen. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,tekst,brok,strimmel,pizza,tallerken,tippLapp}=MK.T;
  MK.videoer["teller-nevner"]={
    beskrivelse:"En pizza er delt i åtte like store stykker, og tre er spist. Nevneren er åtte, telleren er fem, og fem åttedeler er igjen.",
    scener:[{klipp:"teller-nevner-1"},{klipp:"teller-nevner-2",stopp:"tipp",hale:.2},{klipp:"teller-nevner-3",hale:.9},{klipp:"teller-nevner-4",hale:.9},{klipp:"teller-nevner-5",hale:1.2},{klipp:"teller-nevner-6",hale:1.2},{klipp:"teller-nevner-7",hale:.8}],
    tipp:{sporsmal:"Hvor stor del er igjen?",valg:[{v:1,t:"3/5"},{v:2,t:"5/8"},{v:3,t:"5/3"}]},
    bygg(svg){
      const fat=tallerken(svg,236), pz=pizza(svg,212,8), tom=pz.del.map((d,i)=>{ const e=lag(fat,"path",{d:MK.T.sektor(200,i,8),fill:"none",stroke:"#B9A98A","stroke-width":4,"stroke-dasharray":"9 9"}); return e; });
      const nr=pz.del.map((d,i)=>{ const e=gr(svg); lag(e,"circle",{r:24,fill:"#fff",stroke:F.GRONN,"stroke-width":4}); const x=tekst(e,i+1,0,12,32,F.GRONN); return {e,x}; });
      const br=brok(svg,5,8,170), nTeller=tekst(svg,"teller",0,0,42,F.ORANSJE,{"text-anchor":"start"}), nNevner=tekst(svg,"nevner",0,0,42,F.GRONN,{"text-anchor":"start"});
      const spist=brok(svg,3,8,96,F.DEMPET,F.DEMPET), sl=tekst(svg,"spist",0,0,36,F.DEMPET), il=tekst(svg,"igjen",0,0,36,F.ORANSJE);
      const st=strimmel(svg,{b:760,h:130,n:5}), sn=st.del.map((d,i)=>tekst(svg,i+1,480+d.x,122,38,F.GRONN)), b2=brok(svg,2,5,120), tipp=tippLapp(svg);
      const S={ pz:spor(1,[5,0,.4,0]), fram:spor(0,[0,m("atte",-.1),1.6,8],[1,0,.3,0]), sp:spor(0,[1,m("spist",-.6),1.2,3]), side:spor(0,[2,0,.6,1]), strek:spor(0,[2,m("under",-.5),.4,1]), nev:spor(0,[2,m("under",.6),.4,1]), atte:spor(0,[2,m("atte",-.1),.4,1]), tell:spor(0,[3,m("over",.6),.4,1]), fem:spor(0,[3,m("n1",0),.3,1]),
        navn:spor(1,[4,0,.4,0],[6,.3,.4,1]), rest:spor(0,[4,m("svar",-.1),.4,1]), spist:spor(0,[4,m("spist",-.1),.4,1]), br:spor(1,[5,0,.4,0],[6,.1,.4,1]), st:spor(0,[5,.1,.5,1],[6,0,.4,0]), del:spor(0,[5,m("fem",-.3),.6,1]), to:spor(0,[5,m("to",-.1),.8,2]), b2:spor(0,[5,m("svar",-.1),.4,1],[6,0,.3,0]) };
      const SPIST=[5,6,7];
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), inn=s?1:klem((t+.1)/.5), cx=480-v(S.side)*190, fram=v(S.fram), sp=v(S.sp), slutt=s===6;
        const vis=slutt?klem((t-.05)/.4):v(S.pz)*inn; op(fat,vis); sett(fat,cx,275); op(pz.g,vis); sett(pz.g,cx,275);
        pz.del.forEach((d,i)=>{ const j=SPIST.indexOf(i), b=j<0?0:klem(sp-j), pu=s===0?puls(t,k.atte+i*.19,.4):s===3?puls(t,[k.n1,k.n2,k.n3,k.n4,k.n5][i]??99,.5):s===4&&i<5?puls(t,k.svar,.8):s===6&&i<5?puls(t,k.teller+i*.12,.5):0; op(d.g,1-b); sett(d.g,Math.cos(d.m)*(14*pu+b*70),Math.sin(d.m)*(14*pu+b*70)); op(tom[i],j<0?0:b*(s>=1?1:0)); });
        nr.forEach((o,i)=>{ const d=pz.del[i], r=170, naa=[k.n1,k.n2,k.n3,k.n4,k.n5][i], a=s===0?klem(fram-i):s===2?klem((t-k.atte-i*.1)/.2):s===3?(i<5?klem((t-naa)/.2):0):0; op(o.e,a); sett(o.e,cx+Math.cos(d.m)*r,275+Math.sin(d.m)*r); const f=s===3?F.ORANSJE:F.GRONN; o.e.firstChild.setAttribute("stroke",f); o.x.setAttribute("fill",f); });
        const bx=700, by=270; br.vis(bx,by,v(S.br)*(s>1?1:0)); br.deler(v(S.fem),v(S.strek),v(S.atte)); if(s===3){ const n=[k.n1,k.n2,k.n3,k.n4,k.n5].filter(x=>t>=x).length; br.o.textContent=n||1; } else br.o.textContent=5;
        if(s===2) br.puls(1,puls(t,k.atte,.9)); if(s===3) br.puls(0,puls(t,k.n5,.9)); if(s===6){ br.puls(1,puls(t,k.nevner,1)); br.puls(0,puls(t,k.teller,1)); }
        op(nTeller,v(S.tell)*v(S.navn)); op(nNevner,v(S.nev)*v(S.navn)); [[nTeller,bx+78,by-46],[nNevner,bx+78,by+108]].forEach(([e,x,y])=>{ e.setAttribute("x",x); e.setAttribute("y",y); });
        const rest=v(S.rest)*(s===4?1:0), ss=v(S.spist)*(s===4?1:0); op(il,rest); il.setAttribute("x",bx); il.setAttribute("y",462); spist.vis(870,250,ss); op(sl,ss); sl.setAttribute("x",870); sl.setAttribute("y",372);
        op(st.g,v(S.st)); sett(st.g,480,205); st.del.forEach((d,i)=>{ st.fyll(i,klem(v(S.to)-i)); st.flytt(i,(i-2)*0,s===5?-puls(t,k.fem+i*.12,.4)*8:0); d.r.setAttribute("stroke-opacity",v(S.del)); }); sn.forEach((e,i)=>op(e,s===5?v(S.st)*klem((t-k.fem-i*.12)/.2):0));
        b2.vis(480,400,v(S.b2),1); tipp(["","3/5","5/8","5/3"][svar]??svar,s>1&&s<4); }; },
    oppgave:{ type:"skriv", liste:[[3,4,"pizza"],[5,6,"strimmel"],[4,9,"rute"]], tittel:()=>"Hvor mye er farget?", klipp:([t,n])=>["o",`r-${t}-${n}`] },
    skriv:([t,n,form])=>{ const b=MK.figur({form,deler:form==="rute"?[3,3]:n,farget:Array.from({length:t},(_,i)=>i)}); return { bilde:b, linjer:[[["t","n"]]], fasit:{t,n}, farger:{t:"b",n:"a"}, feil:f=>f.includes("n")?"nevner":"teller", gjelder:{nevner:["n"],teller:["t"]} }; }
  };
})();
