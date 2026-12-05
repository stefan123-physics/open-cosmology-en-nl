# Review of Dutch symbol meanings: hs-0

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-0.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 90 meanings (90 of 90 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-0/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found, also after the fixes). "Hubble's law" is "de wet van Hubble" everywhere and "at time t" is "bij tijdstip t".

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `v` | `129d215c` | Baansnelheid: in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | Snelheid: in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | TERMEN decision 8 allows "de snelheid" where no contrast with velocity is meant; the lesson says "snelheid" here and never "baansnelheid". (graphs-and-slope) |
| `v` | `63aad184` | Baansnelheid: de gemiddelde baansnelheid d/t, of de constante baansnelheid van de fietser; in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | Snelheid: de gemiddelde snelheid d/t, of de constante snelheid van de fietser; in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | TERMEN decision 8 allows "de snelheid" where no contrast with velocity is meant; the lesson says "snelheid" here and never "baansnelheid". The lesson writes "De gemiddelde snelheid is $v = d/t$" and "een constante snelheid" (rearranging-formulas). |
| `v` | `d6f31873` | Baansnelheid: de constante baansnelheid van de hardloper; in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | Snelheid: de constante snelheid van de hardloper; in de wet van Hubble de snelheid waarmee een sterrenstelsel zich verwijdert. | TERMEN decision 8 allows "de snelheid" where no contrast with velocity is meant; the lesson says "snelheid" here and never "baansnelheid". The practice set writes "met een constante snelheid $v$" (hs-0-practice). |

Speed: the hs-0 lessons never use "baansnelheid"; they say "de gemiddelde snelheid" and "een constante snelheid" where the English has speed, with no contrast to velocity. Velocity meanings ("Snelheid: de veranderingssnelheid van de plaats") were already right.

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 3 findings above were fixed with `npm run -s symbols:nl -- --write hs-0 <tsv>` (Dutch units carried over unchanged); the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-0 with 90 of 90 meanings translated.
