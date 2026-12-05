Reviewer: Opus. Pair: content/year-5/8.962/8-962-problem-set-4.mdx / content-nl/year-5/8.962/8-962-problem-set-4.mdx.

I checked the set part by part against the English: frontmatter (title, summary), the three introductory paragraphs, "Zo geef je antwoord", every exercise statement, hint, Answer box, choice, mistake note, solution step and Formula label. First I checked that every Dutch statement still asks exactly what its box checks: 1(a) $\Gamma^t_{tx}$, $\Gamma^x_{tt}$ and the count of non-zero symbols with $\Gamma^\mu_{\alpha\beta}$ and $\Gamma^\mu_{\beta\alpha}$ counted twice; 1(b) the size of the 4-acceleration in `g` and `x`; 2(a) what the part along $\vec U$ says; 2(b) the extra terms on the left side of the $r$ component; 2(c) the ratio $\rho/\rho_0$; 2(d) $L$ with the factors of $c$ restored; 2(e) $L_N$, $w_0$ in units of $10^{-13}$, the scale height in km and the reason choice; 3(b) the radial component $U^\mu\nabla_\mu U^r$; 4(b) $d\lambda/d\lambda^*$ normalised to 1 at $\lambda^* = 1$; 5(a) the constant with the other sign; 5(b) $\gamma$ at position $x$. All match, and every choice stays right or wrong in the same way (no choice reordered, no bracket in a choice or mistake note). Mistake notes and hints keep their logic (signs of the lowered and raised indices, the factor one half, one power of $(1 + g x)$ too many, the stiffer fluid, sin²θ, the logarithm of $n/s$). Solutions keep every step; no comparison, sign or cause and effect is reversed, and no "kleiner" or similar word is dropped ("Het tweede stuk is kleiner dan het eerste, met een factor van de orde $v^2$" follows the TERMEN row). The ", die" clauses were checked one by one (for example "een constante na, en die vermenigvuldigt $f$" refers correctly to the constant; "een pot vloeistof die van onderen wordt geduwd" reads as the jar of fluid, as in English); none attaches to a wrong noun. Pronouns are right (de metriek ze/haar, de projectietensor hij, de term hij, de 4-versnelling haar, de vloeistof haar, de grootheid ze/haar, de $t$-component haar). Prose numbers are in Dutch notation ("28,9"); maths and attributes are untouched; "(geen sommatie over $\nu$)" and "op voorwaarde dat" are the only translated `\text{}` phrases (stand-alone English, STIJL §3). No em dashes.

