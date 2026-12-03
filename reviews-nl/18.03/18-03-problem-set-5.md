Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-5.mdx / content-nl/year-2/18.03/18-03-problem-set-5.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 17(a) asks which values of $R$, $C$, $V_0$ put $I$ in phase with $V$ at $L = 500$ mH, $\omega = 200$ rad/s; 17(b) for $C$ as a formula and, in our own box, $C$ "in μF" for $L = 200$ mH, $\omega = 500$ rad/s; 17(c) for $\omega$ "in rad/s (op 2 rad/s nauwkeurig)", the amplitude "in ampère (2 significante cijfers)" and the phase lag "in radialen (op 0,05 nauwkeurig)"; 17(d) for $A(\omega)$, $\omega_r$, $I_r$. 18 asks for $\zeta$ in $n$ and $\alpha$, then $\zeta$ for $n = 10$ (4 significante cijfers) and the ratio exact/approximation (6 decimalen). 20(a) for the parity and which terms; 20(b) for $a_1$, $a_2$, $a_3$ (3 decimalen), $a_5$; 20(c) for the rms distance to $\cos t$ alone (3 decimalen) and the best $a_3$ with $a_1$ stuck at 0,5. 21(a) to (f) ask for the same coefficients, constants and smallest periods with the same precision. All mistake hints say what the English ones say.

The choices rewritten as subordinate clauses or predicates keep their truth values. p17-a: "… is de stroom in fase met de spanning als" + "C ongeveer 50 μF is, wat R en V₀ ook zijn" (right), "R ongeveer 100 Ω is, wat C en V₀ ook zijn", "C ongeveer 20 μF en R tegelijk ongeveer 100 Ω is" (the shared "is" is acceptable Dutch gapping), "V₀ groot genoeg is, wat R en C ook zijn" (all wrong, as in English). p21-b: "Vergeleken met … is de reeks voor periode $4\pi$" + "dezelfde reeks: alleen de nummering van haar termen verandert" (right) and three "een reeks …" predicates (wrong); only choice 3 reads clumsily (finding 9). p20-a-parity, p20-a-terms and p20-c-indep are also faithful. parity.py: OK.

The terms I was asked to judge:
- "de trilling" for a cycle ("in $n$ trillingen (cycles)", "Eén trilling duurt $2\pi/\omega_d$"): good. In Dutch physics one trilling is one full cycle (trillingstijd = time of one trilling), and the English itself says "$n$ full oscillations". The same word means "oscillation" in "gedempte trillingen (damped oscillations)" in the intro, but the sense is always clear. The spotcheck hit "trillingen (cycles) not at first use" is that intro phrase, a different term; no finding.
- "de RLC-serieschakeling": correct Dutch, and "de kring" for "the circuit" around it is fine. 8.02 says "een RLC-kring in serie" (driven-rlc-circuits, Set 9) and this page's own intro link says "de RLC-kring". Acceptable; the term list could note both (see report).
- "de weerstandswaarde (resistance)": good choice. TERMEN gives "de weerstand" for both resistor and resistance; here it avoids "een weerstand met weerstand $R$". Keep, for this construction only.
- "de dempingsverhouding (damping ratio)": good, standard.
- "de benadering van ingenieurs": understandable but split awkwardly around the formula (finding 3).
- "de doelfunctie (target function)": acceptable. In optimisation "doelfunctie" is the objective function, but the page defines it at once as the curve the sum must approach, and then says "het doel" and "de doelkromme". Keep.
- "de kwadratisch gemiddelde afstand" (root mean square) vs "de gemiddelde kwadratische afstand" (mean square, the label of the $D^2$ formula): the distinction is right. "Kwadratisch gemiddelde" is the standard Dutch name for the rms; "gemiddelde kwadratische afstand" is the mean of the squared difference, which is what $D^2$ is. TERMEN's "de effectieve waarde (rms)" is for electrical quantities and does not fit a distance between functions. The two phrases are easy to mix up; the definition right after the first and the $D^2$ in the second make them clear enough.
- "de complexe vervangende vergelijking": correct meaning; Dutch word order is smoother as "de vervangende complexe vergelijking" (finding 4). No other Dutch 18.03 page uses a term for "complex replacement".
- "de voorwaarde … voor fasegelijkheid": "fasegelijkheid" is rare; the page elsewhere says "in fase" (finding 6).
- Short plot labels ("doel", "som", "verschoven", "8 termen", "3 sinussen", "2 termen", "V/100", "RI/V₀"): good and short; "verschoven" is three letters longer than "shifted", which the label layout check will judge.

