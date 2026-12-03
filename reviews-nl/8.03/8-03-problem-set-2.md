Reviewer: Claude Opus 5.5. Pair: content/year-2/8.03/8-03-problem-set-2.mdx / content-nl/year-2/8.03/8-03-problem-set-2.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a): $\gamma$ in s⁻¹ and $\omega_0$ in rad/s; 1(b): the choice (four choices translated, order kept, answer 1 = "Ondergedempt") and $\omega$ in rad/s; 1(c): $V_C(t)$ in volt with $t$ in seconden, for $t > 0$; 2(a): $\omega_0^2$; 2(b): the amplitude, with $\omega_d$ below the natural frequency; 2(c): $k'$ in $k$, $M$, $\omega_d$ and "de verhouding van de nieuwe lengte tot de oude lengte"; 2(d): $b$ exact and for $k/M \gg \omega_d^2$, "houd de factor exact"; 3(a): $f_0$ in hertz; 3(b): the decay time after the break in seconden; 3(c): $\omega$ in rad/s, $a$ and $c$ in meter, $c$ "met vier significante cijfers", upward positive; 4(a): $\omega_0^2$ and $f_0$; 4(c): $A$ and $\tan\delta$; 4(d): $\omega_{\max}$; 4(e): $p$, $q$ in $k$, $m$, $b$, $\Delta$, $\omega$; 5(b): the four entries in s⁻², lower mass first; 5(c): $\omega_1 < \omega_2$ and $y_1/y_2$ for the slow and fast mode (labels translated, values unchanged); 5(d): $\alpha_1$, $\alpha_2$, $\beta_1$ in centimeter. All match the English, with the same conditions and precision, and every mistake hint says what the English one says. parity.py: OK. translatedFrom "dd6f567fa879" equals `nl:hash`. plain-maths.mts: 0 plain-text formulas, 0 TeX errors on both pages. spotcheck.py: no hits.

The terms I was asked to judge:
- "het dempingstempo (damping rate)" for $\gamma$: the 8.03 lessons never name $\gamma$ in words. TERMEN has "damping rate (R/2L): de dempingsconstante" (8.02 lc-and-rlc-circuits), but on this page $b$ is "de dempingsconstante (drag constant)", as in 18.03 ("damping constant" = $b$); calling $\gamma$ "dempingsconstante" too would give two quantities one name in Problem 3. The 18.03 decision allows "tempo" for a 1/time constant itself, which $\gamma$ is. Keep; see the term-list note below.
- "de eigenhoekfrequentie (natural angular frequency)" (1(a)) next to "de eigenfrequentie (natural frequency)" (1(a) check and later): mirrors the English, which uses both words for $\omega_0$; the compound is correct and already used elsewhere in content-nl; the lesson driven-oscillators-resonance says "de eigenfrequentie (natural frequency)" for $\omega_0$, which the rest of the page follows. Keep.
- "de vervaltijd (decay time)": correct Dutch, defined in the statement ("de tijd waarin ze daalt tot $1/e$"), used consistently (also "na een paar vervaltijden"). Keep.
- "natrillen" / "Een natrillende RLC-kring" for "ringing": good, idiomatic Dutch for a circuit or bell that rings on. Keep.
- "de ongerekte lengten (unstretched lengths)" next to "de ontspannen lengten" in the same paragraph of Problem 5: the English has two words, but they mean the same thing; the 8.03 decision is "de ontspannen lengte", and Problem 4 already uses it (finding 4).
- "telt kwadratisch op bij de veerterm (adds in quadrature)": the standard Dutch phrase (as in error analysis), with the bracket. Keep.
- "in tegenfase met de aandrijving" for "against the drive" ($\delta \to \pi$): correct, and the lesson driven-oscillators-resonance says "in tegenfase" for the same limit. Keep.
- Decimal commas in plain text: "39,799…", "10,05" (mistake hints), "b = 0,3" (Plot curve labels), "0,9 ms", "0,1 m" (prose): right by STIJL §4 and as earlier pages ("b = 0,3", "A = 0,5"); inside `$…$` the points stay. Keep.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 1(a) Step "Controleer de uitkomst": "ohm gedeeld door henry is een tempo, 1/s"; 2(b) mistake hint "M*A0/…": "gedeeld door een tempo in het kwadraat"; 2(b) Step "Controleer de uitkomst": "een versnelling gedeeld door een tempo in het kwadraat"; 2(d) mistake hint "sqrt(99)*(4*k/M - wd^2)/wd": "dit is een tempo, geen massa per tijd" | minor | The 8.03 decision for a rate in a units argument is "een grootheid met de eenheid 1/s"; "tempo" reads as pace or speed to most readers, which weakens the units argument. | "ohm gedeeld door henry heeft de eenheid 1/s"; "een massa maal een versnelling gedeeld door het kwadraat van een grootheid met de eenheid 1/s is geen lengte"; "een versnelling gedeeld door het kwadraat van een grootheid met de eenheid 1/s is een lengte"; "dit heeft de eenheid 1/s, niet die van een massa per tijd" |
| 2 | 1(c) Step "Controleer de uitkomst": "minder dan een halve trillingstijd $2\pi/\omega = 0.42$ ms" | minor | First use of "trillingstijd" on the page without "(period)", as the other 8.03 pages have it. | "minder dan een halve trillingstijd (period) $2\pi/\omega = 0.42$ ms" |
| 3 | 2(b) hint 1: "Nadat de homogene oplossing (homogeneous solution) is uitgestorven"; 4(c) first Plot caption: "en sterft uit bij snel aandrijven" | minor | "uitgestorven" means extinct; the 8.03 decision for "dies away" is "wegsterven". | "Nadat de homogene oplossing (homogeneous solution) is weggestorven"; "en sterft weg bij snel aandrijven" |
| 4 | Problem 5 statement: "Volgens MIT zijn de ongerekte lengten (unstretched lengths) van A en B gelijk aan die van C." | minor | Two Dutch words for one concept in one paragraph; the decided term (used in Problem 4) is "de ontspannen lengte". | "Volgens MIT zijn de ontspannen lengten (unstretched lengths) van A en B gelijk aan die van C." |
| 5 | 1(a) Step "Controleer de uitkomst": "Onderdeel (b) maakt dat precies." | minor | Clipped; "maakt dat precies" does not say "puts that into a precise statement". | "Onderdeel (b) formuleert dat precies." |
| 6 | 2(a) Uitwerking "Het idee": "De trilling van de tafel komt binnen als een aandrijvende kracht (driving force)." | minor | "komt binnen" is a calque of "enters". | "De trilling van de tafel komt in de vergelijking als een aandrijvende kracht (driving force)." |
| 7 | 2(b) Step "Controleer de uitkomst": "die een beetje weerstandskracht zou temmen" | minor | "temmen" (tame an animal) is a literal calque. | "die een beetje weerstandskracht zou begrenzen" |
| 8 | Problem 3 statement: "breekt de onderste helft van het verkeerslicht af en stort op de grond" | minor | "storten op" is not idiomatic for crashing down. | "breekt de onderste helft van het verkeerslicht af en stort neer op de grond" |
| 9 | 5(c) Uitwerking "Het idee": "Vul je zo'n beweging in de matrixvergelijking in, dan wordt het een eigenwaardeprobleem" | minor | "het" has no clear antecedent (the English: the matrix equation turns into an eigenvalue problem). | "dan wordt de matrixvergelijking een eigenwaardeprobleem (eigenvalue problem)" |

