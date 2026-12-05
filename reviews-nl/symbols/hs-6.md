# Review of Dutch symbol meanings: hs-6

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-6.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 189 meanings (189 of 189 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-6/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found).

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `I` | `2fe992cb` | … het vermogen dat ze … voert. | … het vermogen dat ze … transporteert. | Calque of "carries" (as in hs-5). |
| `Q-1` | `16969afc` | (in Opgave 2 die vanaf welke x wordt gemeten) | (in Opgave 2 de lading vanaf welke x wordt gemeten) | "die vanaf welke" is not grammatical Dutch. |
| `V` | `b2e72037` | over de klemmen van de batterij | over de polen van de batterij | TERMEN: terminals (of a battery) = "de polen"; the hs-6 lessons say "de polen van een batterij". |
| `V` | `e3602744` | de klemmen van de batterij | de polen van de batterij | Same as above. |
| `rho` | `9ec3c283` | de weerstand van een kubus ervan van één meter | de weerstand van een kubus van één meter van dat materiaal | Clumsy word order ("ervan van"). |

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 5 findings above were fixed with `npm run -s symbols:nl -- --write hs-6 <tsv>`; the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-6 with 189 of 189 meanings translated.
