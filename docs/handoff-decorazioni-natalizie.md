# Handoff — Decorazioni natalizie 2026

Aggiunte il 30 novembre 2026. Da rimuovere **dopo l'Epifania (dall'8 gennaio 2027)**.

## Cosa c'è

| Elemento | Dove | Si spegne da solo? |
|---|---|---|
| Ghirlanda di lucine sotto la barra di navigazione | `src/components/ui/Header.tsx` → `<FestiveGarland />` | Sì |
| Cappellino rosso sul logo bussola | `src/components/ui/Header.tsx` → `<FestiveHat />` | Sì |
| Nevicata leggera (18 fiocchi, nascosta con `prefers-reduced-motion`) | `src/components/layout/AppShell.tsx` → `<FestiveSnow />` | Sì |
| Auguri + pulsante «Nascondi/Mostra decorazioni natalizie» | `src/components/ui/Footer.tsx` → `<FestiveFooterNote />` | Sì |
| Card «Dicembre in una bussola» in home | `src/app/page.tsx`, tra `FESTIVE-START` e `FESTIVE-END` | **No** (è HTML statico) |
| Animazioni CSS `bsl-twinkle`, `bsl-fall`, `.bsl-bulb`, `.bsl-flake`, `.bsl-snow` | `src/app/globals.css`, blocco «Decorazioni natalizie stagionali» | — |
| Componenti e logica stagionale | `src/components/ui/Festive.tsx` | — |

Le decorazioni client si attivano solo tra il **25 novembre e il 7 gennaio** (`isChristmasSeason()` in `Festive.tsx`):
dall'8 gennaio spariscono da sole senza toccare il codice. La **card in home invece resta visibile** finché non viene rimossa.
La preferenza dell'utente è salvata in `localStorage` alla chiave `busssola:decorazioni-natalizie`.

## Come rimuoverle dopo le feste

### Opzione A — minima (lasciare il codice per il prossimo Natale)

1. In `src/app/page.tsx` cancella tutto il blocco compreso tra `{/* FESTIVE-START ... */}` e `{/* FESTIVE-END */}` (incluse le due righe di commento).
2. Fatto: ghirlanda, cappellino, neve e auguri si spengono da soli dall'8 gennaio.
   Il prossimo anno basta ricreare la card in home con le date aggiornate.

### Opzione B — rimozione completa

1. `src/app/page.tsx`: cancella il blocco `FESTIVE-START` … `FESTIVE-END`.
   Se `Gift` non è più usato altrove nel file, toglilo dall'import di `lucide-react` (oggi è usato anche nella card «Calcolo Tredicesima», quindi probabilmente resta).
2. `src/components/ui/Header.tsx`:
   - rimuovi `import { FestiveGarland, FestiveHat } from '@/components/ui/Festive';`
   - rimuovi `<FestiveHat />` dentro il riquadro del logo e la classe `relative` aggiunta allo stesso `<span>`
   - rimuovi `<FestiveGarland />` subito prima di `</header>`
3. `src/components/layout/AppShell.tsx`: rimuovi l'import di `FestiveSnow` e la riga `{!lessonMode && <FestiveSnow />}`.
4. `src/components/ui/Footer.tsx`: rimuovi l'import di `FestiveFooterNote` e la riga `<FestiveFooterNote />`.
5. `src/app/globals.css`: cancella il blocco dal commento `/* --- Decorazioni natalizie stagionali (Festive.tsx) --- */` fino a prima di `@media print {`.
6. Cancella il file `src/components/ui/Festive.tsx`.

Per controllare che non sia rimasto nulla:

```bash
grep -rn "Festive\|bsl-\|FESTIVE" src
```

Il comando non deve restituire risultati (opzione B) oppure solo `Festive.tsx`, `globals.css` e i tre componenti del layout (opzione A).

### Verifica finale

```bash
npm run typecheck
```

```bash
npm run lint
```

```bash
npm run build
```

Aggiungi poi una voce al `CHANGELOG.md` (es. «Rimosse le decorazioni natalizie stagionali»).

## Note di accessibilità (per chi le riattiva l'anno prossimo)

- Tutti gli elementi sono `aria-hidden` e `pointer-events: none`: non intercettano click né lettori di schermo.
- Con `prefers-reduced-motion: reduce` la neve è nascosta e le lucine smettono di lampeggiare (WCAG 2.2.2 / 2.3.3).
- Le lucine lampeggiano lentamente (ciclo di 2,6 s, ben sotto la soglia di 3 lampi al secondo, WCAG 2.3.1).
- Il pulsante nel footer è raggiungibile da tastiera, ha `aria-pressed` e focus ring visibile.
