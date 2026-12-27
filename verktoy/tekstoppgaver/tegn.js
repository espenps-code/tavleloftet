/* Felles tegninger. Alt er vektorgrafikk (tegnet i kode), så det er skarpt på utskrift. */
(function(){
const T=window.TO.tegn={};
T.spot=s=>`<svg class="spot" viewBox="0 0 34 24" aria-hidden="true">${s}</svg>`;
T.gulv=ink=>`<line x1="0" y1="22" x2="34" y2="22" stroke="${ink}" stroke-width=".6"/>`;
T.kasse=(f,ink)=>T.spot([[10,6],[17,3.9],[24,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.9" fill="#F6C445" stroke="${ink}" stroke-width=".45"/><circle cx="${x}" cy="${y}" r=".85" fill="#fff" stroke="${ink}" stroke-width=".35"/>`).join('')+`<rect x="4" y="8.6" width="26" height="13.4" rx="1.6" fill="${f}"/><rect x="2.6" y="8" width="28.8" height="3.4" rx="1.2" fill="${ink}"/><rect x="13" y="14" width="8" height="4.6" rx=".8" fill="#fff"/><rect x="15.8" y="15.2" width="2.4" height="2.2" rx=".5" fill="${ink}"/>`+T.gulv(ink));
T.klokke=(f,ink)=>T.spot(`<rect x="15.2" y=".8" width="3.6" height="3" rx=".7" fill="${ink}"/><rect x="23.4" y="4" width="3" height="2" rx=".6" transform="rotate(42 25 5)" fill="${ink}"/><circle cx="17" cy="13" r="9.6" fill="${f}"/><circle cx="17" cy="13" r="7.4" fill="#fff"/>`+[...Array(12)].map((_,i)=>`<line x1="17" y1="6.4" x2="17" y2="${i%3?7.4:8.2}" stroke="${ink}" stroke-width=".5" transform="rotate(${i*30} 17 13)"/>`).join('')+`<path d="M17 13V8.6M17 13L20.2 15" stroke="${ink}" stroke-width=".9" stroke-linecap="round"/><circle cx="17" cy="13" r=".9" fill="${ink}"/>`);
T.poser=(f,m,ink,txt)=>T.spot([3,18.4].map(x=>`<path d="M${x} 6L${x+1.6} 3H${x+11}L${x+12.6} 6V22H${x}Z" fill="${f}" stroke="${ink}" stroke-width=".5"/><rect x="${x}" y="10" width="12.6" height="6" fill="${m}"/><text x="${x+6.3}" y="14.5" font-size="4" font-weight="700" fill="#fff" text-anchor="middle">${txt}</text>`).join('')+T.gulv(ink));
})();
/* Korte tegnehjelpere: r = rektangel, c = sirkel, e = ellipse, p = fylt form, l = strek, g = gruppe */
(function(){const T=window.TO.tegn;
T.r=(x,y,w,h,f,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
T.c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
T.e=(x,y,a,b,f,v=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${v?` transform="rotate(${v} ${x} ${y})"`:''}/>`;
T.p=(d,f)=>`<path d="${d}" fill="${f}"/>`;
T.l=(d,s,w=1)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
T.g=(t,s)=>`<g transform="${t}">${s}</g>`;
T.n=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
T.t=(x,y,s,str,f,v=0)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${f}" text-anchor="middle"${v?` transform="rotate(${v} ${x} ${y})"`:''}>${str}</text>`;
T.stjerne=(x,y,r,f)=>`<polygon points="${[...Array(10)].map((_,i)=>{const a=Math.PI*i/5,q=i%2?r*.42:r;return(x+q*Math.sin(a)).toFixed(2)+','+(y-q*Math.cos(a)).toFixed(2);}).join(' ')}" fill="${f}"/>`;
T.pokal=(f,ink)=>T.spot(T.l('M11 6H6.6Q6.6 12 12 12.4M23 6h4.4Q27.4 12 22 12.4',f,1.6)+T.p('M10.4 2.6H23.6Q23.6 14 17 15.4 10.4 14 10.4 2.6Z',f)+T.r(15.7,15,2.6,3,f)+T.r(11.4,17.8,11.2,4.2,ink,.8)+T.stjerne(17,8,3,'#fff')+T.gulv(ink));
T.billett=(f1,f2,txt)=>{const b=(x,y,v,c)=>T.g(`translate(${x} ${y}) rotate(${v} 9 5)`,T.p('M0 0H18V3.4a1.6 1.6 0 0 0 0 3.2V10H0V6.6a1.6 1.6 0 0 0 0-3.2Z',c)+T.t(9,txt.length>5?6.1:6.5,txt.length>7?2.35:txt.length>5?2.7:4,txt,'#fff'));return T.spot(b(2,3,-10,f1)+b(12,10,6,f2));};
T.medalje=(b1,b2,f)=>T.spot([9,25].map((x,i)=>T.p(`M${x-4.4} 1h3.6l4 9h-3.6Z`,i?b2:b1)+T.p(`M${x+4.4} 1h-3.6l-4 9h3.6Z`,'#33303a')+T.c(x,15.4,6.4,f)+`<circle cx="${x}" cy="15.4" r="4.4" fill="none" stroke="#fff" stroke-width=".8"/>`).join(''));
T.tribune=(a,b,c,ink)=>T.spot([2,1,0].map(i=>T.r(1+i*2.5,16-i*6,32-i*5,6,i%2?b:a)+T.n(5-i,k=>T.r(4.5+i*2.6+k*5.6,13.4-i*6,3.6,4.2,(k+i)%2?c:'#F6C445',1))).join('')+T.gulv(ink));
T.kopp=(f,ink)=>T.spot(T.p('M8 7H24V16a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5Z',f)+T.l('M24 9.500h2.500a3 3 0 0 1 0 6.500H24',f,1.8)+T.l('M12.500 4.800q-1.500-1.500 0-3M17 4.800q-1.500-1.500 0-3',ink,.8)+T.gulv(ink));
T.eske=(f,m,ink)=>T.spot(T.r(5,7,24,15,f,1)+T.p('M5 8 2 4H15L17 8ZM29 8l3-4H19L17 8Z',m)+T.r(14.6,8,4.8,6,m)+T.gulv(ink));
})();
