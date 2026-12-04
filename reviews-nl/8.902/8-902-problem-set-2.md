Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/8-902-problem-set-2.mdx / content-nl/year-5/8.902/8-902-problem-set-2.mdx.

First I checked, part by part, that every Dutch statement still asks what its answer box checks. 1(a) asks for "de grootte $L$ van het impulsmoment per massa-eenheid met `ra` en `vc`" and for $\ddot x$ with `vc`, `x`, `y`. 1(b) asks for $r_p$ "als fractie van $r_a$", $T_r$ "in eenheden van $r_a/v_c$" and $\Delta\psi$ "in graden". 1(c) asks for the shape (choice 2, the rosette, is still the only right one, and the order is unchanged) and for the turns after "precies 100 radiale perioden". 1(d) asks where the dots are densest (choice 1, the bands at both edges, still right) and for the fraction of time with $r > (r_p + r_a)/2$. 2(A) asks for $\kappa$ in the disc plane with `vc` and `R`. 2(B) asks for $\partial\Phi/\partial\theta$ above the plane, $0 < \theta < \pi/2$. 2(C) asks for $\Sigma$ in M☉/pc² at $R = 8$ kpc and for $M(<R)$ with `vc`, `R`, `G`. Ids, values, tolerances, units, calcs, `vars`, `names` and mistake expressions are identical; the mistake notes say the same as in English. Hints and solutions give away nothing the English does not.

Parity: `8-902-problem-set-2: OK`. No em dashes. Prose numbers in Dutch notation ("247,9°", "100,5", "2,3", "64,0%"); numbers inside `$…$` untouched.

Spot-check script: all hits are false positives. "over vier onderdelen (onze keuze)" is not a term bracket. "cirkelbaan (circular orbit)" is right where it stands: the first use is in a mistake note (line 63), where no bracket may stand, so the next use (1(a) solution, "Controleer de uitkomst") carries it. The labels "Opgave 2(B) …", "Opgave 2(C) …", "$\Sigma$ bij $R = 8$ kpc (M☉/pc², …)" and the step title "De massa binnen R" copy the English (see the note on the English page at the end).

