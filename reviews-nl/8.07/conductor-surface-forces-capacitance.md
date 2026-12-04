Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/conductor-surface-forces-capacitance.mdx / content-nl/year-4/8.07/conductor-surface-forces-capacitance.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the eighteen Formula labels ("Totale lading van geleider $i$" in dollars as in English; `\text{ voor }` and `\text{ als }` translated as free-standing words), the Plot (axis words, curve labels, caption), both worked examples (problems and Step titles) and the summary. Quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and 8.02: "de geleider (conductor)", "virtuele arbeid (virtual work)", "behoud van energie (conservation of energy)", "de bolschil (spherical shell)", "de druk (pressure)", "de capaciteit (capacitance)", "de equipotentiaal (equipotential)", "rotatievrij (curl-free)", "geïnduceerd (induced)", "de capaciteitsmatrix (capacitance matrix)", "de elastantiematrix (elastance matrix)", "de inverse capaciteitsmatrix (reciprocal capacitance matrix)", "het doorslagveld (breakdown field)", "de bolcondensator (spherical capacitor)", "de reciprociteitsstelling van Green", "gelijknamige ladingen", "Doorgetrokken / Gestreept" as settled. Numbers in prose use the decimal comma ("0,398 Pa", "12,5 millinewton"); numbers inside maths are untouched.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/WorkedExample titles.

spotcheck.py hits, judged:
- bracket "elastantiematrix (inverse capaciteitsmatrix)" not at first use: the summary bracket is the Dutch gloss of the English "(reciprocal capacitance)", not an English-term bracket: false positive.
- line 35 "de kracht erop ... en ze moet evenredig zijn": "de kracht": correct.
- line 110 "De lading op geleider $i$ legt het totaal van zijn oppervlaktelading vast": "zijn" refers to "geleider": correct.

The translator's terms for this page ("de capaciteitsmatrix", "de elastantiematrix", "de inverse capaciteitsmatrix", "de oppervlakteladingslaag", "het doorslagveld", "de reciprociteitsstelling van Green", "de virtuele arbeid", "Aard (earth) de buitenste schil") are good; "het nulveld" for "the zero field" is understandable and may stay.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction: "De energie van een ladingsverdeling, ...; de basisfeiten over geleiders en condensatoren kwam je tegen in 8.02" | minor | First uses of "ladingsverdeling" and "condensator" on the page; "ladingsverdeling" gets no bracket at all, and "(capacitor)" comes only in "De gewone condensator". | "De energie van een ladingsverdeling (charge distribution), ...; de basisfeiten over geleiders en condensatoren (capacitors) kwam je tegen in ..."; drop the later "(capacitor)". |
| 2 | Waarom de helft: "Een ideale geleider heeft een oppervlakteladingslaag zonder dikte" | minor | New subject term without its English bracket. | "Een ideale geleider heeft een oppervlakteladingslaag (surface charge layer) zonder dikte" |
| 3 | Waarom de helft, second paragraph: "Verdeel de laag in $N$ dunne lagen ... het veld van de $n-1$ lagen eronder ... hoe de lagen ook gespatieerd zijn"; same in quiz 3 explanation ("Verdeel de laag in veel dunne lagen ... gemiddeld voelt een laag") | minor | The English separates the layer from its "sheets"; with "laag" for both, "de laag ... lagen ... een laag" is confusing. "gespatieerd" is typesetting jargon. | "Verdeel de laag in $N$ dunne laagjes ... het veld van de $n-1$ laagjes eronder ... hoe de laagjes ook verdeeld liggen"; quiz: "Verdeel de laag in veel dunne laagjes ... gemiddeld voelt een laagje de helft van het volle veld" |
| 4 | Plot curve label: "dichter aan binnenkant" | minor | Article missing. | "dichter aan de binnenkant" |
| 5 | Worked example, Step "De elastantiematrix": "dus ze verhoogt beide schillen met $Q_2/(4\pi\varepsilon_0b)$" | minor | "een schil verhogen" reads as lifting the shell; the English is elliptic for raising the potential. | "dus ze verhoogt de potentiaal van beide schillen met $Q_2/(4\pi\varepsilon_0b)$" |

Overall: a careful and correct translation; the virtual-work argument, the sign remark on the boxed formula and the matrix definitions all read right, and every sentence is there. The findings are small: missing or late brackets, the double use of "laag" for layer and sheet, an article in a plot label and one elliptic phrase.

## Resolution (2026-12-04, by the translator)

1. Introduction: "ladingsverdeling (charge distribution)" and "condensatoren (capacitors)"; the later "(capacitor)" in "De gewone condensator" dropped.
2. "oppervlakteladingslaag (surface charge layer)".
3. Sheets are now "laagjes" ("$N$ dunne laagjes", "het $n$-de laagje ... de $n-1$ laagjes eronder", "hoe de laagjes ook verdeeld liggen"); quiz 3 explanation likewise ("veel dunne laagjes", "het $n$-de", "gemiddeld voelt een laagje").
4. Plot curve label: "dichter aan de binnenkant".
5. "dus ze verhoogt de potentiaal van beide schillen met ...".

parity.py: OK. spotcheck.py: only the hits judged false positive or correct above. plain-maths.mts: 0. Control characters: 0. translatedFrom matches nl:hash. status: draft.
