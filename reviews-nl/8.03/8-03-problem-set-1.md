Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-1.mdx / content-nl/year-2/8.03/8-03-problem-set-1.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): $y_0$ in $m$, $g$, $k$; 2(a) to 2(c): the three real functions $x$, $v$, $a$ of `t`, with zero integration constants; 2(d): amplitude and phase of the **velocity** with $0 \le \phi_v < 2\pi$; 2(e) and 2(f): amplitude and phase of the **displacement**, same range, radians; 3(a) to 3(c): $\omega$, $A$, $x(t)$ in $v$, $K$, $M$; 3(d): $\phi$ in $-\pi < \phi \le \pi$, "met het teken"; 4(a): the choice (choices translated, order kept); 4(b): $\omega_a$, $\omega_b$; 4(c): $\xi_c/a$ "als getal"; 5(a), 5(b): $\ddot\theta$ and $\omega$; 5(c): $\theta_{\max}$ in degrees (`unit="graden"`, as on 14 earlier Dutch pages) and $T$; 5(d)(i): $V(\theta)$ with the zero at the lowest point; 5(e): $\ddot x$ in $x$ and $v$; 5(g): $x_{\max}/L$. All match the English, with the same conditions and precision, and every mistake hint says what the English one says. parity.py: OK. translatedFrom "986b647fdfff" equals `nl:hash`. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages.

The terms I was asked to judge:
- "de Taylorredenering" (intro, 1(c), 4(b) hint, 5(d)(ii)): understandable, but a new compound; the reviewed lesson harmonic-oscillator says "het argument met de Taylorontwikkeling" for the same "Taylor argument" (finding 4).
- "de reële/complexe voorstelling": right for "representation" (standard in Dutch maths and electrical engineering), used consistently; "schrijfwijzen" in the summary is fine for "ways of writing". Keep.
- "het touwtje": correct Dutch, but the reviewed lesson coupled-pendulums-beats uses "het touw" for the pendulum's string (finding 5).
- "de hangstand": unusual (it is mainly a gymnastics word); the reviewed lessons use "de evenwichtsstand", and the hanging position is exactly the equilibrium position (finding 3).
- "de uitrekking" for the stretch: right, as in harmonic-oscillator. Keep.
- "de uitslagen" for swings: right and as in harmonic-oscillator ("bij kleine uitslagen"); only "een uitslag met amplitude $x_0$" is doubled (finding 12).
- "de hoofdterm (leading term)": good, bracket at its first use (5(d)(ii)). Keep.
- "uit fase" for "out of step": as decided and as in the harmonic-oscillator summary ("uit fase raken"). Keep.
- "de zwaartekracht" for weight: as TERMEN besluit 24. Keep.
- `unit="graden"`: as 14 earlier Dutch pages. Keep.
- "(pendulum)" in the Exercise title "De slinger (pendulum)": the title is the first use in the body (no earlier prose names the pendulum), and labels with an English bracket have precedents; it is the only Exercise title with one, but moving it would mean adding words to the statement. Acceptable; keep.
- "Relatieve fout van de kleinehoekbenadering (small-angle approximation)": long, but it is the first use of the decided term on the page and labels with brackets have precedents ("Het omgekeerde van de versterking (gain)"). Acceptable; keep.

