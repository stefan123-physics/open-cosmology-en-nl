Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/vector-analysis.mdx / content-nl/year-4/8.07/vector-analysis.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the eighteen Formula labels, the VectorDiagram caption, the worked example (problem and three Step titles, including the new "$90^\circ$" and "$z$" in dollars, which match the English), "Waar de aantekeningen ophouden" and the summary. Quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.02 and 8.02 pages: "het inproduct (dot product)", "het uitproduct (cross product)", "de rechterhandregel (right-hand rule)", "de eenheidsvector (unit vector)", "de nulvector (zero vector)", "de rotatie-invariantie (rotational invariance)", "de cyclische permutatie (cyclic permutation)", "anticommutatief", "de divergentiestelling (divergence theorem)", "de stelling van Stokes", "de impuls (momenta)" (decision 6). No `\text{}` word needs translating (`\text{const}` is an abbreviation kept as in other pages). Numbers inside maths are untouched.

parity.py: OK. spotcheck.py: no hits. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in labels, captions or titles.

The translator's open questions:
- (1) "vectorcalculus (vector calculus)" next to "vectoranalyse (vector analysis)": accepted. The English contrasts the two words in one sentence ("the rest of the vector analysis ... is vector calculus"), so the Dutch needs two words; "vectorcalculus" is understood by Dutch students, and "vectoranalyse" stays the umbrella term as in the title.
- (5) No bracket for "halve slag": accepted. "half-turn" is an ordinary word, not a subject term, and "halve slag", "kwartslag" are everyday Dutch.
- Other chosen terms are good: "de vectoralgebra", "het tegengestelde (negation)" / "het tegengestelde nemen", "kop aan staart", "de rechtsdraaiende schroef (right-handed screw)".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het inproduct, en een vraag: after "en een heel goed reclamebureau inhuurde om het te verkopen." | error | The English bracket "(The notes mark it with a vertical bar after the product, with the subscript "Guth"; here a subscript G marks it. They also point out the pun in "product".)" is missing entirely: a dropped sentence. (The pun works in Dutch too: "product" is also something you sell.) | After "... om het te verkopen.": "(De aantekeningen geven het aan met een verticale streep na het product, met het subscript "Guth"; hier geeft een subscript G het aan. Ze wijzen ook op de woordspeling in "product".)" |
| 2 | Het uitproduct, last paragraph: "omdat de producten van de basisvectoren alles bepalen" | minor | This is the first use of "basisvectoren" on the page; the bracket "(basis vectors)" comes only later, in "Er verschijnen negen producten van basisvectoren (basis vectors)". | "omdat de producten van de basisvectoren (basis vectors) alles bepalen"; drop the later bracket. |
| 3 | Wat een vector is, second paragraph: "het beginpunt van de zorgvuldiger definitie" | minor | An attributive comparative takes -e. | "het beginpunt van de zorgvuldigere definitie" |
| 4 | Waarom de cosinus: het bewijs: "De uitwerking hierboven gebruikte ..."; "De uitwerking laat dan over"; Het uitproduct in componenten: "Dezelfde uitwerking werkt voor het uitproduct" | minor | "uitwerking" is this site's word for a Solution; for "the expansion" (multiplying out) it is confusing, and "Dezelfde uitwerking werkt" is clumsy. | "Het uitschrijven hierboven gebruikte alleen de distributieve eigenschap, dus het geldt nog steeds"; "Na het uitschrijven blijft dan over"; "Hetzelfde uitschrijven werkt voor het uitproduct" |
| 5 | Waarom de cosinus: het bewijs, first paragraph: "en dat getallen eruit naar voren komen zoals bij de regel voor scalars"; and "(en een product met de nulvector is nul, omdat ... en getallen uit het product naar voren komen)" | minor | "naar voren komen" means "appear, emerge"; the meaning "numbers can be taken out of the product" does not come through. | "en dat je getallen buiten het product kunt halen, zoals in de regel voor vermenigvuldigen met een scalar"; "... omdat $\vec 0 = 0\,\hat e_x$ en je getallen buiten het product kunt halen)" |
| 6 | Het uitproduct in componenten: "ontwikkeld naar zijn eerste rij" | minor | Pronoun gender: "de determinant" takes "haar". | "ontwikkeld naar haar eerste rij" |
| 7 | Het uitproduct, before the list: "Zijn eigenschappen spiegelen die van het inproduct" | minor | "spiegelen" calques "mirror"; in Dutch it suggests a reflection. | "Zijn eigenschappen lijken sterk op die van het inproduct" |

Overall: a clear and natural translation with the right terms, but one sentence of the English (Guth's notation for the "Guth-dot product" and the pun on "product") is missing, which is an error of completeness. The other findings are small: one bracket placed one use too late, one adjective ending, a pronoun, and three wordings ("uitwerking" for the expansion, "naar voren komen", "spiegelen").

## Resolution (2026-12-04, by the translator)

1. Applied: the missing bracket sentence is added after "... om het te verkopen.", as the review gives it.
2. Applied: "(basis vectors)" moved to the first use ("de producten van de basisvectoren (basis vectors) alles bepalen"); the later bracket dropped.
3. Applied: "de zorgvuldigere definitie".
4. Applied: "Het uitschrijven hierboven gebruikte ..., dus het geldt nog steeds"; "Na het uitschrijven blijft dan over"; "Hetzelfde uitschrijven werkt voor het uitproduct" ("uitwerking" is kept for Solutions only).
5. Applied: "en dat je getallen buiten het product kunt halen, zoals in de regel voor vermenigvuldigen met een scalar"; "... en je getallen buiten het product kunt halen)".
6. Applied: "ontwikkeld naar haar eerste rij".
7. Applied: "Zijn eigenschappen lijken sterk op die van het inproduct".

parity.py: OK. spotcheck.py: no hits. translatedFrom matches nl:hash. status: draft.
