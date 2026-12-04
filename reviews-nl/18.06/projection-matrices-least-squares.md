Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/projection-matrices-least-squares.mdx / content-nl/year-2/18.06/projection-matrices-least-squares.mdx.

Points I was asked to judge:
- "de fout" for the errors $e_1, e_2, e_3$ and $e$: good and consistent.
- "de kleinstekwadratenoplossing" (flashcard): good, formed like the listed "de kleinstekwadratenmethode" and "de kleinstekwadratenlijn"; add it to TERMEN.md.
- "de schattingstheorie (estimation)": acceptable. "Statistics and estimation" as two fields is naturally "de statistiek en de schattingstheorie"; the bracket makes the source word clear.
- "het aanpassen" / "de aanpassing" for fitting: against TERMEN.md (finding 1).
- "de componenten van $e$ tellen op tot 0": a calque of "adds up to" (finding 6).
- Brackets: checked from the top; every subject term has its bracket at the first body use (projectiematrix, kolomruimte, loodrecht, projectie, onafhankelijk, fouten, lineaire regressie, uitschieters, kleinstekwadratenmethode at its first prose use after the label, normaalvergelijkingen, inverteerbaar, positief definiet, analyse, partiële afgeleiden, eliminatie, nulvector, nulruimte, eenheidsvectoren, orthonormaal).
- Spot check: "De fout als functie van C en D" mirrors an English label just changed to `$…$`; not a finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "De kleinstekwadratenmethode past de lijn … aan de punten … aan"; quiz 2 "bij het aanpassen van een lijn"; body "die de hele aanpassing op zijn kop kan zetten"; worked example "Pas een lijn $C + Dt$ volgens de kleinstekwadratenmethode aan de punten … aan" | minor | TERMEN.md (18.02): fit is "de fit, fitten", never "aanpassen/aanpassing". The worked-example sentence also splits "pas … aan" over a long gap. | "De kleinstekwadratenmethode fit de lijn b = C + Dt aan de punten (1, 1), (2, 2), (3, 2) door …"; "bij het fitten van een lijn $C + Dt$ aan de punten"; "die de hele fit op zijn kop kan zetten"; "Fit met de kleinstekwadratenmethode een lijn $C + Dt$ aan de punten …" |
| 2 | "de totale gekwadrateerde fout" (twice), "een gigantische gekwadrateerde fout", worked example "De totale gekwadrateerde fout is" | minor | "gekwadrateerd" is a calque of "squared"; the reviewed 18.02 page uses "de kwadratische fout" (TERMEN: "de totale kwadratische afwijking"). | "de totale kwadratische fout"; "een gigantische kwadratische fout" |
| 3 | Summary: "Elke b splitst als b = p + e" | minor | "splitsen" needs "zich" or a passive here; as written it is a calque. | "Elke b valt uiteen als b = p + e" |
| 4 | The best straight line: "dat is $Ax = b$ met $A$ met de kolommen $(1, 1, 1)$ en $(1, 2, 3)$" | minor | "met $A$ met" stacks two prepositions. | "dat is $Ax = b$, waarin $A$ de kolommen $(1, 1, 1)$ en $(1, 2, 3)$ heeft, $x = (C, D)$ en $b = (1, 2, 2)$" |
| 5 | Same paragraph: "Strang zegt op een moment dat" | minor | "op een moment" reads as "at a moment (that …)"; the idiom is "op een gegeven moment". | "Strang zegt op een gegeven moment dat $b$ "één, twee, drie" is" |
| 6 | Worked example, Projectie en fout: "de componenten van $e$ tellen op tot 0" | minor | Calque of "adds up to"; Dutch says "de som is". | "de som van de componenten van $e$ is 0" |
| 7 | Quiz 3: "Waarom dwingt $x^TA^TAx = 0$ in het bewijs dat $A^TA$ inverteerbaar is, af dat $Ax = 0$?" | minor | The separable verb "dwingt … af" is split by a long clause with a comma; hard to read. | "Waarom volgt in het bewijs dat $A^TA$ inverteerbaar is uit $x^TA^TAx = 0$ dat $Ax = 0$?" |

Overall: a faithful translation; every sentence, quiz choice and the slips in brackets ("one, two, three", the opposite signs) are there, with nothing added, and no meaning, maths or number errors. The findings are the binding term "fitten" (four places), the calque "gekwadrateerde fout" against the 18.02 "kwadratische fout", and a few clumsy phrases ("splitst als", "met $A$ met", "tellen op tot", a split "dwingt … af").

Note on the English page: none left; the plain label the spot check names was already changed to `$…$` in English.

## Resolution (2026-12-04, by the translator)

1. Applied: "fitten" / "de fit" in the summary ("De kleinstekwadratenmethode fit de lijn … aan de punten … door"), quiz 2 ("bij het fitten van een lijn"), the body ("die de hele fit op zijn kop kan zetten") and the worked example ("Fit met de kleinstekwadratenmethode een lijn $C + Dt$ aan de punten …").
2. Applied: "de totale kwadratische fout" (all places) and "een gigantische kwadratische fout".
3. Applied: "Elke b valt uiteen als b = p + e".
4. Applied: "dat is $Ax = b$, waarin $A$ de kolommen $(1, 1, 1)$ en $(1, 2, 3)$ heeft, $x = (C, D)$ en $b = (1, 2, 2)$".
5. Applied: "op een gegeven moment".
6. Applied: "de som van de componenten van $e$ is 0".
7. Applied: "Waarom volgt in het bewijs dat $A^TA$ inverteerbaar is uit $x^TA^TAx = 0$ dat $Ax = 0$?"

Orchestrator's change: the label now reads "De fout als functie van $C$ en $D$". translatedFrom refreshed (ae76774d5023).

parity.py: OK. spotcheck.py: no hits. status: draft.
