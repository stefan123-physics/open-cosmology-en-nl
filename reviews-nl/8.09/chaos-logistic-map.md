Reviewer: Opus. Pair: content/year-4/8.09/chaos-logistic-map.mdx / content-nl/year-4/8.09/chaos-logistic-map.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, one leadsTo line), the intro, all sections, every Formula label (including the translated free-standing `\text{}` words "voor alle", "voor", "gaat naar"), the four Plots (curve labels, axis labels, slider, captions), both worked examples and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in prose use the decimal comma ("4,669…", "3,83", "0,6", "3,5699"), maths keeps the point. parity.py: OK. No em dashes, no control characters. Terms follow the term extract: "de logistische afbeelding", "de periodeverdubbeling", "de Lyapunovexponent", "het getal / de verhouding van Feigenbaum", "de Poincarédoorsnede", "de 2-cyclus", "het bifurcatiediagram", "de periodieke vensters", "de vermenigvuldigingsfactor (multiplier)", "marginaal", "zelfgelijkend", "uitrekken en vouwen", "de vreemde attractor"; "labiel" for an unstable fixed point, "instabiel" for the 2-cycle. spotcheck.py had one hit, "2-cyclus (onze stap)": a source bracket, not an English-term bracket, so no finding. The other English-term brackets sit at their first use from the top.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De Lyapunovexponent, "Ze raakt nul bij elke bifurcatie", and the Lyapunov Plot caption "Ze is negatief ...", "is ze positief", "waar ze precies $\ln 2 = 0.693$ is" | minor | The subject is "de Lyapunovexponent" (λ), a masculine noun: "hij", not "ze". | "Hij raakt nul bij elke bifurcatie"; caption: "Hij is negatief en stijgt tot 0 ... In het chaotische gebied is hij positief; ... waar hij precies $\ln 2 = 0.693$ is" |
| 2 | Periodeverdubbeling, bold lead "**Wanneer de 2-cyclus faalt**" | minor | "falen" for a cycle that loses stability is a calque of "fails". | "**Wanneer de 2-cyclus zijn stabiliteit verliest**" (or "**Het einde van de 2-cyclus**") |

Overall: an accurate, fluent translation; the physics, numbers and quiz logic are intact and the terms are consistent with the earlier 8.09 pages. Only a pronoun gender and one calque need fixing.

Note on the English page: no maths as plain text in Formula labels, captions or titles.

## Resolution (2026-12-05, by the translator)

1. Applied: "Hij raakt nul bij elke bifurcatie"; caption "Hij is negatief en stijgt tot 0 ... In het chaotische gebied is hij positief; ... waar hij precies $\ln 2 = 0.693$ is".
2. Applied: "**Wanneer de 2-cyclus zijn stabiliteit verliest**".

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("acefef7798a6", equal to nl:hash). status: draft.
