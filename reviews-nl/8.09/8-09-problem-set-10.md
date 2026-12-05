Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-10.mdx / content-nl/year-4/8.09/8-09-problem-set-10.mdx.

I first checked, part by part, that every Dutch statement still asks exactly what its answer box checks. A script compared all 106 Exercise, Part, Answer, Hint and Solution tags: ids, points, `mit`, `value`, `expr`, `vars`, `names`, `tolerance`, `calc` and `answer` are identical; the only difference is `unit="1/tijd"` in p1b-freq (accepted). All 15 choice lists keep the English order (checked one by one: p1b ×4, p2a-sym, p2b-0, p2b-c, p2c-e, p2d-near, p3a-win, p3b-small, p4b-type, p4b-cyc, p4c-name, p5d-not), and every mistake `expr` is unchanged with its feedback translated faithfully. Statements keep the quantity, sign, unit and precision asked ("in drie decimalen", "(4 decimalen)", "als decimaal getal (in eenheden van $\omega_0$)", "getypt als bijvoorbeeld `2.5e-9`"). Then I read hints, solutions, the intro, the table and the captions for language. parity.py: OK. No em dashes, no control characters. Terms follow the term extract ("de kraal op een ronddraaiende hoepel", "het fasebeeld", "halfstabiel", "de ontaarde knoop", "het inschakelverschijnsel", "de Lyapunovexponent", "de regelparameter", "de vermenigvuldigingsfactor", "de methode van Runge en Kutta", "het getal van Feigenbaum"). spotcheck.py had seven bracket hits ("blad (paragrafen uit twee leerboeken)", "drie onderdelen (onze keuze)", "-as (eigenwaarde …)", "Typ daarna (onze toevoeging)", "eerste vak (onze toevoeging)", "geef (onze toevoeging)", "Afbeelding (iii)"): all are asides or labels, not English-term brackets, so no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(b), choices of p1b-00 and p1b-20 ("een labiele knoop"), p1b-m20 and p1b-13 ("een labiele spiraal") | minor | Fixed compounds: "instabiele knoop", "instabiele spiraal" (TERMEN, 18.03, 8.09 Section 7.3). | "een instabiele knoop"; "een instabiele spiraal" |
| 2 | Opgave 2(b), choice of p2b-c "labiele knopen" | minor | Same fixed compound. | "instabiele knopen" |
| 3 | Opgave 4(b), choices of p4b-type "een labiele knoop", "een labiele spiraal"; solution "De soorten", first bullet "een **labiele spiraal** ..., een labiele ontaarde knoop ..., een labiele knoop" | minor | Same fixed compounds ("labiel;" for the fixed point in general may stay). | "een instabiele knoop", "een instabiele spiraal"; "een **instabiele spiraal** voor $0 < a < 2$, een instabiele ontaarde knoop (degenerate node) bij $a = 2$ ..., een instabiele knoop voor $a > 2$" |
| 4 | Opgave 4(c), "De bifurcatie", "verandert het vaste punt van een stabiele in een labiele spiraal" | minor | Same fixed compound. | "van een stabiele in een instabiele spiraal" |
| 5 | Opgave 4(b), label of p4b-a2 "$a$ waarbij ze een knoop wordt:" | minor | "it" is the origin ("de oorsprong", masculine; the page itself writes "zijn lineaire matrix"). | "$a$ waarbij hij een knoop wordt:" |
| 6 | Opgave 5(c), mistake feedback of p5c-third, "Hij is weggehaald bij het delen door x." | minor | After "de constante term ... die is niet nul", "Hij" reads as the constant term, which would be wrong; English "It" is the root x = 0. | "Die wortel is weggehaald bij het delen door x." |
| 7 | Opgave 3(a), table header "Grootste waarde van $w$ op de stroboscooptijden"; Opgave 3(b), second hint "de grootste waarde van $w$" | minor | English "largest size of w" is the largest absolute value; "grootste waarde" drops "size". | "Grootste absolute waarde van $w$ op de stroboscooptijden"; "de grootste absolute waarde van $w$" |
| 8 | Opgave 2(c), "Het fasebeeld", "tussen de twee lussen die door het laagste punt en om beide centra heen zwaaien" | minor | Without the English comma the sentence now says "between the two loops that swing ...", not "between the two (separatrices): loops that swing ...". | "daartussen lussen die door het laagste punt en om beide centra heen zwaaien" |
| 9 | Opgave 2(c), "Is het de energie?", "De twee verschillen $ma^2\omega_0^2\sin^2\theta$" | minor | "verschillen" without "van elkaar" or "met" reads oddly; English "differ by". | "Het verschil tussen de twee is $ma^2\omega_0^2\sin^2\theta$" |
| 10 | Opgave 2(c), "Een behouden grootheid", "heeft ze een hamiltoniaan (Hamiltonian) (paragraaf 7.3.2, pagina 172)" | minor | English-term bracket directly before another bracket. | "heeft ze een hamiltoniaan (Hamiltonian; paragraaf 7.3.2, pagina 172)" |
| 11 | Opgave 2(a), mistake feedback of p2a-b, "en dat wegt een van de twee weg" | minor | "wegwegen" is not used transitively like this. | "waardoor een van de twee wegvalt" |
| 12 | Opgave 2(d), statement "een met een begin-$w(0)$ die groot genoeg is" | minor | "begin-$w(0)$" is an awkward hyphenated form. | "een met een beginwaarde $w(0)$ die groot genoeg is" |
| 13 | Opgave 3 intro "naarmate de run langer wordt", 3(a) "De DOP853-runs", 3(b) "naarmate de run langer wordt", "Een langere run ... onze runs", 5(d) "Onze runs" (three times) | minor | Stand-alone English word "run". | "naarmate de berekening langer loopt", "De berekeningen met DOP853", "Een langere berekening ... onze berekeningen", "Onze berekeningen" |
| 14 | Opgave 5 intro, "geeft hier een hint van" | minor | Calque of "is a hint of this". | "wijst hier al op" |
| 15 | Opgave 2(b) "(... dit is de hooivorkbifurcatie van de aantekeningen)", Opgave 4(c) "de twee vaste punten van een transkritische bifurcatie", Opgave 5(a) "de vermenigvuldigingsfactor van de 2-cyclus" | minor | First uses on the page without the English term in brackets. | "de hooivorkbifurcatie (pitchfork bifurcation) van de aantekeningen"; "een transkritische bifurcatie (transcritical bifurcation)"; "de vermenigvuldigingsfactor (multiplier) van de 2-cyclus" |

