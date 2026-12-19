// Legger ferdigheten G13 «Symmetri i mønstre» (6. trinn) inn i Mattesløyfa (index.html). Kjøres én gang per fil.
const fs = require('fs');
const fil = process.argv[2];
let t = fs.readFileSync(fil, 'utf8');
if (t.includes("{id:'G13'")) { console.log('G13 finnes allerede i', fil); process.exit(0); }
function bytt(fra, til) { const n = t.split(fra).length - 1; if (n !== 1) throw new Error(`${fil}: fant ${n}x «${fra.slice(0, 60)}»`); t = t.replace(fra, () => til); }

const FERD = ` {id:'G13',navn:'Symmetri i mønstre',trinn:'6. trinn',pre:['G6','G4'],gens:{
  1:()=>{const alt=[0,1,2,3].map(i=>{const sym=i<2,v=R(0,1)===1;return{html:symMini(sym,v),ok:sym,tag:sym?undefined:'symmetri-nesten',mtag:'symmetri-nesten'};});
   return tVelgAlle('Den røde linja er en speillinje. Hvilke mønstre er symmetriske om linja? Trykk på alle.','',alt,'Se på én rute om gangen. Har den et speilbilde like langt fra linja på den andre siden?','Et mønster er symmetrisk når hver rute har et speilbilde like langt fra linja på den andre siden.');},
  2:()=>{const [navn,svar,tagFn,fasit]=pick(SYMFIG);return tTallF(\`Hvor mange symmetrilinjer har \${navn}?\`,symFigSvg(navn),svar,tagFn,'En symmetrilinje deler figuren i to deler som passer oppå hverandre når du bretter.',fasit);},
  3:()=>tSymFyll('Den røde linja er en speillinje. Trykk på rutene som gjør mønsteret symmetrisk.',8,6,'v',R(4,5),'Ta én rute om gangen. Tell hvor langt den er fra linja, og tell like langt på den andre siden.'),
  4:()=>R(0,2)===0?tSymFyll('Mønsteret skal være symmetrisk om den røde linja. Trykk på rutene som mangler.',6,8,'h',R(5,6),'Ruter som ligger rett over linja, skal ligge rett under linja også.')
   :tSymFyll(\`\${pick(NAVN)} lager en flis til et gulv. Flisa skal være symmetrisk om begge de røde linjene. Trykk på rutene som mangler.\`,8,8,'vh',R(4,5),'Speil først om den loddrette linja. Speil så alt du har, om den vannrette.'),
  5:()=>tPastand('Er påstandene om symmetri riktige eller gale?','',shuffle([{t:'Et rektangel som ikke er et kvadrat, har to symmetrilinjer.',ok:true,tag:'symmetri-diagonal'},{t:'Diagonalen i et rektangel er en symmetrilinje.',ok:false,tag:'symmetri-diagonal'},{t:'Et kvadrat har fire symmetrilinjer.',ok:true,tag:'symmetri-diagonal'},{t:'Alle figurer med fire like lange sider har fire symmetrilinjer.',ok:false,tag:'symmetri-diagonal'},{t:'Et parallellogram med skjeve vinkler har ingen symmetrilinjer.',ok:true,tag:'symmetri-diagonal'},{t:'Speiler du en symmetrisk figur i symmetrilinja, ser den lik ut.',ok:true,tag:'symmetri-forskyver'},{t:'Flytter du den ene halvdelen bort til den andre siden, får du alltid et symmetrisk mønster.',ok:false,tag:'symmetri-forskyver'}]).slice(0,4),'Tenk deg at du bretter figuren langs linja. Passer de to delene oppå hverandre?','Et rektangel har to symmetrilinjer gjennom midten av sidene, men diagonalene er ikke symmetrilinjer. En rombe har fire like sider, men bare to symmetrilinjer. Å flytte en halvdel er en forskyvning, ikke en speiling.'),
 }},
`;