Spot check: the bracket hit "voorstelling (real representation)" is a different term from the earlier "complexe voorstelling (complex representation)", so both brackets are right; "slinger (alleen zwaartekracht)" is a false hit; the two pronoun hits at line 196 ("haar eerste en tweede afgeleide") refer to "de uitwijking": correct.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 2(e) mistake hint "gamma*w": "een snelheid gedeeld door een grootheid per tijdseenheid"; 3(b) mistake hint "v*sqrt(3*K/M)": "met een grootheid per tijdseenheid"; 5(b) mistake hints "sqrt(L/g)" and "sqrt(g*L)": "geen grootheid per tijdseenheid" | error | "rate" here means a quantity with the unit 1/s. "Een grootheid per tijdseenheid" also covers a speed (metres per second), so the units argument no longer works, and in the "sqrt(g*L)" hint it contradicts itself ("een snelheid, geen grootheid per tijdseenheid"). | "een snelheid gedeeld door een grootheid met de eenheid 1/s"; "met een grootheid met de eenheid 1/s"; "een tijd, geen grootheid met de eenheid 1/s"; "een snelheid, geen grootheid met de eenheid 1/s" |
| 2 | 1(b) Step "Meet vanaf de hangstand": "De constante $y_0$ heeft geen afgeleide naar de tijd (time derivative)" | minor | Reads as "has no derivative" (not differentiable); the English means the derivative is zero. | "De afgeleide naar de tijd (time derivative) van de constante $y_0$ is nul, dus $\ddot y = \ddot u$, en" |
| 3 | 1(b) hint, Step title and label "Bewegingsvergelijking rond de hangstand", 1(b) check: "de hangstand" | minor | Unusual word; the hanging position is the equilibrium position, the lessons' term. | "de evenwichtsstand" (Step title "Meet vanaf de evenwichtsstand", label "Bewegingsvergelijking rond de evenwichtsstand"); then "(equilibrium position)" moves from Problem 3 to the first use in the 1(b) hint |
| 4 | Intro, 1(c) "Met energie", 4(b) hint, 5(d)(ii) "Het idee": "de Taylorredenering (Taylor argument)" | minor | New compound; the reviewed lesson says "het argument met de Taylorontwikkeling". | "het argument met de Taylorontwikkeling (Taylor argument)"; later "het argument met de Taylorontwikkeling van de les" |
| 5 | Problem 5 statement, 5(d)(i) hints, 5(e) hints and solution: "het touwtje" | minor | The reviewed lesson coupled-pendulums-beats uses "het touw" for the string of a pendulum. | "een massaloos touw (string)", "het touw" throughout |
| 6 | "Zo geef je antwoord", last paragraph: "vergelijk haar met je eigen werk en beoordeel het zelf" | minor | "het" has no clear antecedent, and the parts say "beoordeel jezelf" for the same "mark yourself". | "vergelijk haar met je eigen werk en beoordeel jezelf" |
| 7 | Problem 2 intro: "neem dan de integratieconstanten nul"; 2(e) "Neem de integratieconstante nul"; 2(f) "Neem beide integratieconstanten nul" | minor | "nul nemen" is clipped Dutch. | "kies dan de integratieconstanten gelijk aan nul"; "Kies de integratieconstante gelijk aan nul"; "Kies beide integratieconstanten gelijk aan nul" |
| 8 | 3(d) Uitwerking "Het idee": "dat met het constante tempo $\omega$ ronddraait" | minor | "tempo" for a rotation rate is translation-ese. | "dat met de constante hoeksnelheid $\omega$ ronddraait" |
| 9 | 3(b) Step "Met energie": "bevatten beide veren samen $\tfrac12(K + 2K)A^2$" | minor | "store" (energy) is "opslaan", not "bevatten". | "hebben beide veren samen $\tfrac12(K + 2K)A^2$ opgeslagen" |
| 10 | 4(b) statement: "(4 punten voor elk.)" | minor | Clipped calque of "for each". | "(4 punten per frequentie.)" |
| 11 | 5(c) hint 1: "Stel die gelijk aan 0,01, en los haar numeriek op"; Step "De trillingstijd": "en dat gaat mis bij een grote amplitude" | minor | "los haar op" solves the error, not the equation; "gaat mis" is colloquial for "fails". | "Stel die gelijk aan 0,01, en los de vergelijking numeriek op"; "en dat geldt niet meer bij een grote amplitude" |
| 12 | 5(g) Step "De snelheidsterm": "Bij een uitslag met amplitude $x_0$" | minor | Doubled: an "uitslag" is itself the amplitude. | "Bij een slingerbeweging met amplitude $x_0$" |
| 13 | 5(e) hint 2: "(de radiale vergelijking (radial equation))" | minor | Nested brackets. | "(de radiale vergelijking, radial equation)" |

Overall: a faithful and accurate translation; every statement, choice and mistake hint asks and says what the English does, and the physics wording is right throughout. The one error is "rate" rendered as "grootheid per tijdseenheid" in four unit hints, which breaks the units argument (and contradicts itself for $\sqrt{gL}$). The other findings are terms that drift from the reviewed lessons ("hangstand", "Taylorredenering", "touwtje") and a few clipped or calqued phrases.

Note on the English page (not a finding on the Dutch): the four labels the translator changed ("Where the cubic term in $V$ would matter", "Pendulum: exact equation of motion in $x$", "Pendulum: equation of motion in $x$ for small $x$", "Pendulum: range of $x$ for the small-$x$ equation") are correct TeX, mean what the formulas show, and their Dutch labels carry the same maths. plain-maths.mts reports 0 plain-text formulas and 0 TeX errors on the English page; I found no other plain-text maths in titles, labels or captions.

## Resolution (2026-12-03, by the translator)

- 1 (error): applied, as the orchestrator decided: "een grootheid met de eenheid 1/s" in all four mistake hints (gamma*w, v*sqrt(3*K/M), sqrt(L/g), sqrt(g*L)).
- 2: applied: "De afgeleide naar de tijd (time derivative) van de constante $y_0$ is nul, dus $\ddot y = \ddot u$, en".
- 3: applied (orchestrator decision): "de evenwichtsstand" in the 1(b) hint, the Step title "Meet vanaf de evenwichtsstand", the label "Bewegingsvergelijking rond de evenwichtsstand" and the 1(b) check; "(equilibrium position)" moved to the first use in the 1(b) hint and removed from Problem 3.
- 4: applied (orchestrator decision): "het argument met de Taylorontwikkeling (Taylor argument)" in the intro, and "het argument met de Taylorontwikkeling van de les" in 1(c), the 4(b) hint and 5(d)(ii).
- 5: applied (orchestrator decision): "het touw" throughout, "een massaloos touw (string)".
- 6: applied: "beoordeel jezelf".
- 7: applied: "kies dan de integratieconstanten (integration constants) gelijk aan nul"; "Kies de integratieconstante gelijk aan nul"; "Kies beide integratieconstanten gelijk aan nul".
- 8: applied: "met de constante hoeksnelheid $\omega$".
- 9: applied: "hebben beide veren samen $\tfrac12(K + 2K)A^2$ opgeslagen".
- 10: applied: "(4 punten per frequentie.)".
- 11: applied: "los de vergelijking numeriek op"; "en dat geldt niet meer bij een grote amplitude".
- 12: applied: "Bij een slingerbeweging met amplitude $x_0$".
- 13: applied: "(de radiale vergelijking, radial equation)".

Nothing an answer box checks was changed; the English label fixes and translatedFrom "986b647fdfff" are kept.

parity.py: OK. spotcheck.py: the same four hits as in the review (two pronoun hits at line 196, "haar" = de uitwijking, correct; the bracket hits "voorstelling (real representation)" and "slinger (alleen zwaartekracht)", both false). plain-maths.mts: 0 plain-text formulas, 0 TeX errors. status: draft.
