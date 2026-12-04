Reviewer: Opus. Pair: content/year-3/8.05/ground-state-bounds-spectral-theorem.mdx / content-nl/year-3/8.05/ground-state-bounds-spectral-theorem.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the thirteen Formula labels and the `\text{}` words of the formulas, the speed-of-change remark, the $\alpha x^4$ lower bound, diagonalisation and the change of basis, the spectral theorem with the lemma and both directions of the proof, simultaneous diagonalisation (both cases), the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics and maths wording is right: "een strenge ondergrens", "De grens is niet scherp", "elke stap is een exacte ongelijkheid", "dan en slechts dan als", "lengte nul heeft", "het probleem wordt één dimensie kleiner", "Alleen als een van beide niet ontaard is", "verre van uniek". The stand-alone words in formulas are translated (`\text{ heeft een orthonormale basis van eigenvectoren van }`, `\text{dan en slechts dan als}`, `\text{ normaal is}`, `\text{ en }`, `\text{ zijn gelijktijdig te diagonaliseren}`, `\text{voor }`, `\text{ in }`); `E_{\text{gs}}` and `f_{\text{min}}` are subscript labels and stay. The English bracket "(there ... gives only ⟨x⁶⟩ ≥ 0)" became its own sentence, and "(transcript pp. 1–25; ...)" became ", zie transcript, ...", so nothing is stacked. parity.py: OK.

spotcheck.py hits:
- Line 99 "de kolommen van $A$ zijn de eigenvectoren": false alarm ("de matrix" is not the antecedent).
- Line 98 label "De eigenruimten van S zijn invariant onder T": plain maths copied from the English label (see the note below), not a Dutch finding.

