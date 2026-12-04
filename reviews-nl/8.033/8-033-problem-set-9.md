Reviewer: Claude Opus 5.5. Pair: content/year-2/8.033/8-033-problem-set-9.mdx / content-nl/year-2/8.033/8-033-problem-set-9.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1.1: the three quantities (choices in the English order); 1.3 (a) to (j): every statement says the same as the English, with "Waar"/"Onwaar" in the English order, so each `answer` stays right; 3(b): "de afstand die het deeltje bij $(0, +y)$ na een korte tijd $t$ van de oorsprong af is bewogen" (the radial displacement, as the box checks) and the four-particle choice; 4(a) $\sigma(r)$; 4(b) "in eenheden van $M$"; 4(c) the excess choice; 5(a) "in keV"; 5(b) $E_r$ "met $E_0$, $r_s$, $R$ en $r$"; 5(c) the relay choice; 6(b), 6(f) "in eenheden van $10^{-10}$"; 6(c) "in m/s" and "in eenheden van $10^{-12}$"; 6(d) "in km/s"; 6(e) "in uren" with box unit "uur"; 6(g) "Hoeveel microseconden per dag loopt ze voor" with unit "μs per dag"; 6(h) "loopt ze achter" and "de netto voorsprong ... per dag", both "μs per dag"; 6(i) "in km"; 7(a) $\rho$ in $M$; 7(b) "in eenheden van $10^8$ zonsmassa's"; 8(a) "de eerste in km, de tweede in miljoenen km" with unit "miljoen km"; 8(b) the coefficient "in eenheden van $10^{-5}$ s" and $P(M_2)$ "in seconden"; 9.3 and 9.5 choices; 9.4 the formula and the seconds; 10(b) $|dr/dt|$ and "in eenheden van $M$"; 10(c) $v_{\text{shell}}$ in $M$, $r$ and $r_0$; 11(a) "in km"; 12.1 $d\tau/dt$ and "hoeveel jaar" with unit "jaar"; 12.2 radius "in eenheden van $M$" and rate; 12.3 choice; B $\alpha(r)$; E(b) "de oplossing aan dezelfde kant van de lens als de bron"; F $g_{\text{shell}}$; H(c) "in seconden" and "in microseconden". All match the English. Ids, values, tolerances, scales, vars, names, calcs and points are unchanged, and every mistake hint says what the English one says. No em dashes, no "billion"; four-digit-plus numbers in prose closed ("43 100 s", "11 000 mijl"), decimal commas in prose; Aarde, Zon and Melkweg capitalised as bodies; `\text{in gewone eenheden}` translated, `_\text{shell}`, `_\text{ff}`, `_\text{Earth}` kept.

spotcheck.py hits, judged: "impulsmoment (angular momentum)" not at first use: the first use is a quiz choice, where the house rule forbids a bracket, so the solution's step is the right place: false positive. Pronoun hits at lines 766, 878, 1298 and 1565: "zijn cirkelbaan" (de satelliet), "maakt hem" (de wortel), "hem" (de steen) are right: false positives. Plain-maths hits "(j)" (part letters) and "s" (unit) are false positives; "Schilafstand en de coördinaat r", "Terug naar r" and the labels "Tijd op het polshorloge van r tot het middelpunt" and "Schilsnelheid na loslaten vanuit rust bij r₀" are the four places the orchestrator has just changed in the English; not listed as findings.

