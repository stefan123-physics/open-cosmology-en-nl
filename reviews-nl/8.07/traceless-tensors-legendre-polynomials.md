Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/traceless-tensors-legendre-polynomials.mdx / content-nl/year-4/8.07/traceless-tensors-legendre-polynomials.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo string), every section, every Formula label, the bracketed editorial notes, the worked example with its three Steps and the Summary. Every English sentence has its Dutch counterpart; nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way. The physics and maths of the Dutch wording are correct throughout: the counting argument (balls, dividers, $(\ell + 2)!/(\ell\,!\,2!)$), the trace computations at rank 3 and 4, the orthogonality argument for azimuthal symmetry, and the worked example (35 V, 17,5 V, about 12,8 V; decimals inside maths keep the point, as settled).

Terms follow the term extract and the earlier 8.07 pages: "de spoorloze symmetrische tensoren (traceless symmetric tensors)", "de hoeklaplaciaan", "het hoekdeel (angular part)", "het scheiden van variabelen", "de scheidingsconstante", "de rang (rank)", "de graad (degree)", "het spoor (trace)", "contraheren", "de Kroneckerdelta's (Kronecker deltas)", "de bolfuncties (spherical harmonics)", "de Legendrepolynomen", "de normering", "collegeaantekeningen 8/9" (prose) with `at` unchanged, "uitgeschreven". "de potentiaal ... hem" is masculine as settled. `\text{ een willekeurige permutatie van }` and `\text{voor alle }` are stand-alone words and rightly translated. spotcheck.py: no hits.

Translator's new terms, judged:
- "ballen in hoeden": right; it is Guth's own picture and should stay literal.
- "het scheidingsstreepje": acceptable and clear. The established word in Dutch combinatorics is "het schotje" ("ballen en schotjes"); either works, "schotje" is slightly more idiomatic. No finding.
- "de vectorbolfuncties (vector spherical harmonics)": correct compound, natural.
- "de lineaire tweedeordevergelijking": see finding 5.
- "de uitgeschreven behandeling" for "write-up": good, and "volledige uitgeschreven behandeling" reads naturally.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, second paragraph, "Deze pagina volgt de aantekeningen tot en met de Legendrepolynomen (Legendre polynomials) (paragrafen 1 tot en met 6); de volgende pagina behandelt de multipoolontwikkeling (multipole expansion) (paragraaf 7)." | minor | Two term brackets stacked directly before a source bracket (bracket rule confirmed this window: no term bracket stacked before a source bracket). | "Deze pagina volgt paragrafen 1 tot en met 6 van de aantekeningen, tot en met de Legendrepolynomen (Legendre polynomials); de volgende pagina behandelt in paragraaf 7 de multipoolontwikkeling (multipole expansion)." |
| 2 | "Functies van de richting als tensorreeksen", "$C^{(0)}$ is een scalar (scalar)" | minor | Dutch and English word are the same; STIJL.md §2: no bracket then (as "vector" and "matrix" in the same sentence). | "$C^{(0)}$ is een scalar, $C^{(1)}$ een vector en $C^{(2)}$ een matrix." |
| 3 | Same section, "Twee beperkingen kunnen aan ze worden opgelegd zonder ..." | minor | "aan ze" for things is not standard Dutch (pronominal adverb "eraan" needed), and the sentence reads clumsily. | "Aan de coëfficiënten kunnen twee beperkingen worden opgelegd zonder de functies te beperken die de reeks kan weergeven (aantekeningen, pagina 3)." |
| 4 | "Elke term is een eigenfunctie", "Zijn volledige laplaciaan is makkelijk in cartesische coördinaten." | minor | "Its" is the function just defined ("een functie in de ruimte"); "de functie" takes "haar". | "De volledige laplaciaan van deze functie is makkelijk in cartesische coördinaten (Cartesian coordinates)." (or "Haar volledige laplaciaan ...") |
| 5 | "De algemene oplossing", "Twee onafhankelijke oplossingen van een lineaire tweedeordevergelijking (second-order linear equation)" | minor | "tweedeordevergelijking" is an unusual compound and sits close to "tweedegraadsvergelijking" (a quadratic equation); a reader may not see that a differential equation is meant (compare the 8.07 decision "drie gewone differentiaalvergelijkingen", not "gewone vergelijkingen"). | "Twee onafhankelijke oplossingen van een lineaire differentiaalvergelijking van de tweede orde (second-order linear equation) geven ze allemaal" |
| 6 | "De spoorloze symmetrische tensoren tellen", "$S^{(0)}$ is één getal en $S^{(1)}_i$ zijn er drie." | minor | "$S^{(1)}_i$ zijn er drie" does not parse (it reads as "of $S^{(1)}_i$ there are three" without "van"). | "$S^{(0)}$ is één getal en $S^{(1)}_i$ bestaat uit drie getallen." |
| 7 | Worked example, Problem, "Een bolschil met straal $a = 5$ cm, ... (door een geschikte oppervlaktelading)" | minor | First use on the page of two subject terms without the English bracket; earlier Dutch pages bracket both ("bolschil (spherical shell)" on 7 pages, "oppervlaktelading (surface charge)"). | "Een bolschil (spherical shell) met straal $a = 5$ cm ... (door een geschikte oppervlaktelading (surface charge))" or, to avoid the nested bracket, "..., door een geschikte oppervlaktelading (surface charge) op de potentiaal $V_0\cos^3\theta$ gehouden ..." |

Overall: a faithful and accurate translation of a long, technical page; the counting argument, the trace algebra and the worked example come through exactly, and the editorial notes are kept. The findings are small language and bracket points only, none affecting meaning.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "Deze pagina volgt paragrafen 1 tot en met 6 van de aantekeningen, tot en met de Legendrepolynomen (Legendre polynomials); de volgende pagina behandelt in paragraaf 7 de multipoolontwikkeling (multipole expansion)." |
| 2 | Applied: bracket after "scalar" removed. |
| 3 | Applied: "Aan de coëfficiënten kunnen twee beperkingen worden opgelegd zonder ...". |
| 4 | Applied: "De volledige laplaciaan (Laplacian) van deze functie is makkelijk in cartesische coördinaten (Cartesian coordinates)." |
| 5 | Applied, in the form the orchestrator named: "een lineaire differentiaalvergelijking van de tweede orde (second-order linear equation)". |
| 6 | Applied: "$S^{(1)}_i$ bestaat uit drie getallen." |
| 7 | Applied (second option): "Een bolschil (spherical shell) met straal $a = 5$ cm, ..., wordt door een geschikte oppervlaktelading (surface charge) op de potentiaal $V_0\cos^3\theta$ gehouden met $V_0 = 100$ V, en ...". |
| Note | "het scheidingsstreepje" changed to "het schotje" (four places): I agree that "ballen en schotjes" is the usual Dutch picture. |

Earlier the same day, at the coordinator's request, the plain-text maths in eight Formula labels and the WorkedExample title was put between dollar signs in both languages, and translatedFrom was refreshed.

parity.py: OK. spotcheck.py: no hits. status: draft.
