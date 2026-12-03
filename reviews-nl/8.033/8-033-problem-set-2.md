Reviewer: Claude Opus 5.5. Pair: content/year-2/8.033/8-033-problem-set-2.mdx / content-nl/year-2/8.033/8-033-problem-set-2.mdx.

I first checked, part by part, that every Dutch statement still asks what its answer box checks:
- 2(a): the choice of which derivative changes (choices in the same order).
- 2(b): $A$ and $K$ "uitgedrukt in $v$ en $c$".
- 3(c): the choice about the essential difference.
- 4: "Hoeveel atoomdiameters" (a pure number).
- 5(a): the two three-term series "in machten van $\beta^2$" and $\gamma - 1$ for the three values of $\beta$, with the tolerances (0,1% and 1%).
- 5(b): "benaderd" and "exact" for the right values of $\gamma$, with the tolerance note.
- 6(a), (b): the speed along the axis, for the ether hypothesis and for relativity.
- 6(c): $\tan\alpha$ "uitgedrukt in $\beta$".
- 6 optional: the relative difference $(\alpha_r - \alpha_c)/\alpha_r$.
- 8: three times "in microseconden".
- 9: the length "in meter".
- 10(a): $ct$ and $x$, with `T`, `X`, `b`, `g`.
- 11(a): two delays "in microseconden" after 2 s.
- 11(b): the choice.

All of these match the English. Every mistake hint says what the English one says (signs, the missing factor 2, $1/c$ against $1/c^2$, $2!$, cotangent, forward against inverse, $\gamma$ against $1/\gamma$). Ids, values, `vars`, points and tolerances are unchanged.

Other checks:
- Prose numbers are in Dutch notation ("2,8 m", "0,1 nm", "6,7%", "0,25%", "20,6 boogseconden", "0,111 μs", "0,1 μs" in a choice). Four-digit numbers are closed. "28 billion" is "28 miljard" (2,8 m / 0,1 nm = 2,8 × 10¹⁰, correct). "a few parts in a billion" is "een paar miljardste" (correct).
- The three English Formula labels whose symbols were put in dollars ("in $S$", "in $S'$", "langs $x$") have their Dutch counterparts in dollars too.
- `\text{klassieke theorie}` and `\text{relativiteitstheorie}` are rightly translated.
- Citations follow the form "(dia 16 van college 3)".
- No em dashes. Titles and headings carry no term brackets.

spotcheck.py hits, judged:
- "bracket 'lucht (airspeed)' not at first use": false positive. The bracket belongs to the whole phrase "de snelheid van het vliegtuig ten opzichte van de lucht", and its earlier "lucht" is the everyday word ("geluid in lucht").
- "'sterrenkundige is (vrijwel)'": false positive. It is an aside, not a term bracket.
- Lines 950, 1140, 1142 ("180 m", "2 s" in Answer labels): false positives. They are units, as in the English labels.

The new terms I was asked to judge are all good and consistent with the page and the lessons. Keep them:
- "de snelheid ten opzichte van de lucht (airspeed)", "de grondsnelheid (ground speed)", "de zijwind (crosswind)" and "het traject" for a leg.
- "de tocht heen en terug (round trip)" and "de reistijd (travel time)".
- "de etherwind (ether wind)" and "de etherhypothese (ether hypothesis)". The bracket sits at 6(a), because the first use is inside the bracketed aside of the Problem 6 introduction. The house rule forbids a term bracket there, so this is right.
- "de lichtbol (light sphere)", "het relatieve verschil (fractional difference)" and "de boogseconden (seconds of arc)".
- "het nulresultaat (null result)" and "de aberratiehoek".
- "de golftop (crest)", as on doppler-effect, and "de verstoring (disturbance)".
- "de reeksontwikkeling (expansion)".

Two cautions on these terms. The airspeed paraphrase makes two sentences circular (findings 4 and 5). And "aberratiehoek" has no bracket at its first use (finding 19).

