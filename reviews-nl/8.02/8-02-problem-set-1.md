Reviewer: Opus. Pair: content/year-1/8.02/8-02-problem-set-1.mdx / content-nl/year-1/8.02/8-02-problem-set-1.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) and 1(b) ask for $I_1$ and $I_2$, and the statement says the answers have no unit ("zuivere getallen"); 1(c) keeps the four choices in order. 2(a) and 2(b) ask for the integrals along $C_3$ and $C_2$, with $s$ measured from $(1, 0)$ as in English. 3(a) asks for $Q$ "uitgedrukt in $k$, $a$ en $b$", 3(b) for the total charge on the plate. 4(a) asks for the flux for (i) the $xz$-plane with normal $+\hat j$ and (ii) the $xy$-plane with normal $+\hat k$; 4(b) for the flux through the half of the side ("de mantel") with $y > 0$, outward normal, $\theta$ from the $x$-axis towards the $y$-axis. 5(b) and 5(c) keep the direction of travel (anticlockwise: "tegen de klok in"). 6(a) asks for $E_x$ in $k_e$, $q$, $a$, $y$; 6(b)'s label "Ver weg" with the choices rebuilt as "neemt het veld af …" stays right or wrong in the same way. 7(a) and 7(b) ask for $\lambda_0$ and $F_y$ with the same angle convention. 8(a) and 8(b) ask for size and direction, "in C m" and "in N m". 9(b) asks for $\omega$, not $f$. 10(a) asks for the side and the distance from $-q$ "in eenheden van $d$". All 25 listed-mistake hints say the same as in English. Apart from labels and hint text, every `<Answer>` attribute is unchanged. "Zo geef je antwoord" follows the earlier sets ("Controleren"); the typing example `4,5e-28` is parsed by `parseNumber` in lib/answers.ts (comma as decimal mark, then the exponent), so it is right.

I also read the frontmatter (title, summary), every heading, Exercise and Step title, Formula label, the hints, solutions and the "Wat je uit de lessen nodig hebt" section side by side. Meaning, order and maths match; prose numbers are in Dutch notation ("1,41", "1,87 en 5,60", "0,01", "2%"). No em dashes, no abbreviations. Brackets at the first use in the body (summary, titles, headings and labels not counted, as in earlier reviews): "aanvullende opgaven (Additional Problems)", "begripsvragen (Conceptual Questions)", "significante cijfers (significant figures)", "lijnintegraal (line integral)", "weg (path)", "vectorveld (vector field)", "arbeid (work)", "ladingsdichtheid (charge density)", "oppervlakte-integraal (surface integral)", "cartesische coördinaten", "poolcoördinaten", "elektrische flux (electric flux)", "eenheidsnormaalvector (unit normal)", "puntlading (point charge)", "dipool (dipole)", "dipoolmoment (dipole moment)", "homogeen veld (uniform field)", "resulterende kracht (net force)", "krachtmoment (torque)", "stelling van Green (Green's theorem)", "oppervlakteladingsdichtheid (surface charge density)", "normaal (normal)", "veldlijn (field line)", "helling (slope)", "plaatsvector (position vector)", "superpositie (superposition)", "halve cirkel (semicircle)", "inwendige krachten (internal forces)", "traagheidsmoment (moment of inertia)", "harmonische trilling (simple harmonic motion)", "kleinehoekbenadering (small-angle approximation)", "hoekfrequentie (angular frequency)", "testlading (test charge)", "inhomogeen veld (non-uniform field)". "collegeaantekeningen" without a bracket follows the 8.02 rule in TERMEN. Pronouns are right: "voelt hij" (de dipool), "Hij draagt" (de rechthoek), "haar gemiddelde" (de functie), "Hoe lang is ze?" and "uitgedrukt in haar lengte" (de zijde), "zijn as" (de cilinder), "die haar afsluit" (de helft), "Schrijf hem uit" (de normaal), "zijn integraal" (de sinus), "duwt hij" (de draad), "Zijn kracht" (het stukje), "zijn richting" (het dipoolmoment, het krachtmoment), "haar veld" (de lading), "met haar minteken" (de vergelijking), "zijn lengte" (de slinger), "in zijn midden" (de dipool). The one wrong pronoun is in finding 4.

Spot-check script, four hits judged: "bracket 'toe (naar links)'" is a false hit ("naar $-q$ toe (naar links)" is not a term bracket). Line 53 (twice), "de integraal langs $C_1$ … de integraal langs $C_2$": no pronoun follows; fine. Line 228, "Een gesloten weg is de som van zijn stukken": "zijn" refers to de weg (masculine); fine. Line 670, "Het stukje … Zijn kracht op $q$": "zijn" refers to het stukje; fine.

