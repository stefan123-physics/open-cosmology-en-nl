Reviewer: Opus. Pair: content/year-3/8.05/angular-momentum-algebra.mdx / content-nl/year-3/8.05/angular-momentum-algebra.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the fourteen Formula labels, vectors under rotations, L² and central potentials, the ladder operators, the states |j, m⟩, why 2j is an integer, the hidden angular momentum of the 2D oscillator, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "met $V(r)$ omdat dat een functie is van $\vec r^{\,2}$", "dus er kan er maar één ...", "Tenzij de reeks precies uitkomt op $m = j$", "J+ zal de eigenwaarde van $J_z$ verhogen en $J_-$ zal haar verlagen" (de eigenwaarde, feminine: right), "de studenten, die ze moesten vinden" (plural verb makes "die" the students and "ze" the constant: right). The English nested bracket "(the spin up and down states)" became "namelijk spin omhoog (spin up) en spin omlaag (spin down)", so nothing is stacked. Every "en die …" and ", die …" clause was checked; none reverses subject and object. parity.py: OK. spotcheck.py flags the three labels "L in het kwadraat", "p in het kwadraat" and "L in het kwadraat als hoekoperator": these copy the English labels ("L squared", ...), see the note below; not a finding on the Dutch.

Points asked about:
- "Een drietal operatoren" (operator triplet): accepted. It matches the reviewed Lesson 5 page ("Drietallen van operatoren (triplets of operators)") and the spin page ("Het drietal $\hat{\vec S}$"). Informal "een drietal" can mean "about three", but with the symbol $\vec u$ right after it cannot be misread. No bracket is needed here: it is not the spin "triplet" of the main list, and Lesson 5 already gave the English.
- Brackets in Formula labels, "Verhogings- en verlagingsoperatoren (raising and lowering operators)" and "$J_z$ met de ladderoperatoren (ladder operators)": accepted. The English prose before both formulas has no place for the term ("Define (transcript p. 11)"), "Ladderoperatoren" first occurs in a heading, and the 2026-12-04 rule puts the bracket in the first label after the heading. Earlier reviewed pages do the same ("Dimensiestelling (rank–nullity)", "Scalair product (dot product) en uitproduct (cross product)"). The hyphen in "Verhogings- en" is correct.
- "Dat is behoud van impulsmoment" without a bracket: accepted. "impulsmoment" is bracketed in the summary, "behoud" is an ordinary word, and the reviewed EPR page writes "het behoud van impulsmoment" without a bracket too. "Dat is het behoud van impulsmoment" would read a little smoother (optional).
- "J gelijk aan n" for the lecture quote: accepted. The lecture is spoken English; a translated quote in quotation marks is how the page treats other spoken words. "J is n" would be closer to speech, but the meaning is the same and the bracket around it makes clear it is the lecture's wording.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | L² en centrale potentialen: "Voor operatoren verschilt $(\vec a\times\vec b)^2$ van de klassieke $\vec a^{\,2}\vec b^{\,2} - \dots$" | minor | "de klassieke" has no noun; the reader expects one after the adjective. | "... van de klassieke uitdrukking $\vec a^{\,2}\vec b^{\,2} - (\vec a\cdot\vec b)^2$ ..." |
| 2 | Same section: "en de radiale termen vallen samen tot een compacte vorm" | minor | "samenvallen" means "coincide"; "collapse into" is "gaan op in" or "laten zich samenvatten tot". | "en de radiale termen laten zich samenvatten tot een compacte vorm" |
| 3 | Same section: "dus er kan er maar één worden aangehouden, volgens afspraak $L_z$" | minor | "aanhouden" (keep on, detain) is odd for keeping an operator in a commuting set. | "dus maar één van hen kan erbij, volgens afspraak $L_z$" |
| 4 | De toestanden \|j, m⟩: "Het kwadraat van de norm van de linkerkant is ..." | minor | Settled term (2026-12-04): the sides of an equation are "het linkerlid / het rechterlid". | "Het kwadraat van de norm van het linkerlid is ..." |
| 5 | Heading "Waarom j in halven komt" | minor | Calque of "comes in halves"; not natural Dutch. | "Waarom j een veelvoud van een half is" |
| 6 | Een verborgen impulsmoment: "die ze moesten vinden door de algebra te eisen" | minor | "de algebra eisen" is a calque of "demanding the algebra". | "die ze moesten vinden door te eisen dat de algebra geldt" |
| 7 | Same paragraph: "niveau $n$ zelf draagt $j = n/2$" | minor | "dragen" for "carry" is a calque. | "niveau $n$ zelf heeft $j = n/2$" |

Note for the English page (plain-text maths): the labels "L squared", "p squared" and "L squared as an angular operator", the headings "L² and central potentials", "The states |j, m⟩" and "Why j comes in halves", the flashcard front "L² and the Laplacian" and the worked-example title "A spin-3/2 ladder ..." have maths outside `$…$`; the Dutch copies them as the rules ask.

Overall: an accurate, careful translation with no meaning, physics, maths or number errors; the vector-operator theorem, the ladder algebra, the norm argument for $2j \in \mathbb{Z}$ and the Schwinger construction all read correctly, and the terms agree with TERMEN and the reviewed 8.05 pages. The findings are small calques ("in halven komt", "de algebra eisen", "draagt", "vallen samen tot") and one settled term ("het linkerlid").

## Resolution (2026-12-04, by the translator)

1. Applied: "van de klassieke uitdrukking $\vec a^{\,2}\vec b^{\,2} - \dots$".
2. Applied: "de radiale termen laten zich samenvatten tot een compacte vorm".
3. Applied: "dus maar één van hen kan erbij, volgens afspraak $L_z$".
4. Applied: "Het kwadraat van de norm van het linkerlid is ...".
5. Applied: heading "Waarom j een veelvoud van een half is".
6. Applied: "die ze moesten vinden door te eisen dat de algebra geldt".
7. Applied: "niveau $n$ zelf heeft $j = n/2$".

The optional "Dat is het behoud van impulsmoment" was not applied (left as reviewed). Nothing else changed.

parity.py: OK. spotcheck.py: 3 hits, the labels "L in het kwadraat", "p in het kwadraat" and "L in het kwadraat als hoekoperator", which copy plain-text maths in the English labels (not changed). status: draft.
