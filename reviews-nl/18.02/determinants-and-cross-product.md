Reviewer: Claude Opus 5.5. Pair: content/year-1/18.02/determinants-and-cross-product.mdx / content-nl/year-1/18.02/determinants-and-cross-product.mdx.

Checked paragraph by paragraph, with the frontmatter (title, summary, four quiz questions, three flashcards, two leadsTo lines), all headings, the nine Formula labels, the worked example and the cosmology Callout. Meaning, order and maths match the English; the quiz choices are in the English order; the stand-alone words in `\text{}` are translated ("component van … langs", "volume van het parallellepipedum met zijden"), and `\text{volume}` is the same word in both languages. "de zwaartekracht (weight)" for the pull on the pendulum follows decision 24, "het krachtmoment" for torque decision 18, and "de spankracht (tension)" the 8.01 pages.

The translator's questions:
- (1) "het uitproduct": right. It is the main-list term in TERMEN.md ("het uitproduct", also vectorproduct and kruisproduct) and this page uses it everywhere (title, summary, quiz, flashcards, prose, worked example), never "vectorproduct" or "kruisproduct". 8.01's torque-and-cross-product names both ("Het **vectorproduct** of **uitproduct** (cross product)") and then mostly says "vectorproduct", as do angular-momentum-point-particle, angular-momentum-rigid-body and torque-and-angular-acceleration; that is an inconsistency in 8.01 against the main list, not a reason to change 18.02. The link text "het [krachtmoment]" points to that page and needs no change.
- (3) "de rechthoek" for the 2D box of components and "het blok" for the 3D box of galaxies (leadsTo, quiz choice, Callout): right. The 2D box is the rectangle with sides $a_1$, $a_2$ that is laid on its side ("op zijn kant", de rechthoek: zijn, correct). "Een parallellepipedum is een blok waarvan de zes zijvlakken parallellogrammen zijn" is also fine; "blok" is general enough (TERMEN.md even lists "het scheve blok").
- (4) No bracket for vector, determinant, component and volume: right, the words are the same. "parallellepipedum" differs from "parallelepiped" and is bracketed at its first use in the prose ("Een **parallellepipedum** (parallelepiped) is een blok …"); the summary and the formula label before it do not count.
- (5) "ontwikkeling naar de eerste rij" is the standard Dutch for expansion along a row ("ontwikkelen naar een rij"), and "ontwikkeld naar de eerste rij" in Step (c) and the Summary matches it. "rechtshandig/linkshandig (right-handed/left-handed)" matches TERMEN.md ("rechtshandig", also "rechtsdraaiend") and 8.01's torque page; "een linkshandig drietal" for "a left-handed set" is good.

Pronouns: "ze is positief of negatief … haar absolute waarde" (de determinant), "de massa op haar cirkel" and "ze is niet alleen die component" (de massa, de spankracht), "zijn spiegelbeeld" (het stelsel), "zijn oppervlakte" (het parallellogram), "zijn grondvlak maal zijn hoogte" (het parallellepipedum), "Net als de determinant kan het negatief zijn" (het gemengd product): all correct.

Spot-check script: two hits. (a) "bracket 'loodrecht (perpendicular)' is not at the first use": confirmed (finding 1). (b) Line 62 "after 'de determinant': …kan het negatief zijn": a false hit; "het" is het gemengd product, the subject of the sentence.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Componenten langs een richting: "de eenheidsvector $\vec N$ die er loodrecht op staat (normal)"; Het uitproduct: "**Richting:** loodrecht (perpendicular) op het vlak" | minor | "loodrecht" is first used in the pendulum sentence; the bracket "(perpendicular)" comes later, in the "Richting" bullet. | First use: "en de eenheidsvector $\vec N$ die er loodrecht (perpendicular) op staat, de normaal (normal)"; bullet: "**Richting:** loodrecht op het vlak van het parallellogram." |
| 2 | Oppervlakte en de 2 × 2-determinant: "(met de klok mee (clockwise) zou $\langle a_2, -a_1\rangle$ geven)" | minor | The clause has no subject ("met de klok mee zou … geven"), and the bracket inside a bracket is hard to read. | "(draai je met de klok mee (clockwise), dan krijg je $\langle a_2, -a_1\rangle$)" |
| 3 | Determinanten in de ruimte: "elk element van de eerste rij maal de 2 × 2-determinant die overblijft als je de rij en de kolom van dat element weglaat" | minor | First use of "element" (entry) and "kolom" (column) on the page, with no English bracket ("rij" is covered by "(expansion along the first row)"). | "elk element (entry) van de eerste rij … als je de rij en de kolom (column) van dat element weglaat" |
| 4 | Het uitproduct: "De definitie leent de vorm van een determinant" | minor | Calque of "borrows the look of"; Dutch does not "lenen" a form. | "De definitie ontleent haar vorm aan een determinant" or "De definitie heeft de vorm van een determinant" |
| 5 | Het uitproduct, example: "en de rechterhand geeft omhoog" | minor | Calque of "the right hand gives up"; a hand does not "geven". | "en de rechterhandregel geeft omhoog" or "en de duim van je rechterhand wijst omhoog" |
| 6 | Quiz 3, explanation: "maar de rechterhand buigt nu van $\hat j$ naar $\hat i$" | minor | The fingers curl, not the hand; the page itself and 8.01 say "buig je vingers" / "buig de vingers van je rechterhand". | "maar de vingers van de rechterhand buigen nu van $\hat j$ naar $\hat i$" |
| 7 | Callout: "De sterrenstelsels binnenin blijven binnen" | minor | Clumsy repetition ("binnenin … binnen"). | "De sterrenstelsels in het blok blijven erin" |

Overall: a faithful translation with no meaning, physics, maths or number errors; the one physics subtlety (the tension is not just the normal component of the weight) is carried over exactly, with the right pronouns. "het uitproduct" is used consistently and correctly, as are the other terms the translator asked about. The findings are style: one late bracket, two missing ones, a subjectless clause, and three calques around the right hand and "lenen".

## Resolution (2026-12-02, by the translator)

All seven findings applied:
1. The first "loodrecht" now has the bracket: "die er loodrecht (perpendicular) op staat, de normaal (normal)"; the bracket was removed from the "Richting" bullet.
2. "(draai je met de klok mee (clockwise), dan krijg je $\langle a_2, -a_1\rangle$)".
3. "elk element (entry) van de eerste rij" and "de kolom (column) van dat element".
4. "De definitie ontleent haar vorm aan een determinant".
5. "en de duim van je rechterhand wijst omhoog".
6. Quiz 3: "maar de vingers van je rechterhand buigen nu van $\hat j$ naar $\hat i$".
7. "De sterrenstelsels in het blok blijven erin".

Also, on the orchestrator's instruction to follow 8.01's wording for the right-hand rule, the "Richting" bullet now reads "buig de vingers van je rechterhand naar $\vec B$" (was "buig je vingers naar $\vec B$").

parity.py: OK. spotcheck.py: one hit at line 62 ("kan het negatief zijn"), a false hit, as the review says: "het" is het gemengd product.