The choices I was asked to judge:
- "het vrije-valtijdinterval" / "De vrije-valtijd": departs from the binding "de vrijevaltijd", which the lessons schwarzschild-black-holes and schwarzschild-orbits-perihelion use (finding 1).
- "de uitrekking door het getij": departs from the binding "de uitrekking door de getijdenkrachten", the form of the lesson's worked example (finding 2).
- "de afstand van dichtste nadering": the 8.033 list and the lensing lesson have "de kleinste afstand (distance of closest approach)" (finding 3).
- "een wit gat (white hole)": right; "gat" is a het-word, so "een wit gat", definite "het witte gat". No change.
- "Een ijl zwart gat" for "A dilute black hole": good; "ijl" is the term list's word for dilute ("het ijle gas") and fits "less dense than water"; the closing "ijl" in quotes matches it.
- "voorsprong / achterstand", "loopt voor / loopt achter": right for an accumulated gain and loss per day (8.033 rule: "loopt achter" only for an accumulated lag), while the rates stay "loopt sneller / langzamer". Good.
- "de werking (action)", "het principe van de kleinste werking": right (TERMEN decision 9).
- "Even binnenvallen bij een zwart gat": very good; it keeps the pun of "Dropping in on" (visit briefly / fall in).
- "Een satellietklok die gelijkloopt met de Aarde": the Earth is not a clock; minor (finding 7).
- "Waar"/"Onwaar": right; lower case "(a) onwaar" in the solution prose is fine.
- "integrand" without a bracket: right; the Dutch and English words are the same (STIJL §2).
- Link texts to lensing-evidence-for-gr: "lichtafbuiging en het bewijs voor de algemene relativiteitstheorie" and "het bewijs voor de algemene relativiteitstheorie" render the English link texts, which are themselves shortened titles; both fit the Dutch title "Lichtafbuiging, het bewijs voor de algemene relativiteitstheorie en tijdreizen". The bracket after the first link is the problem (finding 4).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Problem 2, part 2, "De vrije-valtijd (free-fall time) is gedefinieerd door" and label "Vrije-valtijd"; Problem 9, part 3, statement and all four choices "het vrije-valtijdinterval"; part 4, idea, "de vrije-valtijd" | minor | TERMEN (2026-12-04) and the two lessons write "de vrijevaltijd". | "De vrijevaltijd (free-fall time) is gedefinieerd door"; label "Vrijevaltijd"; "het interval $\Delta t_{\text{ff}}$ van de vrijevaltijd" in the statement and "gelijk aan het interval van de vrijevaltijd", "kleiner dan het interval van de vrijevaltijd, ..." in the choices (or "het vrijevaltijdinterval"); "is de tijd op het polshorloge de vrijevaltijd". |
| 2 | Problem 1, part 3, first hint "vergelijkt de uitrekking door het getij"; solution (a) "De uitrekking door het getij daar neemt af"; (c) "De uitrekking door het getij gaat als" | minor | Binding term is "de uitrekking door de getijdenkrachten" (schwarzschild-black-holes uses it). | "de uitrekking door de getijdenkrachten" in all three places. |
| 3 | Problem E, statement, "passeert licht van de bron de lens op de afstand van dichtste nadering (distance of closest approach) $b$" | minor | The 8.033 list (2026-12-04) and lensing-evidence-for-gr use "de kleinste afstand"; "dichtste nadering" is the 8.286 form. | "... passeert licht van de bron de lens op de kleinste afstand (distance of closest approach) $b$, ..." |
| 4 | Intro, "over [lichtafbuiging en het bewijs voor de algemene relativiteitstheorie](...) (light bending and the evidence for general relativity)" | minor | A bracket around a whole English phrase is not a term bracket; the two subject terms should each get their own. | "over [lichtafbuiging (light bending) en het bewijs voor de algemene relativiteitstheorie (general relativity)](/courses/8-033/lensing-evidence-for-gr)". |
| 5 | Problem 1, part 3, solution (j), "de metriek van Gullstrand en Painlevé van Opgave 2 is daar volkomen regelmatig" | minor | "regular" in the mathematical sense is "regulier"; TERMEN says "not regelmatig" (which means periodic, orderly). | "... is daar volkomen regulier, ..." |
| 6 | Problem 9, part 4, statement, "Daarna, als getal van onszelf: hoeveel seconden ..." | minor | Calque of "as a number of our own"; unclear in Dutch. | "Daarna een getal dat wij toevoegen: hoeveel seconden ..." (or "Daarna, als extra vraag van ons: ..."). |
| 7 | Problem 11, title "Een satellietklok die gelijkloopt met de Aarde" | minor | A clock runs in step with another clock, not with the Earth; "keeps Earth time" means it keeps the rate of a ground clock. | "Een satellietklok die gelijkloopt met de klokken op aarde" (or "Een satellietklok op aardse tijd"). |
| 8 | Problem 3(b), statement, "de afstand die het deeltje bij $(0, +y)$ na een korte tijd $t$ van de oorsprong af is bewogen"; solution, "Na een korte tijd $t$ is elk ervan [formula] van het middelpunt af bewogen" | minor | "bewegen" takes "hebben" and no object; "is ... bewogen" with a distance is ungrammatical. | "de afstand waarover het deeltje bij $(0, +y)$ na een korte tijd $t$ van de oorsprong af is verschoven"; "Na een korte tijd $t$ is elk ervan [formula] van het middelpunt af verschoven." |
| 9 | Problem 2, "De gewone Schwarzschildmetriek is"; Problem B, "laat zien dat de metriek dan de gewone vorm van Schwarzschild krijgt" | minor | "standard" is "standaard" (TERMEN: "standaardvorm" for standard form); "gewone" reads as "ordinary", and "gewone eenheden" already means ordinary units on this page. | "De standaardvorm van de Schwarzschildmetriek is"; "... dat de metriek dan de standaardvorm van de Schwarzschildmetriek krijgt." |
| 10 | Problem 5(a), idea, "Ver weg wordt elke trillingstijd van de golf uitgerekt gezien met de factor ..." | minor | "wordt ... uitgerekt gezien" is a calque of "is seen stretched". | "Ver weg lijkt elke trillingstijd van de golf uitgerekt met de factor $1/\sqrt{1 - r_s/R}$, ..." |
| 11 | Problem 4(a), statement, "de radiale afstand van de horizon tot $r$, uitgezet met schilmaatlatten" | minor | "uitzetten" is also "plot" (part (c) uses "Zet $\sigma$ uit tegen $r$"); "laid out with rulers" is "afgemeten". | "..., afgemeten met schilmaatlatten." |
| 12 | Problem 7(b), statement, "Hoe zwaar moet een zwart gat zijn om een gemiddelde dichtheid te hebben gelijk aan die van water, 1000 kg/m³?" | minor | Clumsy word order. | "Hoe zwaar moet een zwart gat zijn opdat zijn gemiddelde dichtheid gelijk is aan die van water, 1000 kg/m³?" |
| 13 | Problem 6(i), check, "hoe de positie van een echte ontvanger zou verlopen" | minor | "drift" of a position is "afdrijven/weglopen"; "verlopen" means "proceed/expire". | "hoe ver de positie van een echte ontvanger zou afdrijven, hangt af van ..." |
| 14 | Problem 10(b), check, "In de boekhouding van de boekhouder beweegt de steen nooit sneller dan 38,5%" | minor | Tautology; the page elsewhere says "volgens de boekhouder" (as Problem H(b) does for the same English phrase). | "Volgens de boekhouder beweegt de steen nooit sneller dan 38,5% van de lichtsnelheid, ..." |
| 15 | Problem H(c), "en dat is in vier cijfers nog steeds 33,02 s" | minor | "to four figures" is "op vier significante cijfers". | "en dat is op vier significante cijfers nog steeds 33,02 s." |
| 16 | Problem D, statement, "Los de kwadratische vergelijking (quadratic equation) op die daaruit volgt, om te vinden" | minor | A sentence ending in "om te vinden" before a formula reads as unfinished. | "Los de kwadratische vergelijking (quadratic equation) op die daaruit volgt. Je vindt dan" |
| 17 | Problem 3(a), first hint, "Schrijf de versnelling volgens Newton op voor dat punt en voor de oorsprong van de capsule, en trek ze af." | minor | "trek ze af" lacks what is subtracted from what. | "..., en trek ze van elkaar af." |

