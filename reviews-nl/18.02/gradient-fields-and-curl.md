Reviewer: Opus. Pair: content/year-1/18.02/gradient-fields-and-curl.mdx / content-nl/year-1/18.02/gradient-fields-and-curl.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels, the test and its converse, both methods for the potential, the curl section with the velocity and force interpretations, the worked example (problem and three steps), the note Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The free-standing `\text{}` words in "The rotational analogy" are translated (kracht, massa, snelheid, krachtmoment, traagheidsmoment, hoeksnelheid). Terms follow the term extract: "de rotatie (curl)", "de vorticiteit (vorticity)", "enkelvoudig samenhangend (simply connected)", "het krachtmoment (torque)", "het traagheidsmoment", "de hoekversnelling", "de primitieve (antiderivative)", "de integratievariabelen" (TERMEN `dummy-variable`), "de integratieconstante", "het gebied (region)", "het domein (domain)". Searched from the top, the English brackets stand at the first body use, except in the Callout (finding 4). "de rotatie ... ze" is used correctly in the summary and the frontmatter.

The translator's doubts and new terms:
- curl vs rotation: "de rotatie" for curl and "draaiing/draait" for the motion is a good rule for this page and the Green's theorem page. "meet de rotatie hoe sterk de beweging in elk punt draait, de vorticiteit (vorticity)" reads clearly and keeps the meaning (the curl measures the local rotation, called vorticity): accepted. But the rule is broken in three places (findings 1 to 3).
- "het testvoorwerp" (test object): good; STIJL §5a uses "voorwerp" for a body, and "testdeeltje" in TERMEN is for "test particle". "de eenparige translatie" (uniform translation): accepted, consistent with "de eenparige rotatie" of vector-fields-and-line-integrals. "weerkaarten": good. "de integratieconstante", "de integratievariabelen": good.
- "het rotatieveld": see finding 3.

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 3, explanation: "tweemaal de hoeksnelheid 3 van deze rotatie" | minor | "rotatie" here means the motion, but on this page "rotatie" is the curl, so it reads "twice the angular velocity of this curl". | "tweemaal de hoeksnelheid 3 van deze draaiing" |
| 2 | Rotatie, Formula label: "De analogie voor rotatie" | minor | Same clash: the analogy is for rotational motion, not for curl. | "De analogie voor draaiing" (or "De analogie met draaibewegingen") |
| 3 | Frontmatter summary: "Het rotatieveld ⟨−y, x⟩ zakt voor de test" | minor | "rotatieveld" can be read as "curl field" on a page where "rotatie" is curl; the body calls the same field "de draaiing ⟨−y, x⟩". | "Het draaiende veld ⟨−y, x⟩ zakt voor de test" (also in the path-independence summary) |
| 4 | Callout "Constanten en potentialen": "alleen verschillen in potentiële energie, of in spanning, betekenis hebben" | minor | Subject terms without English brackets at their first use on this page. | "alleen verschillen in potentiële energie (potential energy), of in spanning (voltage), betekenis hebben" |
| 5 | Callout, first sentence: "Een potentiaal ligt maar vast op een opgetelde constante na" | minor | "ligt maar vast" and "opgetelde constante" are unidiomatic. | "Een potentiaal ligt alleen vast op een constante na, net als een primitieve." |
| 6 | Methode 1: "Op elk stuk is een van $dx$, $dy$ nul" | minor | Dutch needs a conjunction; reads as a calque. | "Op elk stuk is $dx$ of $dy$ nul" |
| 7 | Methode 2: "De integratie-"constante" hangt niet van $x$ af" | minor | Quotation marks inside a hyphenated compound are awkward. | "De "constante" van de integratie hangt niet van $x$ af" |
| 8 | Worked example, Problem (a): "en vind een potentiaal met primitieven" | minor | "vind" in an assignment is a calque of "find"; part (c) already uses "Bepaal". | "en bepaal een potentiaal met primitieven (antiderivatives)" |
| 9 | Samenvatting, last bullet: "is nul voor gradiëntvelden; het is tweemaal de hoeksnelheid" | minor | "het" for "de rotatie"; the frontmatter summary rightly uses "ze". | "is nul voor gradiëntvelden; ze is tweemaal de hoeksnelheid …" |

Overall: a faithful, readable translation with no meaning, maths or number errors; the test, both methods and the interpretation of curl are clear, and the translated `\text{}` words are right. The translator's curl/rotation rule works well where it is applied; the main findings are three places where "rotatie" still means the motion, plus two missing brackets in the Callout and a few calques.

## Resolution (2026-12-03, by the translator)

1. Applied: "tweemaal de hoeksnelheid 3 van deze draaiing".
2. Applied: Formula label "De analogie voor draaiing".
3. Applied: "Het draaiende veld ⟨−y, x⟩ zakt voor de test" (and in the path-independence summary). Following the orchestrator's rule, the body's "de draaiing $\langle -y, x\rangle$ met hoeksnelheid één" is now "het draaiende veld $\langle -y, x\rangle$ met hoeksnelheid één".
4. Applied: "verschillen in potentiële energie (potential energy), of in spanning (voltage), betekenis hebben".
5. Applied: "Een potentiaal ligt alleen vast op een constante na, net als een primitieve."
6. Applied: "Op elk stuk is $dx$ of $dy$ nul".
7. Applied: "De "constante" van de integratie hangt niet van $x$ af".
8. Applied: "en bepaal een potentiaal met primitieven (antiderivatives)".
9. Applied: "is nul voor gradiëntvelden; ze is tweemaal de hoeksnelheid …".

I kept the orchestrator's Step title "(b) Lijnintegraal naar $(1, 2)$" and its translatedFrom. parity.py: OK. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: fix pass checked by grep (the error fix and the draaiing/rotatie rule included); `status: reviewed`.
