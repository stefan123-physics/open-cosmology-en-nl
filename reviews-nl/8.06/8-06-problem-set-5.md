Reviewer: Claude Opus 5.5. Pair: content/year-3/8.06/8-06-problem-set-5.mdx / content-nl/year-3/8.06/8-06-problem-set-5.mdx. Date: 2026-12-04.

What I checked first: every statement still asks what its answer box checks. 1(a) `p1-e1`, `p1-lower` (choices in order; "dringt door in de wanden, zodat haar golflengte binnen de put langer is" stays right); 1(b) `p1-escape` ("naar rechts, door te tunnelen door een barrière van eindige breedte" stays right; the wrong "want het veld heeft die tot onder het niveau verlaagd" stays wrong); 1(c) `p1-lnt` "Typ in het vak de bindingsenergie als `W` en geef $-\ln T$ in leidende orde in het zwakke veld"; 1(d) `p1-dt` "de tijd $\Delta t$ tussen twee botsingen van het elektron tegen de rechterwand"; 1(e) `p1-e1ev` "in elektronvolt", `p1-expo` "in eenheden van $10^4$", `p1-logtau` "$\log_{10}$ van $\tau$ in seconden (afgerond op een geheel getal: typ al zijn cijfers)", `p1-age` ("langer met duizenden machten van tien" right); 1(f) `p1-series` "(genaderd vanuit positieve velden)", "nul" right. 2(a) `p2-pulse` "Voor de blokpuls is $P =$", the pulse defined as in English; 2(b) `p2-exact`, `p2-pert`, `p2-cond` ("|∫v dt| veel kleiner is dan ħ" right; "wat zijn oppervlakte ook is" keeps the wrong choice wrong), `th` for $\theta$. 3(a) `p3-w1`, `p3-w2`; 3(b) `p3-keep` (choices unchanged), `p3-size` "de grootte (de absolute waarde) van de coëfficiënt", "op het tijdstip t", `p3-emit` "in $|g\rangle$ … met $n + 1$ fotonen". 4(a) `p4-p` with `Vn0` and `w` as in English; 4(b) `p4-fast` ("naar |Vₙ₀|²/ħ², wat de energie van de toestand ook is" right), `p4-slow` ("heel snel naar nul" right). 5(a) `p5-l1`, `p5-l2`, `p5-v1`, `p5-zero` ("het verschuiven van het hele molecuul langs de lijn geen energie kost" right); 5(b) `p5-v`; 5(c) `p5-t` (the subject "de kinetische energie" moved from the label into each choice; meaning and order unchanged, "houdt … haar vorm" right); 5(d) `p5-w1`, `p5-w2`; 5(e) `p5-d` "met de tekenafspraak van onderdeel (a) en getypt met `w1` voor $\omega_1$ (niet met $k$)", `p5-mode` ("alleen de eerste eigentrilling, bij de frequentie ω₁" right). Variables, units and conventions match in every box.

Mistake notes: all 45 say what the English says, signs and directions included: "De halve golflengte moet passen in de volle breedte d", "De kans is het kwadraat van de amplitude", "eℰd/2 is heel klein naast W, dus laat het weg", "haar hoogte daalt langs een rechte lijn tot nul", "gaat het elektron naar de linkerwand en terug", "dus 2E uit elkaar", "die is 1 als er geen puls is", "de twee fasen verschillen 2θ, niet θ" (the "verschillen een …" rule), "De verlagingsoperator van het veld neemt een quantum weg", "waarin beide factoren een energie verlagen", "Een grootte kan niet negatief zijn", "en dat is ook zonder fotonen niet nul", "De kans kwadrateert hem", "geen macht van τ vooraan", "de dipool bevat de tegengestelde combinatie: een minteken", "de 2 onder de wortel maakt van √6 een √3", "y₁ hoort bij de grootste, 3k/2".

Directions and comparisons checked against the English: absorbs/emits ("tilt het atoom op … neemt een foton weg: absorptie"; "laat het atoom zakken … voegt een foton toe: emissie"; "alleen de eerste eigentrilling … absorbeert licht"), larger/smaller ("lager dan de schatting", "minder dan een halve golflengte", "golflengte … langer, het golfgetal kleiner", "Een zwakker veld maakt de barrière breder en $T$ kleiner", "een langere levensduur", "ongeveer een factor $10^{14591}$ langer", "nooit groter dan $v_0^2/E^2$"), sudden/slow ("veel korter … plotselinge tik"; "veel langer … geen sprongen"; "zo langzaam aan- en uitgezet"), before/after ("vóór de vereenvoudiging", "pas na een som over een continuüm"), left/right (escape to the right, "het elektron vertrekt naar links" for $-\mathcal{E}$). Every ", die …" / "en die …" clause reads the right way round; two that are ambiguous only in form are findings 2 and 15.