The translator's choices:
- "aanvullende opgave(n) (Additional Problems)", "begripsvragen (Conceptual Questions)", "Problem Solving 1" kept as MIT's name: accepted. But a bare English "(Problem 1(c), pagina 2)" in the prose of 1(c) is a different case (finding 5).
- "het uitgewerkte voorbeeld": accepted (STIJL §5 "Uitgewerkt voorbeeld").
- "de bladen van MIT": a finding (#1); earlier Dutch sets write "het opgavenblad van MIT".
- "het terugdrijvende krachtmoment" (in the text: "Een terugdrijvend krachtmoment"): accepted, after "de terugdrijvende kracht" in TERMEN.
- "het draaipunt" for pivot: accepted.
- "het inhomogene veld" (field) versus "niet-gelijkmatig" (charge, density): accepted; it follows TERMEN ("gelijkmatig geladen"; "homogeen" only for a field) and the lessons electric-dipoles and magnetic-dipoles ("inhomogeen (non-uniform)").
- "de mantel" for the curved side: accepted (TERMEN, gauss-law).
- "omwentelingen per seconde" for turns per second: accepted.
- "Beoordeel dit onderdeel zelf: alle punten …": accepted; clear and natural ("Kijk dit onderdeel zelf na" would also do).
- "De twee vergeleken:" for "The comparison:": accepted; it avoids "De vergelijking", which reads as "equation".
- "Controle" for the Check steps: accepted.
- "welk veld wint": accepted ("X wint" for "X dominates" is allowed in STIJL §5a).
- Typing example "4,5e-28": accepted (see above).
- unit="keer d": accepted; the box then reads "1,37 keer d", as the English "times d".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Zo geef je antwoord: "de bladen van MIT hebben tekeningen" | minor | "de bladen" on its own is vague in Dutch (leaves, magazines). Earlier Dutch sets write "het opgavenblad van MIT". | "de opgavenbladen van MIT hebben tekeningen" |
| 2 | Wat je uit de lessen nodig hebt: "Een **lijnintegraal** (line integral) … telt $f$ op, maal de lengte $ds$ van elk klein stapje." | minor | With the comma it reads as "adds up $f$, and then multiplies by the length". The English adds up the product. | "… telt $f$ maal de lengte $ds$ van elk klein stapje op." |
| 3 | Wat je uit de lessen nodig hebt: "met $r$ de afstand tot de lading en $\hat r$ de eenheidsvector van de lading naar het punt"; "elk met zijn eigen Coulombveld" | minor | First use of "eenheidsvector" with no bracket; the 8.02 lessons and sets write "eenheidsvector (unit vector)". "Coulombveld" also has no bracket. | "… en $\hat r$ de eenheidsvector (unit vector) van de lading naar het punt"; "elk met zijn eigen Coulombveld (Coulomb field)" |
| 4 | Opgave 1(c), first choice: "een lijnintegraal hangt alleen af van zijn twee eindpunten" | minor | "de integraal" takes "ze/haar" (REVIEWER pronoun list). | "een lijnintegraal hangt alleen af van haar twee eindpunten" |
| 5 | Opgave 1(c), Uitwerking: "(Problem 1(c), pagina 2)" | minor | A bare English word in the Dutch prose. Only the session's name "Problem Solving 1" stays English. | "(opgave 1(c) van de sessie, pagina 2)" |
| 6 | Opgave 2(c): "genomen over de oppervlakte binnen de weg die tegen de klok in wordt doorlopen" | minor | "de oppervlakte" is the size of an area (a number). You integrate over a region, which is "het gebied". | "genomen over het gebied binnen de weg die tegen de klok in wordt doorlopen" |
| 7 | Opgave 2(c), Uitwerking: "kan niet de gradiënt van een potentiaal zijn" | minor | First use of "gradiënt" on the page, with no bracket. | "kan niet de gradiënt (gradient) van een potentiaal zijn" |
| 8 | Opgave 4(a), Uitwerking: "Neem het inproduct van het veld met elke normaal." | minor | First use of "inproduct", with no bracket (18.02 pages: "inproduct (dot product)"). | "Neem het inproduct (dot product) van het veld met elke normaal." |
| 9 | Opgave 5(b): "en welke kant wijst het veld er langs op?" | minor | "er langs" should be one word ("erlangs"), and "welke kant … erlangs op" is clumsy. | "en in welke richting wijst het veld langs die lijnen?" |
| 10 | Opgave 6(b), Uitwerking: "zoals het veld van een puntdipool in de les doet loodrecht op de as" | minor | Awkward word order, and "puntdipool" (a TERMEN term) has no bracket at its only use. | "zoals in de les het veld van een puntdipool (point dipole) loodrecht op de as doet" |
| 11 | Opgave 7(a), mistake hint of `Q/(pi*R)`: "Integreer met de factor cos θ in plaats daarvan λ₀ cos θ R dθ." | minor | Odd word order: "in plaats daarvan" sits between the verb and its object. | "Met de factor cos θ moet je in plaats daarvan λ₀ cos θ R dθ integreren." |
| 12 | Opgave 7(a), Uitwerking: "De lading is bovenaan het dichtst" | minor | "dichtst" can also mean "nearest". The English means densest. | "De ladingsdichtheid is bovenaan het grootst en neemt naar de twee uiteinden af tot nul." |
| 13 | Opgave 7(b), mistake hint of `-ke*q*Q/R^2`: "Dat doet alsof alle lading bovenaan zat." | minor | A calque of "That treats … as if"; a formula does not "doen alsof". | "Zo reken je alsof alle lading bovenaan zat." |
| 14 | Opgave 8(b), Uitwerking: "Neem het uitproduct van het dipoolmoment met het veld" | minor | First use of "uitproduct", with no bracket. | "Neem het uitproduct (cross product) van het dipoolmoment met het veld" |
| 15 | Opgave 9(a), Uitwerking: "van een massa aan een veer, waarvan de oplossingen heen en weer gaan" | minor | "waarvan" seems to refer to "de veer". The English means the equation's solutions. | "Dit heeft de vorm $d^2\theta/dt^2 = -\omega^2\theta$ van een massa aan een veer. De oplossingen ervan gaan heen en weer als een cosinus van $\omega t$." |
| 16 | Opgave 10(a), Stap "Waar": "dus ergens zijn ze in evenwicht" | minor | Fields are not "in evenwicht" (equilibrium belongs to a body). The English "balance" means they cancel. | "dus ergens heffen ze elkaar op" |

Overall: a faithful and clear translation. Every answer box, choice, typing instruction and listed mistake matches the English, the physics wording is right throughout (field versus charge "inhomogeen"/"niet-gelijkmatig", "de zwaartekracht op de slinger" for weight, "het aangelegde veld"), and the terms follow TERMEN and the 8.02 lessons. There are no errors. The findings are five missing brackets (eenheidsvector, gradiënt, inproduct, uitproduct, puntdipool), one pronoun, one English word in the prose, "de bladen" against the earlier "opgavenblad", and a few calques or awkward word orders.

English page: apart from the plain-text maths already known (Formula labels at lines 584 and 697, the choices, `unit="times d"`), I found no further maths outside `$…$` in titles, labels or captions, and no physics or number slips.

## Resolution (2026-12-03, by the translator)

1. Applied: "de opgavenbladen van MIT hebben tekeningen".
2. Applied: "telt $f$ maal de lengte $ds$ van elk klein stapje op."
3. Applied: "eenheidsvector (unit vector)" and "Coulombveld (Coulomb field)".
4. Applied: "hangt alleen af van haar twee eindpunten".
5. Applied: "(opgave 1(c) van de sessie, pagina 2)".
6. Applied: "genomen over het gebied binnen de weg …".
7. Applied: "gradiënt (gradient)".
8. Applied: "inproduct (dot product)".
9. Applied: "en in welke richting wijst het veld langs die lijnen?"
10. Applied: "zoals in de les het veld van een puntdipool (point dipole) loodrecht op de as doet."
11. Applied: "Met de factor cos θ moet je in plaats daarvan λ₀ cos θ R dθ integreren."
12. Applied: "De ladingsdichtheid is bovenaan het grootst en neemt naar de twee uiteinden af tot nul."
13. Applied: "Zo reken je alsof alle lading bovenaan zat."
14. Applied: "uitproduct (cross product)".
15. Applied: split into two sentences, "… van een massa aan een veer. De oplossingen ervan gaan heen en weer als een cosinus van $\omega t$."
16. Applied: "dus ergens heffen ze elkaar op."

English page changed (orchestrator's instruction), the same maths in the Dutch twin: Formula labels "Field on the $y$-axis" and "The $y$ part of the force of one piece"; maths between dollar signs in the choices of p1-c ($I'$, $I' = 1$, $I' = 2$, $I$, $x + y$; "√2" stays plain), p4-a2 ($aA$, $bA$, $x$, $y$; the √ choice unchanged), p5-b ($xy$), p6-b ($1/y^2$, $1/y^3$, $2q$, $p$), p8-b-dir ($xy$; +k̂, −k̂, +î stay plain) and p10-a ($-q$, $+3q$). p8-a-dir unchanged (all its maths needs a backslash). `unit="times d"`, mistake hints and prose untouched. translatedFrom updated to "37338c7266a0".

parity.py: OK. spotcheck.py: 5 hits, all false (as judged in the review). content:check: 0 error(s), 0 warning(s). calc tests: 382 passed. status: draft.

Orchestrator, 2026-12-03: fix pass and English dollar-sign changes checked (git diff, parity.py); `status: reviewed`.
