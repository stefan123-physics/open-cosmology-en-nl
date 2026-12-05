# Review of Dutch symbol meanings: Ferreras

Reviewer: independent agent (Opus), 2026-12-05. File: `data/symbols-nl/Ferreras.json`, compared meaning by meaning with `data/symbols.json` (paired by the first 8 hex of SHA-1 of the English text).

Checked: 747 meanings (747 of 747 translated, none missing, none unpaired). For each: same meaning (nothing added, dropped or reversed); every number in the English is in the Dutch, with a decimal comma in prose (exercise numbers such as "Opgave 6.3" and the course id "8.286" keep their dot, as in the Dutch lessons); Greek letters and solar/Earth symbols equal (checked by script); terms against docs/nl/TERMEN.md and the Dutch lessons and problem sets in `content-nl/year-5/Ferreras/`; natural Dutch (docs/nl/STIJL.md); no em dash, TeX, `$` or backslash; identical English texts translated identically within the file and against every other file of `data/symbols-nl/` (8.902.json, being written at the same time, left out): no text differs. Dutch units are given wherever the English unit has words.

Terms follow TERMEN and the lessons: "de afschuiving" (shear), "de botsingsparameter" (impact parameter), "de vergroting" (magnification), "de Thomsondoorsnede", "de spectrale radiantie" (row ferreras-problem-set-4), "de verzachtingslengte", "het stralingsrendement", "de accretiesnelheid" and "de Eddingtonaccretiesnelheid", "de optische diepte", "de afbuigmassa" (turnoff mass, row stellar-populations-chemical-evolution and Dutch Problem Set 1), "het overzicht" for a survey (never "hemelkartering"), "de initiële massafunctie" (TERMEN `initial-mass-function`; the Dutch lessons say the same), "de stellaire massafunctie" (as the lessons), "de aantaldichtheid" for number density and "deeltjesdichtheid" where the English says "number density of particles" (TERMEN rows galaxy-observations and volumes-conservation-laws), "de lichtkracht", "de doorlaatband", "de massa-lichtverhouding", "het dichtheidscontrast", "de werkzame doorsnede", "de snelheidsdispersie", "de gezichtslijn", "het sterrenstelsel", "de cluster".

## The points that were to be checked

