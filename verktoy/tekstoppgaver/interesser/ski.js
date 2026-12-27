/* SKI OG SNØ */
(function(){const TO=window.TO,T=TO.tegn,{r,c,p,l,g,n,t}=T,A='#1B5E8C',B='#C0392B',I='#1C2B3A',Y='#F4C04E',S='#DCEBF5';
const gran=(x,y,k)=>g(`translate(${x} ${y}) scale(${k})`,r(-1,0,2,4,'#7A5236')+p('M0-18 6-8H3.500L8 0H-8L-3.500-8H-6Z','#2F6B4F')+p('M0-18 2.600-13.600Q0-12.400-2.600-13.600Z','#fff'));
const ski=(x,y,v,f)=>g(`translate(${x} ${y}) rotate(${v})`,p('M-1.500 16V-13Q-1.500-17 0-18 1.500-17 1.500-13V16Z',f)+r(-1.500,-2,3,5,I));
const fnugg=(x,y,k,f)=>g(`translate(${x} ${y}) scale(${k})`,n(6,i=>g(`rotate(${i*60})`,l('M0 0V-9M0-5.500 2.400-7.600M0-5.500-2.400-7.600',f,1.200))));
const lue=(x,f)=>g(`translate(${x} 0)`,c(8,4.200,2.800,'#fff')+c(8,4.200,2.800,S)+p('M1.500 16Q1.500 6 8 6T14.500 16Z',f)+r(.5,15,15,5.500,I,1.600)+n(4,i=>l(`M${3+i*3.300} 16V19.500`,'#fff',.7)));
TO.nyInteresse({id:'ski',navn:'Ski og snø',om:'ski og snø',gruppe:'Sport',farge:A,farge2:B,font:'Righteous',fs:35,
 hode:c(76,11,8,Y)+p('M0 40 20 12 34 30 50 6 74 40Z','#8FB3CC')+p('M50 6 59 18.700 54.500 17 51 21 47 17 42.500 18Z','#fff')+p('M20 12 27.200 21.300 22.500 20 19 23.500 13.700 20.800Z','#fff')+p('M0 38Q30 28 58 36T96 33V46H0Z',S)+gran(10,38,.8)+gran(88,36,.95)+gran(78,38,.65)+ski(40,28,-24,B)+ski(48,28,24,B)+l('M0 45.400H96','#A9C6DA',.8),
 form:'M9 .6 16.500 5V13L9 17.400 1.500 13V5Z',ms:7.8,my:11.8,
 bilder:{ski:T.spot(g('scale(.62)',ski(20,20,-24,B)+ski(34,20,24,A))+T.gulv('#A9C6DA')),fnugg:T.spot(fnugg(10,14,.95,A)+fnugg(25,9.500,.75,'#7FB0D0')),lue:T.spot(lue(.6,B)+lue(17.400,A)),gran:T.spot(gran(8,18,.85)+gran(18,18,1)+gran(28,18,.75)+T.gulv(I)),kasse:T.kasse(A,I),klokke:T.klokke(B,I),kopp:T.kopp(B,I),medalje:T.medalje(A,B,Y),tribune:T.tribune(A,'#3F86B5',B,I),kort:T.billett(A,B,'HEISKORT'),
  heis:T.spot(l('M0 3.500 34 1.500',I,.8)+n(2,i=>g(`translate(${3+i*16} ${i?0:.8})`,l('M6 1.800V9',I,.8)+r(0,9,12,9,i?B:A,1.600)+r(1.600,10.600,8.800,3.600,'#fff',.6)))+p('M0 24 14 20 34 23V24Z',S)),termo:T.spot(r(13.500,1.500,7,16,S,3.500)+r(16,7,2,11,B)+c(17,18.500,4.600,B)+n(4,i=>l(`M22.500 ${4.500+i*3.400}H25.500`,I,.7)))},
 varer:'en kakao,kopper kakao,Kakao,kakaoen,26.5;en solbolle,solboller,Solbolle,solbollene,29.5;en appelsin,appelsiner,Appelsin,appelsinene,8.5;en kopp suppe,kopper suppe,Suppe,suppene,34.5;en sjokolade,sjokolader,Sjokolade,sjokoladene,18.5',
 utstyr:'en skilue,skiluer,149;et par votter,par votter,229;en boks skismurning,bokser skismurning,99;et par skibriller,par skibriller,399;en buff,buffer,89;et par ullsokker,par ullsokker,129',
 tall:{a3:[[24,90],[60,180],[120,320],[240,620]],s5:[[60,150],[90,260],[180,420],[320,780]]},
 tekst:`
a1|kort|heiskort|Alpinsenteret selger {0} heiskort på fredag og {1} på lørdag.[2: På søndag selger de {2}.]|Hvor mange heiskort selger de til sammen?|Målet er {0} heiskort. Hvor mange mangler de?
a2|tribune|tilskuere|Det kom {0} tilskuere til hoppbakken på lørdag og {1} på søndag.[2: Helgen etter kom det {2}.]|Helgen etter kom det like mange som på lørdag og søndag til sammen.|Hvor mange tilskuere kom det på lørdag og søndag til sammen?|Hvor mange tilskuere har kommet til sammen?
a3|ski|km|{N} går {0} km på ski i løpet av vinteren. {M} går {1} km lenger enn {N}.[2: {K} går {2} km lenger enn {M}.]|Hvor langt går {N}?|Hvor langt går de to til sammen?|Hvor langt går de tre til sammen?
a4|lue|{N} skal på vinterferie og kjøper {h}.
a5|heis|m|{N} tar først en skiheis som går {0} m opp i bakken. Den neste heisen går {1} m videre.[2: Den siste heisen går {2} m helt til toppen.]|Hvor mange meter heis blir det til sammen?|{N} tar den samme turen en gang til. Hvor mange meter heis blir det i alt?
a6|kort|heiskort|Alpinsenteret har solgt {0} heiskort. Nå har de {1} heiskort igjen.|Alpinsenteret solgte {0} dagskort og {1} kveldskort.[3: {3} kort ble ødelagt.] Nå har de {2} kort igjen.|Hvor mange kort hadde de fra starten?
a7|kopp|{N} tar pause i varmestua og kjøper {h}.
a8|ski|km|m|{N} går først {0} på ski til en hytte. Så går turen {1} videre til et vann.[2: Til slutt er det {2} ned til parkeringsplassen.]|Hvor mange kilometer er skituren?
a9|klokke|minutter|11.2,15.8,.05|{v} minutter ({N})|{k} skiløpere går stafett. Tidene er {L}.|Hvor lang tid bruker de til sammen?
s1|heis|personer|Det er {0} personer i alpinbakken. Så drar {1} av dem hjem.[2: Etter lunsj drar {2} til.][3: Rett før stengetid drar {3}.]|Hvor mange personer er igjen i bakken?
s2|tribune|besøkende|Alpinsenteret hadde {0} besøkende i januar og {1} i februar.|Alpinsenteret hadde {0} besøkende i januar, {1} i februar og {2} i mars.|januar;februar|Hvor mange flere besøkende hadde de i {i} enn i {j}?|Hvor mange flere besøkende hadde de i måneden med flest enn i måneden med færrest?
s3|kasse|Skiklubben trenger {0} kr til en ny løypemaskin.|De har samlet inn|fra medlemmene;på et skirenn;på en basar
s4|lue|{N} kjøper {h} i sportsbutikken. {N} betaler med {0} kr.
s5|ski|km|{N} har gått {0} km på ski i vinter. Det er {1} km lenger enn {M}.[2: {K} har gått {2} km kortere enn {M}.]|Hvor langt har {N} gått?|Hvor langt har de to gått til sammen?
s6|kopp|kopper|Varmestua hadde {0} papirkopper da vinterferien startet.[2: De brukte {2} kopper på mandag.][3: De brukte {3} kopper på tirsdag.] Etter ferien er det {1} kopper igjen.|Hvor mange kopper har de brukt?|Hvor mange kopper brukte de resten av ferien?
s7|kopp|{N} kjøper {h} i varmestua. {N} betaler med {0} kr.
s8|klokke|minutter|2.1,4.8|Elevene tar tiden på en runde i lysløypa.|{N} bruker {v} minutter.|Hvor mye raskere er {L} enn {H}?|Hvor mange minutter er det mellom den raskeste og den tregeste?
s9|kopp|L|10,12.5,15|dL,10,3,9,1|Varmestua har laget {0} L kakao. De selger {1} L før lunsj.[2: Etter lunsj selger de {2} L.][s: I tillegg blir det sølt {s}.]|Hvor mange liter kakao er det igjen?
m1|heis|personer|12,16|3|barn og voksne|kjeks|Skiskolen har {0} grupper med {1} barn i hver gruppe.|Skiskolen har {0} grupper. I hver gruppe er det {1} barn og {2} voksne.|Hvor mange barn går på skiskolen?|Hvor mange er det til sammen i gruppene?|Alle får {0} kjeks hver. Hvor mange kjeks trengs?
m2|kasse|reflekser;drikkeflasker;lommelykter;håndvarmere|Skiklubben kjøper {h}.|Skiklubben har {0} kr å handle for. Hvor mye har de igjen?
m3|kort|heiskort|Alpinsenteret i Lia har solgt {0} heiskort. Det store senteret på Høgfjellet har solgt {1} ganger så mange.|Hvor mange heiskort har Høgfjellet solgt?|Hvor mange heiskort har de to sentrene solgt til sammen?
m4|heis|personer|ledige plasser|En kabelbane kjører {0} turer hver dag. Det er plass til {1} personer på hver tur.|Hvor mange personer er det plass til på én dag?|En dag er det {0} personer som tar banen.|Hvor mange ledige plasser er det?|En kabelbane kjører {0} turer om dagen med plass til {1} personer på hver tur. På lørdag og søndag tar {2} personer banen til sammen.
m5|klokke|{N} går på ski {0} ganger i uka. Hver skitur varer i {1} minutter.|Hvor mange minutter går {N} på ski på én uke?|Hvor mange minutter går {N} på ski på {0} uker?
m6|lue|antrekk|{N} skal ut i snøen og kan velge mellom {0} luer og {1} par votter.|{N} skal ut i snøen og kan velge mellom {0} luer, {1} par votter og {2} skjerf.|Hvor mange ulike antrekk er det mulig å lage?|Så dukker det opp én lue til. Hvor mange ulike antrekk er mulige nå?
m7|kopp|I varmestua selger skiklubben {h}.|Hvor mye penger får de inn?|De har brukt {0} kr på varene. Hvor mye tjener de?
m8|ski|km|En runde i lysløypa er {0} km. {N} går {1} runder.[2: Etterpå går {N} {2} km hjem.]|Hvor langt går {N} til sammen?|Målet til {N} er {0} km. Hvor langt er det igjen?|Skiklubben lager mat til et skirenn. De kjøper {h}.|gulrøtter:19.5;appelsiner:24.5;poteter:17.5;epler:29.5
d1|fnugg|snøballer|En gruppe elever har laget {0} snøballer til snølykter.|En gruppe elever har laget {0} snøballer før lunsj og {1} etter lunsj.|{0} av snøballene går i stykker.|De bruker like mange snøballer i hver av {0} snølykter.|De bruker resten av snøballene likt i {0} snølykter.|Hvor mange snøballer er det i hver snølykt?
d2|kort|bunker|Alpinsenteret har trykt {0} løypekart.|Alpinsenteret har trykt {0} løypekart på mandag og {1} på tirsdag.|Kartene legges i bunker med {0} i hver bunke.|Hvor mange bunker blir det?|Senteret tjener {0} kr på hver bunke. Hvor mye tjener de på alle bunkene?
d3|heis|vogner|plasser|4,6/8,10/15,18/40,45|{0} personer står i kø til kabelbanen. Det er plass til {c} personer i hver vogn.|{0} barn og {1} voksne står i kø til kabelbanen. Det er plass til {c} personer i hver vogn.|Hvor mange vogner trengs for at alle skal komme med?|Hvor mange ledige plasser blir det i den siste vogna?
d4|medalje|medaljer|esker|Skiklubben har {0} medaljer til vinterens skirenn. De legges i esker med plass til {1} i hver.|Hvor mange esker blir helt fulle?|Hvor mange medaljer blir til overs?|Hvor mange medaljer mangler for å fylle én eske til?
d5|lue|Skiklubben kjøper {0} like luer på nett. Til sammen koster de {1} kr.|Skiklubben kjøper {0} like luer på nett. Sammen med {2} kr i frakt koster det {1} kr.|Hvor mye koster én lue?|Hvor mye koster {0} slike luer?
d6|kort|heiskort|Høgfjellet har solgt {0} heiskort. Det er {1} ganger så mange som Lia har solgt.|Hvor mange heiskort har Lia solgt?|Hvor mange heiskort har de to sentrene solgt til sammen?|Alpinsentrene Høgfjellet og Lia har solgt {0} heiskort til sammen. Høgfjellet har solgt {1} ganger så mange som Lia.|Hvor mange heiskort har Høgfjellet solgt?
d7|kasse|{0} venner drar på skitur sammen og deler utgiftene likt.|Hytta koster {0} kr.|Maten koster {0} kr, og hytta koster {1} kr.|De bruker et gavekort på {0} kr først.|Hvor mye må hver av dem betale?
d8|ski|km|2.4,6.8|{N} har gått {0} km på ski på {1} turer.|{N} har vært på {k} skiturer. Turene var {L}.|Hvor lang var en skitur i gjennomsnitt for {N}?
b1|heis|personer|personer|Det er {0} personer på kurs i alpinbakken. {b} av dem kjører snøbrett.|Hvor mange kjører snøbrett?|{b} av dem som kjører snøbrett, er nybegynnere. Hvor mange er nybegynnere på snøbrett?
b2|lue|par ski|Utleien har {0} par ski. {b} av skiene er leid ut.|Hvor mange par ski er leid ut?|Hvor mange par ski er igjen?|Utleien har {0} par ski. {a} av skiene er leid ut til skoler, og {b} er leid ut til familier.
b3|ski|km|{N} har gått {0} km av skituren. Det er {b} av hele turen.|Hvor mange kilometer er hele turen?|Hvor mange kilometer er det igjen?
b4|gran|{N} går {a} av skituren før lunsj og {b} av turen etter lunsj. Resten av turen sitter {N} på med en snøscooter.|Hvor stor del av turen går {N} på ski?|Hvor stor del av turen er det med snøscooter?
b5|ski|Alle går den samme løypa.|{N} har kommet {b} av veien.|Hvem har kommet lengst?
b6|kopp|L|Hver skiløper drikker {b} L saft under rennet. Det er {0} skiløpere med.|Hvor mange liter saft drikker de til sammen?|Hvor mange liter trengs til to like renn?
b7|heis|Det er {0} dager i skisesongen på alpinsenteret. I {1} av dagene snør det.|I hvor stor brøkdel av dagene snør det?|I hvor stor brøkdel av dagene snør det ikke?
v1||cm|Uke 1;Uke 2;Uke 3;Uke 4|Høgfjellet;Lia|Nysnø i cm|Diagrammet viser hvor mange centimeter nysnø som kom på to alpinsentre i fire uker.|Hvor mye mer nysnø kom det på Høgfjellet i {0_} enn i {1_}?|I hvilken uke kom det mest nysnø på de to stedene til sammen?|På Høgfjellet kom det nøyaktig dobbelt så mye nysnø i {0_} som i {1_}.|I {0_} og {1_} kom det til sammen mer nysnø på Høgfjellet enn i {2_}.|Det kom mer nysnø på Høgfjellet enn i Lia hver uke.
v2||Slalåm;Langrenn;Snøbrett;Aking|Elevene i klassen stemte på hva de liker best å gjøre på skidagen. Alle stemte på én ting. Diagrammet viser svarene.
v3||Granli;Høgmo;Snøås;Vinje|Skilag|Førsteplass;Andreplass;Andre|Tabellen viser hvordan det gikk med fire skilag i vinterens stafetter. Et lag får 3 poeng for førsteplass, 1 poeng for andreplass og 0 poeng ellers.|Hvor mange poeng har {0}?|Hvilket skilag har flest poeng?|Hvor mange poeng skiller skilaget med flest poeng fra skilaget med færrest?
v4||Tabellen viser hva varmestua solgte på én dag.
v5||cm|Snødybde i cm|November;Desember;Januar;Februar;Mars|Diagrammet viser hvor dyp snøen var på toppen av bakken midt i hver måned.|Hvor mye dypere var snøen i mars enn i november?|Hvor mye mindre snø var det i mars enn i november?|Mellom hvilke to måneder økte snødybden mest?|Hvor mye blir det hvis du legger sammen snødybden for alle månedene?|Hvor dyp var snøen i gjennomsnitt?
v6||Senter|Høgfjellet;Lia;Fonna;Bråten|Fredag;Lørdag;Søndag|Tabellen viser hvor mange heiskort tre alpinsentre har solgt.`});
})();
