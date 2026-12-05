# Review of Dutch symbol meanings: hs-4

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-4.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 153 meanings (153 of 153 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-4/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found, also after the fixes). "Hubble's law" is "de wet van Hubble" everywhere and "at time t" is "bij tijdstip t".

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `T` | `b986b92d` | De luchttemperatuur in graden Celsius in de passende kromme van NASA voor de onderste atmosfeer, T = 15,04 − 6,49 h. | De luchttemperatuur in graden Celsius in de benaderingsformule van NASA voor de onderste atmosfeer, T = 15,04 − 6,49 h. | "passende kromme" is a calque of "curve fit"; the lesson (density-and-pressure) says "de benaderingsformule (curve fit)". |
| `v-x` | `080fbb93` | De x-component van de snelheid van een molecuul: naar de wand toe (+) of ervan af (−) waar het doosmodel naar kijkt. | De x-component van de snelheid van een molecuul: naar de wand waar het doosmodel naar kijkt toe (+) of ervan af (−). | Word order: "naar de wand toe (+) of ervan af (−) waar het doosmodel naar kijkt" separated the wand from its relative clause. |

No speed or weight issues: hs-4 has no "baansnelheid"; F-g and F-B ("gelijk aan de zwaartekracht op de vloeistof of het gas dat het voorwerp verplaatst") follow decision 24. Terms checked against the lessons: soortelijke latente warmte, smeltwarmte, verdampingswarmte, warmtegeleidingscoëfficiënt, warmtestroom, rendement van Carnot, inwendige energie, rms-snelheid, kringloop, doosmodel.

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 2 findings above were fixed with `npm run -s symbols:nl -- --write hs-4 <tsv>` (Dutch units carried over unchanged); the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-4 with 153 of 153 meanings translated.
