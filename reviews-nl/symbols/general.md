# Review of Dutch symbol meanings: general

Translator's self-review (Opus), 2026-12-05. File: `data/symbols-nl/general.json`, the unscoped meanings of `data/symbols.json` (they show on every page without a more specific meaning), compared meaning by meaning with the English.

Checked: 116 meanings (116 of 116 translated, none missing; `npm run -s symbols:nl -- --all` shows general 116/116/0). For each: same meaning (nothing added, dropped or reversed; every number in the English is in the Dutch, decimal comma in prose: 3,14159, 1,055, 1,99, 2,7255, 0,67–0,7, 0,3, 0,7, 1,69, 0,8, 0,965, 0,511, 67,3 ± 1,2), symbols and units equal, terms against docs/nl/TERMEN.md and the Dutch lessons, natural Dutch (docs/nl/STIJL.md, straight double quotes), no em dash, no TeX, `$` or backslash. Dutch units are given wherever the English unit has words: `rho`, `ell`, `ell-c`, `H0`, `t0`, `teq`, `M-J`, `m-e`, `d-L`. One English text (`approx` "Is approximately equal to.") also occurs in 18.03 and is translated the same ("Is ongeveer gelijk aan."); no other general text occurs in another file.

## Terms

From TERMEN (main list and decisions): de kritieke dichtheid, de dichtheidsparameter, de vacuümenergie, het valse vacuüm, de gelijkheid van materie en straling, de constante van Hubble (H₀, decision 16), het uitdijingstempo (H_vac, decision 26), de oerknal (17), de lichtkrachtafstand and de eigenafstand (13), de fysische afstand (not "fysieke"), meebewegend, de notch (5), de horizonafstand, de Plancklengte, de quantumzwaartekracht (3), de zonsmassa, de Jeanslengte, de Jeansmassa, de geluidssnelheid, de snelheidsdispersie, het kritieke lineaire dichtheidscontrast, gladstrijken (never "uitmiddelen"), de kanteling (spectral tilt), primordiaal, het vermogensspectrum, de aantaldichtheid (as 8.902), het thermisch evenwicht, de annihilatie, de omgekeerde-kwadratenwet, de afsnijding, het golfgetal, de Schwarzschildstraal, de gereduceerde constante van Planck, de gravitatieconstante, de eenheidsvector, de partiële afgeleide, de veranderingssnelheid (not "verandersnelheid", see the 8.286 review), "nabla" (del), de gradiënt, de divergentie, de rotatie, de laplaciaan, het uitproduct, het inproduct, de geconjugeerde getransponeerde, de determinant, de natuurlijke logaritme, de sinus/cosinus/tangens hyperbolicus, dan en slechts dan als, evenredig, effectief (rms) (shared choice for root-mean-square), de kosmische achtergrondstraling.

Terms TERMEN lacks, chosen here:
- "de binomiaalcoëfficiënt", read "n boven k" (the Dutch reading of the symbol, in place of the English "n choose k").
- "de inverse sinus" / "de inverse cosinus" for arcsin/arccos (as the existing 8.286 and 18.01 meanings say "de inverse sinus").
- "de tijdschaal van de uitdijing" for "the expansion time scale" (τ_H); TERMEN's "de uitdijingstijd" is the same quantity, but the English says "time scale".
- "zich tegen ineenstorting verzet" for "resists collapse" (as the Dutch 8.902 Problem Set 7 hint).
- "storingen" for perturbations (as the Dutch 8.902 Jeans lessons).
- ä (`ddot`, `a-ddot`): "de tweede afgeleide naar de tijd" for "second rate of change with time": same meaning, and "tweede veranderingssnelheid" is not Dutch.
- "een integraal langs een gesloten lus" for ∮ (TERMEN's "de kringintegraal" not added, as the English gives no name).

## Points checked and kept

- `cong` "(in de bron geschreven als ≅)", `sim` "op een factor van enkele na", `propto` "verdubbel je het ene, dan verdubbelt het andere" ("je", STIJL).
- `Omega-m`, `Omega-vac`, `Omega-k`: the quoted subscript ',0' kept as in the English.
- `T-gamma` "(de kosmische achtergrondstraling)" for "(the CMB)", TERMEN CMB entry.
- `teq` "zo'n 50 000–75 000 jaar": number range kept as written.
- `dagger`: "neem de complex geconjugeerden" for "take complex conjugates".

## Resolution (2026-12-05)

Two fixes made during the self-review, both with `npm run -s symbols:nl -- --write general <tsv>`:
- `tau-H` 17f4a722: "De uitdijingstijd, 1/H." changed to "De tijdschaal van de uitdijing, 1/H." (the English says "time scale").
- `binom` f2bd8231: the quotation marks around "n boven k" had been lost by the script (Python string concatenation); restored.

After the fixes: 116 of 116 meanings translated, no em dash, TeX, `$` or backslash (other than the JSON-escaped quotes), and no English text translated two ways across the files of `data/symbols-nl/`.
