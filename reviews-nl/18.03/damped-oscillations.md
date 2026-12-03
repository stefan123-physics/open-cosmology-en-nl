Reviewer: Opus. Pair: content/year-2/18.03/damped-oscillations.mdx / content-nl/year-2/18.03/damped-oscillations.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels, the complex form and the reality condition, Euler's formula read backwards, the standard form of the spring equation, the undamped and damped cases, the Pythagoras argument, the four parameters with the bracketed transcript note, the Plot labels ("gedempt", "omhullende") and caption, the worked example ("13,5%") and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way ("beginvoorwaarden" / "beginwaarden" follow the English "initial conditions" / "initial values"). Terms follow the term extract and earlier pages: "de pseudofrequentie (pseudo-frequency)", "de omhullende (envelope)" (as 8.02 lc-and-rlc-circuits), "de harmonische trilling (simple harmonic motion)" (as hs-5 and 8.02), "de abc-formule (quadratic formula)", "de hoekfrequentie (angular frequency)", "de trillingstijd (period)" (STIJL §5a), "de formule van Euler", "de complex geconjugeerde", "de stelling van Pythagoras", "schuine zijde / rechthoekszijden".

Points the orchestrator asked about:
- "reeksen van Fourier (Fourier series)": matches TERMEN ("de reeks van Fourier", decision 1) and every other Dutch page (18.01 trig-integrals, 18.03 sinusoidal-input-response, hs-5); no page uses "fourierreeks". Accepted.
- "de begrenzende krommen (guiding curves)": clear, correct, and kept apart from "de omhullende", which the page uses for "envelope" as the English keeps the two words apart. Accepted.

Spot-check script: one hit, line 41, label "i vervangen door −i": maths as plain text (finding 1).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De complexe vorm, Formula label "i vervangen door −i" | minor | The English label has $i$ and $-i$ in maths; the Dutch dropped the dollar signs, so read-aloud says the letter as plain text and content:check fails on it (must be fixed before the build). | label="$i$ vervangen door $-i$" |
| 2 | De complexe vorm, "Om gelijk te zijn aan het origineel moet $C_2 = \bar C_1$" | minor | Dangling infinitive: the subject of "gelijk te zijn" is the expression, not $C_2$. | "Wil dit gelijk zijn aan het origineel, dan moet $C_2 = \bar C_1$; ..." |
| 3 | Worked example, Problem (d), "Welke dempingsconstante zou ..." | minor | First use of the term on this page without its English bracket (STIJL §2). | "Welke dempingsconstante (damping constant) zou de beweging kritisch gedempt maken?" |
| 4 | De veervergelijking in standaardvorm, "**Ongedempt** (undamped) ($p = 0$, geen demper)" | minor | Two brackets in a row. | "**Ongedempt** (undamped; $p = 0$, geen demper):" |
| 5 | Terug naar sinussen en cosinussen, "De eerste haakjes zijn $2\cos bt$ en de tweede $2i\sin bt$" | minor | "haakjes" are the bracket signs, not what is between them. | "Wat tussen de eerste haakjes staat is $2\cos bt$, wat tussen de tweede staat $2i\sin bt$" |
| 6 | Worked example, Step (c), "ongeveer 13,5% van hun beginwaarde" | minor | "beginwaarde" is a technical term on this page (initial value); the English means starting size. | "ongeveer 13,5% van hun oorspronkelijke grootte" |

Note on the English page (not a finding on the Dutch): "Four parameters" says "$p$ (about $c/2m$)", but by the page's own definition $p = c/2m$ exactly; "about" can be read as "approximately". The Dutch "ongeveer" copies this.

Overall: a faithful, readable translation with no meaning, maths or number errors, and terms consistent with TERMEN, 8.02 and the High School. The label with plain-text maths (finding 1) must be fixed because it blocks content:check; the rest are a missing bracket and small style points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: label="$i$ vervangen door $-i$" (the English label is now "Changing $i$ to $-i$"). |
| 2 | Applied: "Wil dit gelijk zijn aan het origineel, dan moet $C_2 = \bar C_1$; ..." |
| 3 | Applied: "Welke dempingsconstante (damping constant) zou ..." |
| 4 | Applied: "**Ongedempt** (undamped; $p = 0$, geen demper):" |
| 5 | Applied: "Wat tussen de eerste haakjes staat is $2\cos bt$, wat tussen de tweede staat $2i\sin bt$, dus ..." |
| 6 | Applied: "ongeveer 13,5% van hun oorspronkelijke grootte". |

The note on the English "about $c/2m$" is not a finding on the Dutch: "ongeveer" still follows the English. translatedFrom refreshed to "70842229170d".

parity.py: OK. spotcheck.py: no hits. status: draft.
