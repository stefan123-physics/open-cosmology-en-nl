# Review of Dutch symbol meanings: hs-1

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-1.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 145 meanings (145 of 145 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-1/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found, also after the fixes). "Hubble's law" is "de wet van Hubble" everywhere and "at time t" is "bij tijdstip t".

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `R` | `c32d4ea9` | Worpafstand (bereik): de horizontale afstand van lancering tot landing op vlak terrein. | Bereik: de horizontale afstand van worp tot landing op vlak terrein. | The lesson calls the range "het bereik" throughout ("het bereik $R = v_0^2\sin 2\theta/g$"); "Worpafstand (bereik)" added a word the lesson never uses. "van worp tot landing" as in the lesson. |
| `h` | `1c058af0` | Hoogte boven de grond (of het water) vanaf waar een projectiel horizontaal wordt gelanceerd. | Hoogte boven de grond (of het water) vanaf waar een projectiel horizontaal wordt weggegooid. | "gelanceerd" is unnatural for a thrown projectile; the lesson uses "weggegooid". |
| `t` | `44775868` | Tijd sinds de lancering. | Tijd sinds de worp. | As above: the lesson speaks of "de worp", not "de lancering". |
| `t-flight` | `906dc06b` | Vliegtijd: de tijd van lancering tot landing. | Vliegtijd: de tijd van worp tot landing. | The lesson writes "van worp tot landing"; "lancering" is not used for a thrown ball in the lesson. |
| `t-top` | `7faf07f3` | Tijd van de lancering tot het hoogste punt van de baan, waar v_y = 0. | Tijd van de worp tot het hoogste punt van de baan, waar v_y = 0. | As above. |
| `v-0` | `a4c46b2c` | Werpsnelheid: de grootte van de snelheid van het projectiel bij de lancering. | Werpsnelheid: de grootte van de snelheid van het projectiel bij de worp. | As above (the lesson: "de werpsnelheid", "de worp"). |
| `x` | `85eedc05` | Horizontale plaats van het projectiel, gemeten vanaf het punt waar het wordt gelanceerd, in de richting van de worp. | Horizontale plaats van het projectiel, gemeten vanaf het punt waar het wordt weggegooid, in de richting van de worp. | As above. |
| `y` | `5a36f226` | Hoogte van het projectiel boven het punt waar het wordt gelanceerd (omhoog is positief). | Hoogte van het projectiel boven het punt waar het wordt weggegooid (omhoog is positief). | As above. |
| `y-max` | `178e5ecf` | Grootste hoogte van het projectiel boven het punt waar het wordt gelanceerd. | Grootste hoogte van het projectiel boven het punt waar het wordt weggegooid. | As above. |

Speed: hs-1 is the block where TERMEN decision 8 was made (lesson 1.2 is about the difference), and every hs-1 lesson that means speed writes "baansnelheid" (speed-and-velocity, circular-motion, projectile-motion, free-fall, velocity-time-graphs). The meanings that say "Baansnelheid" (050ca476, 8a7d7560, b3f61882, e14a0811, f181890b) therefore match the lessons and were kept; the size of a 2D velocity written "de grootte van de snelheidsvector" next to it agrees with TERMEN.

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 9 findings above were fixed with `npm run -s symbols:nl -- --write hs-1 <tsv>` (Dutch units carried over unchanged); the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-1 with 145 of 145 meanings translated.
