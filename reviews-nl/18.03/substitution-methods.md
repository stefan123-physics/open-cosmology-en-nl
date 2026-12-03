Reviewer: Opus. Pair: content/year-2/18.03/substitution-methods.mdx / content-nl/year-2/18.03/substitution-methods.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels, scaling with the radiation cooling law, direct and inverse substitution, the Bernoulli method and example, homogeneous equations, the boat and the lighthouse, the Plot label and caption ("1,4" in Dutch notation, maths untouched), the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and 18.01/18.03: "de variabelentransformatie (change of variables)", "de vergelijking van Bernoulli (Bernoulli equation)", "homogeen (homogeneous)", "de integrerende factor (integrating factor)", "de afkoelingswet van Newton (Newton's law of cooling)", "de samengenomen constante (lumped constant)", "de willekeurige constante (arbitrary constant)", "de quotiëntregel (quotient rule)", "de oorsprong (origin)", "de helling (slope)", "de poolcoördinaten (polar coordinates)", "de logistische kromme (logistic curve)". Pronouns are right ("de vergelijking ... haar / ze", "de substitutie ... haar", "de kromme ... haar helling", "de boot ... zijn baan").

The translator's uncertain choices:
- "separabele (separable)": TERMEN lists "separabel", and the 18.03 page linear-first-order-equations and 18.02 dot-product put "(linear)" after the equally near-identical "lineair", so a bracket on a near-identical spelling has precedent and is harmless. "Separabel" (a property of the equation) and "het scheiden van variabelen" (the method, used on 18.01 and earlier 18.03 pages) are not in conflict: the page uses the adjective where the English says "separable" and "de variabelen zijn te scheiden" where it describes the step. Accepted.
- "de samengenomen constante" (TERMEN, "?"): understandable; "neemt constanten samen" in the summary matches it. Accepted.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Schalen, "Je gebruikt **schalen** (scaling) om eenheden te veranderen" | minor | The English bolds only "dimensionless"; the Dutch adds bold to "schalen", which the reader has already met in the heading and the Formula label. The bracket itself is fine. | "Je gebruikt **schalen** ..." → "Je gebruikt schalen (scaling) om eenheden te veranderen, om variabelen **dimensieloos** (dimensionless) te maken ..." |
| 2 | Schalen, "Gebruik om te substitueren de **inverse** vorm $T = MT_1$, want het is $T$ dat in de vergelijking staat." | minor | Cleft calque ("it is T that appears"); "dat" also clashes with the "die" a cleft on a symbol usually takes. | "..., want in de vergelijking staat $T$." |
| 3 | Directe en inverse substitutie, "Een directe substitutie definieert de nieuwe variabele uit de oude ...; een inverse substitutie schrijft de oude variabelen uit in de nieuwe" | minor | "uitschrijven" means "write out in full"; "in terms of" is "uitdrukken in". | "Een directe substitutie drukt de nieuwe variabele uit in de oude ...; een inverse substitutie drukt de oude variabelen uit in de nieuwe" |
| 4 | Directe en inverse substitutie, "De regel: kijk wat je in de vergelijking moet vervangen, en substitueer daarvoor."; also Samenvatting bullet 1 and flashcard 3 ("substitueer voor wat er ... staat") | minor | "substitueren voor" calques "substitute for"; in Dutch "substitueren" already means "vervangen", and "substitueer voor X" can be read as "substitute in place of something else". | "..., en vervang dat."; bullet: "vervang wat er in de vergelijking staat (vaak met een inverse substitutie)"; flashcard: "Vervang wat er werkelijk in de vergelijking staat." |
| 5 | Vergelijkingen van Bernoulli, "zelfs een constante erbij maakt het al stuk" | minor | Colloquial, and "het" has no clear referent (the form). | "zelfs een constante erbij bederft die vorm al" |

Overall: a faithful translation with no meaning, maths or number errors; the terms match the term extract and the earlier 18.01 and 18.03 pages, and "separabel" next to "het scheiden van variabelen" is consistent. The findings are style points: an added bold, a cleft calque, "uitschrijven in" for "uitdrukken in", and the calque "substitueren voor".

## Resolution (2026-12-03, by the translator)

1. Applied: bold removed, "Je gebruikt schalen (scaling) om eenheden te veranderen, om variabelen **dimensieloos** (dimensionless) te maken ...".
2. Applied: "..., want in de vergelijking staat $T$."
3. Applied: "Een directe substitutie drukt de nieuwe variabele uit in de oude ...; een inverse substitutie drukt de oude variabelen uit in de nieuwe".
4. Applied in all three places: "..., en vervang dat."; summary bullet "vervang wat er in de vergelijking staat (vaak met een inverse substitutie)"; flashcard "Vervang wat er werkelijk in de vergelijking staat."
5. Applied: "zelfs een constante erbij bederft die vorm al".

parity.py: OK. spotcheck.py: no hits. status: draft.
