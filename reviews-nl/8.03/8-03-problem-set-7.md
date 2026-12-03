Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-7.mdx / content-nl/year-2/8.03/8-03-problem-set-7.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): $\lambda_c$ "uitgedrukt in $T$, $\rho$ en $g$" and $T$ in N/m; 1(b) and 1(c): $v_p$ and $v_g$ in $g$ and $h$, then in $g$ and $k$; 1(d): $v_p$ and $v_g$ in $T$, $\rho$ and $k$; the three dispersion choices are translated identically in all three parts, order kept (answers 0, 1, 2 still right: "Niet dispersief …", "langere golven gaan sneller, … kleiner", "kortere golven gaan sneller, … groter"). 2(a): lower and higher $\omega$ in $10^4$ s⁻¹, "Er zijn er twee: geef ze allebei"; 2(b): mean $\omega$ in $10^4$ s⁻¹ and the speed in $10^4$ m/s; 2(c): four choices, answer 1 = "Het hele medium trilt in fase, zonder lopende golf: … geen signaal en geen energie langs het medium". 3(a): $C(\omega)$ and $\sigma_\omega$ "uitgedrukt in $\sigma$, $v$ en $\omega$, met alle constanten juist"; 3(b): $\sigma\,\sigma_\omega$; 3(c) no box; 3(d): $C(0)$ for $\sigma = 5$ m in seconds, with $v = 1$ m/s stated as our choice; 3(e): four choices, answer 2 kept. Every mistake hint says what the English one says (units arguments, "boven/onder de streep", "het omgekeerde daarvan", the ½ of the spreads). All match.

spotcheck.py hits:
- Line 324 "dus de antwoorden zijn bij benadering" (pronoun check): no pronoun problem; the wording is finding 6.
- Plain maths in labels and captions ("N/m", "s⁻¹", "m/s", "m", the point "B"): units and a point name, as in the English. False positives.

