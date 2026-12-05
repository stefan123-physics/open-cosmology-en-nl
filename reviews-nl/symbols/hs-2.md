# Review of Dutch symbol meanings: hs-2

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/hs-2.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 217 meanings (217 of 217 translated, none missing). For each: same meaning (nothing added, dropped or reversed; numbers, symbols and units equal), terms against docs/nl/TERMEN.md and the Dutch lessons in `content-nl/year-0/hs-2/`, natural Dutch (docs/nl/STIJL.md), no em dash, no TeX, `$` or backslash, and identical English texts translated identically across all files of `data/symbols-nl/` (no differences found, also after the fixes). "Hubble's law" is "de wet van Hubble" everywhere and "at time t" is "bij tijdstip t".

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `d` | `6f7a0e96` | Arm (moment arm): de loodrechte afstand van het draaipunt tot de werklijn van een kracht | Arm (momentarm): de loodrechte afstand van het draaipunt tot de werklijn van een kracht | "moment arm" was left in English; the Dutch word is "momentarm". |
| `v` | `24b7ad43` | Baansnelheid van het voorwerp (door de lucht, voor de weerstandskracht); v(t) is de baansnelheid van een vallend voorwerp bij tijdstip t. | Snelheid van het voorwerp (door de lucht, voor de weerstandskracht); v(t) is de snelheid van een vallend voorwerp bij tijdstip t. | TERMEN decision 8: no speed/velocity contrast here; the lesson (friction-and-drag) says "snelheid", never "baansnelheid". |
| `v-f` | `47aa87ab` | Eindsnelheid: de baansnelheid aan het einde van het stuk helling. | Eindsnelheid: de snelheid aan het einde van het stuk helling. | TERMEN decision 8: no speed/velocity contrast here; the lesson (inclined-planes) says "snelheid", never "baansnelheid". |
| `v-f` | `61a74914` | Eindsnelheid: de baansnelheid van de massa's aan het einde van het tijdsinterval (les 1.6). | Eindsnelheid: de snelheid van de massa's aan het einde van het tijdsinterval (les 1.6). | TERMEN decision 8: no speed/velocity contrast here; the lesson (weight-normal-and-tension) says "snelheid", never "baansnelheid". |
| `v-i` | `25d418ce` | Beginsnelheid: de baansnelheid aan het begin van het stuk helling (nul als het voorwerp vanuit rust wordt losgelaten). | Beginsnelheid: de snelheid aan het begin van het stuk helling (nul als het voorwerp vanuit rust wordt losgelaten). | TERMEN decision 8: no speed/velocity contrast here; the lesson (inclined-planes) says "snelheid", never "baansnelheid". |
| `v-t` | `617e995a` | Eindsnelheid: de constante baansnelheid van een vallend voorwerp waarbij de weerstandskracht gelijk is aan de zwaartekracht, v_t = √(2mg / (ρ C_D A)). | Eindsnelheid: de constante snelheid van een vallend voorwerp waarbij de weerstandskracht gelijk is aan de zwaartekracht, v_t = √(2mg / (ρ C_D A)). | TERMEN decision 8: no speed/velocity contrast here; the lesson (friction-and-drag) says "snelheid", never "baansnelheid". ("eindsnelheid" for terminal velocity kept, as in the lesson.) |
| `x` | `fc1e4e23` | Plaats langs de weg; Δx is de remweg. | Plaats langs de weg; Δx is de stopafstand. | English "stopping distance"; TERMEN (hs-1 rows) has stopping distance = "de stopafstand", braking distance = "de remweg", and the lesson (friction-and-drag) writes "Bepaal de stopafstand (stopping distance)". |

Speed: "baansnelheid" kept where the lesson uses it (centripetal-force: v 1b3ed6ea, v-max e123f0d0; newtons-first-law: v c6f242a8 "baansnelheid en richting"; hs-2-practice v 68f3d389 "Baansnelheid of snelheid", a deliberate pair) and for orbital speeds (v a1fcd51f, ba15b52b, v-a, v-p, m c9c02723), where "baansnelheid" is the ordinary Dutch word for orbital speed. Weight: every "weight" meaning F_g, W, F₁/F₂ "(hier een zwaartekracht)", g "de zwaartekracht op elke kilogram" follows TERMEN decision 24; "het schijnbare gewicht" (F-N 5b0d088c) is the one place where the English means what a scale reads, as decision 24 asks.

No errors of meaning, numbers or units were found; all findings are terms or Dutch style.

## Resolution (2026-12-05, by the reviewer)

All 7 findings above were fixed with `npm run -s symbols:nl -- --write hs-2 <tsv>` (Dutch units carried over unchanged); the "After" column is the text now in the file. `npm run -s symbols:nl -- --all` shows hs-2 with 217 of 217 meanings translated.
