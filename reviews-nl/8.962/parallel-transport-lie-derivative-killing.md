Reviewer: Opus. Pair: content/year-5/8.962/parallel-transport-lie-derivative-killing.mdx / content-nl/year-5/8.962/parallel-transport-lie-derivative-killing.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, both leadsTo lines), every heading, all sixteen Formula labels, the Plot caption, the four worked examples (problems and steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way, and no quiz choice carries a term bracket. Index positions, signs and index order are untouched; the stand-alone words in `\text{}` are rightly translated ("constant langs de beweging", "voor ... en even permutaties", "voor oneven permutaties", "als een index zich herhaalt"). The lecturer asides are all kept: the "six rotations and six boosts" slip, the square root corrected at the board, the missing $d\lambda$ a student caught, the classroom question with "zero" as the usual right guess, and the weight 2 / $-2$ sign slip. Negations and "alleen" are right ("Alleen in een lokaal Lorentzstelsel ... komt dit neer op constante componenten", "De veranderende componenten weerspiegelen alleen de draaiende basis", "$dr\,d\theta\,d\phi$ alleen is geen volume", "Het product van de $\Lambda$'s alleen"). Pronouns are right: "de covariante afgeleide ... maakt haar nul", "de metriek ... haar eerste afgeleiden", "de Lie-afgeleide ... is ze de commutator", "de metriek ... Als ze niet van de tijd afhangt", "een Killingvector ... zijn behouden grootheid", "de behouden grootheid ... controleer haar", "het Levi-Civitasymbool ... Hughes schrijft het", "de vector ... al zijn componenten". The relative clause "een die de grondleggers van het vak deelden" is unambiguous (plural verb). Citations follow Lectures 6 and 7: "(transcript, pagina 1)" first, then "(pagina N)"; the moved "(pagina's 16–17)" in the weight sentence avoids stacking a citation and the "(weight)" bracket and is accepted. No em dash, no abbreviation.

parity.py: `parallel-transport-lie-derivative-killing: OK`. Spot-check script: four "haar/die?" hits after "de afgeleide" and "de kromme" (lines 25, 29, 100): all are false alarms, the following words are not pronouns for those nouns. Three "maths as plain text" hits (Formula labels "De verschuiving langs U ...", "De vector na Lietransport en het veld in Q", the title "Volume van een bol uit √g") copy the English and are the orchestrator's matter, as are the summary's plain-text maths, its doubled "de Lie-afgeleide", the step titles "De r-vergelijking" / "De φ-vergelijking", the Plot curve labels and leadsTo 1's "de kromme die ...": not findings.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "het Levi-Civitasymbool (Levi-Civita symbol) krijgt één macht van de jacobiaan (Jacobian) erbij, en die zal de determinant van de metriek opheffen" | error | Subject and object are reversed. English: "which the determinant of the metric will cancel" (the determinant cancels the power of the Jacobian); "en die zal de determinant ... opheffen" reads as "and that power will cancel the determinant". | "... krijgt één macht van de jacobiaan (Jacobian) erbij, die door de determinant van de metriek zal worden opgeheven, zoals √g = r² sin θ doet in volume-elementen (volume elements) in bolcoördinaten (spherical coordinates)." |
| 2 | Parallel transport: "door een parameter $\lambda$ die er gelijkmatig langs aftelt" | minor | "aftellen" is counting down (a countdown); "ticks off uniformly along it" means the parameter runs up in even steps. | "door een parameter $\lambda$ die gelijkmatig langs de kromme oploopt, een **affiene parameter** (affine parameter); ..." |
| 3 | Introduction, last sentence: "De signatuur is $(-,+,+,+)$." | minor | Missing English bracket; Lectures 6 and 7 bracket "signatuur" on every page ("de signatuur (signature)"). | "De signatuur (signature) is $(-,+,+,+)$." |
| 4 | Introduction: "om de symmetrieën van een ruimtetijd te vinden" | minor | First use of "ruimtetijd" on the page without its bracket (the earlier 8.962 pages bracket it, "ruimtetijd (spacetime)"). | "om de symmetrieën van een ruimtetijd (spacetime) te vinden" |
| 5 | Worked example "Parallel transport rond een cirkel ...", problem: "Breng in het platte vlak in poolcoördinaten ($\Gamma^r_{\phi\phi} = -r$, ...)" | minor | First use of "poolcoördinaten" without its English bracket; the bracket cannot be stacked before the existing maths bracket. | "Breng in het platte vlak in poolcoördinaten (polar coordinates), met $\Gamma^r_{\phi\phi} = -r$ en $\Gamma^\phi_{r\phi} = \Gamma^\phi_{\phi r} = 1/r$, de vector $\vec e_x$ rond ..." (only if parity stays OK; otherwise put the bracket after "Poolcomponenten" in the Plot caption: "Poolcomponenten (polar components)") |
| 6 | Worked example "Een radiaal veld ...", step "Eerste term": "$\partial_\beta A^\alpha$ is de eenheidsmatrix" | minor | Missing English bracket (the term list's rule: "de eenheidsmatrix (identity matrix)" for a matrix, at its first use on every page). | "$\partial_\beta A^\alpha$ is de eenheidsmatrix (identity matrix), dus ..." |
| 7 | Lietransport en constanten: "(In de stromingsleer, met $U$ de stroomsnelheid, beschrijft dit ...)" | minor | "stromingsleer" (fluid dynamics) and "stroomsnelheid" (flow velocity) are subject terms without brackets; inside a bracketed aside no term bracket is allowed, so make the aside its own sentence. | "In de stromingsleer (fluid dynamics), met $U$ de stroomsnelheid (flow velocity), beschrijft dit grootheden die door de vloeistof worden meegevoerd." (without the outer brackets) |
| 8 | Lietransport en constanten: "Kies coördinaten die aan de kromme zijn aangepast" | minor | "aangepaste coördinaten" (adapted coordinates) is the term the summary uses later; it gets its bracket at this first use. | "Kies coördinaten die aan de kromme zijn aangepast (adapted coordinates): $x^0 = \lambda$, ..." |
| 9 | Tensordichtheden: "een tensordichtheid met **gewicht 1** (weight)" | minor | The bracket stands after the number, so it seems to translate "gewicht 1"; it belongs right after the term. | "een tensordichtheid met **gewicht** (weight) **1**" (or "met **gewicht 1**, waarbij gewicht (weight) de macht van de jacobiaan is" if the bold must stay together; the first is shorter) |
| 10 | Transport en de connectie: "dat zijn extra stuk de foute term van de partiële afgeleide opheft" | minor | "foute term" is colloquial ("wrong term"); the English "bad term" means the term that spoils the transformation law. | "dat zijn extra stuk de storende term van de partiële afgeleide opheft" |
| 11 | Introduction: "Het eindigt met een begin aan de tensordichtheden." | minor | Stiff calque of "It ends by starting on tensor densities". | "Tot slot begint het aan de tensordichtheden." |

Overall: a faithful, natural translation at graduate level, with the maths, citations and lecturer asides intact and the term choices consistent with Lectures 1 to 7. The one error is a reversed subject and object in the summary's "en die zal ... opheffen" clause; the rest are missing first-use brackets (signatuur, ruimtetijd, poolcoördinaten, eenheidsmatrix, stromingsleer, stroomsnelheid, aangepaste coördinaten) and small wording points.

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with Lectures 1 to 7 and the main list: de variëteit, de connectie, het Christoffelsymbool, de covariante afgeleide, het parallel transport (verb: parallel transporteren), de affiene parameter, de Lie-afgeleide, de Killingvector, de vergelijking van Killing, de tensordichtheid, het Levi-Civitasymbool, het lokale Lorentzstelsel, het vrij vallende stelsel, de viersnelheid (the English spells "four-velocity"), de één-vorm, de raakruimte, *boosts* in italics with the short explanation, het zwakke equivalentieprincipe, het equivalentieprincipe van Einstein, zware / trage massa, de coördinaatdifferentialen, de coördinatentransformatie, stelselonafhankelijk.

| English | Dutch | Note |
|---|---|---|
| Lie transport; Lie-transported (vector, tensor) | het Lietransport (one word, no hyphen: no vowel clash, decision 1; contrast de Lie-afgeleide); "via Lietransport overgebracht", "de vector na Lietransport" | Accepted; never "Lie-getransporteerd" |
| weight (of a tensor density) | het gewicht | Accepted: the mathematical weight, not the force of decision 24 |
| Jacobian (determinant) | de jacobiaan (small letter, as Lecture 6 and 8.033) | Accepted |
| mixed tensor | de gemengde tensor | Accepted |
| symmetrised covariant derivative | de gesymmetriseerde covariante afgeleide | Accepted (main list: de symmetrisatie) |
| counting argument; curvature scale | de telredenering; de krommingsschaal | Accepted, as Lecture 7 |
| adapted coordinates | aangepaste coördinaten ("coördinaten die aan de kromme zijn aangepast") | Accepted; bracket at first use (finding 8) |
| flow velocity; fluid dynamics | de stroomsnelheid; de stromingsleer | Accepted; brackets (finding 7) |
| script L | een schrijfletter L | Accepted, as 8.033 Problem Set 5 |
| constant of the motion | de bewegingsconstante | Accepted |
| sphere (two-dimensional beings on a sphere); ball (volume of a ball) | de bol for both | Accepted: "op een bol" is natural Dutch for the surface, and "het volume van een bol" for the solid; the context decides |
| unit speed | eenheidssnelheid ("doorlopen met eenheidssnelheid") | Accepted |
| tangent (vector); tangent space; tangent plane | de raakvector; de raakruimte; het raakvlak | Accepted |
| converse (of a statement) | de omkering | Accepted |
| generates (rotations) | voortbrengen | Accepted |
| shift (along U) | de verschuiving | Accepted |
| freedoms (at zeroth order) | de vrijheden | Accepted, as Lecture 7 |
| identity matrix | de eenheidsmatrix (identity matrix) | As the term list; bracket at first use (finding 6) |

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied (error): the summary now reads "krijgt één macht van de jacobiaan (Jacobian) erbij, die door de determinant van de metriek zal worden opgeheven, zoals $\sqrt{g} = r^2\sin\theta$ doet …", so the determinant cancels the power. |
| 2 | Applied: "door een parameter $\lambda$ die gelijkmatig langs de kromme oploopt". |
| 3 | Applied: "De signatuur (signature) is $(-,+,+,+)$." |
| 4 | Applied: "om de symmetrieën van een ruimtetijd (spacetime) te vinden". |
| 5 | Applied (parity stays OK): "Breng in het platte vlak in poolcoördinaten (polar coordinates), met $\Gamma^r_{\phi\phi} = -r$ en $\Gamma^\phi_{r\phi} = \Gamma^\phi_{\phi r} = 1/r$, de vector …". |
| 6 | Applied: "de eenheidsmatrix (identity matrix)". |
| 7 | Applied: the aside is now its own sentence, "In de stromingsleer (fluid dynamics), met $U$ de stroomsnelheid (flow velocity), beschrijft dit …". |
| 8 | Applied: "die aan de kromme zijn aangepast (adapted coordinates):". |
| 9 | Applied: "met **gewicht** (weight) **1**". |
| 10 | Applied: "de storende term van de partiële afgeleide". |
| 11 | Applied: "Tot slot begint het aan de tensordichtheden." |
| English | Mirrored the orchestrator's later fix to the English page (translatedFrom "ea8f36d66d5a"): the summary maths is now in dollar signs with the English TeX (backslashes doubled), and "de Lie-afgeleide" is no longer doubled; "vectorveld $U$", "langs $C$"; the Formula labels have $U$ and $Q$; the WorkedExample title has $\sqrt{g}$ and the step titles "De $r$-vergelijking" and "De $\phi$-vergelijking"; leadsTo 1 reads "… de geodetische vergelijking af, die de kromme beschrijft die haar eigen raakvector parallel transporteert." |

parity.py: OK. spotcheck.py: four "haar/die?" hits (lines 25, 29, 100), all false alarms (the following "zijn" is a verb); no plain-text maths left. No em dash. status: draft.