"de staaf": TERMEN.md (additions table, row "de driehoek, de cirkel, de dipool, de staaf, de ring, de bol | hij/zijn") makes it masculine. 8-033-problem-set-3 follows that ("Alleen zijn component", "de richting van de staaf volgt uit zijn twee componenten"). This page uses ze/haar throughout, so finding 2 brings it in line. "de bol" (hij/zijn) and "de driehoek" (zijn) are already right here. "de klok", "de buis", "de lucht", "de Aarde" (ze/haar) are feminine and fine.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Frontmatter summary: "... op lichtkegels, een bewegende klok, een bewegende staaf en haar eigen inverse." | minor | "haar eigen inverse" reads as the rod's inverse; it is the inverse of the Lorentz transformation. | "... en je past de Lorentztransformatie toe op lichtkegels, een bewegende klok en een bewegende staaf, en op de inverse van de transformatie zelf." |
| 2 | Problem 9 statement, Idea and Check ("in haar eigen ruststelsel", "Hoe lang is ze", "in haar eigen lengterichting", "zou haar lengte houden") | minor | "de staaf" is hij/zijn (TERMEN.md, Set 3). | "Een staaf die in zijn eigen ruststelsel 1,0 m lang is, ... Hoe lang is hij volgens metingen in $S$?"; "een staaf die in zijn eigen lengterichting beweegt"; "zou zijn lengte houden" |
| 3 | Frontmatter summary: "dat de golfvergelijking golven met één vaste snelheid voortbrengt" | minor | "voortbrengen" means "produce"; an equation does not produce waves. The English "carries" means "has as solutions". | "dat de golfvergelijking golven met één vaste snelheid beschrijft" |
| 4 | 3(a) first hint: "De snelheid ten opzichte van de lucht is de snelheid relatief aan de lucht." | minor | Because the term is a paraphrase, the sentence is now circular. "relatief aan" is also a calque. | "De snelheid $u$ geldt ten opzichte van de lucht, niet ten opzichte van de grond." |
| 5 | 3(b) Step "De snelheidsdriehoek": "en haar grootte is de snelheid ten opzichte van de lucht" | minor | Circular for the same reason ("de snelheid ten opzichte van de lucht ... haar grootte is de snelheid ten opzichte van de lucht"). | "... en haar grootte is $u$:" |
| 6 | 3(b) Formula label "Grondsnelheid bij zijwind" | minor | The first use of "zijwind" is this label, but the bracket comes later in the Check step ("Een zijwind (crosswind)"). Labels may carry the bracket. | Label "Grondsnelheid bij zijwind (crosswind)"; in the Check step "Een zijwind kost minder tijd ..." |
| 7 | 3(c) Idea: "Het experiment zegt dat licht geen zo'n medium heeft waar de Aarde doorheen beweegt." | minor | "geen zo'n" is colloquial and not standard Dutch. | "Het experiment zegt dat er voor licht niet zo'n medium is waar de Aarde doorheen beweegt." |
| 8 | 3(c) Step "Het wezenlijke verschil": "(Historisch hielden Lorentz en FitzGerald eerst de ether vast ...)" | minor | "de ether vasthouden" means physically holding it. "Kept the ether" means they held on to the idea. | "(Historisch hielden Lorentz en FitzGerald eerst vast aan de ether en stelden ze voor ...)" |
| 9 | Problem 4 title "Niet veel van een contractie" | minor | A calque of "Not much of a contraction"; it is not idiomatic Dutch. | "Een heel kleine contractie" |
| 10 | Problem 4 statement: "Hoeveel atoomdiameters ongeveer zou die arm korter moeten zijn dan de andere?" | minor | Awkward word order. | "Ongeveer hoeveel atoomdiameters zou die arm korter moeten zijn dan de andere?" |
| 11 | Problem 4 Idea: "Een evenwijdige arm die door die factor gedeeld korter is, heft dat op." | minor | Clumsy. With $\gamma > 1$, "een factor $\gamma$ korter" already means divided by $\gamma$ (TERMEN.md note on "a factor x"). | "Een evenwijdige arm die een factor $\gamma$ korter is, heft dat op." |
| 12 | Problem 4 Step "De contractie die de wind verbergt": "Stel je in de formules van Opgave 3(c), met verschillende armlengten, $t_\parallel = t_\perp$, dan krijg je" | minor | "Stel je ..." first reads as "imagine" (zich voorstellen). | "Neem je in de formules van Opgave 3(c), met verschillende armlengten, $t_\parallel = t_\perp$, dan krijg je $L_\parallel\gamma^2 = L_\perp\gamma$:" |
| 13 | Problem 4 Check: "Als lengte is de krimp piepklein, maar ze heeft de grootte die het experiment kon waarnemen" | minor | "de krimp" is masculine, so "ze" does not fit. | "Als lengte is de krimp piepklein, maar hij is wel zo groot als wat het experiment kon waarnemen" |
| 14 | Problem 4 Check: "dus 14 nm arm is 28 nm weg" | minor | "weg" can be read as "gone"; the English means path. | "dus 14 nm arm is 28 nm lichtweg" |
| 15 | 5(a) statement: "houd van elk de eerste drie termen" | minor | "houden van" means "to love". The intended sense is "keep". | "neem van elk de eerste drie termen mee" |
| 16 | 5(b) Check: "De benadering is te klein met de fractie $(1 - \beta)/2$" | minor | A calque of "too small by the fraction". | "De benadering is relatief $(1 - \beta)/2$ te klein" |
| 17 | Problem 1(b) Step: "die elk een kant op bewegen" | minor | "een kant op" reads as "some way". The English means one each way. | "waarvan er één naar elke kant beweegt" or "die elk een andere kant op bewegen" |
| 18 | 1(b) Idea "De tijd verschuift haar alleen"; optional Problem 2 Idea "een gewone vierkantsvergelijking voor haar snelheid" | minor | "de vorm" is masculine. In the second sentence "haar" can also point to the equation. | "De tijd verschuift hem alleen langs de $x$-as."; "... een gewone vierkantsvergelijking voor zijn snelheid." |
| 19 | 6(c) Formula label "De aberratiehoek in de relativiteitstheorie" | minor | This label is the first use of "aberratiehoek" and has no English bracket. | "De aberratiehoek (angle of aberration) in de relativiteitstheorie" |
| 20 | 2(b) mistake hint on `-2*v/c^2`: "dus de kruisterm van het kwadraat is −2v" | minor | This is the first use of "kruisterm" and has no bracket. The 8.03 pages write "kruisterm (cross term)". | "dus de kruisterm (cross term) van het kwadraat is −2v" |
| 21 | 7(b) Check: "Dat is het invariante interval uit de les" | minor | The first use of the term has no bracket. | "Dat is het invariante interval (invariant interval) uit de les (dia 20 van college 5)." |
| 22 | 7(a) Idea: "en $y$ en $z$ worden helemaal niet aangeraakt" | minor | A calque of "not touched". | "en $y$ en $z$ veranderen helemaal niet" |
| 23 | 7(b) Step "De berekening": "Eén regel, en die gebruikte nergens hoe $\Lambda$ eruitziet: ze geldt ..." | minor | "de regel" is masculine. | "... eruitziet: hij geldt voor een *boost* in elke richting ..." |
| 24 | Problem 8 second hint: "De bewegende klok loopt een factor $\gamma$ achter" | minor | "achterlopen" is an offset (behind by an amount), not a rate. The English "runs slow by the factor" is a rate, so the wording mixes up rate and amount. | "De bewegende klok loopt een factor $\gamma$ langzamer: ze toont $t/\gamma$." |
| 25 | Problem 8 Idea: "vinden voor de bewegende klok op één plaats plaats" | minor | "plaats plaats" is clumsy. | "gebeuren voor de bewegende klok op één plaats, dus meet die de kortste tijd ertussen." |
| 26 | 10(a) statement: "Vind de inverse transformatie" | minor | "Vind" is a calque of "Find"; Dutch exercises say "Bepaal". | "Bepaal de inverse transformatie (inverse transformation), die ..." |
| 27 | 10(a) mistake hints (both boxes): "Dat is de heengaande transformatie ..."; "γ hangt alleen van v² af, dus verandert niet ..." | minor | "heengaande transformatie" is not a Dutch expression. The second sentence lacks its subject after "dus". | "Dat is de oorspronkelijke transformatie (van S naar S′) met de accenten verplaatst."; "γ hangt alleen van v² af, dus hij verandert niet als de snelheid van teken verandert." |
| 28 | 11(a) Step "Wat je ziet": "en dat is het punt van het gedachte-experiment" | minor | "het punt" is a calque of "the point". | "en daar draait het gedachte-experiment (thought experiment) om" |
| 29 | 2(b) mistake hint on `1 + v^2/c^2`: "de 1 die de afgeleide naar de ruimte geeft" | minor | "afgeleide naar de ruimte" is unusual. The derivative is with respect to $x$. | "de 1 die de afgeleide naar $x$ geeft" |