const HJELP = `// ---------- symmetri i mønstre (G13, lagt til 19.12.2026) ----------
// Mønstre i rutenett. akse: 'v' = loddrett linje midt i, 'h' = vannrett, 'vh' = begge. Eleven trykker på rutene som mangler.
const symSp=(W,H,akse)=>([x,y])=>akse==='v'?[W-1-x,y]:[x,H-1-y];
const symKey=c=>c.map(p=>p.join(',')).sort();
function symFull(W,H,akse,gitt){let alle=gitt.slice();const leggTil=f=>{alle=alle.concat(alle.map(f));};
 if(akse!=='h')leggTil(symSp(W,H,'v'));if(akse!=='v')leggTil(symSp(W,H,'h'));const s=new Set(),ut=[];alle.forEach(p=>{const k=p.join(',');if(!s.has(k)){s.add(k);ut.push(p);}});return ut;}
function symGitt(W,H,akse,n){const b=akse==='h'?W:W/2,h=akse==='v'?H:H/2;let c;
 do{c=polyomino(n,b,h);}while(!c.some(([x,y])=>(akse!=='h'&&x===b-1)||(akse==='h'&&y===h-1))||new Set(c.map(p=>p[0])).size<2||new Set(c.map(p=>p[1])).size<2);return c;}
function symSvg(W,H,akse,gitt,valgt,klikk,u){u=u||36;const er=(L,x,y)=>L.some(p=>p[0]===x&&p[1]===y);let s=\`<svg viewBox="0 0 \${W*u+4} \${H*u+4}" width="100%" style="max-width:\${W*u+4}px" role="img" aria-label="Rutenett med speillinje">\`;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const g=er(gitt,x,y),v=!g&&er(valgt,x,y),kan=klikk&&!g&&((akse==='v'&&x>=W/2)||(akse==='h'&&y>=H/2)||(akse==='vh'&&(x>=W/2||y>=H/2)));
  s+=\`<rect \${kan?\`class="klikk" data-sc="\${x},\${y}"\`:''} x="\${2+x*u}" y="\${2+y*u}" width="\${u}" height="\${u}" fill="\${g?'var(--tema,#7C4DE0)':v?'var(--sun)':'var(--card)'}" stroke="#C9D3CF"/>\`;}
 if(akse!=='h')s+=\`<line x1="\${2+W/2*u}" x2="\${2+W/2*u}" y1="0" y2="\${H*u+4}" stroke="var(--marker)" stroke-width="4"/>\`;
 if(akse!=='v')s+=\`<line x1="0" x2="\${W*u+4}" y1="\${2+H/2*u}" y2="\${2+H/2*u}" stroke="var(--marker)" stroke-width="4"/>\`;
 return s+'</svg>';}
// Lite mønster til nivå 1: symmetrisk, eller symmetrisk med én rute flyttet
function symMini(sym,vert){const W=vert?6:4,H=vert?4:6,ak=vert?'v':'h';let alle=symFull(W,H,ak,symGitt(W,H,ak,3));
 if(!sym){const sp=symSp(W,H,ak),i=R(0,alle.length-1);let flyttet=null;for(const d of shuffle([[1,0],[-1,0],[0,1],[0,-1]])){const [x,y]=[alle[i][0]+d[0],alle[i][1]+d[1]];
   if(x>=0&&y>=0&&x<W&&y<H&&!alle.some(p=>p[0]===x&&p[1]===y)&&(ak==='v'?(alle[i][0]<W/2)===(x<W/2):(alle[i][1]<H/2)===(y<H/2))){flyttet=[x,y];break;}}
  if(!flyttet)return symMini(sym,vert);alle=alle.map((p,k)=>k===i?flyttet:p);if(symKey(alle).join()===symKey(alle.map(sp)).join())return symMini(sym,vert);}
 return symSvg(W,H,ak,alle,[],false,16);}
function tSymFyll(q,W,H,akse,n,hint){const gitt=symGitt(W,H,akse,n),full=symFull(W,H,akse,gitt),maal=full.filter(p=>!gitt.some(g=>g[0]===p[0]&&g[1]===p[1])),mk=symKey(maal);
 const flyttet=akse==='vh'?null:symKey(gitt.map(([x,y])=>akse==='v'?[x+W/2,y]:[x,y+H/2]));
 return{type:'symfyll',q,vis:'',W,H,akse,gitt,hint,fasit:\`Hver rute får et speilbilde like langt fra linja på den andre siden. Mønsteret trenger \${maal.length} ruter til.\`,riktig:{c:mk},galt:{c:mk.slice(1)},
  sjekk:i=>{const v=i.c.slice().sort(),ok=v.length===mk.length&&v.every((x,k)=>x===mk[k]);if(ok)return{ok};
   if(flyttet&&v.length===flyttet.length&&v.every((x,k)=>x===flyttet[k]))return{ok,tag:'symmetri-forskyver'};
   if(v.length<mk.length&&v.every(x=>mk.includes(x)))return{ok,tag:'symmetri-uferdig'};return{ok,tag:'symmetri-nesten'};}};}
TYPER.symfyll={start:()=>({c:[]}),vis:o=>{const p=o.opp,valgt=o.inn.c.map(k=>k.split(',').map(Number));return \`<div class="vis">\${symSvg(p.W,p.H,p.akse,p.gitt,valgt,!o.ferdig)}</div><p class="quiet">Trykk på en rute for å fargelegge den. Trykk igjen for å ta den bort.</p>\`;},
 kobl:o=>{document.querySelectorAll('[data-sc]').forEach(r=>r.onclick=()=>{const k=r.dataset.sc,c=o.inn.c,ix=c.indexOf(k);if(ix<0)c.push(k);else c.splice(ix,1);tegn();});},
 les:o=>o.inn.c.length?{c:o.inn.c.slice()}:null};
// Figurer og antall symmetrilinjer til nivå 2
const SYMFIG=[
 ['et kvadrat',4,v=>v===2?'symmetri-diagonal':undefined,'Et kvadrat har fire symmetrilinjer: to gjennom midten av sidene og to langs diagonalene.'],
 ['et rektangel',2,v=>v===4?'symmetri-diagonal':undefined,'Et rektangel har to symmetrilinjer, gjennom midten av sidene. Bretter du langs diagonalen, passer ikke hjørnene.'],
 ['en likesidet trekant',3,()=>undefined,'En likesidet trekant har tre symmetrilinjer, én fra hvert hjørne til midten av motsatt side.'],
 ['en likebeint trekant',1,()=>undefined,'En likebeint trekant har én symmetrilinje, fra toppen ned til midten av grunnlinja.'],
 ['en rombe',2,v=>v===4?'symmetri-diagonal':undefined,'En rombe har to symmetrilinjer, langs diagonalene. Linjene gjennom midten av sidene passer ikke.'],
 ['et parallellogram',0,v=>v===2||v===4?'symmetri-diagonal':undefined,'Et parallellogram med skjeve vinkler har ingen symmetrilinjer. Det passer oppå seg selv bare når det dreies en halv omdreining.'],
 ['en regulær sekskant',6,()=>undefined,'En regulær sekskant har seks symmetrilinjer: tre gjennom hjørnene og tre gjennom midten av sidene.']];
function symFigSvg(navn){const P={'et kvadrat':'40,20 140,20 140,120 40,120','et rektangel':'20,35 160,35 160,105 20,105','en likesidet trekant':'90,15 150,119 30,119','en likebeint trekant':'90,10 130,125 50,125','en rombe':'90,10 150,70 90,130 30,70','et parallellogram':'50,30 170,30 130,110 10,110','en regulær sekskant':'90,10 142,40 142,100 90,130 38,100 38,40'}[navn];
 return \`<svg viewBox="0 0 180 140" width="180" role="img" aria-label="\${navn}"><polygon points="\${P}" fill="var(--trail-soft)" stroke="var(--ink)" stroke-width="3"/></svg>\`;}
Object.assign(FEIL,{
 'symmetri-forskyver':['Flytter halvdelen over til den andre siden i stedet for å speile den','Brett et ark med en klatt maling i. Det som er nærmest bretten, havner nærmest bretten på den andre siden også.'],
 'symmetri-nesten':['Ser på omrisset og overser at noen ruter ikke passer','Hold et speil langs linja og sjekk rute for rute om speilbildet stemmer.'],
 'symmetri-uferdig':['Speiler bare noen av rutene','Gå gjennom rutene én og én, og kryss av når hver har fått et speilbilde.'],
 'symmetri-diagonal':['Tror diagonalen alltid er en symmetrilinje','Klipp ut et rektangel og brett det langs diagonalen. Passer hjørnene oppå hverandre?']});
`;

bytt(" }},\n {id:'C5',navn:'Brøk, desimaltall og prosent i problemer'", " }},\n" + FERD + " {id:'C5',navn:'Brøk, desimaltall og prosent i problemer'");
bytt("'G12','G11','C5'", "'G12','G11','G13','C5'");
bytt("\nObject.assign(FEIL,NP_FEIL);\n", "\nObject.assign(FEIL,NP_FEIL);\n" + HJELP);
fs.writeFileSync(fil, t);
console.log('G13 lagt inn i', fil);