Overall: a faithful and accurate translation; every statement, choice and mistake hint asks and says what the English does, and the physics wording (signs, "in fase", "in tegenfase", "faseachterstand", "per tijdseenheid" for the current) is right throughout. No errors; the findings are the units argument with "tempo" against the 8.03 decision, one missing bracket, two term drifts ("uitgestorven", "ongerekte") and a few calques.

Note on the English page (not a finding on the Dutch): the Step title "Solve for $b$" and the Formula label "The matrix $M^{-1}K$" that the translator put in dollars are correct TeX, use the page's own symbols and match the formulas below them; the Dutch "Los $b$ op" and "De matrix $M^{-1}K$" carry the same maths. No calcs `shown` string copies either. plain-maths.mts reports 0 plain-text formulas and 0 TeX errors on the English page; I found no other plain-text maths in English titles, labels or captions.

Term-list note: add "damping rate $\gamma$ (8.03, next to drag constant $b$ = de dempingsconstante): het dempingstempo", since the TERMEN row "damping rate (R/2L): de dempingsconstante" clashes on a page that also names $b$.

## Resolution (2026-12-03, by the translator)

- 1: applied, using the orchestrator's wording: "ohm gedeeld door henry heeft de eenheid 1/s"; mistake hint "M*A0/…": "een massa maal een versnelling gedeeld door het kwadraat van een grootheid met de eenheid 1/s is geen lengte"; 2(b) check: "een versnelling gedeeld door het kwadraat van een grootheid met de eenheid 1/s is een lengte"; mistake hint "sqrt(99)*(4*k/M - wd^2)/wd": "dit heeft de eenheid 1/s, niet die van een massa per tijd". "het dempingstempo" for $\gamma$ stays (orchestrator decision).
- 2: applied: "een halve trillingstijd (period) $2\pi/\omega = 0.42$ ms".
- 3: applied: "is weggestorven"; caption "en sterft weg bij snel aandrijven".
- 4: applied: "de ontspannen lengten (unstretched lengths)".
- 5: applied: "Onderdeel (b) formuleert dat precies."
- 6: applied: "komt in de vergelijking als een aandrijvende kracht (driving force)".
- 7: applied: "die een beetje weerstandskracht zou begrenzen".
- 8: applied: "stort neer op de grond".
- 9: applied: "dan wordt de matrixvergelijking een eigenwaardeprobleem (eigenvalue problem)".

Nothing an answer box checks was changed. The English edits and translatedFrom ("dd6f567fa879") are kept.

parity.py: one expected difference: prose numbers, only Dutch {'1': 1}. It comes from the 2(b) check, where the English "a rate squared" has no digit and the decided wording "een grootheid met de eenheid 1/s" adds one. Nothing else differs. spotcheck.py: no hits. status: draft.

Orchestrator, 2026-12-03: "het kwadraat van een grootheid met de eenheid 1/s" (two places) became "het kwadraat van een omgekeerde tijd", so no digit is added to the prose; parity.py: OK. status: reviewed.
