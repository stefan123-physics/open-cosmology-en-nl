# Review of Dutch symbol meanings: hs-8

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-8.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 149 meanings (149 of 149 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-8/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found).

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `E` | `8472ba12` | (chemisch, gravitatie of kernenergie) | (chemische energie, gravitatie-energie of kernenergie) | Mixed adjective/noun list; "gravitatie-energie" as in the hs-8 lessons. |
| `N-0` | `24559d45` | aan het begin, op t = 0 | aan het begin, bij t = 0 | STIJL 4: "bij t = …". |
| `d` | `5dc27aee` | in de wet van Hubble en Lemaître | in de wet van Hubble | English says "Hubble's law"; the hs-8 lessons use "de wet van Hubble". |
| `d` | `c29cea60` | in de wet van Hubble en Lemaître | in de wet van Hubble | Same as above. |
| `v` | `509546d8` | in de wet van Hubble en Lemaître | in de wet van Hubble | Same as above. |
| `v` | `def5ab5b` | in de wet van Hubble en Lemaître | in de wet van Hubble | Same as above. |
| `t` | `c5a218ac` | de tijd die de hogere klok wint | de tijd die de hogere klok voorloopt | STIJL 5a: "wint" is a calque; the lesson says the clock "voorloopt". |
| `v` | `5d7ae093` | de snelheid die het plafond van de raket wint | de snelheidstoename van het plafond van de raket | STIJL 5a: "de snelheid die ze wint" is "haar snelheidstoename". |

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 8 findings above were fixed with `npm run -s symbols:nl -- --write hs-8 <tsv>`; the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-8 with 149 of 149 meanings translated.