Spot check: the two bracket hits ("invoer (input)" after "de stelling van de exponentiële invoer" in a name, and "trillingen (cycles)") are fine as they are. The three "haar/die?" hits are correct: line 221 "zijn reële en imaginaire deel" refers to "een complex getal"; line 397 "Zijn doel" refers to de Mathlet, which line 28 also calls "hij" (consistent); line 544 is a verb. The "maths as plain text" hits mirror the English (note at the end).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | summary: "uit het aantal trillingen waarin een trilling tot de helft uitdempt" | minor | "uitdempen" means dying out; "tot de helft uitdempen" is odd, and it is the amplitude that halves. | "uit het aantal trillingen waarin de amplitude van een trilling halveert" |
| 2 | 17(a) "Onze grafiek voor dit experiment…": "Zodat beide krommen op één schaal passen, laat ze …" | minor | "Zodat" opening a sentence is a calque of "So that". | "Om beide krommen op één schaal te laten passen, laat ze $V/V_0$ (gestreept) en $RI/V_0$ zien." |
| 3 | Problem 18 statement "vergelijk de exacte waarde met de benadering $\alpha/n$ van ingenieurs"; mistake hint "Dat is de benadering van ingenieurs" | minor | "van ingenieurs" after the formula reads as if $\alpha/n$ belongs to engineers in general; the compound is more natural. | "met de ingenieursbenadering $\alpha/n$"; "Dat is de ingenieursbenadering, goed als ζ klein is." |
| 4 | 17(b) Formula label "De complexe vervangende vergelijking" | minor | "complexe vergelijking" is the unit; the adjective order reads stiffly. | "De vervangende complexe vergelijking" |
| 5 | 17(a) Uitwerking "Het idee": "tot haar nuldoorgangen op die van de spanning liggen" | minor | Pronoun gender: the page treats "de stroom" as hij/zijn everywhere else ("loopt hij achter", "zijn amplitude"). | "tot zijn nuldoorgangen op die van de spanning liggen" |
| 6 | 17(d) "De grootste amplitude en de faseachterstand": "is de voorwaarde $1/C = L\omega^2$ voor fasegelijkheid uit onderdeel (b)" | minor | "fasegelijkheid" is a rare coinage; the page says "in fase" everywhere else. | "is de voorwaarde $1/C = L\omega^2$ uit onderdeel (b), waarbij de stroom in fase is met de spanning, dus …" |
| 7 | 17(d) "Waar de amplitude het grootst is": "(De uitwerking van MIT drukt … af …, een drukfout; zijn volgende formule is de juiste.)" | minor | "de uitwerking" is a de-word; line 911 says "De uitwerking van MIT eindigt haar reeks". | "haar volgende formule is de juiste" |
| 8 | 17(d) "Controleer het resultaat": "Iets ernaast geeft de formule voor $A(\omega)$ minder" | minor | "ernaast" loses "to either side" and is vague. | "Iets links en rechts daarvan geeft de formule voor $A(\omega)$ minder" |
| 9 | 21(b) choice 3: "een reeks met dezelfde termen met de halve coëfficiënten" | minor | "met … met" in a row; "de halve coëfficiënten" is clipped. Meaning (wrong choice) unchanged. | "een reeks met dezelfde termen, maar met coëfficiënten die half zo groot zijn" |
| 10 | Problem 18 second hint: "Vul $n$ van deze tijden in in de exponentiële factor" | minor | "in in" is clumsy. | "Vul de tijd van $n$ trillingen in de exponentiële factor in" |
| 11 | Problem 18 Uitwerking "Het idee": "De exponentiële factor neemt af met de vervalconstante $\zeta\omega_n$" | minor | "afnemen met X" reads as "decrease by the amount X"; the English means "decays at the rate". | "De exponentiële factor neemt af met de vervalconstante $\zeta\omega_n$ per tijdseenheid" or better "De exponentiële factor heeft de vervalconstante $\zeta\omega_n$" |
| 12 | 20(a) "Waarden op het oog": "als je de tekens en de ruwe grootten gevonden hebt, en dat de even termen niet nodig zijn" | minor | Broken coordination: "gevonden hebt … en dat …" has no verb for the dat-clause. | "als je de tekens en de ruwe grootten gevonden hebt en gezien hebt dat de even termen niet nodig zijn" |
| 13 | 20(a) "Even, dus cosinussen": "Haar gemiddelde over een periode is nul" | minor | After "Een even functie heeft alleen cosinustermen" the pronoun points to "een even functie", not to the target. | "Het gemiddelde van het doel over een periode is nul" |
| 14 | 20(c) "Onze grafiek…": "toetsen de twee lessen die MIT uit dit onderdeel trekt"; Uitwerking: "Dit zijn de twee lessen die MIT bij dit onderdeel noemt" | minor | On this site "les" means a lesson page (the intro says "Deze set oefent zeven lessen"); here it means a conclusion. | "toetsen de twee conclusies die MIT uit dit onderdeel trekt"; "Dit zijn de twee conclusies die MIT bij dit onderdeel noemt" |

