Reviewer: Opus. Pair: content/year-3/8.05/hyperfine-21cm-adding-angular-momenta.mdx / content-nl/year-3/8.05/hyperfine-21cm-adding-angular-momenta.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, the nine Formula labels and the `\text{}` words of the formulas (only unit symbols, nothing to translate), the recap of the fine structure, the magnetic moments, the point-dipole field and the symmetry argument, the closed-form aside, the two spins one-half, the ladder of corrections, the 21 cm section and the cosmology callout, the coupled and uncoupled bases, the Clebsch–Gordan coefficients, the three checks of the addition rule, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "een term in de oorsprong", "er geen vector is die hem kan leveren" (die = vector, hem = index: not reversed), "gewogen met $|\psi_{100}(0)|^2$", "kan naar het singlet terugvallen", "ze gaan recht door het stof heen", "ze leverde wel degelijk de eerste kaart ervan" (keeps the English "did"), "omdat beide verhogingsoperatoren een bovenste toestand vernietigen", "klopt het aantal toestanden?". Every ", die …" clause has the right subject ("die alleen van $r$ afhangt", "die op de spins werkt", "die dan de 21 cm-lijn uitzenden", "die nul zijn tenzij …"); the page has no "en die …" clause. parity.py: OK. spotcheck.py: no hits.

Terms asked about:
- "hyperfijnsplitsing": the reviewed Lesson 24 page (spin-orbit-adding-angular-momentum) writes "de opsplitsing (splitting)" and "de hyperfijnopsplitsing"; findings 1 to 4 bring the nouns in line. The verb "splitsen" / "gesplitst" stays (Lesson 24 writes "splitst" too).
- "de 21 cm-lijn (twenty-one centimetre line)" in the summary: the bracket is not needed. The Dutch term is the English term with "-lijn" (no bracket when the words are the same, as for "norm" and "overlap"), and the reviewed Lesson 11 page (uncertainty-principle-energy-time) writes "de 21 cm-lijn" with no bracket. The spelled-out English only exists to dodge the parity check and reads oddly next to the digits. Drop it (finding 5).
- "hyperfijnhamiltoniaan" without a bracket: accepted. Its only uses are the heading and a flashcard front, there is no prose or label use to carry a bracket, and both halves are known ("hyperfijnkoppeling (hyperfine coupling)", "hyperfijnstructuur (hyperfine structure)" on this page; "hamiltoniaan (Hamiltonian)" bracketed on Lessons 23 and 24).
- "de gekoppelde basis (coupled basis)" / "de ongekoppelde basis (uncoupled basis)": bracketed in the summary, their first use, so the heading and the list run-ins correctly have none. As on Lesson 24.
- "de recursiebetrekking (recursion relation)": accepted; standard Dutch, as is "recurrente betrekking".
- "Gausseenheden (Gaussian units)", "de Runge-Lenzvector", "de coëfficiënten van Clebsch en Gordan", "de Lambverschuiving", "de spin-baankoppeling", "kwartet", "spin omhoog (spin up)", "de verhogingsoperatoren": as on the reviewed 8.05 pages and in TERMEN.
- Recast citations: "Volgens het transcript (pagina 3) hebben beide spins een magnetisch moment (magnetic moment):" is a good way to avoid stacking. Two others leave a bare "transcript, pagina N" dangling after a comma inside an aside (finding 11), and the opening citation moved to the wrong sentence (finding 6).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Title: "Hyperfijnsplitsing, de 21 cm-lijn en …" | minor | Lesson 24 (reviewed) uses "de hyperfijnopsplitsing". | "Hyperfijnopsplitsing, de 21 cm-lijn en het optellen van twee willekeurige impulsmomenten" |
| 2 | Intro: "De paragraaf over hyperfijnsplitsing (hyperfine splitting) in de aantekeningen …" | minor | As 1. | "De paragraaf over hyperfijnopsplitsing (hyperfine splitting) in de aantekeningen …" |
| 3 | Twee spins ½, Formula label "Hyperfijnsplitsing" | minor | As 1. | "Hyperfijnopsplitsing" |
| 4 | Intro "waarvan de splitsing van de grondtoestand …"; De 21 cm-lijn "veel meer dan de splitsing"; Step title "(a) De splitsing" | minor | The noun "splitting" is "de opsplitsing" on Lesson 24. | "waarvan de opsplitsing van de grondtoestand …"; "veel meer dan de opsplitsing"; "(a) De opsplitsing" |
| 5 | Summary: "hoort de 21 cm-lijn (twenty-one centimetre line), een radiolijn bij 1420 MHz" | minor | Bracket not needed (term is the English term; Lesson 11 has none) and the spelled-out English reads as a workaround. | "hoort de 21 cm-lijn, een radiolijn bij 1420 MHz, die door stof (dust) heen gaat …" |
| 6 | Intro: "… de 21 cm-lijn van de astronomen oplevert (transcript, pagina's 1–22; aantekeningen hoofdstuk 10, paragrafen 2 en 6). Daarna behandelt het …" | minor | The citation covers the whole lecture, including the general addition (notes section 6), but now hangs on the hyperfine sentence only. | "… de 21 cm-lijn van de astronomen oplevert. Daarna behandelt het in het algemeen hoe je twee willekeurige impulsmomenten (angular momenta) optelt (transcript, pagina's 1–22; aantekeningen, hoofdstuk 10, paragrafen 2 en 6)." (no stacked brackets: "optelt" sits between them) |
| 7 | De 21 cm-lijn: "… drijft zo lang ongestoord rond en er is heel veel van" | minor | "er is heel veel van" lacks the second "er"; reads as spoken Dutch. | "… drijft zo lang ongestoord rond, en daarvan is er heel veel" |
| 8 | Gekoppelde en ongekoppelde basis, list "Gekoppeld": "moeten die twee vervallen" | minor | "vervallen" is also "decay" in quantum physics, a confusing word on a page about states and lifetimes. | "moeten die twee wegvallen" |
| 9 | Same section: "met de identiteitsoperator (identity) op de ruimte …" | minor | The bracket does not match the Dutch term; Lesson 24 has "de identiteitsoperator (identity operator)". | "met de identiteitsoperator (identity operator) op de ruimte …" |
| 10 | Same section: "Laat het eerste systeem impulsmoment $j_1$ hebben, …" | minor | "Laat … hebben" for "let …" is a calque (flagged on adjoints-hermitian-operators too). | "Stel dat het eerste systeem impulsmoment $j_1$ heeft, met toestanden …, en het tweede $j_2$; …" |
| 11 | Closed-form aside "… toen een student ernaar vroeg, transcript, pagina 10.)"; De 21 cm-lijn "(Het college plaatste ze aan het eind van de FM-band, transcript, pagina 12.)" | minor | The bare "transcript, pagina N" after a comma reads as part of the sentence. | "…; zie transcript, pagina 10.)" and "…; zie transcript, pagina 12.)" |
| 12 | Samenvatting, third bullet: "… leeft ongeveer $10^7$ jaar …" | minor | "leeft" for a spectral line is a calque of "lives". | "… gaat door stof heen, heeft een levensduur van ongeveer $10^7$ jaar en meet …" |