- **Dotted symbols written in text** (`delta-dot` 3bac0289 "δ punt", `delta-ddot` cece9ef5 "δ dubbel punt", `y-dot` 074b1459 "y punt"): `lib/speech-nl.ts` says a dot "punt" and a double dot "twee punt" (`["double dot", "twee punt"]`, `doubleDot: "twee punt"`), and hs-8 uses "a twee punt". "δ punt" and "y punt" kept; "δ dubbel punt" changed to "δ twee punt". No other file of `data/symbols-nl/` had "dubbel punt".
- **"E-voudigingstijd"** (`t-E` 399417af): TERMEN decision 20 "de e-voudiging", lower-case e (the e is Euler's number), and the Dutch lessons say "e-voudigingstijd". A capital E at the start of the sentence would turn the symbol into a different letter; changed to "De e-voudigingstijd …", which keeps the e lower case.
- **"comptonachtig proces"** (`e` 040089a4): the Dutch lesson (wimps-and-axions) writes "Comptonachtige verstrooiing", with a capital, as TERMEN's "Comptonverstrooiing" and "Comptongolflengte". Changed to "het Comptonachtige proces".
- **"speelgoedwet"** (`tau` 22a6bf9d, "the toy law τ ∝ M^(−3)"): a coined word that appears nowhere else; TERMEN `toy model` is "het speelgoedmodel", and the Dutch Problem Set 1 calls the law "de schaalwet" and the whole model "het speelgoedmodel". Changed to "in de schaalwet van het speelgoedmodel, τ ∝ M^(−3)".
- **"de lensmatrix (jacobiaan)"** (`A` d7e29e1a, "The lensing (Jacobian) matrix"): TERMEN `Jacobian matrix` is "de Jacobimatrix"; "de jacobiaan" is TERMEN's word for the Jacobian (determinant) and so reads as a determinant. Changed to "De lensmatrix (Jacobimatrix)". The lessons say only "de lensmatrix". `A-ij` 9f444242 "Componenten van de lensmatrix" kept.
- **"free-streaming-schaal"** (`l-h` 34184247): TERMEN decision 21 keeps *free-streaming* in English, and the row dark-matter-freeze-out gives the plain-text fields "free-streaming-lengte / -schaal"; the Dutch lesson writes "*free-streaming*-schaal". Kept (no italics in symbol texts, as in the other files).
- **"de initiële massafunctie"** (`M` 514f5a5b, `N` 0c360d64 and 7919aa1e, `x` af3cd473): TERMEN `initial-mass-function` and the Dutch lessons and Problem Set 1. Kept.

## Also found and fixed

- `M-Edd` af045842: "een zwart gat dat groeit met de Eddingtonlimiet" for "growing at the Eddington limit" reads as "grows along with the limit". Changed to "dat op de Eddingtonlimiet groeit".
- `f` 37cbdff7: "dicht bij 1 bij grote versnellingen, bij a/a₀ bij kleine" was hard to parse (the second "bij" doubles as preposition). Changed to "dicht bij 1 bij grote versnellingen en dicht bij a/a₀ bij kleine".
- `v` 009687c9: "langs de hemel" for "across the sky"; the lessons say "over de hemel" ("dwars over de hemel"). Changed.

Also kept: "versterkt" for "being lensed" in the optical depth (`tau` 05357c04; the Dutch lesson's own sentence), "naar het centrum zakken" for "settle" (`r-i` 480de25a; the lesson's word), "gewone (algemeen-relativistische) afbuigingshoek" for "standard" (`alpha-N` c13a1ab1), "aantal … per tijdseenheid" for a rate (as the lessons).

Observation, not a translation error: `r-vmax` has two English meanings with the same text, "Radius where the rotation curve peaks.", one with unit "m (here kpc)" (dark-matter-halos) and one without (ferreras-problem-set-2). They share one key (1032c63c), so the single Dutch meaning carries "m (hier kpc)" for both. Giving the problem-set meaning its own text in English (or the unit) would separate them; not changed here.

## Findings

| Entry | Key | Before | After | Why |
|---|---|---|---|---|
| `delta-ddot` | `cece9ef5` | δ dubbel punt: de tweede afgeleide van het dichtheidscontrast naar de tijd. | δ twee punt: de tweede afgeleide van het dichtheidscontrast naar de tijd. | `lib/speech-nl.ts` double dot = "twee punt" (as hs-8). |
| `e` | `040089a4` | Een elektron, in het comptonachtige proces γ + e → a + e. | Een elektron, in het Comptonachtige proces γ + e → a + e. | The Dutch lesson writes "Comptonachtige"; TERMEN Compton compounds have a capital. |
| `t-E` | `399417af` | E-voudigingstijd van de groei van een zwart gat begrensd door de Eddingtonlimiet, ongeveer 45 Myr. | De e-voudigingstijd van de groei van een zwart gat begrensd door de Eddingtonlimiet, ongeveer 45 Myr. | TERMEN decision 20 "e-voudiging", lower-case e (Euler's number); lessons "e-voudigingstijd". |
| `tau` | `22a6bf9d` | De levensduur van een ster, in de speelgoedwet τ ∝ M^(−3). | De levensduur van een ster, in de schaalwet van het speelgoedmodel, τ ∝ M^(−3). | "speelgoedwet" is coined; TERMEN "het speelgoedmodel", Dutch Problem Set 1 "de schaalwet". |
| `A` | `d7e29e1a` | De lensmatrix (jacobiaan), A_ij = ∂β_i/∂θ_j. | De lensmatrix (Jacobimatrix), A_ij = ∂β_i/∂θ_j. | TERMEN `Jacobian matrix` "de Jacobimatrix"; "jacobiaan" is the determinant. |
| `M-Edd` | `af045842` | Massa van een zwart gat dat groeit met de Eddingtonlimiet; … | Massa van een zwart gat dat op de Eddingtonlimiet groeit; … | "groeit met" reads as "grows along with". |
| `f` | `37cbdff7` | … dicht bij 1 bij grote versnellingen, bij a/a₀ bij kleine. | … dicht bij 1 bij grote versnellingen en dicht bij a/a₀ bij kleine. | Clarity. |
| `v` | `009687c9` | Relatieve snelheid van lens en bron langs de hemel, … | Relatieve snelheid van lens en bron over de hemel, … | "across the sky"; the lessons say "over de hemel". |

## Resolution (2026-12-05, by the reviewer)

All 8 findings above were fixed in `data/symbols-nl/Ferreras.json` with `npm run -s symbols:nl -- --write Ferreras <tsv>` (8 meanings merged). After the fixes: 747 of 747 meanings translated and paired (`npm run -s symbols:nl -- Ferreras` reports 0 to translate), no "dubbel punt", "speelgoedwet", "comptonachtig" or "E-voudiging" left in any file of `data/symbols-nl/`, no em dash, TeX, `$` or backslash, and no English text translated two ways within the file or across the files. Nothing was added to TERMEN. Not changed: the shared `r-vmax` key (see the observation above). `data/symbols-nl/8.902.json` was not touched.
