/* Matteklipp – all tekst og alt manus på bokmål.
   Nynorsk: kopier fila til nn.js, oversett, les inn lyd til lyd/nn/ og bytt språk i index.html.

   vis   = teksten på skjermen
   manus = det Kristine leser (tall som ord, skrevet for øret)
   [ord] = tidsmerke. Animasjonen starter når hun kommer dit. Merkene leses ikke opp.
           Navnene på merkene må være de samme på alle språk. */
window.MK_TEKST = {
  sprak: "nb",
  klipp: {
    /* ---------- video: like grupper ---------- */
    "like-grupper-1": { vis: "Her er 3 tallerkener. På hver tallerken ligger det 4 boller.",
      manus: "Her er [tallerkener]tre tallerkener. På hver tallerken ligger det [boller]fire boller." },
    "like-grupper-2": { vis: "Hvor mange boller er det til sammen? Hva tror du?",
      manus: "[sporsmal]Hvor mange boller er det til sammen? Hva tror du?" },
    "like-grupper-3": { vis: "Hver tallerken er en gruppe. Det er 3 grupper, og det er 4 i hver gruppe.",
      manus: "Vi ser på gruppene. Hver tallerken [gruppe]er en gruppe. Det er [tre]tre grupper, og det er [fire]fire i hver gruppe." },
    "like-grupper-4": { vis: "Vi skriver 3 · 4. Det første tallet er antall grupper. Det andre er hvor mange det er i hver gruppe.",
      manus: "Det kan vi skrive som [stykke]tre ganger fire. Det [forste]første tallet forteller hvor mange grupper vi har. Det [andre]andre tallet forteller hvor mange det er i hver gruppe." },
    "like-grupper-5": { vis: "Vi teller 4 om gangen: 4, 8, 12. Altså er 3 · 4 = 12.",
      manus: "Nå slipper vi å telle én og én. Vi teller fire om gangen. [t4]Fire, [t8]åtte, [t12]tolv. Tre ganger fire [svar]er tolv." },
    "like-grupper-6": { vis: "Gruppene må være like store. Flytter vi 1 bolle, er det ikke lenger 4 i hver. Da passer ikke 3 · 4.",
      manus: "Men gruppene må være like store. Hvis vi [flytt]flytter én bolle, er det ikke lenger fire i hver gruppe. Da [passer]passer ikke tre ganger fire. Vi [tilbake]legger den tilbake." },
    "like-grupper-7": { vis: "Noen tror at svaret er 7. Da har de regnet 3 + 4. Men 3 er ikke boller. 3 er antall grupper.",
      manus: "Noen tror at svaret er [sju]sju. Da har de lagt sammen tre og fire. Men tre [ikke]er ikke boller. Tre er [antall]antall grupper." },
    "like-grupper-8": { vis: "Husk: 3 · 4 betyr 3 grupper med 4 i hver. Nå er det din tur!",
      manus: "Husk at [husk]tre ganger fire betyr tre grupper med fire i hver. Nå er det [tur]din tur!" },

    /* ---------- oppgaven etter videoen ---------- */
    "like-grupper-o-4-2": { vis: "Lag 4 · 2. Legg fram tallerkener, og legg boller på dem.",
      manus: "Nå skal du lage fire ganger to. Legg fram tallerkener, og legg boller på dem." },
    "like-grupper-o-2-5": { vis: "Lag 2 · 5. Legg fram tallerkener, og legg boller på dem.",
      manus: "Nå skal du lage to ganger fem. Legg fram tallerkener, og legg boller på dem." },
    "like-grupper-o-5-3": { vis: "Lag 5 · 3. Legg fram tallerkener, og legg boller på dem.",
      manus: "Nå skal du lage fem ganger tre. Legg fram tallerkener, og legg boller på dem." },
    "like-grupper-r-4-2": { vis: "Riktig! 4 grupper med 2 i hver. 4 · 2 = 8.",
      manus: "Riktig! Det er fire grupper med to i hver. Fire ganger to er åtte." },
    "like-grupper-r-2-5": { vis: "Riktig! 2 grupper med 5 i hver. 2 · 5 = 10.",
      manus: "Riktig! Det er to grupper med fem i hver. To ganger fem er ti." },
    "like-grupper-r-5-3": { vis: "Riktig! 5 grupper med 3 i hver. 5 · 3 = 15.",
      manus: "Riktig! Det er fem grupper med tre i hver. Fem ganger tre er femten." },
    "like-grupper-f-bytt": { vis: "Nesten! Du har byttet om tallene. Det første tallet er antall grupper. Det andre er hvor mange det er i hver.",
      manus: "Nesten! Du har byttet om tallene. Det første tallet er antall grupper. Det andre tallet er hvor mange det er i hver gruppe." },
    "like-grupper-f-ulik": { vis: "Se på gruppene. Er det like mange boller på hver tallerken?",
      manus: "Se på gruppene. Er det like mange boller på hver tallerken?" },
    "like-grupper-f-grupper": { vis: "Se på det første tallet. Hvor mange tallerkener trenger du?",
      manus: "Se på det første tallet. Hvor mange tallerkener trenger du?" },
    "like-grupper-f-ihver": { vis: "Se på det andre tallet. Hvor mange boller skal det være på hver tallerken?",
      manus: "Se på det andre tallet. Hvor mange boller skal det være på hver tallerken?" },

    /* ---------- felles ---------- */
    "slutt-bra": { vis: "Dette fikk du til! Du er klar for neste video.",
      manus: "Dette fikk du til! Du er klar for neste video." },
    "slutt-vanskelig": { vis: "Dette var litt vanskelig, og det er helt greit. Se videoen en gang til, eller prøv en som er lettere.",
      manus: "Dette var litt vanskelig, og det er helt greit. Se videoen en gang til, eller prøv en som er lettere." },

    /* ---------- opplesing av temaene ---------- */
    "tema-telle-hopp": { vis: "", manus: "Denne videoen handler om å telle med like hopp." },
    "tema-like-grupper": { vis: "", manus: "Denne videoen handler om like grupper." },
    "tema-gange": { vis: "", manus: "Denne videoen handler om å gange." },
    "tema-bytte": { vis: "", manus: "Denne videoen handler om å bytte rekkefølge når vi ganger." },
    "tema-dele-opp": { vis: "", manus: "Denne videoen handler om å dele opp et gangestykke i to lettere stykker." },
    "tema-dele-likt": { vis: "", manus: "Denne videoen handler om å dele likt." },
    "tema-hvor-mange-grupper": { vis: "", manus: "Denne videoen handler om å finne ut hvor mange grupper det blir." },
    "tema-divisjon-gange": { vis: "", manus: "Denne videoen handler om hvordan gange og deling henger sammen." },
    "tema-rest": { vis: "", manus: "Denne videoen handler om deling der noe blir til overs." }
  }
};
