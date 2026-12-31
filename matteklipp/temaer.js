/* Matteklipp – temaene, rekkefølgen mellom dem og søkeordene.
   Ny video: lag videoer/<id>.js, last den inn i index.html og sett klar:true her.
   lettere = det eleven bør se hvis dette var for vanskelig. neste = veien videre. */
window.MK_OMRADER = [
  { id: "gange-deling", navn: "Gange og deling", klar: true,
    ord: ["gange","ganger","ganging","multiplikasjon","multiplisere","dele","deling","divisjon","dividere","gangetabell"],
    stier: [ { navn: "Gange", temaer: ["telle-hopp","like-grupper","gange","bytte","dele-opp"] },
             { navn: "Deling", temaer: ["dele-likt","hvor-mange-grupper","divisjon-gange","rest"] } ] },
  { id: "tall", navn: "Tall og telling", ord: ["tall","telle","tallinje","tier","tiere","ener","enere","hundrer","partall","oddetall","siffer","plassverdi"] },
  { id: "pluss-minus", navn: "Pluss og minus", ord: ["pluss","minus","addisjon","subtraksjon","legge sammen","trekke fra","tiervenner","veksling","låne","oppstilling"] },
  { id: "brok", navn: "Brøk", ord: ["brøk","teller","nevner","halv","halvparten","kvart","firedel","tredel"] },
  { id: "desimal-prosent", navn: "Desimaltall og prosent", ord: ["desimaltall","desimal","komma","prosent","rabatt","tidel","hundredel"] },
  { id: "maaling", navn: "Klokka og måling", ord: ["klokka","klokke","tid","meter","centimeter","liter","kilo","gram","vekt","måle","linjal","volum"] },
  { id: "former", navn: "Former og areal", ord: ["form","former","trekant","firkant","sirkel","vinkel","areal","omkrets","speiling","symmetri","pi"] },
  { id: "statistikk", navn: "Diagram og sjanse", ord: ["diagram","tabell","søylediagram","gjennomsnitt","median","typetall","sannsynlighet","sjanse"] },
  { id: "likninger", navn: "Likninger og mønster", ord: ["likning","ligning","likninger","ligninger","likhetstegn","mønster","ukjent","variabel","ulikhet","parentes"] }
];

window.MK_TEMAER = {
  "telle-hopp": { navn: "Telle med like hopp", kort: "2, 4, 6, 8 … eller 5, 10, 15 …", trinn: 2,
    lettere: [], neste: "like-grupper",
    ord: ["hopp","telle","hoppe","tallinje","to om gangen","fem om gangen","ti om gangen","2-gangen","5-gangen","10-gangen"],
    maal: "telle både framlengs og baklengs, velge ulike startpunkter og ulik differanse og forklare mønstre i tellinger" },
  "like-grupper": { navn: "Like grupper", kort: "Hva betyr egentlig 3 · 4?", trinn: 3, klar: true,
    lettere: ["telle-hopp"], neste: "gange",
    ord: ["gruppe","grupper","gange","ganger","ganging","gangestykke","multiplikasjon","hva er gange","tallerken","boller","faktor"],
    maal: "beskrive og utforske multiplikasjon ved telling og gruppering",
    voksen: {
      fordi: "Eleven teller i like store grupper, og bygger selv grupper som passer til et gangestykke.",
      tankefeil: "Mange regner 3 · 4 som 3 + 4 og svarer 7. Andre bytter om tallene og lager 4 grupper med 3. Svaret blir det samme, men betydningen er en annen.",
      snakk: ["Hva forteller det første tallet? Og det andre?","Hvor ser du like grupper her i rommet?","Er 3 grupper med 4 det samme som 4 grupper med 3?"],
      konkret: { tittel: "Eggekartong-gange", utstyr: "eggekartong og rosiner, kuler eller klosser",
        steg: ["Legg 4 rosiner i hvert av 3 rom.","Spør: Hvor mange grupper? Hvor mange i hver? Hvor mange til sammen?","Skriv 4 + 4 + 4 og 3 · 4 ved siden av hverandre.","Lag 4 grupper med 3 i hver, og sammenlign."] } } },
  "gange": { navn: "Gange", kort: "Fra 4 + 4 + 4 til 3 · 4", trinn: 3, lettere: ["like-grupper"], neste: "bytte",
    ord: ["gange","ganger","ganging","multiplikasjon","gangetabell","gangestykke","multiplisere","produkt"],
    maal: "beskrive og utforske multiplikasjon ved telling og gruppering" },
  "bytte": { navn: "Bytte rekkefølge", kort: "3 · 4 og 4 · 3 blir like mye", trinn: 3, lettere: ["gange"], neste: "dele-opp",
    ord: ["bytte","rekkefølge","snu","gange","ganger","kommutativ"],
    maal: "bruke kommutative, assosiative og distributive egenskaper ved multiplikasjon i hoderegning og skriftlig regning" },
  "dele-opp": { navn: "Dele opp gangestykker", kort: "Gjør 7 · 6 til to lette stykker", trinn: 3, lettere: ["bytte"], neste: "dele-likt",
    ord: ["dele opp","gange","ganger","gangetabell","rutenett","vanskelig gange","distributiv","6-gangen","7-gangen","8-gangen"],
    maal: "bruke kommutative, assosiative og distributive egenskaper ved multiplikasjon i hoderegning og skriftlig regning" },
  "dele-likt": { navn: "Dele likt", kort: "Alle skal få like mange", trinn: 4, lettere: ["like-grupper"], neste: "hvor-mange-grupper",
    ord: ["dele","deling","divisjon","likt","delt på","rettferdig","dividere","delestykke"],
    maal: "utforske og bruke målings- og delingsdivisjon i praktiske situasjoner" },
  "hvor-mange-grupper": { navn: "Hvor mange grupper?", kort: "12 boller, 4 i hver pose", trinn: 4, lettere: ["dele-likt"], neste: "divisjon-gange",
    ord: ["grupper","dele","deling","divisjon","målingsdivisjon","poser","hvor mange grupper"],
    maal: "utforske og bruke målings- og delingsdivisjon i praktiske situasjoner" },
  "divisjon-gange": { navn: "Gange og deling henger sammen", kort: "Bruk 3 · 4 til å finne 12 : 4", trinn: 4, lettere: ["gange","dele-likt"], neste: "rest",
    ord: ["dele","deling","divisjon","gange","motsatt","sammenheng"],
    maal: "bruke hoderegning og skriftlig regning til å utforske og forklare sammenhenger mellom de fire regneartene" },
  "rest": { navn: "Når noe blir til overs", kort: "Hva gjør vi med resten?", trinn: 4, lettere: ["divisjon-gange"], neste: null,
    ord: ["rest","til overs","dele","deling","divisjon","går ikke opp"],
    maal: "bruke og forklare ulike divisjonsstrategier" }
};
