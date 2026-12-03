Reviewer: Opus. Pair: content/year-1/18.02/line-integrals-in-space.mdx / content-nl/year-1/18.02/line-integrals-in-space.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the line integrals with both examples, the fundamental theorem and the test, finding the potential in two ways, the curl and its meaning for a velocity field, the worked example (problem and three steps), the note Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order ("één", "twee", "drie", "zes") and stay right or wrong in the same way. Terms follow the term extract and earlier 18.02 pages: "de rotatie (curl)" and "de draaiing" for the motion (2026-12-03 row), "de test", "de weg (path)", "het lijnstuk (segment)", "enkelvoudig samenhangend (simply connected)", "de gemengde partiële afgeleiden (mixed partial derivatives)", "de primitieven (antiderivatives)", "het krachtveld (force field)", "het snelheidsveld (velocity field)", "de hoeksnelheid (angular velocity)", "conservatief (conservative)". Pronouns are right: "de rotatie ... ze / Haar componenten / Haar lengte", "het veld $\vec F$ ... zijn rotatie", "de arbeid ... Die bereken je", "het uitproduct ... dat je het best onthoudt".

The translator's doubts and new terms:
- Doubt (3a), "hoofdstelling" without an English bracket: a finding (#1). It is a subject term, and the sister pages bracket it ("de hoofdstelling (fundamental theorem)" on gradient-fields-and-curl). On this page the word occurs in the body only in a heading and a formula label, so the bracket needs a prose sentence.
- Doubt (3b), "potentiaal (potential)" bracketed only in the worked example: accepted. In the body the word appears first in the heading "De potentiaal vinden" and the label "De potentiaal"; the first prose use is Problem (a), where the bracket sits. (The English page also has no prose use before that.)
- New terms: "de gedraaide kromme" for "the twisted curve" (only in a Formula label): acceptable; "de draaiingsas (axis of rotation)" good; "translatie, uitzetting, afschuiving en draaiing" (translation, expansion, shear, rotation) good and consistent with "uitzetten" for divergence on the flux pages; "een star lichaam (rigid body)" right; "verticale uitrekking" for "vertical stretching" good.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De hoofdstelling en gradiëntvelden: "Net als in het vlak geldt voor een gradiëntveld (transcript, pagina 2; ...):" | minor | "hoofdstelling" (fundamental theorem) never gets its English bracket on the page; it appears only in the heading, the label and the quiz. | "Net als in het vlak geldt voor een gradiëntveld de hoofdstelling (fundamental theorem) voor lijnintegralen (transcript, pagina 2; aantekeningen, pagina 1):" |
| 2 | Rotatie: "dat je het best onthoudt als een determinant (determinant)" | minor | The bracket repeats an identical word; STIJL §2 says no bracket when Dutch and English are the same. | "dat je het best onthoudt als een determinant" |
| 3 | Rotatie: "dus $\vec F$ is een gradiëntveld (op een enkelvoudig samenhangend domein (domain)) precies wanneer ..." | minor | A bracket inside a bracket, for a word that is nearly the same in both languages. | "dus $\vec F$ is een gradiëntveld (op een enkelvoudig samenhangend domein) precies wanneer zijn rotatie nul is" |
| 4 | Worked example, step (c): "een draaiing met de klok mee (clockwise) (van bovenaf gezien) met hoeksnelheid 1" | minor | Two brackets in a row. | "een draaiing met de klok mee (clockwise), van bovenaf gezien, met hoeksnelheid 1" |
| 5 | Samenvatting, bullet 3: "Vind de potentiaal één variabele tegelijk, of met een lijnintegraal ..." | minor | "Vind" is a calque of "Find", and "één variabele tegelijk" lacks a verb in Dutch. | "Bepaal de potentiaal door naar één variabele tegelijk te integreren, of met een lijnintegraal langs lijnstukken evenwijdig aan de assen." |
| 6 | WorkedExample title: "Een test, een potentiaal, een arbeid en een rotatie" | minor | "een arbeid" is not idiomatic (arbeid is uncountable in Dutch). | "Een test, een potentiaal, arbeid en een rotatie" |

Note on the English page (not a finding on the Dutch): no maths written as plain text in titles, labels or captions.

Overall: a faithful and clear translation with no meaning, maths or number errors; the curl section reads well, and "rotatie" for curl and "draaiing" for the motion are kept apart consistently. The findings are small: the missing bracket for "hoofdstelling", three bracket-style points, a calque in the summary and an awkward "een arbeid" in a title.

## Resolution (2026-12-03, by the translator)

1. Applied: "Net als in het vlak geldt voor een gradiëntveld de hoofdstelling (fundamental theorem) voor lijnintegralen (transcript, pagina 2; aantekeningen, pagina 1):".
2. Applied: "dat je het best onthoudt als een determinant" (bracket removed).
3. Applied: "(op een enkelvoudig samenhangend domein)" (inner bracket removed).
4. Applied: "een draaiing met de klok mee (clockwise), van bovenaf gezien, met hoeksnelheid 1".
5. Applied: "Bepaal de potentiaal door naar één variabele tegelijk te integreren, of met een lijnintegraal langs lijnstukken evenwijdig aan de assen."
6. Applied: WorkedExample title "Een test, een potentiaal, arbeid en een rotatie".

parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep; `status: reviewed`.