A careful and faithful translation: every statement asks what its box checks, the translated units ("uur", "μs per dag", "miljoen km", "jaar") match the questions, the true/false items keep their truth values, and the physics wording is right in the delicate places (rates "loopt sneller/langzamer" against accumulated "loopt voor/achter", "de tijd van de boekhouder", "loopt een factor ... langzamer", the river picture). The findings are all minor: three departures from the terms decided today (vrijevaltijd, uitrekking door de getijdenkrachten, kleinste afstand), a phrase-bracket after a link, "regelmatig" for regular, and small idiom points. "Even binnenvallen bij een zwart gat" is a good find.

Note on the English page: apart from the four places already changed by the orchestrator, I found no other maths as plain text in the English titles, labels or captions.

## Resolution (2026-12-04, by the translator)

1. Applied (orchestrator decision): "De vrijevaltijd (free-fall time)", label "Vrijevaltijd", "het vrijevaltijdinterval" in the 9.3 statement and all four choices, "de vrijevaltijd" in the 9.4 idea.
2. Applied (orchestrator decision): "de uitrekking door de getijdenkrachten" in all three places.
3. Applied (orchestrator decision): "op de kleinste afstand (distance of closest approach) $b$".
4. Applied: "[lichtafbuiging (light bending) en het bewijs voor de algemene relativiteitstheorie (general relativity)](...)".
5. Applied: "volkomen regulier".
6. Applied: "Daarna een getal dat wij toevoegen: hoeveel seconden ...".
7. Applied: title "Een satellietklok die gelijkloopt met de klokken op aarde".
8. Applied: "de afstand waarover ... is verschoven"; "van het middelpunt af verschoven".
9. Applied: "De standaardvorm van de Schwarzschildmetriek is"; "de standaardvorm van de Schwarzschildmetriek krijgt".
10. Applied as suggested.
11. Applied: "afgemeten met schilmaatlatten".
12. Applied as suggested.
13. Applied as suggested.
14. Applied: "Volgens de boekhouder beweegt de steen ...".
15. Applied: "op vier significante cijfers".
16. Applied: "... op die daaruit volgt. Je vindt dan".
17. Applied: "en trek ze van elkaar af".

Orchestrator's change to the English page: the four places now have maths in dollars in Dutch too ("Schilafstand en de coördinaat $r$", "Terug naar $r$", "Tijd op het polshorloge van $r$ tot het middelpunt", "Schilsnelheid na loslaten vanuit rust bij $r_0$"); translatedFrom refreshed to "9d890b971cbb".

parity.py: OK. spotcheck.py: only the false positives judged in the review (the impulsmoment bracket after a choice, four pronoun hits, "(j)" and the unit "s"). status: draft.