Tools: `parity.py . 8-06-problem-set-5`: OK. `nl:hash`: translatedFrom "494feb44053c". No em dashes; no "Vind", "positie", "hen", "verzadigd", "in feite", "tempo", "vgl.", "Herhaal"; "snelheid" only for the electron's speed (10, 230, 239, 257, 325), never for a rate. Decimal comma and thousands space in plain prose (13,8 miljard; 0,95; 17,6; 1,4; 14 609); points inside maths exactly as in English (including `15{,}142`, which `lib/tex.ts` turns into a thin space); no decimal comma left inside any `$…$`. A comparison of all 54 `tex` attributes, 236 component attributes and 601 inline formulas with the English finds one difference only: `\text{ for }` → `\text{ voor }` (twice, line 28), allowed by STIJL §3. All subscripts (`\text{out}`, `\text{kin}`, `\text{T}`) and units unchanged. Spotcheck: the bracket hit "barrière (barrier penetration factor)" is false (the bracket belongs to "doordringingsfactor van de barrière", first use); "kans (probability)" at 224 is right, because the earlier standalone "kans" (170) is a mistake note; "eigentrillingen (normal mode displacements)" is the compound "uitwijkingen van de eigentrillingen", first use, fine. The four "haar/die?" hits (376, 489, 912, 979) are false: "de reeks … niet het hele verhaal", "draait … zijn fase" (de toestand), "de matrix met gehele getallen zijn 3, 1 en 0", "De matrix K heeft de factor".

Formula `\text{}`: "voor" (for) translated; nothing else to translate.

