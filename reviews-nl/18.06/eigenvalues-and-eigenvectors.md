Reviewer: Opus. Pair: content/year-2/18.06/eigenvalues-and-eigenvectors.mdx / content-nl/year-2/18.06/eigenvalues-and-eigenvectors.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the thirteen Formula labels and their maths, the projection and permutation examples, the trace, the characteristic equation, the symmetric example, the shift by $3I$ and the wrong argument for $A + B$, the rotation, the triangular case, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 and 18.03 pages: "de eigenwaarde (eigenvalues)", "de nulruimte (nullspace)", "singulier (singular)", "het spoor (trace)", "de karakteristieke vergelijking (characteristic equation)", "de driehoeksmatrix (triangular matrix)", "ontaard (degenerate)" (decision 15), "het inproduct (dot product)". Brackets checked from the top: each subject term has its bracket at its first use in the body. Pronouns are right ("de matrix … haar nulruimte", "$A - 4I$ … ze is singulier", "de vector … hij"). No em dashes.

Translator's questions: "een herhaalde lambda is de bron van alle ellende" renders Strang's "the source of all trouble" as a lively quotation and is accepted ("de bron van alle problemen" is a quieter alternative, closer to "Er komen problemen aan" and "Het probleem zit in" elsewhere on the page). "de draaiing" for rotation and "het complex geconjugeerde paar" are good choices (in 18.02 "de rotatie" is the curl), but note that the reviewed Lesson 17 (orthogonal-matrices-gram-schmidt) writes "de rotatie" and "van het rotatietype" for the same matrix: the term list should record "de draaiing (rotation, of a matrix)" so later pages follow one term. "de rekfactor" for stretch factor is fine. The translated `\text{spoor}` in the summary list is right (STIJL.md §3).

Spot-check script: no hits. parity.py: one difference, the label "Shift by $3I$" (below, finding 1).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een veelvoud van I erbij optellen: Formula label "Verschuiving met 3I" | minor | The English label is now "Shift by $3I$"; the Dutch keeps the plain form. | `label="Verschuiving met $3I$"` |
| 2 | Een symmetrisch voorbeeld: Formula "Twee bij twee", `tex="\lambda^2 - (\operatorname{trace})\,\lambda + \det A = 0"` | minor | The English word "trace" stands on its own in the Dutch formula (STIJL.md §3), while the summary list translates the same word (`\text{spoor}`). parity.py treats only `\text{}` as translatable, so a change needs `\operatorname{spoor}` accepted by the tool, or the orchestrator's decision to leave it. | `(\operatorname{spoor})` (if the parity tool allows it) |
| 3 | Een symmetrisch voorbeeld: "Ze ontbindt als $(\lambda - 4)(\lambda - 2) = 0$" | minor | "ontbindt als" is a calque of "factors as"; Dutch says "ontbinden in factoren". | "Ontbonden in factoren is ze $(\lambda - 4)(\lambda - 2) = 0$, dus …" |
| 4 | Vectoren die hun richting houden: "Een paar komen eruit **evenwijdig** (parallel) aan hoe ze erin gingen" | minor | "evenwijdig aan hoe ze erin gingen" is clumsy (parallel to a manner, not a direction). | "Een paar komen eruit **evenwijdig** (parallel) aan de richting waarin ze erin gingen" |
| 5 | De karakteristieke vergelijking: "Een $x$ die niet nul is, is hier alleen een oplossing van als …" | minor | Heavy sentence with a split "hier … van" and two "is". | "Alleen als $A - \lambda I$ **singulier** is, heeft deze vergelijking een oplossing $x$ die niet nul is, en singuliere matrices hebben determinant nul (pagina's 9–10):" |
| 6 | Een draaiing: "De karakteristieke vergelijking beslist (pagina 22)" | minor | "settles it" is "brengt uitsluitsel" / "geeft de doorslag"; "beslist" without object reads unfinished. | "De karakteristieke vergelijking brengt uitsluitsel (pagina 22):" |
| 7 | Samenvatting, first bullet: "en $\lambda$ is de rekfactor" | minor | First and only use of the term on the page, without the English bracket (the term is new in this batch). | "en $\lambda$ is de rekfactor (stretch factor)" |

Overall: an accurate translation with no meaning, maths or number errors; the examples, the warning about $A + B$ and $AB$, the rotation and the triangular case all say exactly what the English says. The findings are one label to mirror the English change, one English word left in a formula and five small wording points.

## Resolution (2026-12-04, by the translator)

1. Applied: label "Verschuiving met $3I$", mirroring the English.
2. Not applied, by the orchestrator's decision (a): `\operatorname{trace}` stays as it is, because parity.py only allows `\text{}` changes.
3. Applied: "Ontbonden in factoren is ze …".
4. Applied: "evenwijdig (parallel) aan de richting waarin ze erin gingen".
5. Applied: "Alleen als $A - \lambda I$ singulier is, heeft deze vergelijking een oplossing $x$ die niet nul is, …".
6. Applied: "brengt uitsluitsel".
7. Applied: "de rekfactor (stretch factor)".
Also: following the orchestrator's decision (b), "de draaiing" became "de rotatie" throughout (summary, quiz, flashcard, heading, prose, two labels, summary bullet), as in the reviewed Lesson 17; "gedraaid" and "een draai" (the turning itself) stay. translatedFrom refreshed.

parity.py: OK. spotcheck.py: no hits. status: draft.
