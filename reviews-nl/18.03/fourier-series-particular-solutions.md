Reviewer: Opus. Pair: content/year-2/18.03/fourier-series-particular-solutions.mdx / content-nl/year-2/18.03/fourier-series-particular-solutions.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels (with `\text{ oneven}` translated in "Coëfficiënten gelijkstellen" and `\sum_{n \text{ odd}}` left as decided), the shift-and-stretch steps, the term-by-term responses, the coefficients for $\omega_0 = 10$ with the bracketed note on Mattuck's estimate ("2,7 en 22"), the Plot labels and caption, the hearing section, the book's method with the transcript note, the worked example ("Resonantie bij 15,5") and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier 18.03 pages: "de blokgolf (square wave)", "de reeks van Fourier (Fourier series)", "de Fouriercoëfficiënten (Fourier coefficients)", "de invoer (input)", "de respons", "de particuliere oplossing (particular solution)", "de eigenfrequentie (natural frequency)", "de superpositie (superposition)", "de noemer (denominator)".

Points the orchestrator asked about:
- "de bijna-resonantie (near resonance)": matches the heading "Van bijna-resonantie naar resonantie" of the reviewed resonance-and-beats page. Accepted.
- "de Fourieranalyse (Fourier analysis)": follows TERMEN decision 1 (one word with the name's capital, as "de Fouriertransformatie" and the decided "de Fouriercoëfficiënt"); "analyse" is not one of the "van" words. Accepted.
- "dat hij de fysiologie maar losjes schetst": renders "hand-waving about physiology" well (he admits the account is rough, not that it is wrong). Moving the aside into the source bracket keeps the meaning. Accepted.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Flashcard "De methode van het boek", "vul die in de GDV in" | minor | GDV is allowed by decision 23, but this is its only use in 18.03 and a flashcard stands alone, so the abbreviation is not expanded anywhere the reader sees it. | "vul die in de differentiaalvergelijking in" (or "de GDV (gewone differentiaalvergelijking)") |
| 2 | Summary "elk afgestemd op een eigen eigenfrequentie"; Hoe we horen "elk met een eigen eigenfrequentie" | minor | "eigen eigenfrequentie" doubles "eigen" and reads clumsily. | "elk afgestemd op een andere eigenfrequentie"; "elk met zijn eigen eigenfrequentie" can become "elk met een eigenfrequentie van zichzelf" or simply "elk met een andere eigenfrequentie" |
| 3 | Responsen term voor term, "Neem, om de berekening kort te houden, de ongedempte (undamped) veer (spring)" | minor | Two brackets inside one noun phrase. | "Neem, om de berekening kort te houden, de ongedempte veer (undamped spring)" |
| 4 | Responsen term voor term, "Ontwikkel nu een algemene invoer met periode $2L$" | minor | "Ontwikkelen" needs "in een reeks" in Dutch; without it the sentence is incomplete. | "Ontwikkel nu een algemene invoer met periode $2L$ in een reeks van Fourier" |
| 5 | De methode van het boek, "Het tekstboek en de aantekeningen vullen in plaats daarvan in" | minor | "vullen ... in" without an object is not natural Dutch. | "Het tekstboek en de aantekeningen werken in plaats daarvan met invullen" |
| 6 | De methode van het boek, "Er is geen uit het hoofd geleerde formule voor de respons voor nodig" | minor | "voor ... voor nodig" is awkward. | "Je hebt er geen uit het hoofd geleerde responsformule voor nodig" |
| 7 | De methode van het boek, "(De laatste formule van het transcript leest ..." | minor | "leest" for "reads" is a calque. | "(In het transcript luidt de laatste formule "$n$ over $\pi$ squared" voor $(n\pi)^2$, pagina 15.)" |

Note on the English page (not a finding on the Dutch): no maths written as plain text in titles, Formula labels or captions. The Plot curve labels ("x_p", "n = 3 term") are plain text in both languages, as curve labels are on other pages.

Overall: a faithful, readable translation with no meaning, maths or number errors, and terms consistent with the term extract and the earlier 18.03 pages. The findings are style points and one unexpanded abbreviation on a flashcard.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied, by orchestrator decision "de differentiaalvergelijking" instead of "GDV": "vul die in de differentiaalvergelijking in". |
| 2 | Applied: "elk afgestemd op een andere eigenfrequentie" (summary) and "elk met een andere eigenfrequentie" (Hoe we horen). |
| 3 | Applied: "de ongedempte veer (undamped spring)". |
| 4 | Applied: "Ontwikkel nu een algemene invoer met periode $2L$ in een reeks van Fourier (pagina 6)". |
| 5 | Applied: "Het tekstboek en de aantekeningen werken in plaats daarvan met invullen". |
| 6 | Applied: "Je hebt er geen uit het hoofd geleerde responsformule voor nodig". |
| 7 | Applied: "(In het transcript luidt de laatste formule "$n$ over $\pi$ squared" voor $(n\pi)^2$, pagina 15.)". |

parity.py: OK. spotcheck.py: no hits. status: draft.
