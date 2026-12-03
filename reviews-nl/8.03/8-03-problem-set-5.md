Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-5.mdx / content-nl/year-2/8.03/8-03-problem-set-5.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): $\omega_n$ and $E_n$ in $n$, $A$, $T$, $L$, $M$ ("niet elk symbool hoeft voor te komen" kept), amplitude defined as the largest displacement at the antinodes; 1(b): $E$ in $A_1$, $A_3$, $T$, $L$, with MIT's "assume the sum" kept; 2(a): $v$; 2(b): height in units of $h$ and the centre of the right-hand displaced piece in units of $L$ (labels "hoogte $/h =$", "midden $/L =$"); 2(c): the displacement at $x = L/2$ in units of $h$, "Let op het teken" kept; 3(a): kinetic energy per unit length in $\rho_L$, $v$, $y_0$, $\sigma$, $x$, $t$; 3(b): potential energy per unit length in $T$, $v$, $y_0$, $\sigma$, $x$, $t$, and the four comparison choices (translated in full, order kept, answer 0 = "gelijk in elk punt van de snaar en op elk tijdstip"); 3(c): $E$ in $T$, $y_0$, $\sigma$; 3(d): the power across $x_0$ "in de looprichting", in $T$, $v$, $y_0$, $\sigma$, $x_0$, $t$; 4(a): $k_R$ in $\omega$, $\rho_L$, $T_R$; 4(b): the four boundary-condition choices; 4(c): $R$ and $\tau$ in $T_L$, $T_R$; 4(d): the transmitted fraction of the incident power for $T_R = 4T_L$; 4(e): the two limit boxes, "het tweede en het derde geval"; 5(a): the four choices; 5(b): $r$ in $T$, $\rho_L$, $b$; 5(c): $b$ for no reflection, and the fraction of the incident energy that ends up in the grease for $b = 3\sqrt{T\rho_L}$. All match the English.

Choices with plain-text maths: 4(b) and 5(a) changed only "at" to "bij"; 4(e) changed only "and" to "en"; 5(a) choice 4 ", as for any massless ring" is "zoals voor elke massaloze ring". Formulas, signs and order are character for character the English; the answers (0, 0, 0, 1, 0) still point at the same choices. Every mistake hint says what the English one says. parity.py: OK. spotcheck.py: five hits, all judged below. Decimal points inside `$…$` ("$1/e = 0.368$", "$\tfrac89 = 0.889$", "$\tfrac34 = 0.75$") are left to the build step (STIJL §3); the one decimal in prose, "beide geven 0,75", has a comma.

spotcheck.py hits:
- "bracket 'energie per lengte-eenheid (kinetisch plus potentieel)' is not at the first use": not a term bracket, it is the English aside "(kinetic plus potential)". No finding.
- line 221 "de som … hun vormen": "hun" refers to "twee lopende golven". Correct.
- line 494 "de som van de twee, en die zijn gelijk": "die" refers to the two energies. Correct.
- lines 72 and 90 "label has maths as plain text ['n']": the English labels are the same ("Frequency of mode n", "Energy of mode n"); see the note on the English page.

The terms I was asked to judge:
- "de oversteektijd" (Formula label in 2(c), "De snaar na één oversteektijd"): understandable but coined; "oversteken" is crossing a street or river, not a wave travelling along a string. See finding 1.
- "de aangepaste weerstand" (Formula label and Step title in 5(c)): "aanpassing" is the Dutch word for matching (impedantieaanpassing, een aangepaste belasting), and "weerstand" ties in with "weerstandskracht", the page's term for drag. Keep.
- "eigentrilling (normal mode)" in 1(a) after the intro link gloss "(the normal modes of a string and Fourier series)": the intro bracket glosses the lesson title, as in Problem Set 4; the 1(a) bracket is the term bracket at the first use in running text, as Problem Set 6 has it. Both are harmless and follow the pattern. Keep.
- "massa per lengte-eenheid" (mass per unit length): the English page says "mass per unit length" throughout, not "linear mass density", and TERMEN lists "de massa per lengte-eenheid" as the alternative for that wording. Faithful and consistent within the page. Keep.
- "de voorflank" / "de achterflank" (3(d) sketch, leading / trailing flank): correct, natural Dutch, and they follow "de flanken (flanks)" bracketed in 3(a). Keep.
- "de belasting" (5(c), "dezelfde belasting als meer snaar", load): the right word for a load on a line, and it matches the "aangepaste" vocabulary. Keep.
- "draagt" for "carries" (power, energy): as in the Dutch travelling-waves-reflection lesson. Keep.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 2(c) Formula label: "De snaar na één oversteektijd" | minor | "oversteektijd" is a coined word; "oversteken" is used for crossing a road or river, not for a wave running along a string. The usual Dutch word for the time a wave needs to travel a distance is "de looptijd". | "De snaar na één looptijd" (or "De snaar na de looptijd $L/v$") |
| 2 | 4(c) Step "De tweede voorwaarde": "(de aantekeningen bij het college noemen $T/v$ de impedantie (impedance), pagina 6)" | minor | A term bracket inside a bracketed aside (TERMEN: "never a term bracket inside a bracketed aside"), and the two closing brackets read badly. | "Noem $Z_L = \sqrt{T_L\rho_L}$ en $Z_R = \sqrt{T_R\rho_L}$; de aantekeningen bij het college noemen $T/v$ op pagina 6 de impedantie (impedance):" |
| 3 | 3(d) Solution "Het idee": "Het tempo van die arbeid is het vermogen dat door $x_0$ gaat." | minor | TERMEN: "tempo" only for a 1/time constant; "at the rate X" is "X per tijdseenheid". | "De arbeid die het per tijdseenheid verricht, is het vermogen dat door $x_0$ gaat." |
| 4 | 3(a) mistake hint 1: "De snelheid bevat de exponentiële functie één keer, dus haar kwadraat bevat hem twee keer"; the same in 3(b) mistake hint 2 ("De helling bevat …") | minor | Pronoun gender: "de functie" takes "ze/haar", not "hem"; the two "haar"/"hem" in one clause also refer to different nouns. | "De snelheid bevat de exponentiële functie één keer, dus het kwadraat van de snelheid bevat haar twee keer" (and the same with "de helling" / "het kwadraat van de helling") |
| 5 | 5(b) Step "Gebruik de randvoorwaarde": "De gereflecteerde puls is de invallende puls omgedraaid, met zijn hoogte vermenigvuldigd met $r$" | minor | "omgedraaid" can be read as "upside down", which the page elsewhere calls "op zijn kop"; the English "turned round" means the pulse now runs the other way (its sign is set by $r$ alone). | "De gereflecteerde puls is de invallende puls die nu de andere kant op loopt, met zijn hoogte vermenigvuldigd met $r$" |
| 6 | 5(c) mistake hint of p5-match: "De dempingsconstante b is een kracht per snelheid" | minor | First and only use of the term on the page without its bracket; the 8.03 decision is "de dempingsconstante (drag constant)". | "De dempingsconstante (drag constant) b is een kracht per snelheid, net als T/v." |
| 7 | 5(b) hint 1: "waarin het accent de afgeleide van de functie naar haar argument betekent" | minor | "het accent" for the prime is right, but less obvious to a reader than the English; a bracket helps at this, its only use. | "waarin het accent (prime) de afgeleide van de functie naar haar argument betekent" |