Note for the English page (plain-text maths): the worked example title "… and 2 ⊗ 3/2" and the step title "(c) 2 ⊗ 3/2" have maths outside `$…$`; the Dutch copies them.

Overall: an accurate, readable translation with no meaning, physics, maths or number errors; the symmetry argument, the triplet and singlet, the ladder of corrections and the counting checks are all correct. The findings are term consistency with Lesson 24 ("opsplitsing"), an unnecessary parity-driven bracket on the 21 cm line, a citation moved onto the wrong sentence, the ambiguous "vervallen", and a few calques.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: title "Hyperfijnopsplitsing, …". |
| 2 | Applied: "De paragraaf over hyperfijnopsplitsing (hyperfine splitting) …". |
| 3 | Applied: Formula label "Hyperfijnopsplitsing". |
| 4 | Applied: "de opsplitsing van de grondtoestand", "veel meer dan de opsplitsing", Step title "(a) De opsplitsing". The verb "splitsen" stays. |
| 5 | Applied: bracket dropped, "hoort de 21 cm-lijn, een radiolijn bij 1420 MHz, …" (parity still OK). |
| 6 | Applied as suggested: the citation now follows "… hoe je twee willekeurige impulsmomenten (angular momenta) optelt". |
| 7 | Applied: "… drijft zo lang ongestoord rond, en daarvan is er heel veel". |
| 8 | Applied: "moeten die twee wegvallen". |
| 9 | Applied: "de identiteitsoperator (identity operator)". |
| 10 | Applied: "Stel dat het eerste systeem impulsmoment $j_1$ heeft, …". |
| 11 | Applied: "…; zie transcript, pagina 10.)" and "…; zie transcript, pagina 12.)". |
| 12 | Applied: "… heeft een levensduur van ongeveer $10^7$ jaar en meet …". |

parity.py: OK. spotcheck.py: no hits. status: draft.
