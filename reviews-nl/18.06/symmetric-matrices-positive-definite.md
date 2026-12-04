Reviewer: Opus. Pair: content/year-2/18.06/symmetric-matrices-positive-definite.mdx / content-nl/year-2/18.06/symmetric-matrices-positive-definite.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, both leadsTo lines), every heading, the nine Formula labels and the free-standing `\text{}` words ("en", "aantal positieve pivotelementen", "aantal positieve eigenwaarden", "pivotelementen", "is positief definiet dan en slechts dan als alle ... determinanten linksboven positief zijn"), the proof that the eigenvalues are real, the complex-matrices paragraph, the spectral sum, the sign rule, the positive definite section, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 pages: "het pivotelement (pivot)", "de eigenvectormatrix", "de getransponeerde (transpose)", "het spoor (trace)", "de complex geconjugeerde (complex conjugate)", "de spectraalstelling", "de hoofdassenstelling (principal axis theorem)", "de projectiematrix (projection matrix)", "de rijverwisselingen (row exchanges)", "genormeerd", "orthonormaal". parity.py: OK. spotcheck.py: no hits.

The translator's open questions:
- Eigenvalue/eigenvector brackets moved out of the link text, to the Markov sentence ("de eigenwaarde (eigenvalue) 1") and the second list item ("de **eigenvectoren** (eigenvectors)"): accepted; the earlier 18.06 pages also keep brackets out of link text. "altijd 1 als eigenwaarde (eigenvalue) hebben" would keep the number next to its noun, but this is optional.
- "De naam spectraalstelling (spectral theorem) komt van ...": accepted. The term's earlier uses are a heading and a Formula label, which carry no brackets, so this is the first prose use; repeating the name to host the bracket adds nothing to the meaning.
- "de deeldeterminanten linksboven (upper-left sub-determinants)", "de positieve definietheid", "Determinantcriterium", the translated `\text{}` words: good.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "Nu je hebt geleerd een matrix te bekijken via zijn eigenwaarden" | minor | Pronoun gender: "de matrix" takes "haar", as elsewhere on this page ("haar eigenvectoren", "haar getransponeerde"). | "Nu je hebt geleerd een matrix te bekijken via haar [eigenwaarden en eigenvectoren](...)" |
| 2 | Summary (frontmatter) "en er is een volledig stel van." and Reële eigenwaarden: "Er is ook een volledig stel van (pagina 2)." | minor | Dangling "van": the "er" here is the existential one, so "van" has no object; it reads as unfinished. | Summary: "en er is een volledig stel eigenvectoren." Body: "Er is ook een volledig stel eigenvectoren (pagina 2)." |
| 3 | Reële eigenwaarden: "als er een herhaald wordt, is er een heel vlak" | minor | "als er een herhaald wordt" is stiff and "een" can be read as the article; the English means "when one eigenvalue is repeated". | "als een eigenwaarde meer dan eens voorkomt, is er een heel vlak van eigenvectoren" |
| 4 | Formula label "De vergelijking van beide" (English "The comparison") | minor | On a maths page "vergelijking" reads as "equation", so the label says "the equation of both". | "De twee vergeleken" or "Beide uitkomsten vergeleken" |
| 5 | Een som van projecties: "Ze is symmetrisch, en haar kwadraat is ze zelf" | minor | "is ze zelf" is clumsy as a predicate. | "Ze is symmetrisch, en haar kwadraat is weer dezelfde matrix, omdat $q_i^Tq_i = 1$" |
| 6 | Een som van projecties: "een andere manier om de spectraalstelling uit te spreken" | minor | "uitspreken" (pronounce, say aloud) is a calque of "state"; a theorem is "geformuleerd". | "een andere manier om de spectraalstelling te formuleren" |
| 7 | Tekens: "is de volgende vraag hun tekens" | minor | Calque of "the next question is their signs". | "gaat de volgende vraag over hun tekens" |
| 8 | Tekens: "Strang herinnert eraan dat zo'n 20 of 30 jaar eerder niemand echt wist" | minor | "herinnert eraan" means "reminds (us) that"; the English "recalls" is his own memory. | "Strang vertelt dat zo'n 20 of 30 jaar eerder niemand echt wist hoe het moest" |
| 9 | Worked example, Problem: "Antwoord met de pivotelementen en controleer daarna." | minor | "Antwoord met" is a calque of "Answer by". | "Beantwoord de vraag met de pivotelementen en controleer daarna." |

Overall: a faithful, clear translation with no meaning, maths or number errors; the proof that the eigenvalues are real reads well and the terms match the term extract and the earlier 18.06 pages. The findings are language points: one pronoun gender, a dangling "van" in two places, an ambiguous label ("vergelijking") and a few calques.

## Resolution (2026-12-04, by the translator)

1. Applied: "via haar [eigenwaarden en eigenvectoren](...)".
2. Applied in both places: "een volledig stel eigenvectoren".
3. Applied: "als een eigenwaarde meer dan eens voorkomt, is er een heel vlak".
4. Applied: label "Beide uitkomsten vergeleken".
5. Applied: "haar kwadraat is weer dezelfde matrix, omdat".
6. Applied: "de spectraalstelling te formuleren".
7. Applied: "gaat de volgende vraag over hun tekens".
8. Applied: "Strang vertelt dat".
9. Applied: "Beantwoord de vraag met de pivotelementen".
Optional note on "de eigenwaarde (eigenvalue) 1": left as it is.

parity.py: OK. spotcheck.py: no hits. translatedFrom refreshed (unchanged, 95707794036d). status: draft.
