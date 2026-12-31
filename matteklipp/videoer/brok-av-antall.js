/* Video: Brøk av et antall. En firedel av tolv boller. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,lerp,tekst,stykke,bolleFarge,bolle,brok,rekke,plasser,tippLapp}=MK.T;
  MK.videoer["brok-av-antall"]={
    beskrivelse:"Tolv boller deles i fire like store grupper med tre i hver. En firedel av tolv er tre, og tre firedeler er ni.",
    scener:[{klipp:"brok-av-antall-1"},{klipp:"brok-av-antall-2",stopp:"tipp",hale:.2},{klipp:"brok-av-antall-3",hale:1},{klipp:"brok-av-antall-4",hale:1.2},{klipp:"brok-av-antall-5",hale:1.2},{klipp:"brok-av-antall-6",hale:1.2},{klipp:"brok-av-antall-7",hale:1}],
    tipp:{sporsmal:"Hvor mange boller får du?",valg:[1,3,4]},
    bygg(svg){ bolleFarge(svg);
      const gx=i=>150+i*220, ring=[0,1,2,3].map(i=>lag(svg,"rect",{x:-94,y:-88,width:188,height:176,rx:34,fill:F.MINT,stroke:F.GRONN,"stroke-width":6})), GY=175;
      const start=plasser(12,6,480,150,100,100), grp=Array.from({length:12},(_,i)=>{ const g=i%4, r=Math.floor(i/4); return [gx(g)+[0,-41,41][r],GY+[-38,34,34][r]]; }), bo=start.map(()=>bolle(svg)), hel=lag(svg,"rect",{x:180,y:92,width:600,height:216,rx:44,fill:"none",stroke:F.BLEKK,"stroke-width":5,"stroke-dasharray":"14 11"});
      const nr=[0,1,2,3].map(i=>tekst(svg,i+1,gx(i),312,44,F.GRONN)), b1=rekke(svg,[[1,4],"av 12"],92), sv1=rekke(svg,[[1,4],"av 12 =",{t:"3",f:F.ORANSJE}],84), del=stykke(svg,[["12"],[" : "],["4",F.GRONN]],[[" = "],["3",F.ORANSJE]],64);
      const sv3=rekke(svg,[[3,4],"av 12 =",{t:"9",f:F.ORANSJE}],84), g3=stykke(svg,[["3",F.ORANSJE],[" · "],["3",F.ORANSJE]],[[" = 9"]],64);
      const tj=gr(svg), r20=[0,1,2,3].map(i=>{ const e=gr(tj); const q=lag(e,"rect",{x:-98,y:-96,width:196,height:192,rx:34,fill:F.MINT,stroke:F.GRONN,"stroke-width":6}); plasser(5,3,0,-34,56,62).forEach(([x,y],j)=>sett(bolle(e),j>2?x+28:x,y,.74)); sett(e,gx(i),195); return {e,q}; }), sv5=rekke(svg,[[1,4],"av 20 =",{t:"5",f:F.ORANSJE}],84);
      const sb=brok(svg,3,4,170), sr=[0,1,2,3].map(i=>{ const e=gr(svg); lag(e,"rect",{x:-72,y:-72,width:144,height:144,rx:28,fill:i<3?"#FBE3CC":"#fff",stroke:F.GRONN,"stroke-width":6}); [[0,-30],[-30,26],[30,26]].forEach(([x,y])=>sett(bolle(e),x,y,.66)); return e; }), tipp=tippLapp(svg);
      const S={ alt:spor(1,[5,0,.4,0]), b1:spor(0,[0,m("firedel",-.1),.5,1],[3,0,.3,0]), hel:spor(0,[2,m("alle",-.2),.5,1],[2,m("del",-.2),.4,0]), del:spor(0,[2,m("del",0),2.2,1]), ring:spor(0,[2,m("del",-.1),.6,1]), nr:spor(0,[2,m("del",1.3),.4,1],[3,0,.3,0]), ta:spor(0,[3,m("en",-.1),.5,1],[4,m("tre",-.1),1,3]), sv1:spor(0,[3,.1,.4,1],[4,0,.3,0]), t1:spor(0,[3,m("svar",-.1),.4,1]), st:spor(0,[3,m("stykke",-.2),.4,1],[4,0,.3,0]),
        sv3:spor(0,[4,.1,.4,1],[5,0,.3,0]), g3:spor(0,[4,m("tre",1.1),.4,1],[5,0,.3,0]), t9:spor(0,[4,m("ni",-.1),.4,1]), tj:spor(0,[5,m("tjue",-.8),.5,1],[6,0,.4,0]), en5:spor(0,[5,m("fem",-1),.5,1]), t5:spor(0,[5,m("fem",-.1),.4,1]), slutt:spor(0,[6,.1,.5,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), alt=v(S.alt), d=v(S.del), ta=v(S.ta), rg=v(S.ring);
        ring.forEach((e,i)=>{ op(e,rg*alt); const a=klem(ta-i); sett(e,gx(i),GY-(s===3||s===4?a*0:0)); e.setAttribute("fill",a>.5?"#FBE3CC":F.MINT); e.setAttribute("stroke",a>.5?F.ORANSJE:F.GRONN); });
        op(hel,v(S.hel)); nr.forEach((e,i)=>op(e,v(S.nr)*(s===2?klem((t-k.del-1.3-i*.15)/.2):1)));
        bo.forEach((e,i)=>{ const inn=s?1:klem((t+.1-i*.05)/.3), p=klem(d*2.2-i*.1), a=start[i], b=grp[i], g=i%4, bl=(s===3&&g===0?puls(t,k.svar+Math.floor(i/4)*.18,.5):0)+(s===4&&g<3?puls(t,k.ni+g*.1,.5):0)+(s===0?puls(t,k.boller+i*.04,.4):0); const q=p*p*(3-2*p); sett(e,lerp(a[0],b[0],q),lerp(a[1],b[1],q)-Math.sin(Math.PI*q)*30-bl*10,1+bl*.06); op(e,inn*alt*(s>2&&g>=Math.max(1,ta)?.45:1)); });
        b1.vis(480,430,v(S.b1)*(s<3?1:0)); sv1.vis(del?310:480,425,v(S.sv1),2+v(S.t1)); del.vis(735,446,v(S.st)); sv3.vis(310,425,v(S.sv3),2+v(S.t9)); g3.vis(735,446,v(S.g3),v(S.t9));
        op(tj,v(S.tj)); r20.forEach((r,i)=>{ const a=i?0:v(S.en5); r.q.setAttribute("fill",a>.5?"#FBE3CC":F.MINT); r.q.setAttribute("stroke",a>.5?F.ORANSJE:F.GRONN); r.e.setAttribute("opacity",i?1-.5*v(S.en5):1); }); sv5.vis(480,430,v(S.tj),2+v(S.t5));
        const sl=v(S.slutt); sb.vis(200,265,sl); if(s===6){ sb.puls(1,puls(t,k.nevner,1)); sb.puls(0,puls(t,k.teller,1)); } sr.forEach((e,i)=>{ const x=480+(i%2)*180, y=175+Math.floor(i/2)*185, a=s===6?klem((t-k.teller-i*.2)/.3):0; op(e,sl); sett(e,x+60,y,1+(s===6?puls(t,k.nevner+i*.18,.5)*.08+(i<3?puls(t,k.teller+i*.2,.5)*.08:0):0)); e.firstChild.setAttribute("fill",i<3&&a>.4?"#FBE3CC":"#fff"); e.firstChild.setAttribute("stroke",i<3&&a>.4?F.ORANSJE:F.GRONN); });
        tipp(svar,s>1&&s<4); }; },
    oppgave:{ type:"ta", liste:[[1,3,12],[1,5,10],[3,4,8]], tittel:([t,n,a])=>`${MK.brok(t,n)} av ${a}`, klipp:([t,n])=>[`o-${t}-${n}`,`r-${t}-${n}`] }
  };
})();
