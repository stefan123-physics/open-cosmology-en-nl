Reviewer: Opus. Pair: content/year-4/8.09/kepler-problem-hamilton-jacobi.mdx / content-nl/year-4/8.09/kepler-problem-hamilton-jacobi.mdx.

I checked the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo lines), every heading, all Formula labels (the free-standing `\text{is a constant}` is translated), the reduction to one body, the effective potential, the Kepler orbits, the worked example (problem and three steps), both Plot captions and curve labels, the cosmology callout, the two Hamilton-Jacobi sections and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "het Keplerprobleem", "de gereduceerde massa", "het impulsmoment", "de effectieve potentiaal", "de excentriciteit", "de hamiltoniaan", "de lagrangiaan", "cyclisch", "de vergelijking van Hamilton en Jacobi (kort: de HJ-vergelijking)", "de scheidingsconstanten", "de werkingsvariabelen", and "de factor tussen haakjes" for "the bracket" as the orchestrator rule says. Pronouns are right ("de hoek ψ ... hij", "snijdt haar" for de effectieve potentiaal, "haar snelheid" for de cirkelbaan, "haar scheidingsconstanten" for de oplossing). Numbers in prose are Dutch ("14 000 km", "−2,135 × 10¹⁰ J"); decimals inside maths keep the point.

The translator's choices:
- "het perigeum / het apogeum": accepted. Correct Dutch for perigee and apogee (closest and farthest point of an orbit around the Earth), with the English in brackets at the first use in the body.
- "de kegelsnede (conic section)": accepted; the standard Dutch term (TERMEN has "de kegelsneden" from method-of-images-uniqueness).
- "het tweelichamenprobleem (two-body problem)": accepted. It is the standard Dutch term in classical mechanics (as "het drielichamenprobleem"); TERMEN's "het tweedeeltjesprobleem" is the quantum wording and would read oddly for planets and satellites. But the Formula label "Lagrangiaan van het probleem met twee lichamen" should use the same term (finding 1).
- "de kracht die omgekeerd evenredig is met het kwadraat van de afstand (inverse-square force)": accepted; correct, as TERMEN's alternative for the inverse-square law, and the bracket after the whole phrase is right (the spotcheck hit on "afstand" is a false positive).
- "het HJ-gereedschap" (the H-J machinery): accepted. "het gereedschap" is the TERMEN row for abstract machinery, and "HJ-" follows the introduced short form; "zijn constanten" correctly refers to het gereedschap.
- "de HJ-route", "de tweede ronde" (second pass): accepted.
- "donkere materie (dark matter)" bracket in the callout after the link text "de cursus over donkere materie van Ferreras": accepted, because no bracket goes inside link text (orchestrator rule); the spotcheck hit is explained by that.
- "een gewone differentiaalvergelijking in alleen r" (English "an ordinary equation in r alone"): accepted; eq. (4.159) is an ODE, so the wording is correct and clearer.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Reduction to one body, Formula label "Lagrangiaan van het probleem met twee lichamen"; summary "Het tweelichamenprobleem (two-body problem)" | minor | Two names for one term on the page; the label is the first place the term appears. | Label: "Lagrangiaan van het tweelichamenprobleem"; keep the bracket at the first prose use in the summary. |
| 2 | The effective potential, "Elimineer je $\dot\psi$ ten gunste van $\ell$" | minor | "ten gunste van" is a calque of "in favour of"; in Dutch maths you express one quantity in another. | "Druk je $\dot\psi$ uit in $\ell$, dan is de behouden energie ..." |
| 3 | Hamilton-Jacobi in the plane, "Neem nu de HJ-route ... Neem aan dat het baanvlak bekend is" | minor | "Neem ... Neem" twice in a row reads clumsily. | "Volg nu de HJ-route (...). Veronderstel dat het baanvlak bekend is ..." |
| 4 | In three dimensions, "De oplossing van Hamilton en Jacobi in bolcoördinaten draagt dus drie bewegingsconstanten" | minor | "draagt" is a calque of "carries". | "... heeft dus drie bewegingsconstanten, $E$, $\ell$ en $\ell_z$, als scheidingsconstanten." |
| 5 | Summary, "een cirkel, ellips (ellipse), parabool (parabola) of hyperbool (hyperbola)" | minor | "cirkel" gets no bracket while the other three do; the English differs ("circle"), though it is an everyday word. Optional. | "een cirkel (circle), ellips (ellipse), ..." or leave as is. |

Overall: a faithful, accurate translation with correct physics and the right orbital terms; the translator's choices hold up. Only small style points and one label/term inconsistency remain.

Note on the English page: no maths as plain text in titles, labels or captions found.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: Formula label "Lagrangiaan van het tweelichamenprobleem"; the bracket "(two-body problem)" stays at the first prose use, in the Summary. |
| 2 | Applied: "Druk je $\dot\psi$ uit in $\ell$, dan is de behouden energie ...". |
| 3 | Applied: "Volg nu de HJ-route (...). Veronderstel dat het baanvlak bekend is ...". |
| 4 | Applied: "... heeft dus drie bewegingsconstanten (constants of the motion), $E$, $\ell$ en $\ell_z$, als scheidingsconstanten." |
| 5 | Not applied (the reviewer marks it optional): "cirkel" is an everyday word, not a subject term that needs the English, and the other three curves are bracketed because their Dutch names differ more from the English. |

parity.py: OK. spotcheck.py: three hits, all false positives as the review explains: the "(inverse-square force)" bracket follows the whole phrase; "donkere materie" is first used in link text, where no bracket may go; the caption's "J" is a unit after a number, as in the English. No control characters. status: draft.
