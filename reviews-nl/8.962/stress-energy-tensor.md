Reviewer: Opus. Pair: content/year-5/8.962/stress-energy-tensor.mdx / content-nl/year-5/8.962/stress-energy-tensor.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, six flashcards, three leadsTo lines), every heading, all nineteen Formula labels, the worked example (problem and three steps), the Plot (axis and curve labels, caption), the cosmology Callout and the summary. Meaning, order and maths match the English; all four quiz questions keep their choices in order and stay right or wrong in the same way, and no quiz choice carries a term bracket. Index positions, signs and index order in every formula are untouched; the only change inside tex is `\text{in het ruststelsel}`, which STIJL §3 requires. The restructured sentences are accepted: the general recipe moved after the citation in "De perfecte vloeistof" (same meaning), and the moved citations "volgens het transcript (pagina's 4–5)", "(pagina 14)" and "(pagina 23)" avoid stacking a citation after a term bracket. Hughes's two slips ("vierimpuls" for $\vec u$, $T^{0i}$ for $T^{i0}$) and the relabelled faces are kept as in English. Pronouns are right: "het stof ... dat", "de energie-impulstensor ... zijn componenten ... zijn gleuven", "de perfecte vloeistof ... haar ruststelsel", "de kracht ... ze", "de impulsstroom ... hij", "de matrix ... haar inverse", "$\vec e_\phi$ ... hij". Numbers in prose (1,5; 1,67; 2,78) are in Dutch notation. No em dash.