parity.py: "8-962-problem-set-4: OK". spotcheck.py, hit by hit: "druk (pressure)" (the earlier "druk" is the verb in "druk op Controleren"), "geodetische vergelijking" (earlier use is link text), "vloeistofelement" and "centripetale versnelling" (earlier uses are in a choice and a mistake note), "vak (onze toevoeging)" (not a term bracket): none is a finding. "vrij deeltje (free particle)": a real finding, #3. Line 690 "haar/die?": "De vergelijking zegt niets over wat $\Phi$ en $M$ zijn" is right.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1: Exercise title "De connectie (connection) van de Rindlerruimtetijd"; label "Opgave 1: het lijnelement van de Rindlerruimtetijd"; bracket only in "heet de Rindlerruimtetijd (Rindler spacetime)" | minor | The bracket comes after two earlier uses (title and Formula label), as with "coördinatentijd" in Problem Set 2 (#5). | Exercise title "De connectie (connection) van de Rindlerruimtetijd (Rindler spacetime)", and "heet de Rindlerruimtetijd." without the bracket. (Keeping it at the defining sentence is defensible; the strict rule moves it.) |
| 2 | Conventions: "Voor een vloeistof (fluid) is $\rho$ ..." | minor | The first stand-alone "vloeistof" is in the summary ("een vloeistof in rust in een versneld stelsel"); the bracket comes later. The summary's "perfecte vloeistof (perfect fluid)" already shows the English word, so the translator's doubt is reasonable. | Move it to the summary: "een vloeistof (fluid) in rust in een versneld stelsel (accelerated frame)", and "Voor een vloeistof is $\rho$ ..." without the bracket. |
| 3 | Opgave 5(a), "Controleer de uitkomst": "voor een vrij deeltje (free particle)" | minor | Not the first use: "zoals vrije deeltjes horen te doen" (2(a), "Controleer de uitkomst") and "voor een vrij deeltje" (5(a), step "Vier termen") come first. | 2(a): "zoals vrije deeltjes (free particles) horen te doen"; remove the bracket in 5(a). |
| 4 | Opgave 2(d), mistake note of "c^2/(w0*g)": "Een stuggere vloeistof (grotere w₀)" | minor | "stug" (tough, surly, stiff of cloth) is not used for a fluid or an equation of state; Dutch physics says "stijf" ("een stijve toestandsvergelijking"). | "Een stijvere vloeistof (grotere w₀) houdt zichzelf beter overeind, ..." |
| 5 | Opgave 2(a), first hint: "een vergelijking die klopt, maar twee uitspraken door elkaar haalt" | minor | "door elkaar halen" means to confuse two things; the English "mixes" means the equation holds both at once. | "... een vergelijking die klopt, maar twee uitspraken in zich verenigt." or "... maar twee uitspraken vermengt." |
| 6 | Opgave 2(a), step "De divergentie": "Dat lokaal behoud in een gekromde ruimtetijd (curved spacetime) luidt ..." | minor | Garden path: "Dat lokaal behoud" first reads as "that local conservation" (determiner). | "Dat het lokale behoud in een gekromde ruimtetijd (curved spacetime) luidt $\nabla_\mu T^{\mu\nu} = 0$, ..." |
| 7 | Opgave 2(b), "Het linkerlid": "met $\rho_m$ de massadichtheid (mass density): waar voor elke vloeistof ..." | minor | "waar" first reads as "where". | "...: dat geldt voor elke vloeistof waarvan de deeltjes veel langzamer bewegen dan het licht." |
| 8 | Opgave 2(e), "Het idee": "In evenwicht houdt de drukgradiënt de zwaartekracht in evenwicht." | minor | "evenwicht" twice in one short sentence. | "In evenwicht compenseert de drukgradiënt de zwaartekracht." |
| 9 | Opgave 2(e), statement: "Gebruik de niet-relativistische vergelijking van Euler met de zwaartekracht toegevoegd" | minor | First stand-alone use of "zwaartekracht" for "gravity" without a bracket. Since 3(b) brackets the same Dutch word as "(weight)", the reader should see at first use that it also stands for "gravity". | "... met de zwaartekracht (gravity) toegevoegd aan haar rechterlid," |
| 10 | Opgave 3, introduction: "Het blad schrijft de druk zowel als $p$ als als $P$" | minor | "als als" is clumsy. | "Het blad noemt de druk soms $p$ en soms $P$; hier is het overal $P$." |
| 11 | Opgave 4(a), step title "Verbind de twee raakvectoren" | minor | Calque of "Relate"; "verbinden" means to connect physically. | "Het verband tussen de twee raakvectoren" |
| 12 | Opgave 4(b), "Controleer de uitkomst": "Probeer het op een rechte lijn" | minor | "Try it on" is "uitproberen op". | "Probeer het uit op een rechte lijn in de vlakke ruimte, ..." |
| 13 | Opgave 5, introduction: "waarin een elektromagnetisch veld is met vectorpotentiaal $A_\mu$" | minor | "waarin een veld is" is flat Dutch. | "waarin een elektromagnetisch veld heerst met vectorpotentiaal $A_\mu$" |
| 14 | Opgave 5(a), "Controleer de uitkomst": "en de bewegingsvergelijking behouden blijft" | minor | In a problem about conserved quantities, "behouden" can be read as "conserved"; the English means the equation of motion is left as it is. | "... en de bewegingsvergelijking ongewijzigd blijft." |

Overall: a faithful, careful translation with no error in meaning, physics or numbers; every box, choice and mistake note asks and checks what the English does. The findings are small: three bracket placements, one wrong word ("stuggere"), and a few clumsy or ambiguous phrasings.

## The translator's uncertain points

