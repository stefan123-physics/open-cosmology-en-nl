Reviewer: Opus. Pair: content/year-4/8.09/chaos-phase-space-poincare-sections.mdx / content-nl/year-4/8.09/chaos-phase-space-poincare-sections.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, both leadsTo lines), the intro, all six sections, every Formula label (the subscript `\text{region}` in eq. 7.10 stays English, as content:check requires), both worked examples, the three Plots (curve labels and captions), the bifurcation table and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way; numbers in prose and the table use the decimal comma, maths keeps the point. Terms follow the term extract and the orchestrator decisions: "de faseruimte", "het vaste punt", "labiel" for an unstable fixed point, "de attractor", "het attractiebekken", "de limietcyclus", "de Poincarédoorsnede", "het bifurcatiediagram", "de periodeverdubbeling", "topologische menging", "de kwaliteitsfactor", "het inschakelverschijnsel (transient)", "het fasebeeld (phase portrait)", "trillingstijd" only for the small free swing, "het fluïdum (fluid)", "de vergelijking van Hamilton en Jacobi", "kanonieke transformatie".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "Elk zo'n systeem is te schrijven als vergelijkingen van de eerste orde" / body "Elk dynamisch systeem ... (first-order equations)" | minor | First use of the term is in the summary without bracket; the bracket comes only in the body. | Summary: "als vergelijkingen van de eerste orde (first-order equations) $\dot{\vec x} = \vec f(\vec x)$"; drop the bracket in "## Stromingen". |
| 2 | Summary "met demping is een stabiel vast punt ..." and "eenmaal per periode van de aandrijving" / body "met demping (damping)", "de aandrijving (drive)" | minor | "demping" and "aandrijving" are first used in the summary without bracket; the brackets come later in the body (the summary's "gedempte, aangedreven slinger (damped driven pendulum)" partly covers them). | Drop "(damping)" and "(drive)" in the body, or move them to the first uses in the summary: "met demping (damping) is ...", "per periode van de aandrijving (drive)". |
| 3 | Intro "De eerste paragraaf definieert chaos, zet de taal op van stromingen (flows)" | minor | "zet de taal op" is a calque of "sets up the language". | "voert de taal van stromingen (flows) in de faseruimte in (vaste punten, attractoren, limietcycli)" |
| 4 | "Wat chaos betekent", "**Aperiodiek** betekent dat banen ... zich niet op een punt en ook niet op een periodieke baan vastzetten" | minor | "zich vastzetten op" for "settle onto" is unidiomatic. | "dat banen in de faseruimte niet tot rust komen in een punt en ook niet op een periodieke baan uitkomen" |
| 5 | "Het gevolg is dat ...", "(een omgekeerde slinger die omvalt, groeit ook exponentieel weg)" | minor | "groeit weg" is unclear (what grows is the deviation). | "(ook bij een omgekeerde slinger die omvalt, groeit de uitwijking exponentieel)" |
| 6 | Worked example, Step (b), "...: maar $\ln(1000)/\lambda \approx 13.8$ eenheden meer" | minor | After a colon "maar" reads as "but"; "only" is meant. Also (a) "bekend was" reads better as "bekend zou zijn". | "...: slechts $\ln(1000)/\lambda \approx 13.8$ eenheden meer"; "als de begintoestand duizend keer zo nauwkeurig bekend zou zijn?" |
| 7 | Caption of the phase portrait, "een centrum bij $\theta = 0$" | minor | First use of "centrum" (centre, a fixed-point type) on the page, without bracket. The curve label "E = 0 (zwaaien)" also differs from the caption's "slingeringen". | "een centrum (centre) bij $\theta = 0$"; optional label "E = 0 (slingeren)". |
| 8 | "## De lineaire aangedreven oscillator", "(De aantekeningen noemen de faseachterstand $\delta$; ...)" | minor | Subject term "faseachterstand" without its English bracket (it is inside a bracketed aside, so place it at the next use, the caption, or leave the aside without a bracket and accept). | Caption: "en de faseachterstand (phase lag) is $\psi = 0.303$ rad". |
| 9 | Quiz 1, "Twee runs van een chaotisch systeem beginnen $10^{-6}$ van elkaar" and explanation "met de logaritme van de nauwkeurigheid van het begin" | minor | "runs" is an English word; "beginnen ... van elkaar" needs "op"; "de nauwkeurigheid van het begin" is clumsy. | "Twee berekeningen van een chaotisch systeem beginnen op $10^{-6}$ van elkaar"; "groeit alleen met de logaritme van de beginnauwkeurigheid" |
| 10 | leadsTo 2, "de klassieke vreemde attractor, en haar fractale dimensie" | minor | "de attractor" is masculine (like "de factor", "de motor"): "zijn". | "en zijn fractale dimensie hangt samen met de exponent λ van deze pagina." |

Overall: a faithful, complete and fluent translation with no meaning, physics or number errors. The findings are bracket placement at first use (summary versus body), a few calques, and one pronoun. parity.py: OK. spotcheck.py: one hit, "-vlak (zonder φ)", a false positive (an aside, not a term bracket). No em dashes, no control characters. Dutch Plot labels are as short as the English.

Note for the English page (not a finding on the Dutch): the limit-cycle caption writes "$\phi_0 = 0$" while eq. (7.16) and the text use $\varphi_0$; the Dutch copies it. No maths left as plain text in the English Formula labels, captions or titles.

## Resolution (2026-12-05, by the translator)

1. Applied: "(first-order equations)" moved to the summary's first use; bracket dropped in "## Stromingen".
2. Applied: "(damping)" and "(drive)" moved to their first uses in the summary; dropped in the body.
3. Applied: "voert de taal van stromingen (flows) in de faseruimte in (...)".
4. Applied: "niet tot rust komen in een punt en ook niet op een periodieke baan uitkomen".
5. Applied: "(ook bij een omgekeerde slinger die omvalt, groeit de uitwijking exponentieel)".
6. Applied: "slechts" in Step (b); "bekend zou zijn" in the problem.
7. Applied: "een centrum (centre) bij $\theta = 0$"; curve label now "E = 0 (slingeren)".
8. Applied: "de faseachterstand (phase lag)" in the limit-cycle caption.
9. Applied: "Twee berekeningen ... beginnen op $10^{-6}$ van elkaar"; "de logaritme van de beginnauwkeurigheid".
10. Applied: "en zijn fractale dimensie".

Note on the English page: the limit-cycle caption's `$\phi_0$` is now `$\varphi_0$` in the English and the Dutch (no calcs `shown:` string quoted it); translatedFrom refreshed to "bfed4d589073". The Formula tex keeps `\int_{\text{region}}` (orchestrator's revert).

parity.py: OK. spotcheck.py: 1 hit, "-vlak (zonder φ)", a false positive (an aside). status: draft.