parity.py: `stress-energy-tensor: OK`. Spot-check script: no hits. The plain-text maths copied from the English (summary, flashcard fronts with T^αβ, the Plot curve labels) is the orchestrator's matter and is not a finding here.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "dus energiedichtheid is geen scalar (scalar)" | minor | No bracket when the English word is identical (Linux note rule; "scalar" has no bracket in Lectures 1 to 4). | "dus energiedichtheid is geen scalar en geen vectorcomponent, maar ..." |
| 2 | Energiedichtheid is een tensorcomponent: "uit een component van een 4-vector (four-vector) komen" | minor | "4-vector" is the same word as the English "4-vector"; Lectures 1 to 4 never bracket it, and the compound "deeltjesstroom-4-vector (number-flux four-vector)" already had its bracket. | "Twee factoren $\gamma$ kunnen niet uit een component van een 4-vector komen, want ..." |
| 3 | Energiedichtheid is een tensorcomponent: "(Hughes zegt hier "vierimpuls" voor $\vec u$; hij bedoelt de 4-snelheid)" | minor | First use of "4-snelheid" on the page has no bracket; Lectures 2, 3 and 4 all bracket it "(four-velocity)", and a term bracketed on an earlier page still gets its bracket here. The bracket may not go inside the bracketed aside, so put the term in the main sentence. | "met $\vec N = n_0\vec u$ en $\vec p = m\vec u$, waarin $\vec u$ de 4-snelheid (four-velocity) is (Hughes zegt hier "vierimpuls"; hij bedoelt de 4-snelheid)." |
| 4 | Introduction: "veralgemeent hem naar de perfecte vloeistof" | minor | "veralgemenen naar" is a calque of "generalise to"; Dutch says "veralgemenen tot" or "uitbreiden tot". | "Hij bouwt hem op voor stof, breidt hem uit tot de perfecte vloeistof, betoogt ..." |
| 5 | De perfecte vloeistof (second paragraph): "en dat het drukdeel leeft in de richtingen loodrecht op $\vec u$" | minor | "leeft in" is a word-for-word "lives in". | "en dat het drukdeel in de richtingen loodrecht op $\vec u$ ligt." |
| 6 | Opmaat naar kromming: "en hij houdt $\Lambda$ voor Lorentztransformaties" | minor | "iets voor iets houden" means "to take something for something" ("he takes Λ to be Lorentz transformations"); the English means he keeps Λ reserved for them. The flashcard already has the right word. | "voert Hughes een nieuw symbool in, en hij reserveert $\Lambda$ voor Lorentztransformaties (transcript, pagina 23):" |
| 7 | Het elektromagnetische veld: "In een gegeven stelsel zijn de componenten bekend" | minor | "bekend" reads as "known"; the English "familiar" means the reader recognises them. | "In een gegeven stelsel zijn de componenten vertrouwd (transcript, pagina's 20–21): ..." |
| 8 | Opmaat naar kromming, after the matrices: "waarbij de rijen genummerd zijn met de bovenindex" | minor | The rows are labelled with letters ($x$, $y$; $r$, $\phi$), not numbered. | "waarbij de rijen worden aangeduid met de bovenindex (upper index) ($x$, $y$ links; $r$, $\phi$ rechts) en ..." |
| 9 | Quiz 1 question: "beweegt langs een waarnemer met $v = 0.8$" | minor | "met $v = 0.8$" attaches to "een waarnemer" (an observer with speed 0.8); the English gives the speed of the dust. | "Stof met energiedichtheid $\\rho_0$ in het ruststelsel beweegt met $v = 0.8$ ($c = 1$) langs een waarnemer. Welke energiedichtheid meet de waarnemer?" |
| 10 | Samenvatting, last bullet: "beschrijft algemene coördinaattransformaties" | minor | The flashcard on the same page has "Coördinatentransformatiematrix", and the repository writes "coördinatentransformatie" 19 times against 3. One form per page. | "... beschrijft algemene coördinatentransformaties." |
| 11 | Formula label "De hoekbasisvector is geen eenheidsvector" | minor | "hoekbasisvector" is a new compound for "angular basis vector" and has no bracket at its only use; the reader cannot easily guess it. | label: "De hoekbasisvector (angular basis vector) is geen eenheidsvector" |

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with Lectures 1 to 4: het stof (dust), de aantaldichtheid (number density), de deeltjesstroom-4-vector / de deeltjesstroomvector (number-flux 4-vector / number vector), het tensorproduct (tensor product), de gleuf / de gleuven (slots), de basis-één-vorm(en) (basis one-forms; "pikken fluxen eruit", as Lecture 4), de bovenindex (upper index), met streep / zonder streep (barred / unbarred), het gelijkteken met een punt erop, de signatuur, de metriek, de 4-impuls, de 4-snelheid, het 3-volume, de rand (boundary), het zijvlak, de ribbe, de coördinaatbasis, kromlijnige coördinaten, de gekromde ruimtetijd.

