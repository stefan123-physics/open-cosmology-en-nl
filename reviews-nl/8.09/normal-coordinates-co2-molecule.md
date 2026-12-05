Reviewer: Opus. Pair: content/year-4/8.09/normal-coordinates-co2-molecule.mdx / content-nl/year-4/8.09/normal-coordinates-co2-molecule.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading and Formula label, the mode matrix and the footnote on choosing it real, simultaneous diagonalisation, normal coordinates and their equations of motion, the CO₂ model (three guessed modes, body axes, potential, bond lengths and angles with the note on the notes' slip, kinetic energy), the two matrices and the bending mode, the two stretching modes, the Plot (axis labels, curve and point labels, caption), the worked example (problem and four steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way (quiz 2: the carbon stays at rest in the mode with the oxygens moving against each other, choice 2, as in English). The summary's maths notation was not compared (the English summary may be changing to `$...$`). Pronouns are right ("de normaalcoördinaat ... haar", "de buigstijfheid ... haar", "de kinetische energie ... ze", "de keuze ... haar", "paragraaf 3.1 ... haar titel", "de verhouding ... ze", "het element ... dat"). Numbers in prose and the caption use the decimal comma ("1,915", "2,67"); maths untouched. English-term brackets checked from the top: the summary carries the first brackets for mode vectors, kinetic and potential matrix, Lagrangian, bending stiffness, centre of mass, stretching frequencies; the body brackets the rest at their first use (normal modes, small oscillations, mode matrix in its Formula label, overall phase, normalisation, transpose, quadratic form, normal coordinates, cross terms, Euler-Lagrange equations, rigid body, body axes, mass ratio, bond lengths/angles, displacements, mass numbers, reflection symmetry). No `\text{}` English words (`\text{en}` translated). spotcheck.py prints no hits.

New terms chosen by the translator, judged:
- **de modevector, de modematrix**: accepted. Natural Dutch compounds for "mode vector" / "mode matrix"; the page uses "eigentrilling" for "normal mode" (term list row 136 and the 8.06 row) and "mode-" only in these two compounds, which matches how Dutch texts write them. Add both to the term list.
- **de kinetische matrix, de potentiaalmatrix**: accepted, literal and clear. Note that Chapter 1 has "velocity matrix (T_jk) = de snelheidsmatrix"; that is a different English term, so no conflict, but a later 8.09 page that says "kinetic matrix" should use "de kinetische matrix".
- **de symmetrische / antisymmetrische strektrilling**: accepted; consistent with the 8.06 Problem Set 5 row ("de asymmetrische / symmetrische strektrilling", never "strekvibratie"). The English says "antisymmetric", so "antisymmetrische" is the faithful choice here.
- **de buigtrilling**: accepted; the standard Dutch name for the bending vibration of a molecule.
- **de buigstijfheid**: accepted. In engineering "buigstijfheid" usually means EI of a beam, but for an angular spring constant of a bond it is the natural word and the context makes it clear.
- **de eigenfrequentie (normal mode frequency)**: accepted. Standard Dutch for the frequency of a normal mode; it is also the term list's word for "natural frequency" (driven-rlc-circuits), which is consistent, since for an undamped system they coincide. See finding 3 for the phrasing around it.
- **de uitwijking (displacement η)**: accepted; consistent with 8.03 and 8.08 pages ("de uitwijking (displacement)") and the 8.03 row "displacement of an oscillator".
- **de spiegelsymmetrie**: accepted.
- **de vierdemachtsterm**: accepted; matches the ginzburg-landau row ("de vierdemachtsterm") and the 8.05/8.06 rule "never kwartisch". See finding 7 for the sentence it sits in.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Potentiële en kinetische energie", bracketed note, last sentence "De matrix van de aantekeningen ... dus hun resultaten hieronder blijven gelijk." | minor | "blijven gelijk" for "are unaffected" can be read as "stay equal (to each other)". | "... dus hun resultaten hieronder veranderen daardoor niet." |
| 2 | Samenvatting, last bullet "De uitdrukkingen van de aantekeningen ... een vergissing in de noemers; ... dus de frequenties blijven gelijk." | minor | Same ambiguity: "de frequenties blijven gelijk" reads as "the frequencies stay equal to each other", which is false (ω₂ ≠ ω₁). Also, for a slip in written notes the term list uses "een verschrijving" (8.962 row "slip (on a slide)"). | "De uitdrukkingen van de aantekeningen voor de twee bindingshoeken hebben een verschrijving in de noemers; de potentiaalmatrix van de aantekeningen gebruikt de juiste waarden, dus de frequenties veranderen daardoor niet." |
| 3 | "Normaalcoördinaten", "Elke normaalcoördinaat trilt op zichzelf, met haar eigen eigenfrequentie" | minor | "trilt op zichzelf" is a calque of "on its own"; "eigen eigenfrequentie" repeats "eigen". The same calque is in flashcard 1 ("trilt op zichzelf met $\omega_\alpha$"). | "Elke normaalcoördinaat trilt onafhankelijk van de andere, met haar eigen frequentie, de eigenfrequentie (normal mode frequency)." Flashcard 1: "... en elke $\xi_\alpha$ trilt afzonderlijk met $\omega_\alpha$." |
| 4 | "De modematrix", "... de getransponeerde (transpose) $A^T$, niet de inverse (inverse)." | minor | Bracket with the same word in both languages (STIJL.md §2: no bracket when Dutch and English are the same). | "... niet de inverse." |
| 5 | Uitgewerkt voorbeeld, Stap "Massaverhouding en frequenties", "in dit model trilt de antisymmetrische strektrilling bijna twee keer zo snel als de symmetrische" | minor | "de strektrilling trilt" is tautological. | "in dit model is de frequentie van de antisymmetrische strektrilling bijna twee keer zo hoog als die van de symmetrische." (or "... is de antisymmetrische strektrilling bijna twee keer zo snel als de symmetrische.") Also "(... echte moleculen hebben andere effecten ...)" reads more naturally as "bij echte moleculen spelen nog andere effecten". |
| 6 | "De twee strektrillingen", "Dat is de antisymmetrische strektrilling, en die is sneller, met een factor $\sqrt{1 + 2\rho}$." | minor | "sneller, met een factor" is slightly stiff Dutch. | "... en die is een factor $\sqrt{1 + 2\rho}$ sneller." |
| 7 | leadsTo, "Paragraaf 5.2 neemt de volgende, vierdemachtsterm van de potentiaal van een slinger mee" | minor | "de volgende, vierdemachtsterm" is awkward (comma between article+adjective and the noun). | "Paragraaf 5.2 neemt de volgende term mee, de vierdemachtsterm van de potentiaal van een slinger, behandelt die als een storing en vindt dat de frequentie daalt als de amplitude groeit." |
| 8 | "De twee matrices", "... dus de transversale coördinaat heeft geen verbinding met de andere twee." | minor | "heeft geen verbinding met" for "does not talk to" is understandable but vague; the physics term is coupling. | "... dus de transversale coördinaat is niet gekoppeld aan de andere twee." |

Overall: a faithful, accurate translation with correct physics, signs and mode assignments; the new terms are well chosen and consistent with the 8.03, 8.06 and earlier 8.09 pages. The only finding with some risk of misreading is the summary's "de frequenties blijven gelijk" (finding 2); the rest is style.

Note on the English page: no maths as plain text found in its title, Formula labels, Step/WorkedExample titles or caption (the caption's maths is in `$...$`; the summary was not judged, as instructed).

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "... dus hun resultaten hieronder veranderen daardoor niet." |
| 2 | Applied: "... hebben een verschrijving in de noemers; ... dus de frequenties veranderen daardoor niet." |
| 3 | Applied: "Elke normaalcoördinaat trilt onafhankelijk van de andere, met haar eigen frequentie, de eigenfrequentie (normal mode frequency)."; flashcard 1: "... en elke $\xi_\alpha$ trilt afzonderlijk met $\omega_\alpha$." |
| 4 | Applied: "... niet de inverse." (bracket removed). |
| 5 | Applied: "in dit model is de frequentie van de antisymmetrische strektrilling bijna twee keer zo hoog als die van de symmetrische"; "bij echte moleculen spelen nog andere effecten". |
| 6 | Applied: "... en die is een factor $\sqrt{1 + 2\rho}$ sneller." |
| 7 | Applied: "Paragraaf 5.2 neemt de volgende term mee, de vierdemachtsterm van de potentiaal van een slinger, behandelt die als een storing en vindt dat ..." |
| 8 | Applied: "... dus de transversale coördinaat is niet gekoppeld aan de andere twee." |

The English summary has no $…$ maths (unchanged), so the Dutch summary keeps its plain Unicode maths; translatedFrom "05759df7a2b1" is still current.

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.