Overall: a faithful and accurate translation. Every statement, choice and mistake hint asks and says what the English does, and the physics wording (signs, "naar links toe stijgt" for a negative slope, "op zijn kop" and "rechtop", "doorgelaten", "resulterende kracht", the energy-balance arguments) is right throughout. No errors; the findings are one coined word, one nested term bracket, one "tempo" against TERMEN, one pronoun gender, one ambiguous "omgedraaid" and two missing term brackets.

Note on the English page (not a finding on the Dutch): the Formula labels "Frequency of mode n" and "Energy of mode n" have the plain-text symbol n (could be "$n$"); the 3(a) Plot caption has plain-text maths, "in units of ρ_L v² y₀²/(2σ²)" and "one σ on either side of it" (could be "$\rho_L v^2 y_0^2/(2\sigma^2)$" and "one $\sigma$"). The Dutch carries the same plain text, so both should change together.

Term-list note: add "crossing time: de looptijd" (if finding 1 is accepted), "matched drag: de aangepaste weerstand", "load (on a string): de belasting", "leading / trailing flank: de voorflank / de achterflank".

## Resolution (2026-12-03, by the translator)

- 1: applied, with the orchestrator's term "de looptijd": "De snaar na één looptijd".
- 2: applied: "Noem $Z_L = \sqrt{T_L\rho_L}$ en $Z_R = \sqrt{T_R\rho_L}$; de aantekeningen bij het college noemen $T/v$ op pagina 6 de impedantie (impedance):"
- 3: applied: "De arbeid die het per tijdseenheid verricht, is het vermogen dat door $x_0$ gaat."
- 4: applied in both hints: "dus het kwadraat van de snelheid bevat haar twee keer" and "dus het kwadraat van de helling bevat haar twee keer".
- 5: applied: "De gereflecteerde puls is de invallende puls die nu de andere kant op loopt, met zijn hoogte vermenigvuldigd met $r$".
- 6: applied: "De dempingsconstante (drag constant) b is een kracht per snelheid, net als T/v."
- 7: applied: "waarin het accent (prime) de afgeleide van de functie naar haar argument betekent".
- Note on the English page: applied to both pages (orchestrator's request). The Formula labels are now "Frequency of mode $n$" / "Energy of mode $n$" ("Frequentie van eigentrilling $n$" / "Energie van eigentrilling $n$"). In the 3(a) Plot caption, "in units of $\rho_L v^2 y_0^2/(2\sigma^2)$" and "one $\sigma$" are now in dollars ("in eenheden van $\rho_L v^2 y_0^2/(2\sigma^2)$", "één $\sigma$"). Plot curve labels, axis labels and choices were left as they are. No calcs `shown` string quotes the changed text (calcs/8.03/8-03-problem-set-5.yaml mentions "mode n" only in two `where` fields). plain-maths.mts on the English page: 0 plain-text formulas, 0 TeX errors. translatedFrom refreshed to "5a60380cf9b7".

Nothing an answer box checks was changed.

parity.py: OK. spotcheck.py: three hits, all judged in the review as not findings (the English aside "(kinetisch plus potentieel)", and the correct "hun" and "die"). status: draft.
