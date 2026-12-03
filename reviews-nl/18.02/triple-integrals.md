Reviewer: Opus. Pair: content/year-1/18.02/triple-integrals.mdx / content-nl/year-1/18.02/triple-integrals.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the ten Formula labels (the free-standing `\text{ (in any order)}` is translated as "(in willekeurige volgorde)"; `\text{Vol}(R)` is kept), the paraboloid example, cylindrical coordinates, the applications, the cone and the cap, the worked example, the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier 18.02 pages: "drievoudige integralen (triple integrals)", "de grenzen (bounds)", "de dubbele integraal (double integral)", "de poolcoördinaten (polar coordinates)", "het massamiddelpunt (centre of mass)", "de traagheidsmomenten (moments of inertia)", "de schijf (disc)", "de dichtheid (density)", "het gewogen gemiddelde". Pronouns are right: "elk klein stukje van $R$, maal zijn volume", "$R$ ... zijn volume", "de verticale lijn ... verlaat ze het", "de kap ... dat ze", "de massa ... haar zwaartekracht", "Een massieve cilinder ... zijn massa".

The translator's doubts and new terms:
- "\text{Vol}(R)" kept: accepted. "Vol" is an abbreviation that reads the same in Dutch (volume), like a function name; translating it would change nothing for the reader.
- New terms: "het ruimtelijk gebied (solid region)" (good; correct uninflected adjective after "een"), "het lichaam (solid)" (consistent with 8.01 usage), "de schaduw (shadow)" and "de projectie (projection)" (both good, each with its own English word), "het volume-element (volume element)", "het halfvlak (half-plane)" (good), "de schillenmethode / de schijvenmethode" (good; "schijvenmethode" is already in TERMEN from 18-01-problem-set-8), "de spiegelsymmetrie (mirror symmetry)" (good), "de kap" (see #1).

Spot-check script: one hit, "bracket 'vlak (half-plane)' is not at the first use". A false positive: the bracket belongs to "**half**vlak", the first use of "halfvlak"; the earlier "vlak" is the plane.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Nog twee voorbeelden: "**Een kap van de bol.**" | minor | "de kap" (cap) is a subject term and gets no English bracket on the page; TERMEN already has "de bolkap" for a spherical cap, which would be the more familiar Dutch word. | "**Een kap van de bol** (cap)." or "**Een bolkap** (cap)." (then "de bolkap" in the label and the next paragraph too) |
| 2 | Summary and Cilindercoördinaten: "Cilindercoördinaten (r, θ, z) houden z" / "houden $z$ en gebruiken" | minor | "houden" for "keep" is a calque; Dutch says "behouden" (or "laten ... ongewijzigd"). | "Cilindercoördinaten (r, θ, z) behouden z en gebruiken poolcoördinaten voor (x, y)"; body: "**Cilindercoördinaten** (cylindrical coordinates) behouden $z$ en gebruiken ..." |
| 3 | Cilindercoördinaten: "omdat volgens afspraak $r \ge 0$" | minor | The subordinate clause has no verb; the formula alone does not carry "is" in Dutch prose. | "omdat volgens afspraak $r \ge 0$ is" |
| 4 | Nog twee voorbeelden, after "De kap": "Voor alleen het volume zou je de kap eerst zo draaien dat ze op de $z$-as staat; voor andere integranden kan dat onmogelijk zijn" | minor | "op de z-as staat" reads as standing on the axis; and "kan dat onmogelijk zijn" leans towards "cannot possibly", stronger than "may not be possible". | "Voor alleen het volume zou je de kap eerst zo draaien dat ze om de $z$-as ligt; voor andere integranden is dat misschien niet mogelijk" |
| 5 | leadsTo 2: "... een drievoudige integraal, drijft het model van de uitdijende bol aan." | minor | "drijft ... aan" for "drives" is a calque (Dutch uses it for engines). | "... een drievoudige integraal, vormt de basis van het model van de uitdijende bol." |

Overall: an accurate and readable translation with no meaning, maths or number errors; the setting-up of bounds, the shadow and the applications read naturally, and the new terms are well chosen. The findings are small: a missing bracket for "kap", the calque "houden z", a clause without verb and two phrasings in the cap paragraph and the leadsTo line.

## Resolution (2026-12-03, by the translator)

1. Applied, with the orchestrator's decision "de bolkap (cap)": "**Een bolkap** (cap).", Formula label "De bolkap", and "de bolkap" in the next paragraph.
2. Applied: "behouden z" in the summary and "**Cilindercoördinaten** (cylindrical coordinates) behouden $z$" in the body.
3. Applied: "omdat volgens afspraak $r \ge 0$ is".
4. Applied: "zou je de bolkap eerst zo draaien dat ze om de $z$-as ligt; voor andere integranden is dat misschien niet mogelijk".
5. Applied: "... een drievoudige integraal, vormt de basis van het model van de uitdijende bol."

Kept, as the orchestrator asked: the label "Grenzen voor $z$" with maths between dollar signs, and the updated translatedFrom.

parity.py: OK. spotcheck.py: the same one hit as before ("vlak (half-plane)": the bracket belongs to "halfvlak", a different term), not a finding. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