| Point | Judgement |
|---|---|
| "de zwaartekracht (weight) op de vloeistof" (3(b), "Controleer de uitkomst") | Accepted. Decision 24 applies (weight = the gravitational pull), the physics is right (pressure adds to the gravitating mass), and "op de vloeistof" is a harmless clarification that stops "zwaartekracht" being read as "gravity" in general. Add "(gravity)" at the first stand-alone "zwaartekracht" (#9). In choice 4 of 2(e), "het eigen gewicht van de vloeistof" is an everyday phrase in a wrong choice: accepted. |
| "(transcript van college N, pagina M)" | Accepted. The set cites six different lectures, so the lecture must be named, as in English ("transcript of Lecture 9, pp. 19 to 22"); "pagina's 5 en 6" for "pp. 5 to 6" is fine. |
| fluid bracket placement | See #2: move "(fluid)" to the summary's first stand-alone "vloeistof", or drop it, since "(perfect fluid)" already gives the word. |
| "Het vergelijken" as a step title | Accepted. "De vergelijking" would read as "the equation" on a page full of equations; "Het vergelijken" avoids that. "De twee vergeleken" would also do. |
| "een onbenoemd getal" for "pure number" | Accepted: established Dutch (school and textbook usage) for a dimensionless number; "een dimensieloos getal" is the alternative. Used consistently four times. |
| "een stuggere vloeistof" for "stiffer fluid" | Not accepted: #4, "een stijvere vloeistof". |

## Term choices

All TERMEN rows are followed: de één-vorm (one-form), 4-snelheid / 4-versnelling with the digit, de vergelijking van Killing, de Lie-afgeleide, het Killingvectorveld, de projectietensor, de energie-impulstensor, de newtoniaanse limiet, het uitdijingstempo (decision 26), het inproduct (dot product), overgaan in (reduces to), "kleiner ..., met een factor van de orde", "vóór", wordt bepaald door / bepaald op ... na. New terms, all good: de Rindlerruimtetijd, het hintblad, de schaalhoogte (scale height), de machtswet (power law), het vloeistofelement (fluid element), het gemiddelde molecuulgewicht (mean molecular weight), de newtoniaanse valversnelling (gravitational acceleration), de tekenafspraak (sign convention), de krachtwet (force law), hoeksnelheden (angular rates), kromlijnige coördinaten (curved coordinates), de versnellingsterm, de traagheidsterm, de evenwichtsvergelijking, de tijdtranslatie (time translation), de Lorentzfactor, de herschaling.

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: Exercise title "De connectie (connection) van de Rindlerruimtetijd (Rindler spacetime)"; "heet de Rindlerruimtetijd." without the bracket. |
| 2 | Applied: summary "een vloeistof (fluid) in rust in een versneld stelsel (accelerated frame)"; conventions "Voor een vloeistof is $\rho$ ..." without the bracket. |
| 3 | Applied: 2(a) "zoals vrije deeltjes (free particles) horen te doen"; bracket removed in 5(a). |
| 4 | Applied: "Een stijvere vloeistof (grotere w₀) ...". |
| 5 | Applied: "... een vergelijking die klopt, maar twee uitspraken vermengt." |
| 6 | Applied: "Dat het lokale behoud in een gekromde ruimtetijd (curved spacetime) luidt ...". |
| 7 | Applied: "...: dat geldt voor elke vloeistof waarvan de deeltjes veel langzamer bewegen dan het licht." |
| 8 | Applied: "In evenwicht compenseert de drukgradiënt de zwaartekracht." |
| 9 | Applied: "... met de zwaartekracht (gravity) toegevoegd aan haar rechterlid,". |
| 10 | Applied: "Het blad noemt de druk soms $p$ en soms $P$; hier is het overal $P$." |
| 11 | Applied: step title "Het verband tussen de twee raakvectoren". |
| 12 | Applied: "Probeer het uit op een rechte lijn in de vlakke ruimte, ...". |
| 13 | Applied: "waarin een elektromagnetisch veld (electromagnetic field) heerst met vectorpotentiaal $A_\mu$". |
| 14 | Applied: "... en de bewegingsvergelijking ongewijzigd blijft." |

No Answer attribute, maths or other text changed.

parity.py: OK. spotcheck.py: 6 hits (druk, geodetische vergelijking, vloeistofelement, vak, centripetale versnelling, line 690), all judged no finding in the review; the "vrij deeltje" hit is gone. status: draft.
