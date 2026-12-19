# Mattesløyfa for klassen

Laget 19.12.2026 for 6. klasse etter nyttår. Samme oppgaver og motor som familieversjonen (`index.html`),
men med Tavleloftets elevkoder, skylagring og en lærerside.

## Filer

| Fil | Hva |
|---|---|
| `klasse.html` | Elevsiden. **Generert** fra `index.html` av `bygg-klasse.js`, ikke rediger. |
| `klasse.js` | Klasselaget: innlogging, én elev, svarlogg, kobling til rapporten. |
| `klasse-data.js` | Generert: ferdigheter og tankefeil til lærersiden. |
| `oversikt.html` | Lærersiden. `oversikt.html?demo` viser oppdiktede elever. |
| `logginn.html` | Innlogging med elevkode (kopi av Opprykk sin). |
| `bygg-klasse.js` | `node bygg-klasse.js` lager klasse.html, klasse-data.js og `../js/maal-mattesloyfa.js` på nytt. |

Endrer du oppgavene i `index.html`, kjør `node bygg-klasse.js` etterpå.

## Slik virker det

- Elevkode lages i `admin.html` med verdenen **Mattesløyfa (klassen)**. Eleven logger inn via `elev/` eller `mattesloyfa/logginn.html`.
- Første gang: eleven velger guide (Mia/Leo) og tar kartleggingen. Trinnet er satt til 6 (brukes bare som startgjetning).
- Eleven følger den adaptive løypa. Læreren styrer ikke tema, bare ser oversikt.
- Ingen navn hos eleven. Guiden sier «Hei, du!». Navnene ligger bare i admin-kontoen.
- Åpningstid (`tavleloftet-apningstid.js`) er ikke slått på for klassesiden.

## Data (alt under prefikset `msk-`, synkes av `tavleloftet-elev.js`)

- `msk-tilstand`: motorens tilstand (som familieversjonen, ett «barn»).
- `msk-svar`: svarloggen, maks 2500 rader. Kolonner: tid, ferdighet, nivå, modus (k = kartlegging, n = ny, r = repetisjon, e = ekstra), forsøk (1/2), riktig, tankefeil, sekunder, video (så «Se hvordan»), ordbank (slo opp fagord), oppgave og svar (bare ved feil).
- `msk-framgang-v1`: TLFramgang-loggen til `rapport.html`. Ett mål per ferdighet; `merkNaadd` når Mattesløyfa sier mestret.

## Lærersiden

Elever med «jobber med nå», mestret, mulige hull og riktig på første forsøk · tankefeil som går igjen, med tiltak ·
klassekart (elev × ferdighet) · nivåer som kanskje er for lette (≥ 95 %) eller for vanskelige (≤ 40 %) ·
feilsvar uten kjent tankefeil (kandidater til nye tankefeil) · CSV uten navn og koder (E01, E02 …).

## Publisert 19.12.2026

- Databasereglene lagt ut i Firebase (firebase deploy --only database, prosjekt tavleloftet).
- Pushet til espenps-code/tavleloftet (commit c09058d), ute på tavleloftet.no/mattesloyfa/klasse.html og /oversikt.html.
- I de felles filene ble BARE Mattesløyfa-linjene lagt inn i GitHub-versjonen (som for Opprykk).
- NB: klasse.html på nettet er bygd fra GitHub-versjonen av index.html (med Cloudflare-telling), ikke Dropbox-versjonen.
- Ikke testet med ekte elevkode ennå.

## Før bruk (sjekkliste brukt ved publisering)

1. Publiser `database-regler.json` (verdenen `mattesloyfa` er lagt til i valideringen av `elever/$kode/info`).
2. Last opp: `mattesloyfa/` (klasse.html, klasse.js, klasse-data.js, oversikt.html, logginn.html), `js/maal-mattesloyfa.js`, `js/tavleloftet-elev.js`, `elev/index.html`, `admin.html`, `rapport.html`.
3. Lag elevkoder i admin og test med én kode på en iPad.

Sikkerhetskopi av de delte filene før endringen: `_backups/foer-mattesloyfa-klasse-20261219/`.

## Ny ferdighet 19.12.2026: G13 Symmetri i mønstre
6. trinn, bygger på G6 Speiling og G4 Voksende mønster, ligger etter G11 i løypa. Dekker LK20 MAT01-06 6. trinn «utforske og beskrive symmetri i mønstre». Ny oppgavetype `symfyll` (trykk på ruter i rutenett) og fire nye tankefeil (symmetri-forskyver, -nesten, -uferdig, -diagonal). Lagt inn med scriptet symmetri-g13.js (kjør `node symmetri-g13.js index.html`, også på GitHub-versjonen); endrer index.html, så klasse.html er bygget på nytt med `node bygg-klasse.js`. Mangler forklaringsvideo og lydklipp til de nye tankefeilene.

## Klasser og kodeark (19.12.2026)
På oversikt.html: «Ny klasse» tar en navneliste (ett navn per linje, maks 40 om gangen, duplikater fjernes) og lager én elevkode per elev, pluss voksenkode for rapporten. Lagres under `voksne/<uid>/klasser/<id>` = {navn, opprettet, elever:{<kode>:{navn, opprettet, voksenkode}}}, adskilt fra adminsidens `voksne/<uid>/elever`, så klassene ikke blandes med de skreddersydde verdenene. Kodeark med lapper (3 per rad) skrives ut. «Fjern» og «Slett hele klassen» sletter koden og all data. Elever laget på adminsiden med verden mattesloyfa vises som «Enkeltelever». Ingen endring i databasereglene.

## Trinn per klasse/elev og ny kartlegging (19.12.2026)
Læreren setter trinn (ved ny klasse, for hele klassen eller per elev) og kan bestille «Ny kartlegging» på oversikt.html. Lagres i `elever/<kode>/innst/trinn` (1–7) og `innst/nyKart` (tidspunkt); reglene er utvidet med disse to feltene. klasse.js henter innst ved oppstart: trinn styrer hvor kartleggingen begynner å lete (bare før eleven er kartlagt), nyKart nullstiller løypa én gang (svarloggen beholdes). Eleven ser aldri trinn: løypa på hjemsiden viser bare delen eleven er i («Her er du nå»), og familiesidene er stengt i klasseversjonen. Test lokalt med `klasse.html?testinnst=trinn:3,nyKart:999` (bare i testmodus).
