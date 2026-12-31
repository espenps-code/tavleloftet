/* Video: Brøk på tallinja. En snegle stopper på tre firedeler. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,lerp,tekst,brok,tippLapp}=MK.T;
  function snegle(f){ const g=gr(f); lag(g,"path",{d:"M-52 0Q-40 -16 -14 -14H30Q40 -16 42 -38Q44 -58 58 -56Q72 -54 68 -34Q64 -2 40 0Z",fill:"#E0B27A",stroke:"#9A6B3A","stroke-width":4,"stroke-linejoin":"round"});
    lag(g,"path",{d:"M54 -54L50 -76M63 -54L68 -75",stroke:"#9A6B3A","stroke-width":4,"stroke-linecap":"round"}); [[50,-78],[68,-77]].forEach(([x,y])=>lag(g,"circle",{cx:x,cy:y,r:5,fill:F.BLEKK})); lag(g,"path",{d:"M57 -32Q62 -28 66 -33",fill:"none",stroke:F.BLEKK,"stroke-width":3,"stroke-linecap":"round"});
    lag(g,"circle",{cx:-4,cy:-40,r:35,fill:"#6B3FA0",stroke:"#4A2A75","stroke-width":4}); lag(g,"path",{d:"M-4 -40a7 7 0 0 1 14 0a14 14 0 0 1 -28 0a21 21 0 0 1 42 0",fill:"none",stroke:"#E9DDF6","stroke-width":5,"stroke-linecap":"round"}); return g; }
  MK.videoer["brok-tallinje"]={
    beskrivelse:"En snegle kryper langs tallinja og stopper på tre firedeler. Stykket fra null til én er delt i fire like store deler, og vi teller tre hopp fra null.",
    scener:[{klipp:"brok-tallinje-1"},{klipp:"brok-tallinje-2",stopp:"tipp",hale:.2},{klipp:"brok-tallinje-3",hale:.9},{klipp:"brok-tallinje-4",hale:1},{klipp:"brok-tallinje-5",hale:1.1},{klipp:"brok-tallinje-6",hale:1.2},{klipp:"brok-tallinje-7",hale:1.4}],
    tipp:{sporsmal:"Hvor langt har den kommet?",valg:[{v:1,t:"1/4"},{v:2,t:"1/2"},{v:3,t:"3/4"}]},
    bygg(svg){
      const Y=330, linje=lag(svg,"line",{y1:Y,y2:Y,stroke:F.DEMPET,"stroke-width":6,"stroke-linecap":"round"}), pil=lag(svg,"path",{d:"M-14 -14L4 0L-14 14",fill:"none",stroke:F.DEMPET,"stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"});
      const N=8, strek=Array.from({length:N+1},(_,i)=>lag(svg,"line",{stroke:F.DEMPET,"stroke-width":i%4?4:7,"stroke-linecap":"round"})), hele=[0,1,2].map(n=>tekst(svg,n,0,Y+76,56,F.BLEKK));
      const buer=Array.from({length:5},()=>lag(svg,"path",{fill:"none",stroke:F.ORANSJE,"stroke-width":9,"stroke-linecap":"round",pathLength:1,"stroke-dasharray":"1 1"})), navn=[1,2,3,4,5].map(n=>brok(svg,n,4,44)), kvart=[0,1,2,3].map(()=>brok(svg,1,4,40)), felt=Array.from({length:4},()=>lag(svg,"rect",{height:26,rx:5,fill:"#CFE9E3",stroke:F.GRONN,"stroke-width":3}));
      const nr=[1,2,3].map(n=>{ const e=gr(svg); lag(e,"circle",{r:23,fill:F.ORANSJE}); tekst(e,n,0,11,31,"#fff"); return e; }), kr=[0,1,2,3].map(()=>lag(svg,"circle",{r:21,fill:"none",stroke:F.ROD,"stroke-width":6})), kx=lag(svg,"path",{d:"M-38 38L38 -38M-38 -38L38 38",stroke:F.ROD,"stroke-width":11,"stroke-linecap":"round"});
      const stor=brok(svg,3,4,112), pek=gr(svg); lag(pek,"path",{d:"M0 -52V0M-16 -20L0 2L16 -20",fill:"none",stroke:F.ORANSJE,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"});
      const sn=snegle(svg), tipp=tippLapp(svg);
      const S={ gaa:spor(0,[0,m("linje",.2),3.6,.75,x=>x],[3,0,.3,0],[3,m("h1",-.1),.6,.25],[3,m("h2",-.1),.6,.5],[3,m("h3",-.1),.6,.75],[5,.2,1.5,1],[5,m("h5",-.2),.7,1.25]), del:spor(0,[2,m("fire",-.2),.6,1]), felt:spor(0,[2,m("fire",.1),.5,1],[3,0,.3,0]), kv:spor(0,[2,m("del",-.1),.5,1],[3,0,.3,0]),
        hopp:spor(0,[3,m("h1",-.1),.6,1],[3,m("h2",-.1),.6,2],[3,m("h3",-.1),.6,3],[4,0,.4,0],[5,.2,1.5,4],[5,m("h5",-.2),.7,5],[6,0,.2,0],[6,m("hopp",0),1.5,3]), stor:spor(0,[4,.1,.5,1],[5,0,.4,0]), pek:spor(0,[4,m("plass",-.2),.4,1],[5,0,.3,0]), ut:spor(0,[5,0,.9,1],[6,0,.6,0]), sn:spor(1,[4,0,.3,0],[5,0,.2,1],[6,0,.3,0]), kr:spor(0,[6,m("strek",-.1),.4,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), inn=s?1:klem((t+.1)/.5), ut=v(S.ut), x0=lerp(120,90,ut), E=lerp(700,390,ut), X=q=>x0+q*E, hp=v(S.hopp), del=v(S.del);
        linje.setAttribute("x1",x0-40); linje.setAttribute("x2",Math.min(925,X(2)+40)); op(linje,inn); sett(pil,Math.min(925,X(2)+40),Y); op(pil,inn);
        strek.forEach((e,i)=>{ const h=i%4?16:24, x=X(i/4); e.setAttribute("x1",x); e.setAttribute("x2",x); e.setAttribute("y1",Y-h); e.setAttribute("y2",Y+h); op(e,(i%4?(i<4?del:ut):i===8?ut:1)*inn); });
        hele.forEach((e,n)=>{ e.setAttribute("x",X(n)); op(e,(n===2?ut:1)*inn); e.setAttribute("font-size",56*(1+(s===5&&n===1?puls(t,k.en,.9)*.35:0))); });
        felt.forEach((e,i)=>{ e.setAttribute("x",X(i/4)+5); e.setAttribute("width",E/4-10); e.setAttribute("y",Y-13); op(e,v(S.felt)*(s===2?klem((t-k.fire-i*.15)/.2):1)); });
        kvart.forEach((b,i)=>b.vis(X((i+.5)/4),Y+66,v(S.kv)*(s===2?klem((t-k.del+.1-i*.12)/.25):1)));
        buer.forEach((e,i)=>{ const q=klem(hp-i); op(e,q>0?1:0); const a=X(i/4), b=X((i+1)/4); e.setAttribute("d",`M${a} ${Y-14}Q${(a+b)/2} ${Y-14-lerp(150,120,ut)} ${b} ${Y-14}`); e.setAttribute("stroke-dashoffset",1-q); });
        navn.forEach((b,i)=>{ const vis=(s===3||s===5)&&hp>=i+.9?1:0; b.vis(X((i+1)/4),i===3?Y+140:Y+62,vis,1+(s===3?puls(t,[k.h1,k.h2,k.h3][i]??99,.7)*.25:s===5&&i>2?puls(t,[k.en,k.h5][i-3],.8)*.25:0)); });
        nr.forEach((e,i)=>{ op(e,s===6?klem((hp-i-.6)/.3):0); sett(e,X((i+.5)/4),Y-120); }); kr.forEach((e,i)=>{ op(e,s===6?v(S.kr)*klem((t-k.strek+.1-i*.12)/.2):0); e.setAttribute("cx",X(i/4)); e.setAttribute("cy",Y); }); op(kx,0);
        stor.vis(X(.75),125,v(S.stor),1+(s===4?puls(t,k.ett,.9)*.18:0)); op(pek,v(S.pek)); sett(pek,X(.75),Y-26+(s===4?Math.sin(t*5)*4:0));
        const p=v(S.gaa), iH=s===3||s===5; let hy=0; if(s===3){ const q=(p/.25)%1; hy=Math.sin(Math.PI*q)*40; } op(sn,v(S.sn)*inn); const kr1=s===0&&p>.01&&p<.74?Math.sin(t*9)*.035:0; sett(sn,X(p)-(0),Y-(s===3?26:22)-hy,(iH?.72:1)+kr1);
        tipp(["","1/4","1/2","3/4"][svar]??svar,s>1&&s<4); }; },
    oppgave:{ type:"plasser", liste:[[2,3,1],[3,5,1],[5,4,2]], tittel:([t,n])=>`Hvor er ${MK.brok(t,n)}?`, klipp:([t,n])=>[`o-${t}-${n}`,`r-${t}-${n}`] }
  };
})();
