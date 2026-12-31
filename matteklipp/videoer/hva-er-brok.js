/* Video: Hva er en brøk? En kake deles rettferdig i fire. Et flagg viser at delene må være like store. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,tekst,barn,brok,rekke,strimmel,tippLapp}=MK.T;
  /* sjokoladekake i form, delt i gitte andeler. Strøet følger delen det ligger på */
  const STRO=Array.from({length:42},(_,i)=>[(i%14+.5+Math.sin(i*7.7)*.32)/14,(Math.floor(i/14)+.5+Math.sin(i*4.3+1)*.36)/3,["#F4B942","#E3F4F1","#E58A8A"][i%3],i*47]);
  function kake(f,b,h,andeler){ const g=gr(f); let p=0; const del=andeler.map(w=>{ const e=gr(g), W=w*b, x=-b/2+p*b+W/2; lag(e,"rect",{x:-W/2+1.5,y:-h/2+7,width:W-3,height:h,rx:8,fill:"#4A2A16"}); const r=lag(e,"rect",{x:-W/2+1.5,y:-h/2,width:W-3,height:h,rx:8,fill:"#7A4A2A"});
      STRO.forEach(([a,c,fa,v])=>{ const X=(a-p)*b-W/2, Y=(c-.5)*(h-34); if(a>=p&&a<p+w&&Math.abs(X)<W/2-14) lag(e,"rect",{x:-6,y:-2.5,width:12,height:5,rx:2.5,fill:fa,transform:`translate(${X} ${Y}) rotate(${v})`}); }); p+=w; sett(e,x,0); return {g:e,x,w:W,r}; }); return {g,del}; }
  MK.videoer["hva-er-brok"]={
    beskrivelse:"En kake deles i fire like store deler, og hver del er en firedel. Et flagg med tre ulike store striper viser at delene må være like store.",
    scener:[{klipp:"hva-er-brok-1"},{klipp:"hva-er-brok-2",stopp:"tipp",hale:.2},{klipp:"hva-er-brok-3",hale:.9},{klipp:"hva-er-brok-4",hale:1},{klipp:"hva-er-brok-5",hale:1.2},{klipp:"hva-er-brok-6",hale:1.2},{klipp:"hva-er-brok-7",hale:.8}],
    tipp:{sporsmal:"Hvilken kake er delt rettferdig?",valg:[{v:1,t:"Den første"},{v:2,t:"Den i midten"},{v:3,t:"Den siste"}]},
    bygg(svg){
      const hel=kake(svg,540,200,[1]), B=[0,1,2,3].map(i=>{ const e=barn(svg,i); return e; });
      const K=[kake(svg,250,150,[.55,.15,.15,.15]),kake(svg,250,150,[.25,.25,.25,.25]),kake(svg,250,150,[1/3,1/3,1/3])], KX=[165,480,795];
      const ring=lag(svg,"rect",{x:-141,y:-91,width:282,height:189,rx:22,fill:"none",stroke:F.GRONN,"stroke-width":8});
      const tall=KX.map((x,i)=>["1 stor, 3 små","4 like store","3 deler"].map((t,j)=>j===i?tekst(svg,t,x,410,34,i===1?F.GRONN:F.ROD):null)[i]);
      const stor=kake(svg,560,210,[.25,.25,.25,.25]), navn=tekst(svg,"en firedel",0,0,46,F.ORANSJE), nr=[0,1,2,3].map(i=>tekst(svg,i+1,0,0,40,F.GRONN)), br=brok(svg,1,4,150);
      /* flagget: rødt er halvparten */
      const fl=gr(svg); lag(fl,"rect",{x:-196,y:-134,width:14,height:380,rx:7,fill:"#8A7A5E"}); [["#C5402F",-130,130],["#FFFFFF",0,65],["#2E6F9E",65,65]].forEach(([c,y,h])=>lag(fl,"rect",{x:-180,y,width:360,height:h,fill:c})); lag(fl,"rect",{x:-180,y:-130,width:360,height:260,fill:"none",stroke:"#6A7B75","stroke-width":4});
      const klam=[[-130,0],[0,130]].map(([a,b])=>lag(fl,"path",{d:`M196 ${a+6}h16V${b-6}h-16`,fill:"none",stroke:F.BLEKK,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"}));
      const t3=brok(svg,1,3,120), spm=tekst(svg,"?",0,0,100,F.BLEKK), kryss=lag(svg,"path",{d:"M-70 78L70 -78",stroke:F.ROD,"stroke-width":13,"stroke-linecap":"round"}), t2=brok(svg,1,2,130);
      const rad=[2,3,4].map((n,i)=>{ const s=strimmel(svg,{b:620,h:96,n}); s.fyll(0,1); return {n,s,b:brok(svg,1,n,64),y:110+i*158}; }), tipp=tippLapp(svg);
      const S={ hel:spor(1,[1,0,.4,0]), barn:spor(0,[0,m("barn",-.2),.6,1],[1,0,.3,0]), tre:spor(0,[1,.2,.5,1],[3,0,.4,0]), a:spor(0,[2,m("a",-.1),.4,1]), c:spor(0,[2,m("c",-.1),.4,1]), b:spor(0,[2,m("b",-.1),.4,1]),
        stor:spor(0,[3,.1,.5,1],[5,0,.4,0]), opp:spor(0,[3,m("firedel",-.3),.6,1]), navn:spor(0,[3,m("firedel",-.1),.4,1],[4,0,.4,0]), side:spor(0,[4,0,.6,1]), strek:spor(0,[4,m("skriver",0),.4,1]), fire:spor(0,[4,m("fire",-.1),.4,1]), en:spor(0,[4,m("en",-.1),.4,1]),
        fl:spor(0,[5,.1,.5,1],[6,0,.4,0]), t3:spor(0,[5,m("flagg",1.6),.4,1],[5,m("til",-.3),.4,0]), nei:spor(0,[5,m("nei",0),.35,1],[5,m("til",-.3),.4,0]), kl:spor(0,[5,m("til",-.6),.5,1]), halv:spor(0,[5,m("halve",-.1),.4,1],[6,0,.4,0]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), inn=s?1:klem((t+.1)/.5);
        op(hel.g,v(S.hel)*inn); sett(hel.g,480,s?165:165,1+(s===0?puls(t,k.kake,.7)*.05:0)); B.forEach((e,i)=>{ op(e,v(S.barn)); sett(e,480+(i-1.5)*165,395+(s===0?-puls(t,k.barn+i*.12,.5)*12:0),.86); });
        K.forEach((q,i)=>{ const min=[v(S.a),v(S.b),v(S.c)][i], and=s===2&&t>k.b-.1?v(S.b):s>2?1:0; op(q.g,v(S.tre)*(i===1?1:1-.55*and)); sett(q.g,KX[i],270,1+(s===1?puls(t,k.sporsmal+i*.18,.5)*.05:0)); op(tall[i],min*v(S.tre)); q.del.forEach((d,j)=>{ const p=s===2?puls(t,[k.a,k.b,k.c][i]+.2+j*.22,.45):0; sett(d.g,d.x,-p*13); }); });
        op(ring,v(S.b)*v(S.tre)); sett(ring,480,270);
        const o=v(S.opp), sd=v(S.side), cx=480-sd*150; op(stor.g,v(S.stor)); sett(stor.g,cx,300); stor.del.forEach((d,i)=>{ sett(d.g,d.x,i?0:-34*o); d.g.setAttribute("opacity",i?1-.55*o:1); });
        op(navn,v(S.navn)); navn.setAttribute("x",cx+stor.del[0].x); navn.setAttribute("y",140);
        nr.forEach((e,i)=>{ e.setAttribute("x",cx+stor.del[i].x); e.setAttribute("y",460); op(e,s===4&&t<9?klem((t-k.fire-.15-i*.22)/.2):0); });
        br.vis(800,290,s===4?1:0); br.deler(v(S.en),v(S.strek),v(S.fire)); if(s===4){ br.puls(1,puls(t,k.fire,.9)); br.puls(0,puls(t,k.en,.9)); sett(stor.del[0].g,stor.del[0].x,-34-puls(t,k.en,.8)*18); }
        op(fl,v(S.fl)); sett(fl,320,235); klam.forEach(e=>op(e,v(S.kl))); t3.vis(715,240,v(S.t3)); spm.setAttribute("x",815); spm.setAttribute("y",275); op(spm,v(S.t3)*(1-v(S.nei))); sett(kryss,715,245); op(kryss,v(S.nei)); t2.vis(715,245,v(S.halv),1+(s===5?puls(t,k.halve,.8)*.12:0));
        rad.forEach((r,i)=>{ const q=[k.halv,k.tredel,k.fdel][i], inne=s===6?klem((t-.15-i*.15)/.4):0; op(r.s.g,inne); sett(r.s.g,540,r.y); r.b.vis(150,r.y-4,inne,1+(s===6?puls(t,q,.8)*.22:0)); r.s.del.forEach((d,j)=>r.s.flytt(j,0,s===6&&!j?-puls(t,q,.8)*10:0)); });
        tipp(["","den første","den i midten","den siste"][svar]??svar,s===2&&svar!==null,"Du tok"); }; },
    oppgave:{ type:"velg", liste:[
      {n:3,figurer:[{deler:3,farget:[0],ok:true,navn:"Strimmel med tre like deler, én farget"},{deler:[.55,.225,.225],farget:[0],feil:"ulike",navn:"Strimmel med én stor og to små deler, den store er farget"},{form:"pizza",deler:3,farget:[1],ok:true,navn:"Sirkel med tre like deler, én farget"},{deler:4,farget:[0],feil:"antall",navn:"Strimmel med fire like deler, én farget"}]},
      {n:4,figurer:[{form:"pizza",deler:4,farget:[0],ok:true,navn:"Sirkel med fire like deler, én farget"},{deler:5,farget:[2],feil:"antall",navn:"Strimmel med fem like deler, én farget"},{deler:[.15,.4,.3,.15],farget:[1],feil:"ulike",navn:"Strimmel med fire ulike deler, den største er farget"},{form:"rute",deler:[2,2],farget:[3],ok:true,navn:"Kvadrat med fire like ruter, én farget"}]},
      {n:2,figurer:[{deler:[.7,.3],farget:[1],feil:"ulike",navn:"Strimmel med én stor og én liten del, den lille er farget"},{form:"kryss",farget:[0],ok:true,navn:"Rektangel delt på skrå i to like deler, én farget"},{form:"pizza",deler:3,farget:[0],feil:"antall",navn:"Sirkel med tre like deler, én farget"},{form:"pizza",deler:2,farget:[0],ok:true,navn:"Sirkel med to like deler, én farget"}]}],
      tittel:o=>`Finn ${MK.brok(1,o.n)}`, klipp:o=>["o-"+o.n,"r-"+o.n] }
  };
})();
