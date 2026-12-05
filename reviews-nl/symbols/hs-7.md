# Review of Dutch symbol meanings: hs-7

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-7.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 105 meanings (105 of 105 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-7/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found).

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `A-0` | `3f8ef2a7` | … aan het begin, op t = 0. | … aan het begin, bij t = 0. | STIJL 4: a moment in time is "bij t = …", never "op". |
| `N-0` | `f7e02f85` | … aan het begin, op t = 0. | … aan het begin, bij t = 0. | Same as above. |
| `E-lower` | `fe3971d8` | het laagste van de twee niveaus | het lagere van de twee niveaus | Comparative for two levels ("lower of the two"). |
| `E-upper` | `57c41b2a` | het hoogste van de twee niveaus | het hogere van de twee niveaus | Same as above. |
| `V` | `2730e581` | een lading e wint of verliest een energie eV. | de energie van een lading e neemt daarbij toe of af met eV. | STIJL 5a: "wint" for gaining a quantity is a calque. |

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 5 findings above were fixed with `npm run -s symbols:nl -- --write hs-7 <tsv>`; the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-7 with 105 of 105 meanings translated.
