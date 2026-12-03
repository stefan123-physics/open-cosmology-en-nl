Reviewer: Opus. Pair: content/year-3/8.044/identical-particles.mdx / content-nl/year-3/8.044/identical-particles.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the four Formula labels, the sections on one particle, many distinguishable particles, identical particles (with the composite-particle paragraph), building symmetric and antisymmetric states, occupation numbers, the canonical attempt and zero temperature, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The English aside "(only the radiation modes of Lecture 15 were quantum)" became a clause after a semicolon, so the bracket "stralingsmodes (radiation modes)" is not nested; the English "(the Pauli principle)" in the summary became "; dat is het uitsluitingsprincipe van Pauli (Pauli principle)", again avoiding a nested bracket. No stacked brackets. Pronouns are right: "de golffunctie ... ze verandert van teken", "Ze is een determinant", "een atoomkern of atoom ... zijn inwendige toestanden", "de toestandssom ... zou ze uiteenvallen". Numbers in prose (3 protonen, 4 neutronen, 10 bestanddelen, 7/8) match the English; there are no decimals in prose.

Terms asked about:
- "de verwisselingsoperator (exchange operator)": accepted. It is the usual Dutch name for $P_{ij}$ ("permutatieoperator" also occurs); "uitwisselingsoperator" would suggest the exchange interaction (TERMEN has "uitwisselingsontaarding" for exchange degeneracy, a different idea). The page uses "verwisseling" and "verwisselingssymmetrie" consistently.
- "de eendeeltjestoestand (single-particle state)": accepted; the standard Dutch compound, used consistently (also "eendeeltjeshamiltoniaan", "tweedeeltjestoestanden", "veeldeeltjestoestand").
- "niet-wisselwerkend (non-interacting)": accepted; standard. The reviewed 8.044 pages canonical-examples and polyatomic-gases write "zonder wisselwerking", which is equally right; the two forms can coexist.
- "Bij temperatuur nul": understandable but not idiomatic Dutch; see #2.
- "de determinant van het Slatertype": stilted; see #3.
- "halftallige spin" (half-integer spin) matches 8.286 neutrinos-and-particle-counting; "het uitsluitingsprincipe van Pauli", "het bezettingsgetal", "de toestandssom", "de Fermi-energie", "de grondtoestand", "het impulsmoment", "ontaard" all follow the term extract.

Spot-check script: one hit (its line 40, in "Symmetrische en antisymmetrische toestanden maken") "de determinant waarvan de rijen de deeltjes zijn en de kolommen ...": "waarvan" is correct here, no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het kanonieke ensemble proberen, Formula "Kanonieke som over bezettingsgetallen": `E(\text{state})` | minor | `\text{state}` here is a stand-alone word (the argument of $E$), not a subscript, so it is translated (STIJL §3); the reviewed canonical-examples page writes `p(\text{toestand})` next to `E_{\text{state}}`. `\sum_{\text{states}}` is a subscript and correctly stays English. | `E(\text{toestand})` |
| 2 | Het kanonieke ensemble proberen: "**Bij temperatuur nul** (dia 19) is het systeem ..." | minor | "Bij temperatuur nul" is a calque of "At zero temperature"; Dutch says "bij het absolute nulpunt" (as all other Dutch pages do) or "bij $T = 0$" (as this page's own summary does). | "**Bij het absolute nulpunt** (dia 19) is het systeem in de toestand met de laagste totale energie." |
| 3 | Quiz 3, explanation: "De determinant van het Slatertype heeft één kolom per eendeeltjestoestand" | minor | "van het Slatertype" is a stiff rendering of "Slater-type"; the Dutch name is "de Slaterdeterminant" (decision 1: one word with the name's capital). The "-type" in English only signals that it is a Slater determinant (with the $1/\sqrt{N!}$ in front); nothing is lost. | "De Slaterdeterminant heeft één kolom per eendeeltjestoestand; een herhaalde toestand herhaalt een kolom." |
| 4 | Uitgewerkt voorbeeld, step (c): "$E = 5\epsilon_1$, bijna vier keer zo weinig" | minor | "zo weinig" is used for amounts one counts or has, not for an energy value; reads oddly. | "$E = 5\epsilon_1$, bijna vier keer zo laag." |
| 5 | Het kanonieke ensemble proberen: "dus de som **kan niet** toestand voor toestand **worden uitgevoerd**" | minor | The bold is split over two pieces with the adverbial in between, which reads choppily (the English bolds one phrase). | "dus kun je de som **niet** toestand voor toestand **uitvoeren**" or "dus de som **kan niet worden uitgevoerd** toestand voor toestand" |

Note on the English page (not a finding on the Dutch): the flashcard front "Ground state of N non-interacting particles" has $N$ as plain text; the Dutch mirrors it. No plain-text maths in the English title, Formula labels or WorkedExample/Step titles.

Overall: an accurate, readable translation with no meaning, physics or number errors; the composite-particle counting, the determinant argument and the worked example all say exactly what the English says. The terms asked about are good except "Bij temperatuur nul" and "de determinant van het Slatertype", which should become "Bij het absolute nulpunt" and "de Slaterdeterminant"; the one formula word `E(\text{state})` should be translated as on canonical-examples.

## Resolution (2026-12-03, by the translator)

1. Applied: `E(\text{state})` is now `E(\text{toestand})`; `\sum_{\text{states}}` (subscript) stays English.
2. Applied (orchestrator decision): "**Bij het absolute nulpunt** (dia 19) is het systeem ...".
3. Applied (orchestrator decision): quiz 3 explanation now "De Slaterdeterminant heeft één kolom per eendeeltjestoestand; ...".
4. Applied: "bijna vier keer zo laag".
5. Applied: "dus kun je de som **niet** toestand voor toestand **uitvoeren**".

Flashcard front with plain N kept as it is (orchestrator decision; the English is to be fixed separately).

parity.py: OK. spotcheck.py: one hit (line 40, "de determinant waarvan ... zijn"), the verb "zijn", no change. status: draft.