Overall: a faithful and accurate translation with no meaning, maths or number errors; every statement, choice and mistake hint asks and says what its English counterpart does, with the same quantities, units and precision, and the rewritten choices of p17-a and p21-b keep their right and wrong answers. The requested terms are good (trilling for a cycle, RLC-serieschakeling, weerstandswaarde, dempingsverhouding, doelfunctie), and the rms / mean-square pair is distinguished correctly. The findings are style: a few calques ("Zodat", "tot de helft uitdempt", "neemt af met"), three pronoun slips, the rare "fasegelijkheid", and "lessen" for MIT's conclusions.

Note on the English page (maths as plain text in titles, labels and captions, not a finding on the Dutch): Step titles "When is the real part a positive multiple of sin ωt?", "The decay over n cycles", "Write f with the square wave"; Formula labels "Half the amplitude after n cycles", "The target function B", "Fourier series of the target B", "Sine coefficients for period 4π", "The square wave as a function of period 4π"; captions "The target function B (dashed) and the sum a₁ cos t + … + a₅ cos 5t … from −π to π", "The function 1 + 2 sq(2πt) … between 3 and −1 with period 1", "The triangle wave g … (4/π)(sin t − sin 3t/9)"; and the unit "rad/s", "mH", "μF" after `$…$` in labels, which spotcheck flags but is the site's rule (units outside the maths). The Dutch mirrors all of them, so both should get `$…$` together.

## Resolution (2026-12-03, by the translator)

- 1: applied: "uit het aantal trillingen waarin de amplitude van een trilling halveert".
- 2: applied: "Om beide krommen op één schaal te laten passen, laat ze …".
- 3: applied with "de ingenieursbenadering" (orchestrator decision), in the Problem 18 statement and the first mistake hint of p18-zeta.
- 4: applied: "De vervangende complexe vergelijking" (orchestrator decision).
- 5: applied: "tot zijn nuldoorgangen".
- 6: applied as suggested ("uit onderdeel (b), waarbij de stroom in fase is met de spanning, dus …").
- 7: applied: "haar volgende formule".
- 8: applied: "Iets links en rechts daarvan".
- 9: applied: "een reeks met dezelfde termen, maar met coëfficiënten die half zo groot zijn" (still the wrong choice, index unchanged).
- 10: applied: "Vul de tijd van $n$ trillingen in de exponentiële factor in".
- 11: applied with the second suggestion: "De exponentiële factor heeft de vervalconstante $\zeta\omega_n$".
- 12: applied as suggested.
- 13: applied: "Het gemiddelde van het doel over een periode is nul".
- 14: applied: "conclusies" in both places.
- Lecture 17 terms aligned with the reviewed lesson fourier-series-particular-solutions: "uitrekken" became "oprekken" (summary, intro link, last-section table, 21(d) "Het idee") and "de uitgerekte blokgolf" became "de opgerekte blokgolf"; "verschuiven" already matched.

Nothing an answer box checks was changed; the English page was not changed.

parity.py: OK. spotcheck.py: the two bracket hits and three "de som" hits the review judged fine, plus the "maths as plain text" hits that mirror the English page. status: draft.
