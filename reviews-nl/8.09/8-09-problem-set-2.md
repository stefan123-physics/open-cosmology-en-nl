Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-2.mdx / content-nl/year-4/8.09/8-09-problem-set-2.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for $\mathcal{F}$ with the same six letters; 1(b) for $\ddot\theta$, for $L_z(t)$ with `Lz0`, and for "de veranderingssnelheid van de energie $E = T + V$" (choices in the English order, so `answer={1}` still points to −2𝓕). 2(a) asks for $\dot z(z)$ and $Z_\theta$ in $a$, $b$, $m$, $z$, $v_0$, $h$; 2(b) for $L_z(z)$. 3(a) for $\dot\phi$ in `R`, `r`, `thd`; 3(b) for $\ddot\theta$ and the size of the friction force; 3(c) for $\lambda_1$ and the angle "in graden, als decimaal getal" (`unit="graden"`, as in reviewed 8.01 sets); 3(d) for the slipping angle in degrees at $\mu_s = 0.50$. 4(a) keeps its four choices in order (`answer={2}` is still the heaps); 4(b) $y(x)$ in `c`, `x`, `x0`; 4(c) the height in metres of the lowest point, smaller sag. 5(a) $I_\text{cm}$; 5(b) the choice (order kept); 5(c) $\dot\theta^2$ while touching the wall; 5(d) the height of the upper end, the angle in degrees and the time in seconds; 5(e) $\ddot\theta$; 5(f) $\lambda_2$ after the wall; 5(g) the landing time in seconds. Every `expr`, `value`, `vars`, `tolerance` and mistake `expr` is unchanged, and all 17 mistake notes say the same as in English. parity.py: OK. Control-character grep: nothing. No em dashes; the only prose decimals (Plot caption "35,3°") have commas; the other point decimals are inside `$...$` or are section and course numbers.

The two Step titles with maths ("De vergelijking voor $z$", "Eén vergelijking voor $\theta$") match the English, which already has them in `$...$`; the calcs file quotes neither title.

