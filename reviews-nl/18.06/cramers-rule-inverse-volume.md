Reviewer: Opus. Pair: content/year-2/18.06/cramers-rule-inverse-volume.mdx / content-nl/year-2/18.06/cramers-rule-inverse-volume.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels and their free-standing `\text{}` words ("met kolom … vervangen door", "volume van het blok met als ribben de rijen van", "oppervlakte"), the inverse from cofactors and why it is right, Cramer's rule with the Hogben aside, the volume section with its four checks, areas in the plane, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and earlier pages: "de cofactormatrix (cofactor matrix)", "de eliminatie van Gauss en Jordan (Gauss–Jordan)", "de cofactorformule (cofactor formula)", "de cofactorontwikkeling (cofactor expansion)", "de regel van Cramer (Cramer's rule)", "het parallellepipedum (parallelepiped)", "de eenheidskubus (unit cube)", "de orthogonale matrix (orthogonal matrix)". Pronouns are right ("de regel van Cramer … Ze vraagt", "een matrix … haar determinant", "de driehoek … zodat hij"). Decimals inside `$…$` ($5.5$) are left to the build step. No em dashes.

The translator's terms: "het blok", "de ribben", "de zijvlakken" (box, edges, faces) match the term extract (box "het blok (3D)", edge of a box "de ribbe", face of a cube "het zijvlak"); "rechtshandig (right-handed) of linkshandig" is the usual Dutch for an orientation; "ongeveer eeuwig" in quotation marks renders Strang's joke "approximately forever" well and keeps it a quotation: all accepted.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De determinant is een volume: "Eigenschap 3B, de lineariteit in een rij (voor $2 \times 2$: de oppervlakte voor de rij …)"; Oppervlakten in het vlak: "heeft oppervlakte (area) $\lvert ad - bc \rvert$" | minor | The bracket "(area)" is not at the first use of "oppervlakte" in the body; the first use is in the property 3B paragraph just before. | "(voor $2 \times 2$: de oppervlakte (area) voor de rij $(a + a', b + b')$ …)" and drop the later bracket |
| 2 | Oppervlakten in het vlak, last sentence: "Eigenwaarden komen hierna (pagina 24)." | minor | First and only use of the subject term on the page, without the English bracket. | "Eigenwaarden (eigenvalues) komen hierna (pagina 24)." |
| 3 | Waarom het klopt: "Buiten de diagonaal moet rij 1 van $A$ keer de cofactoren van rij 2 0 geven" | minor | "rij 2 0" reads as one number. | Keep the digit and reorder: "Buiten de diagonaal moet 0 uitkomen als je rij 1 van $A$ vermenigvuldigt met de cofactoren van rij 2" |
| 4 | De regel van Cramer: "$\det B_1$ ontwikkelen naar cofactoren langs de eerste kolom" | minor | Mixes two prepositions; the established Dutch phrase (18.02, term extract) is "ontwikkelen naar de eerste kolom". | "$\det B_1$ naar de eerste kolom ontwikkelen geeft $b_1C_{11} + b_2C_{21} + \cdots$" |
| 5 | De determinant is een volume: "maak het blok (box) af, eigenlijk een **parallellepipedum**" | minor | "properly" means "strictly speaking" here; "eigenlijk" can read as "actually, really". | "maak het blok (box) af, strikt genomen een **parallellepipedum** (parallelepiped)" |

Overall: an accurate translation with no meaning, maths or number errors; the proof of $AC^T = (\det A)I$, Cramer's rule with its verdict and the volume argument all match the English, and the worked example numbers are unchanged. The findings are two bracket placements and three small wording points.

## Resolution (2026-12-04, by the translator)

1. Applied: "(area)" moved to the first use, in the property 3B paragraph, and dropped from "Oppervlakten in het vlak".
2. Applied: "Eigenwaarden (eigenvalues) komen hierna".
3. Applied: "Buiten de diagonaal moet 0 uitkomen als je rij 1 van $A$ vermenigvuldigt met de cofactoren van rij 2 (pagina 7)."
4. Applied: "$\det B_1$ naar de eerste kolom ontwikkelen geeft …".
5. Applied: "strikt genomen een **parallellepipedum** (parallelepiped)".

translatedFrom unchanged (a7c3a73c4219). parity.py: OK. spotcheck.py: no hits. status: draft.