Overall: a faithful and careful translation. Every statement, answer box and mistake hint asks and says what the English does, the physics wording is right, and the new terms are well chosen and consistent. No errors. The main points are the pronoun gender of "de staaf" (hij/zijn by TERMEN.md, as in Set 3), two sentences made circular by the airspeed paraphrase, four missing first-use brackets (zijwind's place, aberratiehoek, kruisterm, invariante interval) and a handful of calques.

Note on the English page (not a finding on the Dutch): no maths as plain text in titles, labels or captions. The three Formula labels now have their symbols in dollars, and "180 m" and "2 s" in Answer labels are units.

Term-list note: add to the 8.033 additions:
- airspeed: de snelheid ten opzichte van de lucht
- ground speed: de grondsnelheid
- crosswind: de zijwind
- leg (of a trip): het traject
- round trip: de tocht heen en terug
- travel time: de reistijd
- ether wind: de etherwind
- ether hypothesis: de etherhypothese
- light sphere: de lichtbol
- fractional difference: het relatieve verschil
- seconds of arc: de boogseconden
- null result: het nulresultaat
- angle of aberration: de aberratiehoek
- disturbance: de verstoring
- expansion (series): de reeksontwikkeling
- runs slow by a factor γ: loopt een factor γ langzamer (never "loopt ... achter", which is an offset)
- de vorm, de krimp, de regel: hij/zijn

Also confirm that "de staaf: hij/zijn" applies to 8.033 too.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied as suggested ("..., en op de inverse van de transformatie zelf"). |
| 2 | Applied: de staaf is hij/zijn throughout Problem 9 (statement, Idea, Check). |
| 3 | Applied ("beschrijft"). |
| 4 | Applied in substance: "De snelheid van het vliegtuig geldt ten opzichte van de lucht, niet ten opzichte van de grond." (no $u$ added, because the parity check rejects new inline maths). |
| 5 | Applied in substance: "en haar grootte is de vaste snelheid van het vliegtuig door de lucht:" (no new $u$, same reason). |
| 6 | Applied: bracket moved to the label "Grondsnelheid bij zijwind (crosswind)"; removed in the Check step. |
| 7 | Applied. |
| 8 | Applied ("hielden ... eerst vast aan de ether"). |
| 9 | Applied ("Een heel kleine contractie"). |
| 10 | Applied. |
| 11 | Applied in substance: "Een evenwijdige arm die die factor korter is" (no new $\gamma$, parity). |
| 12 | Applied ("Neem je ..."). |
| 13 | Applied. |
| 14 | Applied ("28 nm lichtweg"). |
| 15 | Applied ("neem van elk de eerste drie termen mee"). |
| 16 | Applied ("relatief $(1 - \beta)/2$ te klein"). |
| 17 | Applied ("die elk een andere kant op bewegen"). |
| 18 | Applied (hem, zijn). |
| 19 | Applied. |
| 20 | Applied. |
| 21 | Applied. |
| 22 | Applied ("veranderen helemaal niet"). |
| 23 | Applied ("hij geldt"). |
| 24 | Applied ("loopt een factor $\gamma$ langzamer"). |
| 25 | Applied. |
| 26 | Applied ("Bepaal"). |
| 27 | Applied in all four hints ("de oorspronkelijke transformatie (van S naar S′)"; "dus hij verandert niet"). |
| 28 | Applied ("en daar draait het gedachte-experiment (thought experiment) om"). |
| 29 | Applied as "de afgeleide naar x geeft" (plain x, as the hint is plain text). |

parity.py: OK. spotcheck.py: the same five false positives as in the review (lucht (airspeed), sterrenkundige is (vrijwel), and the units in three Answer labels); control-character grep: none. status: draft.
