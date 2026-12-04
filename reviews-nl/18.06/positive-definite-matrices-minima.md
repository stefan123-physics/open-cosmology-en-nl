Reviewer: Opus. Pair: content/year-2/18.06/positive-definite-matrices-minima.mdx / content-nl/year-2/18.06/positive-definite-matrices-minima.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the eight Formula labels and the free-standing `\text{}` words ("pivotelementen", "voor alle", "determinanten"), the four tests, the practice case, the quadratic form with its failure and success, completing the square as elimination, the matrix of second derivatives, the 3 × 3 example and the ellipsoid, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier pages: "de kwadratische vorm (quadratic form)", "positief semidefiniet (positive semidefinite)", "singulier (singular)", "het spoor (trace)", "het zadel (saddle)", "het zadelpunt (saddle point)", "de kruisterm (cross term)", "de multiplicator (multiplier)", "de analyse (calculus)", "de gemengde tweede afgeleiden", "de ellipsoïde (ellipsoid)", "de hoofdassenstelling (principal axis theorem)", "de eliminatie van Gauss". Pronouns are right ("de grafiek ... ze is een zadel", "een kom met haar minimum", "de ellipsoïde ... heeft ze een lange ... as"). parity.py: OK. spotcheck.py: no hits.

The translator's open questions:
- "een scheve rugbybal" / "een gewone rugbybal": "gewone" is fine. "scheef" suggests tilted rather than unequal in its three axes; see finding 5.
- WorkedExample title "De criteria zelf toepassen" for "Tests of your own": accepted; it says what the reader does, and "criterium" is the term list's word for a test.
- `\text{}` words translated: good.
- New terms: "kwadraatafsplitsen" (good; the usual Dutch school term), "de kom (bowl)" and "het zadel (saddle)" (good), "de lange, middelste en korte as" (good, matches the main list, but see finding 6), "de tweede-differentiematrix" (see finding 4).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "de meetkunde, met ellipsen (ellipses) en geen hyperbolen" | minor | "hyperbool" is first used here but gets its bracket only later ("een **hyperbool** (hyperbola; pagina 12)"). | "met ellipsen (ellipses) en geen hyperbolen (hyperbolas)"; drop the later bracket: "geeft een **hyperbool** (pagina 12)". |
| 2 | Vier criteria: "gebruikt de determinanten linksboven (upper-left; "noordwest")" | minor | The bracket gives only half the English term and mixes it with Strang's word in Dutch. | "gebruikt de determinanten linksboven (upper-left determinants), de "noordwestelijke" determinanten" |
| 3 | Oefening: "ze is singulier (singular): rij 2 is drie keer rij 1, rang één. Dus één eigenwaarde is $0$" | minor | "rang" (rank) has no English bracket on this page; "Dus één eigenwaarde is" lacks the inversion after "Dus". | "rij 2 is drie keer rij 1, dus ze heeft rang één (rank one). Daarom is één eigenwaarde $0$" |
| 4 | Formula label "De tweede-differentiematrix" | minor | The hyphen splits "tweede" from "differentiematrix", which reads as "the second difference matrix" (the second of several). | "De matrix van tweede differenties" (or closed, "De tweededifferentiematrix") |
| 5 | Ellipsoïde: "een scheve rugbybal" | minor | "scheef" means tilted or crooked; the English "lopsided" here means that all three axes differ. | "een rugbybal die ook nog platgedrukt is" or "een ongelijkmatig platgedrukte rugbybal" |
| 6 | Ellipsoïde: "heeft ze een lange, een middelste en een korte as" | minor | Subject terms without English brackets. | "heeft ze een lange as (major axis), een middelste en een korte as (minor axis)" |
| 7 | Een mislukking: "de richtingen van de eigenvectoren (eigenvectors) zijn die om naar te kijken" | minor | Calque of "are the ones to look at". | "naar de richtingen van de eigenvectoren (eigenvectors) moet je kijken" |
| 8 | Een succes: "Met $c = 18$ zou de rest $0y^2$ zijn; met $c = 7$ zou ze $-11y^2$ zijn" | minor | "de rest" is masculine, so "ze" does not fit; repeat the noun. | "met $c = 7$ zou de rest $-11y^2$ zijn" |

Overall: a faithful and natural translation with no meaning, maths or number errors; the steps from the four tests through completing the square to the ellipsoid read clearly, and the terms match the term extract. The findings are brackets (hyperbool, the upper-left determinants, rang, the axes), the label "tweede-differentiematrix", the "scheve" rugby ball and two small language points.

## Resolution (2026-12-04, by the translator)

1. Applied, as one combined bracket: "geen hyperbolen (hyperbolas; pagina 1)"; the later bracket dropped ("een **hyperbool** (pagina 12)").
2. Applied: "de determinanten linksboven (upper-left determinants), de "noordwestelijke" determinanten".
3. Applied: "rij 2 is drie keer rij 1, dus ze heeft rang één (rank one). Daarom is één eigenwaarde $0$".
4. Applied (orchestrator's choice): label "De matrix van tweede differenties".
5. Applied (orchestrator's choice): "een ongelijkmatig platgedrukte rugbybal".
6. Applied: "een lange as (major axis), een middelste en een korte as (minor axis)".
7. Applied: "naar de richtingen van de eigenvectoren (eigenvectors) moet je kijken".
8. Applied: "met $c = 7$ zou de rest $-11y^2$ zijn".

parity.py: OK. spotcheck.py: no hits. translatedFrom refreshed (unchanged, 25d1db793fda). status: draft.
