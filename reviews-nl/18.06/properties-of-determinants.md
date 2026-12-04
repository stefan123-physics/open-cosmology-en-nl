Reviewer: Opus. Pair: content/year-2/18.06/properties-of-determinants.mdx / content-nl/year-2/18.06/properties-of-determinants.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels (the free-standing words in Property 2 translated: "verwissel twee rijen", "wisselt van teken"), properties 1 to 10, the hidden fact, the worked example (problem and two steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Quiz question 3, rephrased as "Als je 5 keer rij 1 van rij 3 aftrekt, verandert de determinant…" with the choices "met een factor 5", "met een factor $-5$", "niet", "van teken", is accepted: it asks the same thing and "niet" is the natural Dutch for "nothing". Terms follow the term extract and the earlier 18.06 pages: "vierkante matrices (square matrices)", "eigenwaarden (eigenvalues)", "de eliminatie (elimination)", "inverteerbaar (invertible)", "de permutatiematrix (permutation matrix)", "de rijverwisselingen (row exchanges)", "de rang (rank)", "de bovendriehoeksmatrix (upper triangular matrix)", "driehoeksmatrices (triangular matrices)", "de diagonaal (diagonal)", "de pivotelementen (pivots)", "singulier (singular)", "de productregel (product rule)", "de diagonaalmatrix (diagonal matrix)", "de getransponeerde (transpose)", "de permutatie (permutation)". New: "goed gedefinieerd (well defined)" (good, the standard Dutch term). Pronouns are right ("een $4 \times 4$-matrix ... haar determinant", "een permutatiematrix ... haar determinant", "eliminatie verandert hem niet" for the determinant). No em dashes.

Spot-check script: no hits. parity.py: one difference, the label "Property 5 for $2 \times 2$" (finding 1, the English change).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Gevolgen, Formula label "Eigenschap 5 voor 2 × 2" | minor | The English label now has the maths in dollars ("Property 5 for $2 \times 2$"); the Dutch still has the plain form. Mirror it (not a translation error). See the note below: the English label itself is broken. | "Eigenschap 5 voor $2 \times 2$" |
| 2 | Introduction: "Ze bouwt voort op de eliminatie (elimination) van A = LU" | minor | "Ze" can only refer back to "de tweede helft van de cursus"; the English "It" is this lecture. The clause reads as if the whole second half continues LU. | "Dit college bouwt voort op de eliminatie (elimination) van …" |
| 3 | Gevolgen, 8: "een inverteerbare matrix heeft een volledige set pivotelementen" | minor | "set" is an anglicism here. | "een inverteerbare matrix heeft een volledig stel pivotelementen die niet nul zijn" |
| 4 | Producten, after property 9: "net als bij het verdubbelen van de zijden van een blok" | minor | The term extract (18.02 spherical-coordinates) gives the edge of a box as "de ribbe, never de zijde", and the cramers-rule-inverse-volume page uses "ribben" for the same box. | "net als bij het verdubbelen van de ribben van een blok, dat zijn volume in drie dimensies met 8 vermenigvuldigt" |

Overall: an accurate, natural translation with no meaning, maths or number errors; the properties, their proofs and Strang's aside about rule 3A/3B are all rendered faithfully. The findings are small: the label to mirror, an unclear "Ze", an anglicism and one term that should match the box of Lecture 20.

Note on the English page (for the orchestrator): the new English label on line 66 contains a literal TAB character instead of `\t`: it reads `label="Property 5 for $2 <TAB>imes 2$"` (the `\t` of `\times` was turned into a tab by the edit). KaTeX will render it wrongly. It should be `label="Property 5 for $2 \times 2$"`; mirror the fixed form in the Dutch.

## Resolution (2026-12-04, by the translator)

1. Applied: the label now reads "Eigenschap 5 voor $2 \times 2$", with a real `\times` (the English TAB is not copied).
2. Applied: "Dit college bouwt voort op de eliminatie (elimination) van …".
3. Applied: "een volledig stel pivotelementen".
4. Applied: "het verdubbelen van de ribben van een blok".

translatedFrom refreshed (8de9b4692b0a). parity.py: OK. spotcheck.py: no hits. status: draft.