| English | Dutch | Note |
|---|---|---|
| stress-energy tensor | de energie-impulstensor (hij/zijn) | main list |
| rest energy density; rest energy; rest mass | de rustenergiedichtheid; de rustenergie; de rustmassa | |
| energy density; energy flux; momentum density; momentum flux; stress | de energiedichtheid; de energiestroom; de impulsdichtheid; de impulsstroom; de spanning | 8.902 row; "de energiestroming" for the plain "energy flow" is fine |
| 4-momentum component | de 4-impulscomponent, bracket "(four-momentum component)" | digit kept, bracket spelled out (Account A's 4-vector rule) |
| perfect fluid; rest frame ("rest" frame) | de perfecte vloeistof (ze/haar); het ruststelsel (haar "rust"stelsel) | main list |
| lateral stresses; viscosity; isotropic pressure | de zijdelingse spanningen; de viscositeit; de isotrope druk | |
| "dry water" | "droog water" (in quotes) | |
| divergence-free | divergentievrij | |
| Lagrangian density; field theory | de lagrangiaandichtheid; de veldentheorie | 8.902 row; 8.033 uses "de veldentheorie" |
| projection tensor | de projectietensor | main list |
| principle of equivalence | het equivalentieprincipe | |
| Newtonian gravity; field equation; Poisson's equation; source (of gravity) | de newtoniaanse zwaartekracht; de veldvergelijking; de vergelijking van Poisson; de bron | |
| geometric object | het meetkundige object | Lecture 1 |
| torque; moment of inertia; angular acceleration; net force | het krachtmoment; het traagheidsmoment; de hoekversnelling; de resulterende kracht | decision 18 |
| side (of a cube); eddies | de ribbe; de wervels | |
| time-space components | de tijd-ruimtecomponenten | |
| point particle; binary; companion; world line; proper time | het puntdeeltje; het dubbelsysteem (not "dubbelpulsar"; "de binaire pulsar" stays for the pulsar); de begeleider; de wereldlijn; de eigentijd | |
| Dirac delta (function); four-dimensional delta | de deltafunctie van Dirac; de vierdimensionale deltafunctie | "van" form for a named function |
| charge density; point charge | de ladingsdichtheid; de puntlading | |
| Gaussian units; Faraday tensor; Poynting vector / Poynting flux | Gausseenheden; de Faradaytensor; de Poyntingvector / de Poyntingflux | Account A row for Gausseenheden; name compounds as decision 2 |
| Maxwell stress tensor; Maxwell stresses | de spanningstensor van Maxwell; de spanningen van Maxwell | as the one earlier Dutch use |
| parallel-plate capacitor; uniform field; tension (a stress); anisotropic pressures | de plaatcondensator; het homogene veld; de trekspanning (not "spankracht", which is a force); anisotrope drukken | |
| prelude to curvature | de opmaat naar kromming | |
| plane polar coordinates; angular basis vector; normalised; unit vector | vlakke poolcoördinaten; de hoekbasisvector (hij); genormeerd; de eenheidsvector | |
| transformation matrix; coordinate transformation; Lorentz frames | de transformatiematrix; de coördinatentransformatie (finding 10); de Lorentzstelsels | |
| a feature rather than a bug | een kenmerk en geen fout | |
| fluid equation; Friedmann acceleration equation | de vloeistofvergelijking; de versnellingsvergelijking van Friedmann | |
| in the rest frame (in a formula's `\text{}`) | `\text{in het ruststelsel}` | STIJL §3 |

## Overall judgement

A careful, accurate translation: no meaning, physics or number errors, the quiz and flashcards say exactly what the English says, and the citations moved away from term brackets keep the content intact. The eleven findings are all minor: three bracket problems (two superfluous, the missing "(four-velocity)"), a few calques ("veralgemeent naar", "leeft in", "houdt ... voor"), one ambiguous quiz phrase and one spelling inconsistency.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "dus energiedichtheid is geen scalar en geen vectorcomponent". |
| 2 | Applied: "uit een component van een 4-vector komen", without the bracket. |
| 3 | Applied with a different wording: "met $\vec N = n_0\vec u$ en $\vec p = m\vec u$, waarin $\vec u$ de 4-snelheid (four-velocity) is; Hughes zegt hier "vierimpuls"." The suggested wording writes "4-snelheid" twice. That adds a digit 4 the English lacks, which the parity check counts. This version keeps one "4-snelheid", gives it its bracket outside any aside, and still reports the slip. |
| 4 | Applied: "breidt hem uit tot de perfecte vloeistof". |
| 5 | Applied: "en dat het drukdeel in de richtingen loodrecht op $\vec u$ ligt." |
| 6 | Applied: "en hij reserveert $\Lambda$ voor Lorentztransformaties". |
| 7 | Applied: "zijn de componenten vertrouwd". |
| 8 | Applied: "waarbij de rijen worden aangeduid met de bovenindex (upper index)". |
| 9 | Applied: "Stof met energiedichtheid $\\rho_0$ in het ruststelsel beweegt met $v = 0.8$ ($c = 1$) langs een waarnemer." |
| 10 | Applied: "algemene coördinatentransformaties". |
| 11 | Applied: label "De hoekbasisvector (angular basis vector) is geen eenheidsvector". |

parity.py: OK. spotcheck.py: no hits. status: draft.
