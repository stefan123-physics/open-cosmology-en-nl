Reviewer: Opus. Pair: content/year-3/8.05/hydrogen-hidden-symmetry.mdx / content-nl/year-3/8.05/hydrogen-hidden-symmetry.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the empty leadsTo), every heading, the eleven Formula labels and the `\text{}` words (`\text{ toestanden op niveau }`, `\text{voor }`, correctly translated), the two starting facts, the quantum Runge–Lenz vector and its square, R · L = 0 and R as a vector under rotations, the Jacobi and parity argument with the Schwinger paragraph, the algebra on one level, the two hidden angular momenta, the spectrum and the multiplets, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way ("het linkerlid verandert niet", "eenduidig" for single-valued). The physics wording is right: "gelijk is aan min het product in de omgekeerde volgorde", "die overgaat in de klassieke als $\vec L$ en $\vec p$ commuteren", "om een subtielere reden dan symmetrie in $k$ en $i$", "de factor 2 hoort daar wel", "verandert $\vec R$ van teken", "Oplossen naar $\nu$", "het hoofdquantumgetal (principal quantum number)", "de multipletten van het baanimpulsmoment", "een baan langs een rechte lijn". Every ", die …" / "en die …" clause has the right subject: "die samen met $\vec L$ twee verborgen impulsmomenten vormt" (the vector forms them), "en die volgens Zwiebach de truc bedacht" (Schwinger invented the trick, not reversed), "$H$, die met $\vec L$ en $\vec R$ commuteert", "die noch in het college noch in de aantekeningen wordt getoond". "Elk niveau bevat" for "carries" follows the rule. parity.py: OK. spotcheck.py reports two labels with plain maths ("R in het kwadraat", "R × R"); both copy the English labels "R squared" and "R × R" (note below), so they are not findings on the Dutch.

Terms asked about:
- "halftallig (half-integer)": accepted. It is the usual Dutch word ("halftallige spin") and the Dutch pages already use it about a dozen times.
- "wat mogelijk is, is verplicht": accepted. It renders "whatever is possible is compulsory" faithfully and echoes the Dutch form of Gell-Mann's dictum ("alles wat niet verboden is, is verplicht"); "alles wat mogelijk is, is verplicht" would be equally good.
- "gekoppelde" / "ongekoppelde basis" without a bracket: accepted. Their only use is inside the bracketed slip note, where a bracket may not go, and the note is about the lecturer's slip, not where the terms are taught (Lesson 25 brackets both). Turning the note into its own sentence just to carry two brackets would add weight to a side remark.
- "de Runge-Lenzvector (Runge–Lenz vector)", "ontaarding (degeneracy)", "vector onder rotaties (vector under rotations)", "de identiteit van Jacobi (Jacobi identity)", "het uitproduct (cross product)", "de lange as (major axis)", "anti-hermitisch", "Gausseenheden", "het rechterlid": as in TERMEN and the reviewed 8.05 pages.
- Recast citations: inside the slip asides, "…, transcript, pagina 1.)" and "…, transcript, pagina 14.)" leave the citation dangling after a comma (finding 3).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | R × R door een redenering, second bullet: "… maal behouden scalars …"; next paragraph: "… legt daarna de scalar vast" | minor | The Dutch noun is "de scalair" (plural "scalairen"); "scalar(s)" is the English word. | "… maal behouden scalairen …"; "… legt daarna de scalair vast" |
| 2 | R en L samen: "Een vector onder rotaties $\vec V$, met $[L_i, V_j] = \dots$, voldoet, …" | minor | The symbol after the multi-word name reads awkwardly; it is unclear at first what $\vec V$ attaches to. | "Een vector $\vec V$ onder rotaties, dus met $[L_i, V_j] = \dots$, voldoet, …" |
| 3 | Wat er te verklaren valt: "…; ze vormen de ongekoppelde basis, transcript, pagina 1.)"; Twee verborgen impulsmomenten: "…; hij staat er bij beide, transcript, pagina 14.)"; Het spectrum: "… "wat mogelijk is, is verplicht", aantekeningen, pagina 15.)" | minor | The bare citation after a comma reads as part of the sentence. | "…; zie transcript, pagina 1.)", "…; zie transcript, pagina 14.)", "…; zie aantekeningen, pagina 15.)" |
| 4 | Twee verborgen impulsmomenten: "En die grootte ligt vast door de energie" | minor | "ligt vast door" is unidiomatic. | "En die grootte wordt vastgelegd door de energie" |
| 5 | Uitgewerkt voorbeeld, Opgave (a): "controleer $\vec J_1^2 = \dots$ met $\hbar^2j(j+1)$" | minor | "controleer … met" for "check … against" is a calque. | "vergelijk $\vec J_1^2 = \dots$ met $\hbar^2j(j+1)$" |

Note for the English page (plain-text maths): the Formula labels "R squared" and "R × R", and the headings "R and L together" and "R × R by an argument, not a calculation", have maths outside `$…$`; the Dutch copies them.

Overall: a careful, accurate translation with no meaning, physics, maths or number errors; the Runge–Lenz algebra, the parity argument, the two hidden angular momenta and the counting of multiplets read correctly, and no relative clause reverses subject and object. The findings are small: the English "scalar(s)" for "scalair(en)", one awkward word order, three dangling citations in asides, and two calques.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "maal behouden scalairen", "legt daarna de scalair vast". |
| 2 | Applied: "Een vector $\vec V$ onder rotaties, dus met …". |
| 3 | Applied: "…; zie transcript, pagina 14.)" and "…; zie aantekeningen, pagina 15.)". For the first one the orchestrator asked to make the slip note its own sentence so the terms carry their brackets: it now reads "Het transcript noemt de producttoestanden op dat punt de gekoppelde basis (coupled basis); ze vormen de ongekoppelde basis (uncoupled basis), zie transcript, pagina 1." (no outer brackets). |
| 4 | Applied: "En die grootte wordt vastgelegd door de energie". |
| 5 | Applied: "vergelijk $\vec J_1^2 = \dots$ met $\hbar^2j(j+1)$". |

parity.py: OK. spotcheck.py: two hits, the labels "R in het kwadraat" and "R × R", copied from the English labels "R squared" and "R × R" (plain-text maths on the English page); not changed. status: draft.
