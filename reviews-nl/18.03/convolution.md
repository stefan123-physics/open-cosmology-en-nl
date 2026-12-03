Reviewer: Opus. Pair: content/year-2/18.03/convolution.mdx / content-nl/year-2/18.03/convolution.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels, the power-series analogy and its bracketed note, the definition with the transcript note on $dt$/$du$, the example $t^2 * t$, the proof (Jacobian, new limits), the radioactive dumping model, the chicken farm, the Plot labels and caption, the three-part WorkedExample and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms agree with earlier pages: "de integratievariabele" (21 earlier uses), "de som van Riemann (Riemann sum)", "de jacobiaan (Jacobian)", "de variabelentransformatie (change of variables)", "machtreeksen (power series)", "de invoer".

Points the orchestrator asked about:
- "de stortfunctie / de vervalfunctie": accepted. Transparent compounds, each explained in the same sentence ("die alleen weet hoeveel er werd toegevoegd", "die alleen het materiaal kent").
- "het storten van radioactief afval (radioactive dumping)": accepted; natural Dutch and correct (dumping = storten).
- "Convolutie om zichzelf" for "Convolution for its own sake": not natural Dutch (a calque; "om zichzelf" suggests a convolution of a function with itself). Finding 1.
- "pas uitgekomen kuikens in hun eerste levensfase": accepted. Faithful to "newly hatched chicks early in life", and the point (linear growth at first) survives.
- "per tijdseenheid een hoeveelheid f(t)" for "at rate f(t)": accepted; it follows the decision ("X per tijdseenheid") and states a rate, not an amount. Also correct in quiz 3, the flashcard, the Plot caption and the summary ("met $f$ per tijdseenheid").

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Heading "Convolutie om zichzelf"; summary "Convolutie wordt ook om zichzelf gebruikt" | minor | Calque of "for its own sake"; can be read as convolution with itself. | Heading "Convolutie als doel op zich"; summary "Convolutie wordt ook als doel op zich gebruikt" |
| 2 | Waarom een convolutie, "De vergelijking met machtreeksen (power series)" | minor | In a maths text "vergelijking" reads as "equation"; the English means "analogy". | "De analogie met machtreeksen (power series)" |
| 3 | Summary "de Laplacetransformatie van een product fg"; quiz 1 "Welke functie heeft de Laplacetransformatie $F(s)G(s)$?" | minor | Result, not operation: this run's decision gives "de Laplace-getransformeerde" (as laplace-transform-introduction quiz 1). | "de Laplace-getransformeerde van een product fg"; "Welke functie heeft de Laplace-getransformeerde $F(s)G(s)$?" |
| 4 | Waarom een convolutie, "Is er een formule voor de getransformeerde (transform) ..." | minor | The bracket comes after the first body use ("Getransformeerden zijn lastig ..." two sentences earlier). | "Getransformeerden (transforms) zijn lastig om uit te rekenen ..." and drop the later bracket |
| 5 | De convolutieformule, "Voer $t = u + v$ in en houd $u$" | minor | "houd $u$" reads as the polite pronoun ("houd u") and is incomplete Dutch for "keep $u$". | "Voer $t = u + v$ in en behoud $u$ als variabele, zodat $v = t - u$" |
| 6 | Convolutie om zichzelf, "Een model voor alle doeleinden" | minor | Stiff rendering of "an all-purpose model". | "Een model dat je overal kunt gebruiken" or "Een universeel model" |

Overall: a faithful translation with no meaning, maths or number errors; the rate wording is correct everywhere. The findings are style and terminology: the heading calque, "vergelijking" for "analogy", and two places where the transform as result should be "Laplace-getransformeerde".

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (orchestrator decision): heading "Convolutie als doel op zich"; summary "Convolutie wordt ook als doel op zich gebruikt". |
| 2 | Applied (orchestrator decision): "De analogie met machtreeksen (power series)". |
| 3 | Applied (orchestrator decision): "de Laplace-getransformeerde van een product fg"; quiz 1 "Welke functie heeft de Laplace-getransformeerde $F(s)G(s)$?". |
| 4 | Applied: "Getransformeerden (transforms) zijn lastig om uit te rekenen ..."; the later bracket removed. |
| 5 | Applied: "Voer $t = u + v$ in en behoud $u$ als variabele, zodat $v = t - u$". |
| 6 | Applied: "Een universeel model is ...". |

parity.py: OK. spotcheck.py: no hits. status: draft.
