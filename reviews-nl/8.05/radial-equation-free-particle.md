Reviewer: Opus. Pair: content/year-3/8.05/radial-equation-free-particle.mdx / content-nl/year-3/8.05/radial-equation-free-particle.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the fourteen Formula labels, the spherical harmonics, the radial equation, the spectral diagram, the behaviour near the origin and far away, the free particle, phase shifts and the infinite spherical well, the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The lecturer's slips are all kept in brackets ($L_x \pm iL_z$, $l$ for $m$, $E < 0$, $s = 2 - l$, $\rho^{l+2}$). The terms follow TERMEN: "de bolfuncties", "de radiale vergelijking", "de effectieve potentiaal", "de centrifugaalbarrière", "de sferische Besselfunctie", "de oneindig diepe bolvormige put", "de Runge-Lenzvector", "de ruimtehoek" (as in 8.044), "halftallig" (as in 8.044). parity.py: OK. spotcheck.py: no hits.

Points asked about:
- "de potentiaal met korte dracht (short-range potential)": accepted. "dracht" is the usual Dutch physics word for range (of a force or potential); the bracket sits at the first body use (summary bullet), the flashcard has none.
- "het boloppervlak met straal één" for the unit sphere: accepted. It is the wording TERMEN prescribes (a digit 1 would fail parity, and "de eenheidsbol" is the solid ball).
- "hij" for de potentiaal: accepted and consistent ("de toestand waarop hij werkt", "geeft hij een positieve $\delta_l$", "in zijn diagram"); "die heeft oneindig veel gebonden toestanden" is a demonstrative, not a pronoun clash.
- Consistency with the Dutch 8.04 pages: there are none yet (content-nl/year-2/ has 18.03, 8.03 and 8.033 only), so I compared with TERMEN, the 8.05 and 8.044 pages instead.
- "en die …" clauses: one relative clause after "deltafunctie" reads with subject and object reversed (finding 2). The others ("bereiken die" with plural verb, "die de $m$-niveaus opsplitsen", "die allemaal commuteren", "die verklaard moet worden") are unambiguous.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het spectraaldiagram: "de kolom boven elke $l$ bevat enkele lijnen" and Samenvatting: "enkele lijnen in elke kolom van $l$" | error | "enkele lijnen" means "a few lines". The English "single lines" means that every line in a column is one non-degenerate level (no two lines coincide). | "bevat enkelvoudige lijnen" and "enkelvoudige lijnen in elke kolom van $l$" |
| 2 | Gedrag bij de oorsprong: "zou de kinetische term een deltafunctie opleveren die niets in de potentiaal kan opheffen" | error | Reversed subject/object: the natural reading is "a delta function that can cancel nothing in the potential". The English says nothing in the potential can cancel the delta function. | "zou de kinetische term een deltafunctie opleveren die door niets in de potentiaal kan worden opgeheven" |
| 3 | Bolfuncties: "als eigentoestanden (eigenstates) van hermitische (Hermitian) operatoren met verschillende eigenwaarden" | minor | First use of "eigenwaarde" on this page without its bracket (a term bracketed on an earlier page still gets its bracket here). | "met verschillende eigenwaarden (eigenvalues)" |
| 4 | Gedrag bij de oorsprong: "Dan houden de leidende termen elkaar in evenwicht als $u'' = \dots$" | minor | "als" reads as "if"; the English "balance as" gives the resulting equation. | "Dan houden de leidende termen elkaar in evenwicht: $u'' = l(l+1)u/r^2$, en ..." (keep the maths as it is) or "... in evenwicht volgens $u'' = \dots$" |
| 5 | Ver weg: "en zijn golffuncties dragen een extra macht van $r$" | minor | "dragen" for "carry" is a calque. | "en zijn golffuncties bevatten een extra macht van $r$" |
| 6 | Uitgewerkt voorbeeld, step "(c) Grote ρ": "de term $\sin\rho/\rho$, die uitsterft als $1/\rho$" | minor | "uitsterven" is "to die out" as a species; for a term that falls off, Dutch says "afnemen". | "die afneemt als $1/\rho$" |

Note for the English page (plain-text maths): the step titles "(c) Small ρ" and "(c) Large ρ" have maths outside `$…$`; the Dutch copies them.

Overall: a faithful translation with correct physics and the right TERMEN terms; the separation of variables, the boundary behaviour, the spherical Bessel limits and the phase shift are all rendered correctly. Two errors need fixing: "enkele lijnen" (twice) says "a few lines" instead of "single lines", and the relative clause after "deltafunctie" reverses who cancels what. The rest is a missing "(eigenvalues)" bracket and three small calques.

## Resolution (2026-12-04, by the translator)

1. Applied (error): "bevat enkelvoudige lijnen" in Het spectraaldiagram and "enkelvoudige lijnen in elke kolom van $l$" in the Samenvatting.
2. Applied (error): "zou de kinetische term een deltafunctie (delta function) opleveren die door niets in de potentiaal kan worden opgeheven".
3. Applied: "met verschillende eigenwaarden (eigenvalues)".
4. Applied (second option, maths unchanged): "Dan houden de leidende termen elkaar in evenwicht volgens $u'' = l(l+1)u/r^2$".
5. Applied: "en zijn golffuncties bevatten een extra macht van $r$".
6. Applied: "de term $\sin\rho/\rho$, die afneemt als $1/\rho$".

Nothing else changed.

parity.py: OK. spotcheck.py: no hits. status: draft.