The terms asked about:
- "de vervalkans per tijdseenheid (decay rate)" (353, 369, 375): right here and consistent with "de tunnelkans per tijdseenheid" (8.06 Problem Set 1 and 4) and "de overgangskans per tijdseenheid (transition rate)" (756) on this page; here the decay rate is literally $1/\tau$ of a quantum state, a probability per unit time. "de vervalsnelheid (decay rate)" on the Airy page (line 110, Coleman's false-vacuum decay) can coexist: it is a different page and a field-theory context, and the Problem Set 4 review already accepted it as a fixed compound like "reactiesnelheid". If the owner wants one term for 8.06, change the Airy page to "de vervalkans per tijdseenheid" at its next edit; do not change this page. Add the row to TERMEN (below).
- "de doordringingsfactor van de barrière (barrier penetration factor)", with "de tunnelkans (tunnelling probability)" in apposition: good.
- "de stuitertijd (bounce time)", "de gekantelde potentiaal (tilted potential)", "de blokpuls (square pulse)", "de Gaussische puls (Gaussian pulse)", "de plotselinge en trage limiet (sudden and slow limits)": good, natural Dutch. "trage" in the summary and the label "De limiet van een trage puls", "langzaam" in the prose: fine.
- "de deltatik" (delta kick), after "de plotselinge tik (kick)" (564): good, as "deltafunctie" and the 8.05 "de tik".
- "de eersteordeamplitude (first-order amplitude)", also "eersteordetoestand", "eersteordeuitkomst": good, as TERMEN "de eersteordecorrectie".
- "de emissiekans (emission probability) / de absorptiekans": good.
- "niet-perturbatief (non-perturbative)", "de machtreeks (power series)" (bracket placement: finding 8), "de reeks van Taylor (Taylor series)": good.
- "het roterende assenstelsel (rotating frame)": good.
- "de eigentrilling (normal mode)": the standard Dutch term; good. "de uitwijkingen / impulsen van de eigentrillingen" for normal mode displacements / momenta: good.
- "de asymmetrische / symmetrische strekvibratie": understandable, but Dutch spectroscopy usually says "strektrilling" (and "buigtrilling"), which also matches "eigentrilling" on this page (finding 17).
- "de energie-eigenbasis (energy eigenbasis)": good.
- Also good: "het massamiddelpunt (centre of mass)", "het spoor (trace)", "de rotatiematrix", "de verenmatrix", "de kwadratische vorm (quadratic form)", "het dipoolmoment (dipole moment)", "de nettolading", "homogeen veld" (uniform field), "de langlevende toestand", "de energiekloof (gap)", "de Fourier-getransformeerde (Fourier transform)", "Splits het kwadraat af (complete the square)", "de uitdrukking tussen haakjes", "de onbepaaldheidsrelatie (uncertainty relation)", "Kans per tijdseenheid en levensduur" for "Rate and lifetime".

Brackets: at the first use from the top in nearly all cases (summary first: tunnelen, tijdafhankelijke storingstheorie, rechthoekige put, elektrisch veld, levensduur, tweetoestandssysteem, puls, absorptie, emissie, Gaussische puls, eigentrillingen; then intro, notation paragraph and body), none in choices or mistake notes, none stacked, none before a citation bracket, none for identical words (mode, amplitude, matrix, operator). Exceptions in findings 3, 7, 8 and 11.

| # | Place (line, section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 20, notation: "om het uit elkaar te houden met de energieën $E$" | minor | "uit elkaar houden met" is a calque of "keep apart from". | "om het te onderscheiden van de energieën $E$" |
| 2 | 38, Opgave 1 intro: "de energie van de grondtoestand boven de bodem van de put, die onderdeel (a) schat" | minor | Both nouns are singular, so "die onderdeel (a) schat" can first read as "which estimates part (a)". | "…, die in onderdeel (a) wordt geschat" |
| 3 | 83 "Ze lekt de verboden gebieden in" against 130 "een klassiek verboden gebied (classically forbidden region)" | minor | The bracket is not at the first use. | 83: "Ze lekt de klassiek verboden gebieden (classically forbidden regions) in"; 130: "een klassiek verboden gebied" |
| 4 | 89, 1(a) check: "moet ruim gelden om de schatting goed te maken" | minor | "om … te maken" reads as a purpose; the English is a condition ("for the estimate to be good"). | "moet ruim gelden, wil de schatting goed zijn" |
| 5 | 271, 1(d) check: "Anders gezegd: $\Delta t = \pi\hbar/E_1$, de stuitertijd is de helft van de periode …"; 848 "de perioden van het systeem"; 872 "de periode van de overgang" | minor | Comma splice after the formula; and TERMEN: period of an oscillation = "de trillingstijd" (here the phase oscillation $e^{-iEt/\hbar}$). | 271: "Anders gezegd: $\Delta t = \pi\hbar/E_1$. De stuitertijd is de helft van de trillingstijd $2\pi\hbar/E_1$ die bij de energie $E_1$ hoort."; 848: "de trillingstijden van het systeem … dan die trillingstijden"; 872: "de trillingstijd van de overgang" |
| 6 | 339, 1(e) check: "zou $\log_{10}\tau$ met 1,4 verschuiven, op 14 609" | minor | "op 14 609" is unclear Dutch for "out of 14609". | "zou $\log_{10}\tau$ met 1,4 verschuiven, op een totaal van 14 609" |
| 7 | 349, 1(f): "de storingstheorie (perturbation theory)" | minor | The summary already has "de tijdafhankelijke storingstheorie (time-dependent perturbation theory)"; a second bracket for the same word is not needed (one bracket per term). Optional. | "in geen enkele eindige orde van de storingstheorie" |
| 8 | 361, 1(f) Het idee: "Een machtreeks kan haar niet zien." against 375 "een machtreeks (power series)" | minor | The bracket is not at the first use. | 361: "Een machtreeks (power series) kan haar niet zien."; 375: "als een machtreeks" |
| 9 | 375, 1(f): "als $\mathcal{E} \to 0$ van boven" | minor | "van boven" is unidiomatic here. | "als $\mathcal{E}$ van bovenaf naar 0 gaat" or "als $\mathcal{E} \to 0$ vanaf positieve waarden" |
| 10 | 405, 2(a): "en $v(t) = 0$ op alle andere tijden" | minor | Rule: "at different times" = "op … tijdstippen". | "op alle andere tijdstippen" |
| 11 | 454, label "Overgangskans in de laagste orde" | minor | "overgangskans" (transition probability) has no bracket anywhere on the page; the label is its first use. | "Overgangskans (transition probability) in de laagste orde" |
| 12 | 558, 2(b): "wordt de storingsuitkomst $\theta^2$ groter dan 1, en dat kan geen kans" | minor | Elliptic; reads oddly. | "…groter dan 1, en dat kan voor een kans nooit." |
| 13 | 750, 3(b) emission: "In de emissiekans heeft het deel met $n$ fotonen nodig die er al zijn" | minor | Reads first as "het deel met $n$ fotonen" (the part with n photons), then breaks down. | "In de emissiekans heeft het deel met $n$ al aanwezige fotonen nodig: gestimuleerde emissie, …" |
| 14 | 848, 4(b) Het idee: "verandert het systeem zo voorzichtig" | minor | "voorzichtig" (carefully) for "gently" is a slight calque; the point is slowness. | "verandert het systeem zo geleidelijk" |
| 15 | 856, 4(b): "elke toestand die $\hat V$ met $|0\rangle$ verbindt, wordt bereikt" | minor | Two singular nouns: "die $\hat V$ … verbindt" can be read with the state as subject. | "elke toestand die door $\hat V$ met $|0\rangle$ verbonden is, wordt bereikt" |
| 16 | 886, Opgave 5 intro: "(dat houdt de berekening eenvoudig en de natuurkunde in aard juist)" | minor | "in aard juist" is a calque of "right in kind". | "(dat houdt de berekening eenvoudig en de natuurkunde kwalitatief juist)" |
| 17 | 961 "de asymmetrische strekvibratie (asymmetric stretch)", "de symmetrische strekvibratie (symmetric stretch)"; 1197 (twice) | minor | Dutch IR spectroscopy usually says "strektrilling", which also matches "eigentrilling" on this page. | "de asymmetrische strektrilling (asymmetric stretch)", "de symmetrische strektrilling (symmetric stretch)"; same at 1197 |
| 18 | 971 "Schrijf $V$ uit in $\vec y$"; 1016 "Schrijf daarna $T_{\text{kin}}$ uit in $\vec\pi$"; 1139 "Schrijf $\vec d$ uit in de operatoren" | minor | Rule (8.05 PS10): "Druk … uit in" for "write in terms of". | "Druk $V$ uit in $\vec y$."; "Druk daarna $T_{\text{kin}}$ uit in $\vec\pi$."; "Druk $\vec d$ uit in de operatoren $a_j$ en $a_j^\dagger$." |

Counts: 0 errors, 18 minor.

Proposed TERMEN rows (Account B, 8-06-problem-set-5):
| decay rate (of a state, $1/\tau$) / transition rate | de vervalkans per tijdseenheid / de overgangskans per tijdseenheid | never "snelheid"; "de vervalsnelheid" only on the Airy page (false vacuum) | 8-06-problem-set-5 |
| barrier penetration factor; bounce time; tilted potential | de doordringingsfactor van de barrière; de stuitertijd; de gekantelde potentiaal | | 8-06-problem-set-5 |
| square pulse; Gaussian pulse; sudden / slow limit; delta kick | de blokpuls; de Gaussische puls; de plotselinge / trage limiet; de deltatik | | 8-06-problem-set-5 |
| first-order amplitude / state; emission / absorption probability | de eersteordeamplitude / -toestand; de emissiekans / absorptiekans | | 8-06-problem-set-5 |
| non-perturbative; power series; rotating frame | niet-perturbatief; de machtreeks; het roterende assenstelsel | | 8-06-problem-set-5 |
| normal mode; normal mode displacements / momenta; asymmetric / symmetric stretch | de eigentrilling (ze/haar); de uitwijkingen / impulsen van de eigentrillingen; de asymmetrische / symmetrische strektrilling | | 8-06-problem-set-5 |
| energy eigenbasis; centre of mass; trace | de energie-eigenbasis; het massamiddelpunt; het spoor | | 8-06-problem-set-5 |

## Resolution (2026-12-04, by the translator)

All 18 findings applied as suggested:
1. "om het te onderscheiden van de energieën $E$".
2. "…, die in onderdeel (a) wordt geschat."
3. Bracket moved: "de klassiek verboden gebieden (classically forbidden regions)" at the first use in 1(a); 1(b) now "een klassiek verboden gebied" without bracket.
4. "moet ruim gelden, wil de schatting goed zijn".
5. "Anders gezegd: $\Delta t = \pi\hbar/E_1$. De stuitertijd is de helft van de trillingstijd …"; 4(b) "de trillingstijden van het systeem … dan die trillingstijden" and "de trillingstijd van de overgang".
6. "op een totaal van 14 609".
7. Second bracket removed: "van de storingstheorie gevonden".
8. Bracket moved: "Een machtreeks (power series) kan haar niet zien."; later "als een machtreeks".
9. "als $\mathcal{E} \to 0$ vanaf positieve waarden".
10. "op alle andere tijdstippen".
11. Label "Overgangskans (transition probability) in de laagste orde" (first use).
12. "…groter dan 1, en dat kan voor een kans nooit."
13. "heeft het deel met $n$ al aanwezige fotonen nodig".
14. "verandert het systeem zo geleidelijk".
15. "elke toestand die door $\hat V$ met $|0\rangle$ verbonden is, wordt bereikt".
16. "de natuurkunde kwalitatief juist".
17. "strekvibratie" → "strektrilling" (4 places).
18. "Druk $V$ uit in $\vec y$", "Druk daarna $T_{\text{kin}}$ uit in $\vec\pi$", "Druk $\vec d$ uit in de operatoren".

"de vervalkans per tijdseenheid" kept. No answer attribute, tex, cite, at, digit or maths changed.

parity.py: OK. spotcheck.py: the same three false bracket hits as in the review (barrière, kans, eigentrillingen). status: draft.