Translator's choices, judged:
- **het apocentrum / het pericentrum** (plural "de apocentra"): the standard Dutch astronomical terms. Accepted.
- **de radiale periode**: accepted. STIJL §5a gives "omlooptijd" for a full turn and "trillingstijd" for oscillations, but the radial period is neither a turn nor a plain oscillation, and "radiale periode" is the usual term in Dutch dynamics. Used consistently.
- **de keerpunten / de keerpuntstralen / "de stralen van de keerpunten"**: "keerpunt (turning point)" matches 8.05 and 8.06 in TERMEN. "keerpuntstralen" is a good compound, but the page uses two forms for the same English "turning radii" (#6).
- **de Mestelpotentiaal**: correct, parallel to "de Mestelschijf" in the main list.
- **de eersteordevergelijkingen (first-order equations)**: correct compound, as "de eersteordecorrectie" in TERMEN.
- **de epicykelbenadering (epicycle approximation)**: correct; matches orbits-and-epicycles.
- **de Keplerellips / de Keplerbaan**: correct (TERMEN: "voor een Keplerbaan", never "van Kepler").
- **de leapfrogmethode (tik, verschuiving, tik)**: accepted. "leapfrog" is the name Dutch numerical physicists use; "tik" is the settled word for kick (TERMEN, relaxation-times); "verschuiving" for drift (the position update at fixed velocity) is clear.
- **de foutbeheersing**: accepted as a word, but it is a new subject term and needs its bracket (#5).
- **"de omloopfrequentie (angular frequency)" for $\Omega = v/R$**: accepted. TERMEN (orbits-and-epicycles) fixes "omloopfrequentie" for $\Omega$ and forbids "cirkelfrequentie"; "hoekfrequentie" would clash with $\omega$ and with the lesson. The bracket gives the English word this page uses, which is correct for the bracket rule.
- **de laag (sheet)**: good; "het blad" is already used on this page for the problem sheet, so "laag" avoids a clash. No bracket needed (ordinary word).
- **de verschrijving (slip)**: exactly right for an error in a written sheet.
- **"van dezelfde grootte-orde"** (of the same size): the TERMEN entry (8.06 PS3) prescribes it; accepted, and the meaning (comparable, 247.9° against 254.6°) holds.
- **de steekproef** (statistical sample of where the star is): correct here. The TERMEN warning against "steekproef" concerns "spot check", not a statistical sample.
- Also good: "de laplaciaan (Laplacian)", "de azimut (azimuth)" (both as on 19 and 4 earlier pages), "de knik (kink)", "de rozet (rosette)", "symplectische (symplectic)", "de methode van Runge en Kutta van de achtste orde", "Toon aan", "Bepaal", "Die onderdelen beoordeel je zelf".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, first paragraph, "Deze set oefent de twee helften … de potentiaal die een massaverdeling (mass distribution) opwekt" | error | "die" after two de-nouns: the first (and grammatically natural) reading makes the potential the subject, so the potential makes the mass distribution. The English says the mass distribution makes the potential. | "… van het modelleren van een sterrenstelsel: de potentiaal die door een massaverdeling (mass distribution) wordt opgewekt, en de banen van sterren daarin." |
| 2 | 1(c) solution, "Onze berekeningen", "De fout neemt af met het kwadraat van de stap" | minor | "afnemen met" reads as "decrease by (an amount)". The English says the error scales as the square of the step. | "De fout schaalt met het kwadraat van de stap, zoals het hoort bij een methode van de tweede orde, en ze groeit niet met de tijd." |
| 3 | 2(B) solution, "In het vlak", "Als $\theta \to \pi/2$ van boven, gaat $\partial\Phi/\partial\theta \to -v_c^2$" | minor | "gaat … →" says "goes" twice (the arrow is read as "gaat naar"). | "Als $\theta \to \pi/2$ van boven, dan geldt $\partial\Phi/\partial\theta \to -v_c^2$; van onder, …, gaat de afgeleide naar $+v_c^2$." |
| 4 | 2(B) solution, "In het vlak", "De helling van de potentiaal springt over het vlak heen." | minor | "springt over … heen" means "leaps over" (a calque of "jumps across"). A jump in a function is "verspringen". | "De helling van de potentiaal verspringt bij het vlak." |
| 5 | Subject-term brackets missing at their first use (prose): "met gelijke tijdstappen" (Problem 1 statement); "een kant-en-klare integrator met foutbeheersing" (1(c) solution, "Het idee"); "dan een puntmassa" (1(c) solution, "Controleer de uitkomst"; the earlier use is a mistake note); "de waarde $2\Omega$ bij starre rotatie" (2(A) solution, "Controleer de uitkomst"; the earlier use "star roteert" is a mistake note) | minor | STIJL §2: every subject term gets its English bracket at its first use on the page; the first uses in mistake notes cannot carry it, so the next prose use must. | "met gelijke tijdstappen (time steps) van ruwweg …"; "met foutbeheersing (error control)"; "minder geconcentreerd is dan een puntmassa (point mass)"; "de waarde $2\Omega$ bij starre rotatie (solid-body rotation)" |
| 6 | 1(c) solution, "Controleer de uitkomst", "de stralen van de keerpunten en de tijd tussen de apocentra" | minor | The same English "turning radii" is "keerpuntstralen" in the choices of 1(d) and its solution. One form per page. | "… en de keerpuntstralen en de tijd tussen de apocentra kloppen met (b)." |
| 7 | 2(A) solution, "De rotatiekromme", "De cirkelsnelheid (circular speed) is $v_c$ bij elke straal" | minor | The first use of "cirkelsnelheid" is the Formula label just before ("Opgave 2(A): de cirkelsnelheid"), so the bracket belongs there. | Label: "Opgave 2(A): de cirkelsnelheid (circular speed)"; prose: "De cirkelsnelheid is $v_c$ bij elke straal: …" |
| 8 | 1(d) solution, "De tijd in de buitenste helft", "en maar korte tijd met haar duik door het pericentrum" | minor | "met haar duik" is stiff; the English is a plain verb ("diving through pericentre"). | "… waar ze langzaam beweegt, en maar korte tijd om door het pericentrum te duiken." |

Note on the English page (not a finding on the Dutch): the English labels "Problem 2(B): the angular derivatives", "Problem 2(B): off the plane", "Problem 2(C): the surface density", "Problem 2(C): the mass inside R", the step title "The mass inside R" and the label "$\Sigma$ at $R = 8$ kpc (M☉/pc², …)" are flagged by the spot-check script for the letters B, C, R and M as plain text. "(B)" and "(C)" are part labels, not maths; "R" in "the mass inside R" is a symbol written as plain text and could be `$R$` on both pages; "M☉" is a unit.

Overall: a careful, accurate translation in natural Dutch; every answer box asks the same thing as in English, and the terms match the 8.902 lessons and TERMEN. One relative clause reverses who makes what (#1); the rest are small language points and four missing first-use brackets.

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: "de potentiaal die door een massaverdeling (mass distribution) wordt opgewekt". |
| 2 | Applied: "De fout schaalt met het kwadraat van de stap". |
| 3 | Applied: "Als $\theta \to \pi/2$ van boven, dan geldt $\partial\Phi/\partial\theta \to -v_c^2$; …". |
| 4 | Applied: "De helling van de potentiaal verspringt bij het vlak." |
| 5 | Applied all four: "tijdstappen (time steps)", "foutbeheersing (error control)", "puntmassa (point mass)", "starre rotatie (solid-body rotation)". |
| 6 | Applied: "de keerpuntstralen en de tijd tussen de apocentra". |
| 7 | Applied: bracket moved to the label "Opgave 2(A): de cirkelsnelheid (circular speed)"; prose now "De cirkelsnelheid is $v_c$ …". |
| 8 | Applied: "en maar korte tijd om door het pericentrum te duiken". |

parity.py: OK. status: draft.
