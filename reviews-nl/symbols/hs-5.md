# Review of Dutch symbol meanings: hs-5

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-5.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 123 meanings (123 of 123 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-5/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found).

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `k` | `08829cec` | … die k perioden geleden is uitgezonden. | … die k trillingstijden geleden is uitgezonden. | STIJL 5a: period of a wave is "de trillingstijd"; the lesson caption says "k trillingstijden geleden". |
| `v` | `6091f1eb` | De lichtsnelheid in een materiaal. | De snelheid van het licht in een materiaal. | STIJL 5a: "de lichtsnelheid" is c only; the lesson writes "de snelheid van het licht in het materiaal". |
| `v` | `93508616` | … In de wet van Hubble en Lemaître de snelheid … | … In de wet van Hubble de snelheid … | English says "Hubble's law"; the lessons use "de wet van Hubble" (TERMEN main term). Adding Lemaître changed the name. |
| `theta-c` | `83d7188a` | … daarboven treedt totale terugkaatsing op. | … daarboven treedt totale reflectie op. | TERMEN: total internal reflection = "de totale reflectie", as in the lesson. |
| `M-a-tel` | `4e283410` | … hoeveel keer groter de hoek die een voorwerp beslaat er door de telescoop uitziet. | … hoeveel keer zo groot de hoek die een voorwerp beslaat door de telescoop lijkt. | Ungrammatical Dutch ("groter … er … uitziet"). |
| `I` | `441285e8` | … het vermogen dat het … voert. | … het vermogen dat het … transporteert. | "voert" is a calque of "carries"; not natural Dutch for power transport. |
| `I` | `9d63663c` | … het vermogen dat het … voert. | … het vermogen dat het … transporteert. | Same as above. |
| `f-s` | `cdab168e` | … zoals iemand die met hem meebeweegt die hoort. | … zoals iemand die met de bron meebeweegt hem hoort. | Double "die" made the clause hard to read and ambiguous. |

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 8 findings above were fixed with `npm run -s symbols:nl -- --write hs-5 <tsv>`; the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-5 with 123 of 123 meanings translated.
