Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/multipole-expansion-traceless-tensors.mdx / content-nl/year-4/8.07/multipole-expansion-traceless-tensors.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every section, every Formula label, the bracketed editorial notes, the worked example with its three Steps, the Plot labels and caption, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way. The physics and maths of the Dutch wording are correct: the Legendre route and why its integral depends on the direction, the sign of the derivative with respect to the source point, the tracelessness of the derivative tensor, the double factorial, and the worked example (89,88 V; 26,96 V; 0,90 V; 117,74 V against 118,02 V; semicolons in the number list, decimal comma in prose, point inside maths, as settled).

Terms follow the term extract and earlier pages: "de multipoolontwikkeling (multipole expansion)", "monopool / dipool / quadrupool / octupool" with brackets, "de genererende functie (generating function)", "de reeks van Taylor (Taylor series)", "de machtreeks", "de dubbelfaculteit (double factorial)" (as on two earlier pages), "met volledige inductie", "het dipoolmoment", "de puntladingen (point charges)", "het massamiddelpunt (centre of mass)", "de boomcodes (tree codes)", "opgave 3 van opgavenset 5", "collegeaantekeningen 9", "gestreept" for dashed, "de hoofdterm". "de potentiaal ... hij" is masculine as settled; "de ladingsverdeling ... haar", "de cel ... haar massa", "de reeks ... ze" are right. spotcheck.py: no hits.

Translator's new terms, judged:
- "het bronpunt" (source point): standard and clear.
- "de afgeleidetensor" (derivative tensor, in a Formula label): correct compound; "de tensor van de afgeleiden" would read a little more naturally, but the compound is acceptable.
- "de waarneemrichting" (direction of observation): good.
- "de quadrupoolmomenttensor": correct, if long; acceptable.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Three places: "De potentiaal buiten een geladen voorwerp", "... van een willekeurige ladingsverdeling (charge distribution) (zie [de integraalvorm ...])"; "De afgeleiden zijn spoorloos", "Hij is ook **spoorloos** (traceless) (aantekeningen, pagina 14)"; Callout, "N-deeltjessimulaties (N-body simulations) (zie [het simuleren ...])" | minor | A term bracket stacked directly before a source or cross-reference bracket (bracket rule confirmed this window). | "Om de $C^{(\ell)}$ uit de ladingsdichtheid (charge density) te vinden, begin je, net als in [de integraalvorm van de elektrostatica](…), bij de potentiaal van een willekeurige ladingsverdeling (charge distribution),"; "Volgens de aantekeningen (pagina 14) is hij ook **spoorloos** (traceless): ..."; "De boomcodes (tree codes) van kosmologische N-deeltjessimulaties (N-body simulations) gebruiken haar (zie [...]): ..." |
| 2 | Quiz 3, choices "Ze convergeert ...", "Ze heeft ...", "Ze geeft ...", "Haar momenten ..." | minor | The subject of the question is "de vorm" (masculine): the pronouns should be "hij / zijn". | "Hij convergeert voor alle $r$", "Hij heeft geen integraal over de ladingsverdeling nodig", "Hij geeft een andere potentiaal", "Zijn momenten $C^{(\ell)}$ hangen niet af ..." |
| 3 | Quiz 4, choice "Omdat twee van zijn indices contraheren de laplaciaan van $1/r$ geeft, verder gedifferentieerd, ..." | minor | A bare infinitive clause as subject inside an "omdat" clause reads heavily; the reader stumbles at "contraheren de laplaciaan". | "Omdat het contraheren van twee van zijn indices de laplaciaan van $1/r$ geeft, verder gedifferentieerd, en $\nabla^2(1/r) = 0$ buiten de oorsprong" |
| 4 | "De ontwikkeling van één gedeeld door de afstand", "... die nul geven als je ze sommeert tegen de spoorloze tensor ..." | minor | "sommeren tegen" is a calque of "summed against"; in Dutch the indices are contracted with the tensor. | "die nul geven als je ze contraheert met de spoorloze tensor $\{\hat n_{i_1}\cdots\hat n_{i_\ell}\}$" |
| 5 | "De afgeleiden uitrekenen", "De aantekeningen korten de afgeleide naar $x_i$ af als een partieel-teken met index $i$" | minor | "partieel-teken" is not a Dutch word and the hyphen is not needed by any spelling rule; name the symbol. | "De aantekeningen korten de afgeleide naar $x_i$ af als het teken $\partial$ met index $i$ (vergelijking (9.62))" |

Overall: an accurate, natural translation; the two routes to the multipole expansion, the editorial notes on misprints and the numerical check of the worked example all come through exactly. Only bracket placement and a few wording points remain, none affecting meaning.

Note for the orchestrator (both languages, not a finding on the Dutch): the Formula of eq. (9.55) is written `<Formula label=\"Components of $\vec r\,'$\" ...` in the English file (line 105) and `<Formula label=\"De componenten van $\vec r\,'$\" ...` in the Dutch file (line 85), with backslash-escaped quotes. They are the only two such attributes in content/ and content-nl/; please check that they parse and render without a stray backslash, and change both to plain quotes if not.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied in all three places: "begin je, net als in [de integraalvorm van de elektrostatica](…), bij de potentiaal van een willekeurige ladingsverdeling (charge distribution),"; "Volgens de aantekeningen (pagina 14) is hij ook **spoorloos** (traceless): ..."; "De boomcodes (tree codes) van kosmologische N-deeltjessimulaties (N-body simulations) gebruiken haar (zie [...]): ...". |
| 2 | Applied: "Hij convergeert", "Hij heeft geen", "Hij geeft een andere", "Zijn momenten". |
| 3 | Applied: "Omdat het contraheren van twee van zijn indices de laplaciaan van $1/r$ geeft, ...". |
| 4 | Applied: "als je ze contraheert met de spoorloze tensor". |
| 5 | Applied, without adding maths (parity counts the inline maths): "als het teken voor de partiële afgeleide met index $i$". |

The escaped quotes in the eq. (9.55) label were fixed by the orchestrator, who also refreshed translatedFrom; I did not touch them. Earlier the same day, at the coordinator's request, the plain-text maths in seven Formula labels was put between dollar signs in both languages.

parity.py: OK. spotcheck.py: no hits. status: draft.
