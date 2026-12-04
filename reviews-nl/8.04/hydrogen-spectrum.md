Reviewer: Opus. Pair: content/year-2/8.04/hydrogen-spectrum.mdx / content-nl/year-2/8.04/hydrogen-spectrum.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the six Formula labels (`\text{polynoom in } ... \text{ van graad }` translated, as STIJL §3 asks), the counting table ("toestanden", "−1 tot 1"), the Plot caption (`\text{polynoom}`, "de oppervlakte onder elke kromme"), the cosmology Callout, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and Dutch 8.05: "het hoofdquantumgetal (principal quantum number)", "het impulsmomentgetal (angular momentum number)", "sterk ontaard (highly degenerate)", "de knopen (nodes)", "de normeringsconstante (normalization constant)", "de grondtoestand (ground state)", "de radiale kansdichtheid (radial probability density)", "de spectraallijnen (spectral lines)", "de roodverschuiving (redshift)", "de uitdijing van het heelal", "Lyman-alfa" (a name, no bracket needed). Pronouns are right: "de 1s-toestand heeft zijn maximum" (toestand masculine, TERMEN), "de radiale kansdichtheid ... haar afgeleide".

The translator's open questions:
- "met $C$ een normeringsconstante (normalization constant). (De aantekeningen gebruiken een schrijfletter N; ...)": accepted. The English aside follows the term directly; splitting it into its own bracketed sentence avoids two stacked brackets and keeps the meaning.
- The link text for rydberg-atoms-virial-theorem: see #1.
- "4 000 K": right (STIJL §4).
- `\text{}` words "polynoom", "in", "van graad": right.

spotcheck.py: one hit, "bracket 'toestanden (spin buiten beschouwing gelaten)' is not at the first use". A false positive: this is the translation of the English "(ignoring spin)" in quiz 1, not a term bracket.

parity.py: OK. No em dashes, no TAB characters.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro aside, link text "Rydbergatomen, de viriaalstelling en de vormen van de banen van waterstof" | minor | The Dutch page content-nl/year-2/8.04/rydberg-atoms-virial-theorem.mdx (written in parallel) now exists with the title "Rydbergatomen, de viriaalstelling en de vormen van waterstofbanen"; the link text should match it, as the English link text matches the English title. | [Rydbergatomen, de viriaalstelling en de vormen van waterstofbanen](/courses/8-04/rydberg-atoms-virial-theorem) |
| 2 | Intro: "Deze pagina telt de toestanden die elk niveau delen" | minor | "toestand (state)" gets no English bracket at its first body use (most earlier Dutch 8.04 pages bracket it); also "die elk niveau delen" can be read as "that each level shares". | "Deze pagina telt de toestanden (states) die bij elk niveau horen" |
| 3 | Samenvatting, first bullet: "Toestanden van waterstof dragen $(n, l, m)$" | minor | "dragen" is a calque of "carry"; the summary at the top says "worden aangeduid met". | "Toestanden van waterstof worden aangeduid met $(n, l, m)$, met $n = N + l + 1$, ..." |

Overall: a faithful and clear translation with no meaning, physics or number errors; the counting, the wavefunctions and the worked example read well and the terms match Dutch 8.05. The findings are a link text to align with the new Dutch Rydberg page, one missing bracket for "toestand" with an ambiguous verb, and one calque in the summary.

## Resolution (2026-12-04, by the translator)

1. Applied: the link text now equals the Dutch title, "Rydbergatomen, de viriaalstelling en de vormen van waterstofbanen".
2. Applied: "Deze pagina telt de toestanden (states) die bij elk niveau horen".
3. Applied: "Toestanden van waterstof worden aangeduid met $(n, l, m)$, met $n = N + l + 1$, …".

translatedFrom checked (75d3dc58acdf, unchanged). parity.py: OK. No TAB or control characters. status: draft.
