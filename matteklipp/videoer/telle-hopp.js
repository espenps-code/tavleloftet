/* Video: Telle med like hopp. Sokker på snor → tallinje med hopp på 2 → hopp på 5. */
(function(){
  const {spor,puls,klem,sprett}=MK, {F,lag,gr,m,op,sett,lerp,tekst,tallinje,tippLapp}=MK.T;
  MK.videoer["telle-hopp"]={
    beskrivelse:"Fem par sokker telles to om gangen. Så vises det samme som like hopp på ei tallinje.",
    scener:[{klipp:"telle-hopp-1"},{klipp:"telle-hopp-2",stopp:"tipp",hale:.2},{klipp:"telle-hopp-3"},{klipp:"telle-hopp-4",hale:1},{klipp:"telle-hopp-5",hale:1},{klipp:"telle-hopp-6",hale:1},{klipp:"telle-hopp-7",hale:1},{klipp:"telle-hopp-8",hale:.5}],
    tipp:{sporsmal:"Hvor mange sokker?",valg:[5,7,10]},
    bygg(svg){
      const X=[160,320,480,640,800], FARGE=["#B65C7A","#4C8FB0","#E3A33B","#5B8C5A","#7A62A8"];
      const oppe=gr(svg); lag(oppe,"path",{d:"M30 66Q480 104 930 66",fill:"none",stroke:F.DEMPET,"stroke-width":5});
      const sokker=X.map((x,i)=>[-37,33].map((dx,j)=>{ const g=gr(oppe), f=FARGE[i], y=66+38*(1-Math.pow((x+dx-480)/450,2))*.5;
        lag(g,"path",{d:"M-15 0H15V58Q15 66 22 72L36 83A15 15 0 0 1 22 108L-6 95Q-15 90 -15 78Z",fill:f}); lag(g,"path",{d:"M-15 0H15V15H-15Z",fill:"#fff",opacity:.55}); lag(g,"path",{d:"M-15 27H15M-15 40H15",stroke:"#fff","stroke-width":5,opacity:.4}); lag(g,"rect",{x:-5,y:-13,width:10,height:24,rx:3,fill:"#C99A5B"});
        return {g,i,j,x:x+dx-4,y}; })).flat();
      const spm=tekst(svg,"?",480,440,110,F.GRONN), tall=X.map((x,i)=>tekst(svg,(i+1)*2,x,382,76,F.BLEKK));
      const A=tallinje(svg,{x0:80,enhet:80,fra:0,til:10,y:430,hopp:[0,1,2,3,4].map(i=>[i*2,i*2+2]),etikett:"+2",hoyde:84});
      const B=tallinje(svg,{x0:120,enhet:120,fra:8,til:14,y:340,hopp:[[8,10],[10,12],[12,14]],etikett:"+2",hoyde:110});
      const X10=360, feil=lag(B.g,"path",{d:`M${X10} 332Q${X10+60} 212 ${X10+120} 332`,fill:"none",stroke:F.ROD,"stroke-width":8,"stroke-linecap":"round","stroke-dasharray":"16 13"}), feilT=tekst(B.g,"for kort",X10+60,238,34,F.ROD);
      const C=tallinje(svg,{x0:80,enhet:40,fra:0,til:20,y:340,merk:n=>n%5===0,hopp:[[0,5],[5,10],[10,15],[15,20]],etikett:"+5",hoyde:110});
      const tipp=tippLapp(svg);
      const S={ oppe:spor(1,[4,0,.6,0]), stor:spor(1,[3,m("linje",-.4),.7,0]), spm:spor(0,[1,.1,.4,1],[2,0,.3,0]), tall:spor(1,[3,m("linje",-.2),.4,0]),
        a:spor(0,[3,m("linje",-.2),.5,1],[5,0,.4,0]), ah:spor(0,...[1,2,3,4,5].map(i=>[3,m("h"+i,-.15),.45,i])), ay:spor(0,[4,.1,.7,-90]), al:spor(0,[4,m("like",-.2),.4,1]),
        b:spor(0,[5,.2,.5,1],[6,0,.4,0]), bh:spor(0,[5,.5,.5,1],[5,m("tolv",-.15),.5,2],[5,m("fjorten",-.15),.5,3]), f:spor(0,[5,m("elleve",-.15),.3,1],[5,m("tolv",-.9),.3,0]), bl:spor(0,[5,m("fjorten",.5),.3,1]),
        c:spor(0,[6,.2,.5,1]), ch:spor(0,...[1,2,3,4].map(i=>[6,m("f"+i,-.15),.5,i])), cl:spor(0,[7,m("husk",-.1),.4,1]) };
      return (s,t,k,svar)=>{ const v=f=>f(s,t,k); op(oppe,v(S.oppe)); sett(oppe,0,v(S.stor)*62);
        sokker.forEach(o=>{ const st=(k.sokker??0)-.5+o.i*.2+o.j*.08, p=s?1:sprett(klem((t-st)/.45)); let b=0;
          if(s===2){ b=puls(t,.1+(o.i*2+o.j)*.16,.3)+puls(t,k["t"+(o.i+1)]-.1,.7); }
          op(o.g,s||t>st?1:0); sett(o.g,o.x,o.y-(1-p)*40,(1+b*.13)*lerp(1.05,1.4,v(S.stor)),Math.sin(t*1.6+o.i)*1.6); });
        op(spm,v(S.spm)); tall.forEach((e,i)=>{ const p=s>2?1:s<2?0:klem((t-k["t"+(i+1)]+.1)/.25); op(e,p*v(S.tall)); e.setAttribute("font-size",76*(1+(s===2?puls(t,k["t"+(i+1)]-.1,.6)*.25:0))); });
        op(A.g,v(S.a)); sett(A.g,0,v(S.ay)); A.sett(v(S.ah),v(S.al),s===4?puls(t,k.like,.9):0);
        op(B.g,v(S.b)); B.sett(v(S.bh),v(S.bl)); op(feil,v(S.f)); op(feilT,v(S.f));
        op(C.g,v(S.c)); C.sett(v(S.ch),v(S.cl),s===7?puls(t,k.husk,1):0);
        tipp(svar,s>1&&s<4); }; },
    oppgave:{ type:"hopp", liste:[{fra:10,til:20,steg:2,antall:4},{fra:0,til:18,steg:3,antall:5},{fra:0,til:22,steg:4,antall:5}],
      tittel:o=>`Hopp <span class="b">${o.steg}</span> om gangen`, klipp:o=>["o-"+o.steg,"r-"+o.steg] }
  };
})();
