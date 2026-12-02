Reviewer: Claude Opus 5.5. Pair: content/year-1/18.02/matrices.mdx / content-nl/year-1/18.02/matrices.mdx.

Checked paragraph by paragraph, with the frontmatter (title, summary, four quiz questions, three flashcards, two leadsTo lines), all headings, the ten Formula labels, the cofactor steps, the worked example and the cosmology Callout. Meaning, order and maths match the English; the quiz choices are in the English order and the size question ("afmetingen $2 \times 4$") stays right in the same way; `\text{breedte van } A = \text{hoogte van } B` is translated. Terms follow TERMEN.md: "de eenheidsmatrix (identity matrix)", "de geadjugeerde matrix (adjoint matrix)", "de normaalvector (normal vector)", "het gemengd product (triple product)", "de Lorentztransformatie (Lorentz transformation)", "het uitproduct (cross product)", "de rechterhandregel (right-hand rule)". Pronouns are right: "zijn rekenregels" (het uitproduct), "zijn oppervlakte en zijn vlak" (het parallellogram), "heeft het een zeker volume" (het parallellepipedum), "heeft ze … haar eerste rij" (de eenheidsmatrix), "Ze stuurt … Haar kolommen" (de matrix of the rotation), "waar ze $A$ wegwerkt" and "Ze geeft de oude coördinaten" (de inverse), "voor elk element zijn rij en kolom" (het element).

The translator's questions:
- (2) "de minor", plural "de minoren": right; it is the Dutch linear-algebra plural (as in "hoofdminoren").
- (4) No bracket for matrix and inverse: right, the words are the same. "parallellepipedum (parallelepiped)" is bracketed at its first use in the prose.
- (5) "de cofactormethode (cofactor method)", "stelsels lineaire vergelijkingen (linear systems)" and "lineaire coördinatentransformaties (linear changes of coordinates)" are good Dutch and bracketed at their first use; "coördinatentransformatie" is also TERMEN.md's alternative for change of variables, so it fits the later 18.02 pages. "Transponeren (transpose)" as a step (a verb) is right, with TERMEN.md's noun "de getransponeerde" for the matrix.

Spot-check script: one hit, "bracket 'element (entry)' is not at the first use". Confirmed (finding 1).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Matrices en lineaire coördinatentransformaties, last paragraph: "Elk element van het product is het inproduct van een rij (row)"; Matrices vermenigvuldigen: "**het element (entry) van $AB$ …**" | minor | The bracket "(entry)" stands at the second use of "element"; the first is one section earlier. | "Elk element (entry) van het product is …"; in the bold sentence: "**het element van $AB$ in rij $i$, kolom $j$ …**" |
| 2 | Matrices vermenigvuldigen: "Dezelfde regel vermenigvuldigt elke twee matrices" | minor | "elke twee" calques "any two". | "Met dezelfde regel vermenigvuldig je twee willekeurige matrices" |
| 3 | De eenheidsmatrix en een rotatie: "In afmeting $n \times n$ heeft ze 1 op de diagonaal" | minor | "In afmeting" (singular) is not idiomatic. | "Als $n \times n$-matrix heeft ze 1 op de diagonaal" |
| 4 | Quiz 1, explanation: "maar de rechterhand buigt de andere kant op" | minor | The fingers curl, not the hand (8.01: "buig de vingers van je rechterhand"). | "maar de vingers van de rechterhand buigen de andere kant op" |
| 5 | De inverse matrix, steps 1 and 2: "**Minoren** (minors)", "**Cofactoren** (cofactors)" | minor | The Dutch and English words are the same (de minor, de cofactor), so STIJL §2 asks for no bracket. | "**Minoren:**", "**Cofactoren:**" |

Overall: a faithful translation with no meaning, maths or number errors, and the matrix and linear-algebra terms are well chosen and consistent with TERMEN.md and the other two 18.02 pages. The findings are small: one bracket a section too late, two calques ("elke twee", "in afmeting"), the curling hand again, and two unneeded brackets.

## Resolution (2026-12-02, by the translator)

All five findings applied as suggested:
1. "Elk element (entry) van het product …" at the first use; the bracket was removed from the bold sentence.
2. "Met dezelfde regel vermenigvuldig je twee willekeurige matrices".
3. "Als $n \times n$-matrix heeft ze 1 op de diagonaal".
4. Quiz 1: "maar de vingers van je rechterhand buigen de andere kant op".
5. "**Minoren:**" and "**Cofactoren:**" without English brackets.

parity.py: OK. spotcheck.py: no hits.
