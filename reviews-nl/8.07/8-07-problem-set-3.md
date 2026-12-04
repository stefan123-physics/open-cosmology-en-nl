Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-3.mdx / content-nl/year-4/8.07/8-07-problem-set-3.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $V_0$ of the insulated, uncharged sphere; 1(b) the size of the pull as one fraction; 1(c) the two forces in µN and the potential in V; 2(a) the charge and height of the image inside the bulge and the total induced charge (choices in the English order, "precies −q" third); 2(b) the factor for $z_0 = 2a$; 2(c) the leading correction; 3(a) the image line's charge per length (choice order kept), its distance from the axis and the extra line on the axis (choice order kept); 3(b) $V_0$; 3(c) the force per length as a formula, $V_0$ in V and the force in µN/m; 4(a) $C$ of a sphere; 4(b) $C[\Psi]/C$; 4(c) the trial function (choice order kept); 4(d) $\alpha$ as a decimal, $\beta$, $C$ in pF; 5(a) $\gamma$ and $Z(z)$; 5(b) and 5(d) $V(\text{midden})/V_0$; 5(c) $c_{nm}/V_0$ for odd $n$, $m$. Ids, values, units, tolerances, expr, vars, names and mistake expressions are unchanged (parity.py confirms). Every mistake note still explains its own wrong expression. `\text{lengte}` and `\text{midden}` are stand-alone words and rightly translated; `C_{\text{cube}}`, `\int_{\text{all space}}` and `\int_{\text{outside } S}` stay as settled; in the cases formula "tussen", "en", "buiten", "anders" are translated.

Then the language: frontmatter, introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the 8.02 and earlier 8.07 pages: "de elektrische veldconstante (electric constant)", "geïsoleerd (insulated)", "ongeladen", "de halve bol (hemisphere)", "de halfbolvormige bult / bobbel", "de lijnlading (line charge)", "de spiegellijn", "de cosinusregel", "de proeffunctie (trial function)", "de kruisterm (cross term)", "de boven- / ondergrens", "de lichaamsdiagonaal (space diagonal)", "de ribbe", "het deksel / de bodem / de zijwanden", "het kanaal", "de mode (modes)", "de scheidingsconstanten (separation constants)", "de sinus hyperbolicus (hyperbolic sine)", "de dubbele sinusreeks van Fourier", "de divergentiestelling (divergence theorem)". Numbers in prose use the decimal comma; numbers inside maths keep the point.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/Exercise titles.

spotcheck.py hits, judged:
- "bracket 'sinus hyperbolicus (hyperbolic sine)' is not at the first use": the first use is in the mistake note of box p5-z, where brackets are not allowed, so the bracket at the next use (Step "Pas de bodem en het deksel aan") is right.
- line 47 "de lading die zijn potentiaal bepaalt": "zijn" is the sphere's: correct.
- line 65 "de som van de twee spiegelladingen, en die moet nul zijn": correct.
- line 291 "groter dan ze zou zijn": "ze" is "de kracht": correct.
- line 499 "zijn oppervlak": the cylinder's: correct.
- line 591 "zijn capaciteit": the conductor's: correct.
- line 705 "zo klein als ze kan zijn": "de integraal": correct.
- line 1027 "de reeks ... gelijk zijn aan": correct.
- labels "in V", "in µN/m": units, false positives.