The choices I was asked to judge:
- "op aarde" (lower case) for MIT's "on Earth": STIJL.md lists "op aarde" as the everyday phrase that stays lower case, and here it only says where $g = 9.8$ m/s² holds. Keep.
- "met de index voluit geschreven (critical)": see finding 1; the bracket reads like a term bracket for "index voluit geschreven", while it is the subscript MIT actually prints.
- "signaal" without bracket: see finding 2. "signal" is a subject term in the lessons this set covers, and fourier-transform-am-radio and dispersion-phase-group-velocity both write "signaal (signal)" at the first use; the two words differ, so STIJL.md §2 asks for the bracket.
- "het overgangspunt (crossover)": a clear, natural choice; bracket at the first use (mistake hint of 1(a)), plain afterwards, also in the Formula labels. Keep.
- "de Gaussische functie (Gaussian)": matches uncertainty-principle-2d-waves ("een Gaussische functie") and the 8.03 additions ("de Gaussische puls"); the TERMEN main list (8.04) has "de Gaussfunctie" with a "?". Keep for 8.03; see the term-list note. "De integraal van Gauss" matches 18.01.
- "de tangens hyperbolicus (hyperbolic tangent)": the standard Dutch name, as in 8.01 and 8.286. Keep.
- "de uitruil" (trade) without bracket: the same word as uncertainty-principle-2d-waves ("laten de uitruil zien"); an ordinary word here, no bracket needed. TERMEN's academic "trade-off: de afweging" would be wrong in this physical sense. Keep.
- "de klokvorm" / "de klok" for "bell": natural Dutch, no subject term, and the rest of the sentence ("met hoogte 1, met het midden bij $x = 0$") carries the meaning. Keep.
- The 2(a) check "De afgeleide van de fasesnelheid $\omega/k$ naar $k$ is $(v_g - v_p)/k$": correct ($d(\omega/k)/dk = (\omega' k - \omega)/k^2 = (v_g - v_p)/k$), says exactly what "changes with $k$ at the rate …" means, and avoids "tempo" as the house rule asks. Keep.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, "Notatie": "schrijft MIT $\lambda$ met de index voluit geschreven (critical)" | minor | The bracket looks like an English term bracket for "index voluit geschreven", but it gives the word MIT prints as the subscript. Quote it as that word. | "schrijft MIT $\lambda$ met het woord "critical" voluit als index; deze pagina schrijft $\lambda_c$." |
| 2 | Problem 3 intro: "Een signaal $f(t)$ is een som van harmonische trillingen" | minor | First use of "signaal" without the English term; the lessons this set covers bracket it ("signaal (signal)"), and STIJL.md §2 asks for it because the words differ. | "Een signaal (signal) $f(t)$ is een som van harmonische trillingen (harmonic oscillations), …" |
| 3 | Title of Exercise 3 "Een Gaussische puls en haar frequenties"; summary "een Gaussische puls op een snaar, met haar frequentieverdeling" | minor | "puls" gets "haar" here but "zijn" everywhere else on the page ("$v$ is zijn snelheid", "de puls behoudt zijn vorm", "zijn spectrum") and in fourier-transform-am-radio ("behoudt zijn vorm"). One gender for the pulse. | "Een Gaussische puls en zijn frequenties"; summary "… met zijn frequentieverdeling …" |
| 4 | 1(a) Solution "haar term gaat als $1/k$" / "gaat als $k$"; 1(b) mistake hint "als ω gaat als de wortel uit k"; 1(c) Hint "$\omega = k\,v_p$ gaat nu als een macht van $k$"; 1(d) Hint "gaat als $k^{3/2}$"; 1(d) mistake hint "waar ω gaat als k tot de macht ½. Hier gaat ω als k tot de macht 3/2." | minor | "gaat als" is a calque of "goes as"; the review of fourier-transform-am-radio (finding 4) already replaced it with "evenredig is met". | "haar term is evenredig met $1/k$" / "met $k$"; "als ω evenredig is met de wortel uit k"; "$\omega = k\,v_p$ is nu evenredig met een macht van $k$ die niet 1 is"; "$\omega = k\,v_p$ is evenredig met $k^{3/2}$"; "waar ω evenredig is met k tot de macht ½. Hier is ω evenredig met k tot de macht 3/2." |
| 5 | 2(b) Step "Controleer de uitkomst": "In de ontwikkeling (expansion) van $\omega(k)$ rond de draaggolf (carrier), zie de aantekeningen bij college 14, pagina's 4–5, bevat de eerste weggelaten term …" | minor | The citation, turned into a comma aside to avoid a bracket after the term bracket, splits the main clause and makes the sentence hard to follow. Move it to the end. | "In de ontwikkeling (expansion) van $\omega(k)$ rond de draaggolf (carrier) bevat de eerste weggelaten term de tweede afgeleide van $\omega$ (aantekeningen bij college 14, pagina's 4–5), en in het steilste punt is die afgeleide nul." |
| 6 | Problem 2 intro: "dus de antwoorden zijn bij benadering" | minor | "bij benadering" is an adverbial phrase and does not stand well as a predicate. | "dus de antwoorden zijn benaderingen." |
| 7 | 2(c) Step "Wat het medium doet": "Alle delen van het medium slingeren in fase met de frequentie $\omega_0$" | minor | "slingeren" suggests a pendulum; the correct choice of the same part says "trilt in fase". | "Alle delen van het medium trillen in fase met de frequentie $\omega_0$, als één grote oscillator." |
| 8 | 2(c) Step "Controleer de uitkomst": "waarvan de kromme ook bij een eindige frequentie begint als $k = 0$" | minor | "als $k = 0$" reads as a condition ("if"); the English gives the place on the curve ("at $k = 0$"). | "waarvan de kromme ook bij $k = 0$ bij een eindige frequentie begint" |
| 9 | 3(a), before the Gaussian integral: "MIT noemt dit een zeer bekende integraal en laat je hem opzoeken" | minor | "de integraal" takes "ze/haar" (or a neutral "die") in this course's pronoun rule, not "hem". | "MIT noemt dit een zeer bekende integraal en laat je die opzoeken" |

Overall: an accurate and careful translation. Every statement, choice and mistake hint asks and says what the English does, the physics wording is right throughout (signs of the dispersion, "langere golven gaan sneller", "loopt niet uit", "plant zich niet voort", the tangent construction), and the rewritten 2(a) check is correct. No errors; the findings are two missing or misleading brackets, one pronoun inconsistency for the pulse, the "gaat als" calque and five small wordings.

Note on the English page (not a finding on the Dutch): no maths as plain text in titles, labels or captions beyond units, numbers with units and the point labels "A", "B" and "λ_c", which are drawn labels.

Term-list note: could be added to the 8.03 additions: "crossover (of two terms): het overgangspunt", "Gaussian (function, 8.03): de Gaussische functie" (the 8.04 main row "de Gaussfunctie" is marked "?"; one choice for the programme would help), "trade (width in time against width in frequency): de uitruil", "capillary wave: de capillaire golf", "ripple: de rimpeling", "distribution of frequencies: de frequentieverdeling", "ionic crystal: het ionkristal", "two-sided exponential: de tweezijdige exponentiële functie".

## Resolution (2026-12-03, by the translator)

- 1: applied: "schrijft MIT $\lambda$ met het woord "critical" voluit als index; deze pagina schrijft $\lambda_c$."
- 2: applied, at the actual first use: "signaal" first occurs in the second choice of 2(c), so the bracket stands there ("er beweegt geen signaal (signal) en geen energie langs het medium"); spotcheck.py flagged the bracket in the Problem 3 intro as not at the first use.
- 3: applied: Exercise 3 title "Een Gaussische puls en zijn frequenties"; summary "met zijn frequentieverdeling". The pulse now takes hij/zijn throughout.
- 4: applied in all five places ("haar term is evenredig met $1/k$" / "met $k$"; "als ω evenredig is met de wortel uit k"; "is nu evenredig met een macht van $k$ die niet 1 is"; "is evenredig met $k^{3/2}$"; "waar ω evenredig is met k tot de macht ½. Hier is ω evenredig met k tot de macht 3/2."). No "gaat als" left.
- 5: applied: the citation now stands in brackets after "de tweede afgeleide van $\omega$".
- 6: applied: "dus de antwoorden zijn benaderingen."
- 7: applied: "Alle delen van het medium trillen in fase met de frequentie $\omega_0$".
- 8: applied: "waarvan de kromme ook bij $k = 0$ bij een eindige frequentie begint".
- 9: applied: "en laat je die opzoeken".

parity.py: OK. spotcheck.py: only the hits judged in the review (pronoun check at "de antwoorden zijn benaderingen", no pronoun; unit letters and the point "B" in labels and captions). No control characters. status: draft.
