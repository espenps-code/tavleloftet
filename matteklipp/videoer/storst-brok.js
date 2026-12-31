/* Video: Hvilken brøk er størst? En tredel eller en firedel av samme sjokolade. */
(function(){
  const {spor,puls,klem}=MK, {F,lag,gr,m,op,sett,tekst,barn,brok,strimmel,tippLapp}=MK.T;
  MK.videoer["storst-brok"]={
    beskrivelse:"To like store sjokolader deles i tre og fire deler. En tredel er større enn en firedel, for flere deler gir mindre biter.",
    scener:[{klipp:"storst-brok-1"},{klipp:"storst-brok-2",stopp:"tipp",hale:.2},{klipp:"storst-brok-3",hale:.8},{klipp:"storst-brok-4",hale:1.1},{klipp:"storst-brok-5",hale:1},{klipp:"storst-brok-6",hale:1.2},{klipp:"storst-brok-7",hale:1.2}],
    tipp:{sporsmal:"Hva gir deg mest?",valg:[{v:1,t:"1/3"},{v:2,t:"1/4"},{v:3,t:"Like mye"}]},
    bygg(svg){
      const Y=[170,380], hel=Y.map(()=>strimmel(svg,{b:600,h:130,n:1,sjoko:true})), del=[3,4].map(n=>strimmel(svg,{b:600,h:130,n,sjoko:true})), b=[3,4].map(n=>brok(svg,1,n,92));
      const linje=lag(svg,"line",{x1:0,x2:0,y1:0,y2:0,stroke:F.ROD,"stroke-width":6,"stroke-dasharray":"12 10","stroke-linecap":"round"}), storst=tekst(svg,"størst",0,0,44,F.GRONN);
      const dele=[3,4].map((n,i)=>{ const g=gr(svg), cx=250+i*460, tall=tekst(g,n,cx,118,110,F.GRONN), s=strimmel(g,{b:360,h:92,n,sjoko:true}); sett(s.g,cx,215); const b=Array.from({length:n},(_,j)=>{ const e=barn(g,j); return {e,x:cx+(j-(n-1)/2)*360/n}; }); return {g,tall,s,b}; });
      const N=[2,3,4,8], rad=N.map((n,i)=>{ const s=strimmel(svg,{b:640,h:84,n}); s.fyll(0,1); return {s,b:brok(svg,1,n,50),y:80+i*118}; }), pil=gr(svg); lag(pil,"path",{d:"M0 -170V160M-20 136L0 164L20 136",fill:"none",stroke:F.GRONN,"stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"});
      const lik=[3,2].map((t,i)=>({s:strimmel(svg,{b:600,h:110,n:4}),b:brok(svg,t,4,88),t,y:190+i*190})), mer=tekst(svg,"mest",0,0,44,F.GRONN);
      const sL=strimmel(svg,{b:720,h:150,n:4,sjoko:true}), lL=strimmel(svg,{b:300,h:74,n:3,sjoko:true}), bs=brok(svg,1,4,84), bl=brok(svg,1,3,84), tipp=tippLapp(svg);
      const S={ hel:spor(1,[4,0,.4,0]), br:spor(0,[0,m("tredel",-.1),.4,1],[4,0,.3,0]), br2:spor(0,[0,m("firedel",-.1),.4,1],[4,0,.3,0]), d3:spor(0,[2,m("tre",-.1),.5,1]), d4:spor(0,[2,m("fire",-.1),.5,1]), ta:spor(0,[3,m("ta",-.1),.6,1]), saml:spor(0,[3,m("svar",-1),.7,1]), svar:spor(0,[3,m("svar",0),.4,1],[4,0,.3,0]),
        dele:spor(0,[4,.1,.5,1],[4,m("halv",-.7),.4,0]), rad:[["halv"],["tdel"],["fdel"],["adel"]].map(([n],i)=>spor(0,[4,m(n,-.2),.4,1],[5,0,.4,0])), pil:spor(0,[4,m("mindre",-.8),.5,1],[5,0,.3,0]), lik:spor(0,[5,.1,.5,1],[6,0,.4,0]), t3:spor(0,[5,m("tre",-.1),.9,3]), t2:spor(0,[5,m("to",-.1),.6,2]), mer:spor(0,[5,m("to",.9),.4,1],[6,0,.3,0]),
        s:spor(0,[6,.1,.5,1]), st:spor(0,[6,m("stor",-.5),.5,1]), li:spor(0,[6,m("liten",-1),.5,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k), inn=s?1:klem((t+.1)/.5), D=[v(S.d3),v(S.d4)], ta=v(S.ta), sa=v(S.saml);
        hel.forEach((h,i)=>{ op(h.g,v(S.hel)*inn*(D[i]>.5?0:1)); sett(h.g,410,Y[i],1+(s===0?puls(t,k.plater+i*.15,.6)*.03:0)); });
        del.forEach((h,i)=>{ op(h.g,v(S.hel)*(D[i]>.5?1:0)); sett(h.g,410,Y[i]); const n=[3,4][i]; h.del.forEach((d,j)=>{ const spr=Math.sin(Math.PI*klem(D[i]))*0+(D[i])*6*(1-ta*.0); h.flytt(j,(j-(n-1)/2)*spr*(1-sa)*1,0); h.svak(j,j?1-.75*ta:1); h.fyll(j,j?0:ta*.0); }); if(sa>0){ const d=h.del[0]; h.flytt(0,-(n-1)/2*6*(1-sa),(i?-1:1)*sa*38); } });
        b[0].vis(820,Y[0]-4,v(S.br),1+(s===3?puls(t,k.svar,.9)*.2:0)); b[1].vis(820,Y[1]-4,v(S.br2));
        const x4=410-300+150; op(linje,v(S.svar)); [["x1",x4],["x2",x4],["y1",118],["y2",432]].forEach(([a,q])=>linje.setAttribute(a,q)); op(storst,v(S.svar)); storst.setAttribute("x",820); storst.setAttribute("y",62);
        dele.forEach((d,i)=>{ op(d.g,v(S.dele)); d.tall.setAttribute("font-size",110*(1+(s===4&&i?puls(t,.4,.8)*.2:0))); d.b.forEach((q,j)=>{ const a=s===4?klem((t-k.flere+.6-j*.18)/.3):0; op(q.e,a); sett(q.e,q.x,385-(s===4?puls(t,k.flere-.5+j*.18,.5)*10:0),.62); }); });
        rad.forEach((r,i)=>{ const o=v(S.rad[i]); op(r.s.g,o); sett(r.s.g,500,r.y); r.b.vis(110,r.y-2,o); r.s.flytt(0,0,s===4?-puls(t,[k.halv,k.tdel,k.fdel,k.adel][i],.7)*8:0); }); op(pil,v(S.pil)); sett(pil,890,262);
        lik.forEach((r,i)=>{ const o=v(S.lik), f=v(i?S.t2:S.t3); op(r.s.g,o); sett(r.s.g,390,r.y); r.s.del.forEach((d,j)=>r.s.fyll(j,klem(f-j))); r.b.vis(790,r.y-4,o); r.b.deler(klem(f),1,1); if(s===5) r.b.puls(1,puls(t,k.nevner,.9)); }); op(mer,v(S.mer)); mer.setAttribute("x",790); mer.setAttribute("y",84);
        const a=v(S.s), q=v(S.st), l=v(S.li); op(sL.g,a); sett(sL.g,500,175); sL.del.forEach((d,j)=>sL.svak(j,j?1-.72*q:1)); bs.vis(75,171,q); op(lL.g,a); sett(lL.g,290,405); lL.del.forEach((d,j)=>lL.svak(j,j?1-.72*l:1)); bl.vis(75,401,l);
        tipp(["","1/3","1/4","like mye"][svar]??svar,s===2||(s===3&&t<k.svar)); }; },
    oppgave:{ type:"rekke", liste:[[[1,3],[1,5],[1,2]],[[1,8],[1,3],[1,4]],[[3,6],[5,6],[1,6]]], tittel:()=>"Fra minst til størst", klipp:o=>["o","r-"+(o[0][1]===o[1][1]?3:o.some(x=>x[1]===8)?2:1)] }
  };
})();
