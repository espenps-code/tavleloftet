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

## Før bruk

1. Publiser `database-regler.json` (verdenen `mattesloyfa` er lagt til i valideringen av `elever/$kode/info`).
2. Last opp: `mattesloyfa/` (klasse.html, klasse.js, klasse-data.js, oversikt.html, logginn.html), `js/maal-mattesloyfa.js`, `js/tavleloftet-elev.js`, `elev/index.html`, `admin.html`, `rapport.html`.
3. Lag elevkoder i admin og test med én kode på en iPad.

Sikkerhetskopi av de delte filene før endringen: `_backups/foer-mattesloyfa-klasse-20261219/`.