Terms asked about:
- "de vierdemachtspotentiaal (quartic potential)" and "de vierdemachtsterm": accepted. Correct and transparent; "de quartische potentiaal" or "de $x^4$-potentiaal" are also heard, but "vierdemachts-" is the clearer Dutch.
- "de ondergrens (lower bound) / de bovengrens (upper bound)": accepted, standard and already used on earlier Dutch pages (18.01, 18.03, 8.286).
- "diagonaliseerbaar (diagonalisable)", "unitair diagonaliseerbaar (unitarily diagonalisable)": accepted.
- "gelijktijdige diagonalisatie (simultaneous diagonalisation)", "gelijktijdig diagonaliseerbaar": accepted ("simultane diagonalisatie" is an alternative some textbooks use; one choice is enough).
- "de normale operator", "normaal (normal)": accepted, as in TERMEN (`normal`).
- "de verhogingsoperator (raising operator)": accepted. The English says "raising operator" here, not "creation operator", so a separate term is right; TERMEN should note that for the oscillator it is the same $a^\dagger$ as "de creatieoperator".
- "ligt precies aan de grens van de onbepaaldheidsrelatie" for "saturates the uncertainty principle": accepted; it says exactly that $\Delta x\,\Delta p = \hbar/2$. Alternatives if a shorter phrase is needed elsewhere: "waarvoor in de onbepaaldheidsrelatie het gelijkteken geldt" or "een toestand met minimale onbepaaldheid". Avoid the calque "verzadigt".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Gelijktijdige diagonalisatie, Geval 2: "Het sleutelfeit is dat $T$ elke $U_k$ op zichzelf afbeeldt"; flashcard 3: "$T$ beeldt elke eigenruimte van $S$ op zichzelf af" | minor | English "maps ... into itself". In Dutch mathematics "afbeelden op" suggests onto (surjective), which is stronger than what is proved ($T$ restricted to $U_k$ may be singular). "in zichzelf" is the precise phrase for an invariant subspace. (Lecture 5's page uses "op zichzelf" for a map from V to itself, where the loose reading does no harm; here the point is invariance.) | "dat $T$ elke $U_k$ in zichzelf afbeeldt"; flashcard: "$T$ beeldt elke eigenruimte van $S$ in zichzelf af" |
| 2 | Een strenge ondergrens ..., paragraph "We kennen $\Delta x$ ...": "de energie ligt boven het rechterlid, op die plaats berekend" | minor | On this page "de plaats" is the term for position, so "op die plaats" can be read as "at that position"; the English means "evaluated at that (unknown) value of Δx". "wat het ook is" also has no clear antecedent. | "Maar welke waarde die ook heeft, de energie ligt boven het rechterlid bij die waarde, dus ..." |
| 3 | Hoe snel kan een toestand veranderen?: "Voor een energie-eigentoestand verschijnt alleen een fase en blijft hij 1" | minor | "hij" can be read as the eigenstate (just named) instead of the overlap. | "... verschijnt alleen een fase en blijft de overlap 1" |
| 4 | Same section of the bound, paragraph "Het numerieke antwoord ...": "anders dan de gebruikelijke losse schattingen met de onbepaaldheidsrelatie" | minor | "losse schattingen" does not carry "hand-waving"; it reads as "separate estimates". | "anders dan de gebruikelijke ruwe schattingen met de onbepaaldheidsrelatie" |
| 5 | Gelijktijdige diagonalisatie, first sentence: "en iets fysisch moet ze uit elkaar houden" | minor | After "iets" an adjective takes -s ("iets fysieks"), and "iets fysieks" means something bodily; the English means a physical quantity. | "en een fysische grootheid moet ze uit elkaar houden" |
| 6 | Geval 2: "Laat nu de eigenwaarde $\lambda_k$ van $S$ een $d_k$-dimensionale eigenruimte $U_k$ hebben" | minor | "Laat ... hebben" for "let ... have" is a calque (found on Lecture 7's page as well). | "Stel nu dat de eigenwaarde $\lambda_k$ van $S$ een $d_k$-dimensionale eigenruimte $U_k$ heeft" |
| 7 | Geval 2: "elke unitaire operator $V_k$ die binnen een $U_k$ werkt" | minor | English "acting inside each $U_k$"; "binnen een $U_k$" reads as inside a single one. | "elke unitaire operator $V_k$ die binnen elke $U_k$ werkt" |

Note for the English page (plain-text maths): the WorkedExample title "An x⁸ bound and a normal matrix", the step title "(a) Bound the x⁸ term" and the Formula label "The eigenspaces of S are invariant under T" have maths outside `$…$`; the Dutch copies them.

Overall: an accurate, readable translation with no meaning, physics, maths or number errors; the uncertainty bound, the diagonalisability criterion, the spectral theorem and the simultaneous-diagonalisation argument are all stated correctly, and the new terms are good choices. The findings are small: "op zichzelf" where invariance ("in zichzelf") is meant, "op die plaats" clashing with the page's own word for position, two unclear pronouns or phrases, and the "Laat ..." calque.

## Resolution (2026-12-04, by the translator)

1. Applied: "dat $T$ elke $U_k$ in zichzelf afbeeldt"; flashcard 3: "$T$ beeldt elke eigenruimte van $S$ in zichzelf af".
2. Applied: "Maar welke waarde die ook heeft, de energie ligt boven het rechterlid bij die waarde, dus ...".
3. Applied: "... verschijnt alleen een fase (phase) en blijft de overlap 1".
4. Applied: "de gebruikelijke ruwe schattingen met de onbepaaldheidsrelatie".
5. Applied: "en een fysische grootheid moet ze uit elkaar houden".
6. Applied: "Stel nu dat de eigenwaarde $\lambda_k$ van $S$ een $d_k$-dimensionale eigenruimte $U_k$ heeft".
7. Applied: "die binnen elke $U_k$ werkt".

spotcheck hits on lines 98 and 99 left: line 99 is a false alarm, line 98 is plain maths copied from the English label.

parity.py: OK. spotcheck.py: only the two hits above (no real ones). status: draft.