Overall: the set is faithful; every box, choice order and piece of mistake feedback matches the English, and the hints and solutions keep their physics. The findings are all minor: mostly the fixed compounds "instabiele knoop/spiraal", plus two pronoun references, "run", and a few small wording and bracket points.

Note on the English page: the Formula label "Eigenvalues of a 2 × 2 system" has "2 × 2" as plain text, and several Answer choices hold plain-text maths ("θ → −θ with w kept", "a = 0.60", "(i) r cos x", "(iii) exp(−r x)", "(ii) r x − x³"); the orchestrator may decide whether choices should use $…$.

## Resolution (2026-12-05, by the translator)

1. Applied: "een instabiele knoop" (p1b-00, p1b-20) and "een instabiele spiraal" (p1b-m20, p1b-13); choice order and indexes unchanged.
2. Applied: "instabiele knopen" (p2b-c).
3. Applied: p4b-type choices "een instabiele knoop", "een instabiele spiraal"; solution "een **instabiele spiraal** voor $0 < a < 2$, een instabiele ontaarde knoop (degenerate node) bij $a = 2$ ..., een instabiele knoop voor $a > 2$" ("$a > 0$: labiel;" for the fixed point in general stays).
4. Applied: "van een stabiele in een instabiele spiraal".
5. Applied: "$a$ waarbij hij een knoop wordt:".
6. Applied: "Die wortel is weggehaald bij het delen door x."
7. Applied: "Grootste absolute waarde van $w$ op de stroboscooptijden"; hint "de grootste absolute waarde van $w$".
8. Applied: "daartussen lussen die door het laagste punt en om beide centra heen zwaaien".
9. Applied: "Het verschil tussen de twee is $ma^2\omega_0^2\sin^2\theta$".
10. Applied: "heeft ze een hamiltoniaan (Hamiltonian; paragraaf 7.3.2, pagina 172)".
11. Applied: "waardoor een van de twee wegvalt".
12. Applied: "een met een beginwaarde $w(0)$ die groot genoeg is".
13. Applied: every "run(s)" is now "de berekening(en)": "naarmate de berekening langer loopt" (twice), "De berekeningen met DOP853", "Een langere berekening ... onze berekeningen", "Onze berekeningen" (three times in 5(d)).
14. Applied: "wijst hier al op".
15. Partly applied: "een transkritische bifurcatie (transcritical bifurcation)" and "de vermenigvuldigingsfactor (multiplier) van de 2-cyclus". Not applied for "hooivorkbifurcatie (pitchfork bifurcation)" in 2(b): that use is inside a bracketed aside, where no English-term bracket may go (orchestrator rule); the only later use is inside an answer-box choice (p4c-name), so the term stays unbracketed.

Also applied (orchestrator decision): "unstable direction" at the saddle is now "instabiele richting" (statement of 1(c), label of p1c-s1, solution of 1(c)).

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("11a4875e32a0", equal to nl:hash). status: draft.