spotcheck.py hits:
- "geen arbeid (work)" not at first use: the first use is the quiz choice of 1(b), where a bracket may not go; the bracket at the first prose use (2(a) "Het idee") is right.
- "homogene (uniform)" not at first use: the earlier "homogene functies" (Euler's theorem, 1(b)) is a different term (homogeneous). Right as it is.
- "kinetische energie (kinetic energy)" not at first use: the earlier uses are mistake notes (3(b), 3(c)), where no bracket goes; the bracket at the first prose use (5(a)) is right.
- "muur (langs  )": false hit on "(langs $+x$)".

The translator's open points:
- No decimal typing example in "Zo geef je antwoord": right. The English has none, and adding one would add text.
- "p. 2" and "p. 3" in quotes: keep. STIJL §5a bans "p." as an abbreviation in prose, but here the sentence quotes the sheet's printed numbers, which the reader sees untranslated in every `at=` citation ("Problem 1(a), p. 2 (our own solution)"). Reviewed Dutch sets do the same (8.044 Problem Sets 1, 2 and 10, 8.033 Problem Set 1, 8.04 Problem Set 3).
- Plain Unicode maths in two answer choices ("−𝓕, …", "y₁ en y₂"): inherited from the English; choices are not among the attributes the KaTeX rule covers, so nothing to change on the Dutch page (see the note on the English at the end).
- Brackets in Formula labels ("de hoekversnelling (angular acceleration)", "de kettinglijn (catenary)"): fine; reviewed pages put the first-use bracket in a label when the label is the first use (8.09 calculus-of-variations-review, 18.01 sets). Brackets right after link text (introduction) follow the run rules.
- "een oplossing als integraal (quadrature)": acceptable and clear; "een oplossing in de vorm van een integraal (quadrature)" would read a little smoother, optional.
- "het overspannen deel" for "the span": see finding 9.
- "de vervaltijd": right; it is the term chosen for "decay time" in the 8.03 set (TERMEN), and here it is the e-folding time of $L_z$.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, Formula label "De vergelijkingen van Euler en Lagrange met wrijving" (first use; again in the 1(b) hint) | minor | The English term in brackets is missing at the first use; the reviewed 8.09 lessons all give it. | "De vergelijkingen van Euler en Lagrange (Euler–Lagrange equations) met wrijving" |
| 2 | Introduction, keuzes for Problem 5: "voor en nadat de ladder loskomt van de muur" | minor | "voor en nadat" is not correct Dutch (the elliptic form is "voor- en nadat"); clearer written out. | "voordat en nadat de ladder loskomt van de muur" |
| 3 | Opgave 1, intro: "Een kleine bol met massa $m$ hangt aan een vast punt aan een massaloze staaf met lengte $\ell$." | minor | Two "aan" phrases in a row read clumsily. | "Een kleine bol met massa $m$ hangt aan een massaloze staaf met lengte $\ell$, die aan een vast punt is opgehangen." |
| 4 | 1(a) Controle: "gaat de energie zelfs verloren met $2\mathcal{F}$ per tijdseenheid" | minor | "in fact" means "indeed / actually", not "even"; "zelfs" strengthens. | "gaat de energie in feite verloren met $2\mathcal{F}$ per tijdseenheid" |
| 5 | Opgave 2, intro: "zodat hij om de $z$-as windt en ondertussen wijder wordt" | minor | "winden" in this sense is reflexive. | "zodat hij zich om de $z$-as windt en ondertussen wijder wordt" |
| 6 | 2(b), mistake note: "Dat houdt ż = v0 de hele weg" | minor | Calque of "keeps ż = v0 all the way". | "Daarin blijft ż de hele weg gelijk aan v0" |
| 7 | Opgave 3, intro: "in dezelfde zin geteld als $\theta$"; 3(a) box text "geef de snelheid $\dot\phi$ waarmee de hoepel draait"; 5(f) Formula label "de hoeksnelheid na de muur" | minor | "zin" for the sense of rotation is rare outside formal maths; "de snelheid" for a rate of turning is vague; and "hoeksnelheid" first appears in the 5(f) label without its English term. | "in dezelfde draairichting geteld als $\theta$"; "geef de hoeksnelheid (angular speed) $\dot\phi$ waarmee de hoepel draait" (then the 5(f) label needs no bracket) |
| 8 | 3(b) "Het idee": "Net als op het hellend vlak van de les"; 3(d): "voor een wrijvingscoëfficiënt (coefficient) $\mu_s = 0.50$" | minor | "hellend vlak" has no English term at its first use (the lesson gives "hellend vlak (ramp)"); the bracket "(coefficient)" does not match the Dutch compound. | "Net als op het hellend vlak (ramp) van de les"; "voor een wrijvingscoëfficiënt (coefficient of friction) $\mu_s = 0.50$" |
| 9 | Opgave 4: "het overspannen deel" (4(a) third choice, "Het idee", Step "De energie", its Formula label, Step "Een vrije lengte"; 4(c) Step "Gelijke hoogten") | minor | "overspannen" is first read as the adjective "overstrained", so "het overspannen deel" is ambiguous; Dutch has a plain noun for the span. | "het deel tussen de katrollen" throughout (label: "Opgave 4(a): de energie van het deel tussen de katrollen"); "de overspanning" would also do |
| 10 | 3(c) Step "De snelheid": "(de helft van het middelpunt, de helft van het draaien)" | minor | "de helft van het middelpunt" reads as "half of the centre". | "(de helft uit de beweging van het middelpunt, de helft uit het draaien)" |
| 11 | 5(a) Controle: "zoals de verschuivingsstelling (parallel-axis theorem) vereist"; 5(c) Controle "de controle met de verschuivingsstelling" | minor | TERMEN and the reviewed 8.01 sets use "de verschuivingsstelling van Steiner". | "zoals de verschuivingsstelling van Steiner (parallel-axis theorem) vereist"; "de controle met de verschuivingsstelling van Steiner" |
| 12 | 5(a) Step "De lagrangiaan en de dwangvoorwaarden": "zolang de contactkracht duwt" | minor | First use of "contactkracht" without the English term (8.01 gives "contactkracht (contact force)"). | "zolang de contactkracht (contact force) duwt" |
| 13 | 5(b) "Het idee": "die in haar dwangvoorwaarde staat … waar ze via haar arm (lever arm) werkt" | minor | Pronoun gender: TERMEN gives "de multiplicator van Lagrange (hij)". | "die in zijn dwangvoorwaarde staat, en in de vergelijking voor $\theta$, waar hij via zijn arm (lever arm) werkt" |
| 14 | 5(c) Step "De tijd": "maar alleen zoals $1/\sqrt{…}$" | minor | "alleen zoals" is awkward for "only as" (the way it diverges); "alleen als" would read as "only if". | "maar gedraagt zich daar alleen als $1/\sqrt{\cos\theta_0\,(\theta_0 - \theta')}$, dus de integraal is eindig" |
| 15 | 5(f) Controle: "(optioneel onderdeel (g))" | minor | Missing article. | "(het optionele onderdeel (g))" |

Overall: a faithful and careful translation. Every statement asks what its box checks, all answers, choices and mistake notes are intact, and hints and solutions say the same as the English. The findings are all minor: four missing or mismatched first-use brackets, one term that should follow TERMEN (Steiner), a pronoun gender for "multiplicator", the ambiguous "het overspannen deel", and a few calques.

Note on the English page (not a finding on the Dutch): two answer choices keep plain Unicode maths ("−𝓕, minus the dissipation function" and the others of 1(b); "y₁ and y₂" in 4(a)). Choices are not among the attributes that `content:check` requires in `$...$`, so this is only for the owner's information.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: Formula label "De vergelijkingen van Euler en Lagrange (Euler–Lagrange equations) met wrijving". |
| 2 | Applied: "voordat en nadat de ladder loskomt van de muur". |
| 3 | Applied: "Een kleine bol met massa $m$ hangt aan een massaloze staaf met lengte $\ell$, die aan een vast punt is opgehangen." |
| 4 | Applied: "gaat de energie in feite verloren met $2\mathcal{F}$ per tijdseenheid". |
| 5 | Applied: "zodat hij zich om de $z$-as windt". |
| 6 | Applied: mistake note "Daarin blijft ż de hele weg gelijk aan v0; …". |
| 7 | Applied: "in dezelfde draairichting geteld als $\theta$"; 3(a) "geef de hoeksnelheid (angular speed) $\dot\phi$ waarmee de hoepel draait" (the box still asks for $\dot\phi$); the 5(f) label is unchanged. |
| 8 | Applied: "Net als op het hellend vlak (ramp) van de les"; "voor een wrijvingscoëfficiënt (coefficient of friction) $\mu_s = 0.50$". |
| 9 | Applied in all seven places: "het deel tussen de katrollen" (4(a) third choice, "Het idee", Step "De energie", its Formula label "Opgave 4(a): de energie van het deel tussen de katrollen", Step "Een vrije lengte"; 4(c) Step "Gelijke hoogten"). The choice keeps its place, so `answer={2}` is unchanged. |
| 10 | Applied: "(de helft uit de beweging van het middelpunt, de helft uit het draaien)". |
| 11 | Applied: "de verschuivingsstelling van Steiner (parallel-axis theorem)" in 5(a), and "de controle met de verschuivingsstelling van Steiner" in 5(c). |
| 12 | Applied: "zolang de contactkracht (contact force) duwt". |
| 13 | Applied: "die in zijn dwangvoorwaarde staat, en in de vergelijking voor $\theta$, waar hij via zijn arm (lever arm) werkt". |
| 14 | Applied: "maar gedraagt zich daar alleen als $1/\sqrt{\cos\theta_0\,(\theta_0 - \theta')}$, dus de integraal is eindig". |
| 15 | Applied: "(het optionele onderdeel (g))". |
| Optional point (quadrature) | Applied: "een oplossing in de vorm van een integraal (quadrature)". |

Every statement still asks what its answer box checks; no attribute, expr or value was changed.

parity.py: OK. spotcheck.py: the four hits the review explains, plus three false hits: "integraal (quadrature)" (the bracket glosses the whole phrase "een oplossing in de vorm van een integraal", the term quadrature, not the word integraal), and two pronoun hits at 5(b) "zijn dwangvoorwaarde … hij … zijn arm", which refer to "elke multiplicator" (hij), as finding 13 asks. Control-character grep: nothing. status: draft.
