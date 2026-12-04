Reviewer: Opus. Pair: content/year-5/8.962/8-962-problem-set-1.mdx / content-nl/year-5/8.962/8-962-problem-set-1.mdx.

I checked the set part by part against the English: the frontmatter (title, summary), the three introductory paragraphs, "Zo geef je antwoord", every exercise statement, every hint, every Answer box (id, points, value, expr, vars, names, mistakes expr, tolerance, unit, calc, scale, answer index and choice order), every mistake note, every solution step, Formula label and the "later development" step of Problem 6(c). First I checked that every Dutch statement still asks exactly what its box checks: 2(a) D·D in terms of t and x plus the yes/no choice; 2(b) v_x and v_y and the limits choice; 2(c) ∂_t U^t with the index up; 2(d) the divergence; 2(e) the t, x and y components; 2(f) the contraction with U_α; 2(g) the time component of ∂^α ρ (index up); 2(h) both directional derivatives in t, x and y; 3(b) the trace as a pure number; 3(d) the null-vector choice; 4(b) the axis; 4(c) the angle in radians in v1 and v2; 5(b) cos θ, v_max and the speed above which v_max > 1; 5(c) the largest θ in degrees; 6(a) kT in units of 10⁻⁴ eV and E_th in GeV. All match, and every choice stays right or wrong in the same way (no choice reordered, no bracket in a choice or a mistake note). Answer attributes are identical to the English; the only changed attribute text is unit="graden" for "degrees", a written-out unit word, as in the reviewed Dutch 8.03, 8.033 and 8.04 sets. Mistake notes keep their logic (sign of the metric, index up or down, the product rule's second term, the factor 2 of the angle, the best angle of 5(b)), and the solutions keep every step.

Meaning, numbers and maths match: prose numbers are in Dutch notation ("0,57 graden", "11,42°", "op ongeveer 1% na"), inline and display maths are untouched, and "met $c$ weer ingevoerd" is the only translated `\text{}` phrase (a stand-alone English phrase, STIJL §3). Pronouns are right throughout: de 4-snelheid / de snelheid ze/haar, de tensor hij/zijn, de rotatie haar as, de hoek hij, de afgeleide ze, de uitkomst haar, de vector zijn. The "die" clauses were checked one by one; the only doubtful one is finding 10. Term brackets were checked from the top (summary, introduction, then body): every subject term has one bracket at its first use; none is stacked, none sits in a choice, mistake note or aside. Problem 1(b)'s bracketed aside was made a plain sentence so that "nulvector (zero vector)" does not sit inside brackets, and the Lecture 2 citation after "waarnemer (observer)" was moved into "; zie het transcript van college 2, pagina 10.": both accepted. The binding 8.962 choices are followed: één-vorm(en) and gradiënt-één-vorm where the English spells "one-form", 4-vector / 4-snelheid / 4-impuls / 4-versnelling with the digit (the English-term bracket as in Lectures 1 to 4, "(four-velocity)", "(four-momentum)"), lichtachtig (null), bovenindex / benedenindex, inertiaalstelsel, de signatuur, de normering, stof (dust), het scalair product where the English says "scalar product". The terms of Lectures 1 to 4 that this set could have touched do not occur here (no slot, outer product or number density): "het uitproduct" appears only for the cross product $\vec v_1\times\vec v_2$, which is right. No em dashes.

parity.py: "8-962-problem-set-1: OK". Spot-check script: five "haar/die?" hits after "de snelheid" and "de matrix" (lines 751, 783, 791, 875, 891 of its count); in each, "zijn" is a verb ("de matrix ... zijn", "de hoekelementen ... zijn", "de elementen ... zijn ±v₁v₂") or refers to a het/hij noun, so none is a finding. Its other hits are plain-text maths in step titles and Formula labels copied from the English (orchestrator's matter, not reported here).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(b), step "Controleer de uitkomst": "Hetzelfde argument zonder een stelsel te kiezen" | minor | TERMEN's general list gives "argument" = "de redenering" (the 18.03 complex-number sense is the exception); this page itself says "deze redenering" in 2(f) and "De redenering" in 6(b) and 6(c). | "Dezelfde redenering zonder een stelsel te kiezen: ..." |
| 2 | Same step: "Het teken van $\vec T\cdot\vec N$ ligt daarom vast door alleen de tijdcomponenten." | minor | "vastliggen door" is not idiomatic; Dutch says "bepaald worden door" or "vastgelegd worden door". | "Het teken van $\vec T\cdot\vec N$ wordt daarom alleen door de tijdcomponenten bepaald." |
| 3 | Opgave 2(a), step "Controleer de uitkomst": "een tweede teken dat $\vec D$ niet voldoet. De tekens hierboven horen bij de metriek ..." | minor | "teken" (indication) right before "De tekens hierboven" (plus/minus signs) reads as a sign in the mathematical sense first. | "... negatief voor $x < 0$: een tweede aanwijzing dat $\vec D$ niet voldoet." |
| 4 | Opgave 3(a), "Controleer de uitkomst": "De projectie schrapt de tijdcomponent en houdt de ruimtecomponenten"; 3(b): "dat de projectie drie onafhankelijke richtingen houdt"; 3(d), "Lichtachtige vectoren": "het deel dat orthogonaal staat op $\vec q$ houden"; 3(d), "Controleer de uitkomst": "en houdt de tijdcomponent met haar minteken" | minor | "keep" in the sense "leave in place" is "behouden" (or "laten staan"); bare "houden" reads as "hold" or "keep for oneself". | "... schrapt de tijdcomponent en behoudt de ruimtecomponenten"; "... drie onafhankelijke richtingen behoudt, de drie ruimterichtingen van de waarnemer, en er één schrapt"; "... en het deel dat orthogonaal staat op $\vec q$ behouden"; "... en behoudt de tijdcomponent met haar minteken." |
| 5 | Opgave 3(c), statement: "voor elke twee vectoren $\vec V$ en $\vec W$ geldt" | minor | "elke twee vectoren" is a calque of "any two vectors". | "voor willekeurige vectoren $\vec V$ en $\vec W$ geldt" |
| 6 | Opgave 4(a), statement: "in de laagste orde in de twee snelheden waarin het van de eenheidsmatrix verschilt" | minor | "het" has no het-noun to refer to (the nearest nouns are "de rotatie", "de orde", "de snelheden"), so the reader has to guess that Λ is meant. (No new symbol may be added: parity.) | "Laat zien dat $\Lambda$ een rotatie is, in de laagste orde in de twee snelheden waarin dit product van de eenheidsmatrix verschilt." |
| 7 | Opgave 4(c), mistake note of "2*v1*v2": "die tellen niet op op dezelfde plaats" | minor | "op op" is clumsy, and the order makes it sound as if they do add up somewhere else. | "Een factor 2 te groot. AB en BA zetten elk één element ±v₁v₂ in de matrix; die komen niet op dezelfde plaats terecht en tellen dus niet op." |
| 8 | Opgave 4(c), step "De hoek": "Lees je dezelfde matrix als iets dat vectoren in één vast stelsel verplaatst" | minor | "verplaatsen" suggests a translation (shift), while the English means the active reading in which the matrix turns the vectors. | "Lees je dezelfde matrix als iets dat de vectoren zelf in één vast stelsel draait, dan draaien de vectoren de andere kant op, ..." |
| 9 | Opgave 5(a), "Het idee": "dus de flitsen komen dichter na elkaar aan dan ze werden uitgezonden" | minor | "dichter na elkaar" mixes space ("dichter bij") and time ("kort na elkaar"). | "dus de flitsen komen korter na elkaar aan dan ze werden uitgezonden." |
| 10 | Opgave 5(b), mistake note of "v/(1 - v)": "Dat stelt sin θ = 1 en cos θ = 1 tegelijk, en dat laat geen enkele hoek toe." | minor | Who does what: the English says no angle allows this; the Dutch makes the choice the subject that "allows no angle". The meaning survives, but the plain reading is odd. | "Dat stelt sin θ = 1 en cos θ = 1 tegelijk, en dat kan bij geen enkele hoek. Vul cos θ = v en sin θ = √(1 − v²) in de formule in." |
| 11 | Opgave 6(a), first hint: "en voor en na de botsing hetzelfde. Bereken het voor de botsing in het stelsel van de opgave"; second hint: "Voor de botsing is het nucleon zo snel"; step title "De invariant voor de botsing" | minor | "before" needs the accent: "voor de botsing" first reads as "for the collision" (the page itself writes "vóór de projectie" in 3(c)). | "en vóór en na de botsing hetzelfde. Bereken het vóór de botsing in het stelsel van de opgave, ..."; "Vóór de botsing is het nucleon zo snel ..."; step title "De invariant vóór de botsing". |

Overall: a faithful and careful translation of a long set. Every answer box, attribute, mistake note and solution keeps its meaning and logic, the physics is right throughout, and the binding 8.962 terms and bracket rules are followed. The findings are all small points of idiom: "houden" for "keep", the missing accent on "vóór", and a few calques.

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with the Lecture 1 to 4 pages and Account A's 8.033 rows.

| English | Dutch | Note |
|---|---|---|
| clarification sheet | het verduidelijkingsblad | MIT's "Clarification" hint sheet; "het blad" for the problem sheet |
| with c restored | met $c$ weer ingevoerd | also in a Formula's `\text{}` (translated stand-alone phrase) |
| The dots are matrix products. | De puntjes in de formule staan voor matrixproducten. | "puntjes" avoids "punten" (points of the score) |
| Lorentz boost | de Lorentz-*boost* (Lorentz boost) at first use, explained by the following definition; then plain "boost(s)", as in the Dutch 8.033 sets | hyphen between the roman name and the italic English word |
| timelike unit 4-vector | de tijdachtige eenheids-4-vector | |
| unit vector / unit matrix | de eenheidsvector (unit vector) / de eenheidsmatrix (unit matrix) | |
| number-flux vector | de deeltjesstroomvector (number-flux vector) | "-4-vector" only where the English says "4-vector" (TERMEN) |
| upper / lower index | de bovenindex (upper index) / de benedenindex (lower index); "index boven / beneden" in mistake notes | as TERMEN's upstairs/downstairs row |
| corners (of the boost matrix) | de hoekelementen | follows the English word |
| off-diagonal entries | de elementen buiten de diagonaal | |
| sense (of a rotation) | de draaizin | |
| cross product | het uitproduct (cross product) | distinct from the outer product = het tensorproduct (Lectures 3 and 4) |
| cross term | de kruisterm (cross term) | |
| cutoff; GZK cutoff | de afsnijding (cutoff); de afsnijding van Greisen, Zatsepin en Kuzmin (de GZK-afsnijding) | decision 2 ("van" form with "en") |
| threshold; threshold energy; threshold condition | de drempel; de drempelenergie (threshold energy); de drempelvoorwaarde | |
| blob (of plasma) | de klont | |
| (air) showers | de deeltjeslawines (showers) | |
| recoil | de terugslag (recoil), "een terugslag krijgen" | |
| half-angle formulas | de halvehoekformules (half-angle formulas) | |
| line of sight; apparent speed; angular speed | de gezichtslijn (line of sight); de schijnbare snelheid (apparent speed); de hoeksnelheid (angular speed) | |
| head-on (collision) | frontaal | |
| blueshifted | blauwverschoven (blueshifted) | |
| black-body spectrum | het zwartelichaamsspectrum (black-body spectrum) | |
| suppression (of the flux) | de onderdrukking (suppression) | |
| Lorentz invariance | de Lorentzinvariantie (Lorentz invariance) | decision 1 |
| Thomas precession | de Thomasprecessie (Thomas precession) | decision 1 |
| rest frame | het ruststelsel (rest frame) | |
| observer | de waarnemer (observer); citation moved after it ("; zie het transcript van college 2, pagina 10.") | no term bracket stacked before a source bracket |
| projection tensor; trace | de projectietensor (projection tensor); het spoor (trace) | |
| sign convention | de tekenafspraak (sign convention) | |
| directional derivative | de richtingsafgeleide (directional derivatives) | |
| 4-velocity field | een veld van 4-snelheden | |
| unit="degrees" | unit="graden" | as in the reviewed Dutch 8.03, 8.033 and 8.04 sets |

## Resolution (2026-12-04, by the translator)

| # | What changed |
|---|---|
| 1 | Applied: "Dezelfde redenering zonder een stelsel te kiezen: ..." |
| 2 | Applied: "Het teken van $\vec T\cdot\vec N$ wordt daarom alleen door de tijdcomponenten bepaald." |
| 3 | Applied: "een tweede aanwijzing dat $\vec D$ niet voldoet". |
| 4 | Applied in all four places: "behoudt de ruimtecomponenten", "drie onafhankelijke richtingen behoudt", "het deel dat orthogonaal staat op $\vec q$ behouden", "behoudt de tijdcomponent met haar minteken". |
| 5 | Applied: "voor willekeurige vectoren $\vec V$ en $\vec W$ geldt". |
| 6 | Applied: "waarin dit product van de eenheidsmatrix (unit matrix) verschilt" (no symbol added). |
| 7 | Applied to the mistake note: "die komen niet op dezelfde plaats terecht en tellen dus niet op." (the expr is unchanged). |
| 8 | Applied: "Lees je dezelfde matrix als iets dat de vectoren zelf in één vast stelsel draait, dan draaien de vectoren de andere kant op, ...". |
| 9 | Applied: "dus de flitsen komen korter na elkaar aan dan ze werden uitgezonden." |
| 10 | Applied to the mistake note: "en dat kan bij geen enkele hoek." |
| 11 | Applied: "vóór en na de botsing", "Bereken het vóór de botsing", "Vóór de botsing is het nucleon zo snel", step title "De invariant vóór de botsing". |

All Answer attributes are unchanged. parity.py: "8-962-problem-set-1: OK". No em dashes. status: draft.
