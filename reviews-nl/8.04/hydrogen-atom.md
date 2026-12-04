Reviewer: Opus. Pair: content/year-2/8.04/hydrogen-atom.mdx / content-nl/year-2/8.04/hydrogen-atom.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the fifteen Formula labels (the orchestrator's "Vergelijking in $\rho$", "Ansatz voor $u$" and "Vergelijking voor $W$" match the English), the two-body reduction, the scales, the series solution, the quantization, the cosmology Callout, the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; "a billion" is "een miljard". Terms follow the term extract and Dutch 8.05: "het massamiddelpunt (centre of mass)", "de gereduceerde massa (reduced mass)", "het tweedeeltjesprobleem (two-particle problem)", "Gausseenheden (Gaussian units)", "de fijnstructuurconstante (fine-structure constant)", "de Bohrstraal (Bohr radius)", "het hoofdquantumgetal (principal quantum number)", "de klassieke elektronstraal", "gebonden toestanden (bound states)", "de ontaarding (degeneracy)", "zonder eenheid" (TERMEN, Account B), "afpellen" (as 8.05), "de recombinatie" and "de ontkoppeling". Pronouns are right: "het waterstofatoom ... zijn schalen", "die reeks ... haar eerste coëfficiënt", "de reeks ... ze moet afbreken", "Positronium ... zijn bindingsenergie".

The translator's open questions:
- The aside split so that "Gausseenheden (Gaussian units)" can carry its bracket outside the bracket: accepted; nothing is lost and the order is kept.
- "Comptongolflengte" unbracketed because it is only inside an aside: accepted (orchestrator rule: no term bracket inside a bracketed aside).
- "(recombination, decoupling)" right after the link text: accepted; one bracket for the two terms of the link, placed as the orchestrator rule asks.
- "4 000 K" for "4,000 K": right (STIJL §4: thousands with a space in prose).
- "Hamiltoniaan van waterstof" (capital) and "Gescheiden hamiltoniaan": both right, a label starts with a capital.

spotcheck.py: no hits. parity.py: OK. No em dashes, no TAB characters.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Twee lichamen: "Het proton en het elektron hebben plaatsen en impulsen" and "is de kans om het proton" | minor | "impuls (momentum)" and "kans (probability)" have no English bracket at their first use; most earlier Dutch 8.04 pages bracket both, and TERMEN (Account B) confirms "kans (probability)" gets a bracket on every page. | "hebben plaatsen en impulsen (momenta)"; "is de kans (probability) om het proton bij $\vec x_p$ ..." |
| 2 | Twee lichamen: "De **relatieve** (relative) plaats" | minor | A bracket on the bare adjective; the term is "relative position". | "De **relatieve plaats** (relative position) $\hat{\vec x} = \dots$" |
| 3 | De schalen van waterstof: "Kleinere lengtes volgen door machten van $\alpha$" | minor | Calque of "follow by powers of"; unclear in Dutch. | "Kleinere lengtes krijg je door te vermenigvuldigen met machten van $\alpha$" |
| 4 | Uitgewerkt voorbeeld, Problem (b): "Hoeveel ligt de bindingsenergie van de grondtoestand (ground-state binding energy) van waterstof met de gereduceerde massa (...) onder $13.606$ eV?" | minor | Long and awkward; "met de gereduceerde massa" belongs to the calculation, not to hydrogen. | "(b) Hoeveel lager dan $13.606$ eV is de bindingsenergie van de grondtoestand (ground-state binding energy) van waterstof als je met de gereduceerde massa rekent ($m_p/m_e = 1836.15$)?" |

Overall: a faithful, readable translation with no meaning, physics or number errors; the reduction, the series argument and the Callout are clear and the terms match Dutch 8.05. The findings are two missing brackets for basic terms, one bracket on an adjective alone, one calque and one long question.

## Resolution (2026-12-04, by the translator)

1. Applied: "hebben plaatsen en impulsen (momenta)" and "is de kans (probability) om het proton".
2. Applied: "De **relatieve plaats** (relative position)".
3. Applied: "Kleinere lengtes krijg je door te vermenigvuldigen met machten van $\alpha$".
4. Applied: "(b) Hoeveel lager dan $13.606$ eV is de bindingsenergie van de grondtoestand (ground-state binding energy) van waterstof als je met de gereduceerde massa rekent ($m_p/m_e = 1836.15$)?"

Kept the orchestrator's labels with maths in dollars. translatedFrom refreshed (1bbc5cb2c012). parity.py: OK. No TAB or control characters. status: draft.