The translator's open questions:
- (1) Brackets "(hyperbolic sine)" and "(separation constants)" at the second use because the first is in a mistake note: accepted; that is what the note's rule requires.
- (2) "vergelijking van Laplace (Laplace's equation)" at the start of Problem 4 because the first body use is inside the aside of the introduction: accepted; the uses before Problem 4 are in that aside, the title and the summary only.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Zo geef je antwoord: "Onderdelen die je iets laten zien, hebben geen vak" | minor | Reads as "parts that show you something"; most Dutch sets write "waarin je iets moet aantonen". | "Onderdelen waarin je iets moet aantonen, hebben geen vak" |
| 2 | Problem 1(a), Step "De potentiaal van de bol" ("de middelste spiegellading") and 1(c), Step "De krachten" ("De duw van de middelste spiegellading") | minor | "middelste" means the middle one of several; the English "central image" is the one at the centre. | "de spiegellading in het middelpunt" |
| 3 | Problem 2(a), Step "Controleer de uitkomst": "Elke veldlijn die op $q$ begint" | minor | First use of "veldlijn" on the page without its English bracket. | "Elke veldlijn (field line) die op $q$ begint" |
| 4 | Problem 2(a), mistake note of p2-qimg: "die met a² gaat" | minor | Calque of "goes as a²". | "die evenredig is met a²" |
| 5 | Problem 2(c): "Bepaal de hoofdvorm van die correctie, en verklaar hoe ze van $a$ en $z_0$ afhangt met een geïnduceerde dipool"; also "deze hoofdvorm" (Step "De ontwikkeling") and "Haar hoofdvorm" (mistake note) | minor | "hoofdvorm" is not a Dutch term (the term list has "de hoofdterm" for leading term); "afhangt met een geïnduceerde dipool" reads as if the dipole is part of the dependence. In the mistake note "Haar" refers to "de tweede term" (masculine). | "Bepaal de hoofdterm van die correctie, en verklaar met een geïnduceerde dipool hoe ze van $a$ en $z_0$ afhangt"; "deze hoofdterm"; "Zijn hoofdterm voor z₀ ≫ a ..." |
| 6 | Problem 3(a), hint 2: "met de cosinusregel (law of cosines)" | minor | The English page says "the cosine rule"; the bracket should give the page's own English term. | "met de cosinusregel (cosine rule)" |
| 7 | Pronouns for "de bol", "de sinus" and "de potentiaal": 4(c) Step "Controleer de uitkomst" "4πε₀ maal haar straal"; 5(c) mistake note "over haar hele bereik"; 5(a) Step "Controleer de uitkomst" "maal zijn waarde op het deksel: hij valt weg", 5(b) "trekken hem omlaag ... hij neemt" against "ze voldoet" (Problem 4) and "maakt haar overal gelijk" (1(a) note) | minor | "de bol" and "de sinus" are masculine ("zijn straal" is used for the sphere elsewhere on the page); "de potentiaal" switches between "ze" and "hij" within the page. | "maal zijn straal"; "over zijn hele bereik"; keep one gender for "de potentiaal" throughout the page |
| 8 | Problem 4(c), solution "Het idee": "en gebruik buiten de eigen potentiaal van de grotere geleider" | minor | "buiten" without an object reads first as a preposition ("outside the potential"). | "en gebruik daarbuiten de eigen potentiaal van de grotere geleider" |
| 9 | Problem 5(c), Step title "Projecteer één coëfficiënt eruit" | minor | Calque of "Project out one coefficient". | "Isoleer één coëfficiënt door te projecteren" |

Overall: the set asks exactly what its boxes check, in every part, and the hints, solutions and mistake notes are complete and correct. No meaning, physics or number problems; the findings are terms, one missing bracket, pronouns and a few calques.

## Resolution (2026-12-04, by the translator)

1. Applied: "Onderdelen waarin je iets moet aantonen, hebben geen vak".
2. Applied: "de spiegellading in het middelpunt" in 1(a) Step "De potentiaal van de bol" and in 1(c) Step "De krachten".
3. Applied: "Elke veldlijn (field line) die op $q$ begint".
4. Applied: "die evenredig is met a²".
5. Applied: "Bepaal de hoofdterm van die correctie, en verklaar met een geïnduceerde dipool hoe ze van $a$ en $z_0$ afhangt"; "deze hoofdterm"; "Zijn hoofdterm voor z₀ ≫ a" in the mistake note.
6. Applied: "met de cosinusregel (cosine rule)".
7. Applied: "maal zijn straal"; "over zijn hele bereik" ("de sinus" takes hij). "De potentiaal" is now masculine throughout: "hij voldoet" (Problem 4), "en hij is constant" (3(a) Step "De spiegellijn"), "maakt hem overal op de bol gelijk" (1(a) note). It was already "zijn waarde", "hij valt weg", "trekken hem omlaag" and "hij neemt" in 5(a) and 5(b).
8. Applied: "en gebruik daarbuiten de eigen potentiaal van de grotere geleider".
9. Applied: Step title "Isoleer één coëfficiënt door te projecteren".

The label "$Z$" stays in dollars, as the orchestrator set it. parity.py: OK. spotcheck.py: the "(hyperbolic sine)" bracket note (open question 1, accepted) and the pronoun and unit hits already judged correct. Control characters: 0. translatedFrom matches nl:hash. status: draft.
