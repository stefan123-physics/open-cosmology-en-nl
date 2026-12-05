Reviewer: Opus. Pair: content/year-5/8.962/linearized-gravity-dynamic-sources.mdx / content-nl/year-5/8.962/linearized-gravity-dynamic-sources.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the three leadsTo lines), every heading, all nine Formula labels, the two worked examples (problems, step titles and steps), the Plot labels and caption, the three bracketed asides (the double use of $G$, the paper's sign of $\phi$, Hughes's spoken slips), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way ("Twee" right in quiz 2, "2" in quiz 3, "Niets: ... nog steeds een zuiver Coulombveld" in quiz 4), and no quiz choice, link text or bracketed aside carries a term bracket. Signs and counts are right throughout ("vier ijkfuncties, vier ... niet-stralende velden ... en twee stralende", "$\dot\gamma$ krijgt er $-\dot A - \ddot C$ bij", "waarvan vier ijk en zes fysisch", "van die zes zijn er vier aan hun bronnen gebonden en zijn er twee straling"). The only stand-alone `\text{}` word, `\text{unchanged}`, became `\text{onveranderd}`; `\text{TT}` is a superscript label and stays. Pronouns are right: "de Lorenzijk ... hij verbergt", "een elektromagnetische potentiaal ... dat hij ... beschrijft", "de deltafunctie neemt de tijdintegraal voor haar rekening", "Voor een statische bron gaat ze over" (de oplossing), "De operator op $\lambda$ ... zijn spoor", "Het artikel ... zijn $\phi$", "Deze opsplitsing ... Haar scalars ... haar tensordeel", "een Coulombveld ... zijn $F_{\mu\nu}$", "een symmetrische $3\times3$-tensor ... bevat hij". Relative clauses checked: "op $G$, die overgaat in deltafuncties" (nearest noun, right), "oscillerende termen ... die afnemen als $1/r$" (plural verb), "een stuk dat sneller afneemt", "8.902 volgt ... met newtoniaanse vergelijkingen, waarvan de potentiaal ..." all fine; two others are ambiguous (findings 2 and 3). Citations follow the earlier 8.962 pages: "(transcript, pagina 1)" first, then "(pagina N)" / "(pagina's N–M)", never directly after a term bracket. No em dash, no abbreviation; numbers in prose are Dutch ("8,3 minuten"), maths keeps its points.

parity.py: `linearized-gravity-dynamic-sources: OK`. spotcheck.py: no hits.

English physics checked and correct: the retarded Green's function $-\delta(t - t' - R)/(4\pi R)$ for $\Box = -\partial_t^2 + \nabla^2$ (from $\nabla^2(1/R) = -4\pi\delta^3$); $(-1/4\pi)(-16\pi G) = 4G$; the Sun example ($4 \times 1476.6/1.496\times10^{11} = 3.95\times10^{-8}$, $1.496\times10^{11}/2.998\times10^8 = 499$ s $= 8.3$ min); the strange-gauge potential ($-A_t = q/r + a\omega\cos(\omega r)/r$ at $t = 0$ with $k = \omega$); every gauge rule from $h_{\mu\nu} \to h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu$ ($\phi \to \phi + \dot A$, $\gamma \to \gamma - A - \dot C$, $\varepsilon_i \to \varepsilon_i - 2B_i$, $\lambda \to \lambda - 2C$, $H \to H - 2\nabla^2 C$); the invariance of $\Phi$, $\Theta$ and $\Xi_i$; the counting $1+1+2+1+1+2+2 = 10$ and $1+1+2+2 = 6$; $\nabla^2 S = \partial_t\rho$ from $\partial^\mu T_{\mu t} = 0$; the field equations (the $G_{ti}$ equation gives $\nabla^2\Xi_i = -16\pi G S_i$ and $\dot\Theta = -8\pi G S$, consistent with the $\Theta$ equation); the static check $\Theta = -2\Phi$. No English error. No plain-text maths in the English titles, labels or caption.

Translator's uncertain points, judged:
- "Door de deltafunctie valt de integraal weg" for "The delta function collapses the integral": yes, it says the wrong thing. In a Dutch calculation "X valt weg" means X drops out or cancels (is zero), while the very next formula gives a non-zero result. Finding 1 (error).
- "de vertraagde Greenfunctie (die van de straling)" for "retarded (radiative) Green's function": the English "(radiative)" is an alternative name; "(die van de straling)" reads as "the one belonging to the radiation" and, sitting just before ", die in elk gevorderd leerboek ... staat", lets that second "die" attach to "de straling". The page already uses "stralend" for radiative everywhere else. Finding 2.
- "met deltafuncties vermenigvuldigt en integreert" for "integrating against": exactly what "integrating against" means, and clear. Accepted.
- Moved source references: "Het vorige college (transcript, pagina 1) bracht ..." keeps the first full reference off the term bracket "(static source)" at the end of the sentence, and still covers the same claim. Accepted. "naar Flanagan en Hughes" moved to the start of the conditional clause in the summary: "naar" = "following the method of", and it still attaches to the splitting, as in English. Accepted.
- "stralend / niet-stralend" for radiative / non-radiative: right in this context, and the hyphen is used correctly (attributive "niet-stralende velden", predicative "die niet stralend zijn"). Accepted.
- "één enkele piek" for "a single blip": "piek" is a good picture of a delta-function source, and "één enkele" carries "single". Accepted.
- "echt domme ijk" for "really dumb gauge": Hughes's colloquial tone, in quotes as in English. Accepted.
- "behoud van pijn" for "conservation of pain": the joke works because it echoes "behoud van energie"; keep it. Accepted.
- Also accepted: "de Coulombijk" (main list) in the Plot label; "(perturbation)"-less "storing van de metriek" in a Formula label (labels carry no brackets); "spoorloos (traceless)" after "transversaal-spoorloze (transverse-traceless)" in the summary, and "vergelijkingen van Poisson (Poisson equations)" after "vergelijkingen van het type van Poisson (Poisson-type equations)": separate terms, as earlier reviews allowed.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Uitgewerkt voorbeeld (Zon), step "De integraal": "Door de deltafunctie valt de integraal weg:" | error | "valt weg" says the integral drops out (is zero); the English means the delta function does the integral at once, and the result is non-zero. | "De deltafunctie maakt de integraal triviaal: $\bar h_{00} = ...$" |
| 2 | Greenfuncties in het kort, paragraph 4: "de **vertraagde** Greenfunctie (die van de straling), die in elk gevorderd leerboek over elektrodynamica staat" | minor | "(die van de straling)" is an unclear rendering of the alternative name "(radiative)", and the following ", die ... staat" can attach to "de straling". The page uses "stralend" for radiative everywhere else. | "is het antwoord de **vertraagde** (stralende) Greenfunctie, die in elk gevorderd leerboek over elektrodynamica staat (...)" |
| 3 | Greenfuncties in het kort, last sentence: "de Greenfunctie bouwt de tijd in die informatie over de bron nodig heeft" | minor | "in die informatie" is first read as "in that information" (demonstrative "die"); the separable verb "inbouwen" makes the clause hard to parse. | "in de Greenfunctie zit de tijd ingebouwd die de informatie over de bron nodig heeft om naar buiten te reizen (pagina 4)." |
| 4 | Quiz 1, explanation: "waarop een signaal met de lichtsnelheid $\vec x'$ moet hebben verlaten" | minor | "de lichtsnelheid $\vec x'$" runs together and reads as "the light speed x′". | "kiest het moment waarop een signaal dat met de lichtsnelheid reist, $\vec x'$ moet hebben verlaten om op tijdstip $t$ bij $\vec x$ aan te komen." |
| 5 | Greenfuncties in het kort, sentence 1: "en elke zulke vergelijking kun je oplossen" | minor | "elke zulke" is not standard Dutch. | "en elke vergelijking van die vorm kun je oplossen met een **Greenfunctie** (pagina's 1–2)." |
| 6 | Uitgewerkt voorbeeld (Zon), step "De vertraagde tijd": "De bron wordt geëvalueerd op $t - r/c$" | minor | A moment in time takes "bij" (STIJL.md §4), not "op". | "De bron wordt geëvalueerd bij $t - r/c$:" |
| 7 | Several places: "tijdafgeleiden" (introduction, sentence 2), "elektromagnetische potentiaal" (Is alles straling?, paragraph 2), "ijktransformatie" (first use, Plot caption), "ijkafhankelijke grootheden" (De moraal), "storingen van kosmologische ruimtetijden" (De metriek opsplitsen, sentence 2) | minor | Subject terms without the English bracket at their first use on the page. | "de tijdafgeleiden (time derivatives)"; "een elektromagnetische potentiaal (electromagnetic potential)"; "na de ijktransformatie (gauge transformation)"; "ijkafhankelijke grootheden (gauge-dependent quantities)"; "storingen (perturbations) van kosmologische ruimtetijden" |

The translation is accurate, complete and reads as good graduate-level Dutch: the Green's-function argument, the exact retarded solution, Hughes's Coulomb warning, the scalar-vector-tensor split, the gauge rules, the invariant fields and the field equations follow the English step by step, with all counts, signs and quiz answers intact and the terms agreeing with the term list and the earlier 8.962 pages. One phrase says the integral vanishes where it is only done at once (finding 1); the rest are two ambiguous relative or demonstrative "die"s, small wording points and a handful of missing first-use brackets.

## Term choices

Accepted for the 8.962 course standard (English → Dutch), new on this page:

| English | Dutch | Note |
|---|---|---|
| radiative; non-radiative | stralend; niet-stralend (attributive, hyphen) / niet stralend (predicative) | accepted |
| retarded (radiative) Green's function | de vertraagde (stralende) Greenfunctie | finding 2 |
| (the delta function) collapses the integral | "maakt de integraal triviaal" (never "de integraal valt weg") | finding 1 |
| integrating (the source) against (a function) | "(de bron) met ... vermenigvuldigen en integreren" | accepted |
| blip; source point; field point | de piek ("één enkele piek"); het bronpunt; het veldpunt | accepted |
| scalar-vector-tensor split; transverse-traceless; anisotropic stress; isotropic pressure | de opsplitsing in scalars, vectoren en tensoren; transversaal-spoorloos; de anisotrope spanning; de isotrope druk | accepted |
| gauge-invariant; gauge-dependent; gauge freedom; Coulomb gauge | ijkinvariant; ijkafhankelijk; de ijkvrijheid; de Coulombijk (main list) | accepted |
| conservation of pain; really dumb gauge | "behoud van pijn"; "echt domme ijk" | accepted |
| metric functions; trace condition; divergence condition | de metriekfuncties; de spoorvoorwaarde; de divergentievoorwaarde | accepted |

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied (error): "De deltafunctie maakt de integraal triviaal: $\bar h_{00} = ...$". |
| 2 | Applied: "is het antwoord de **vertraagde** (stralende) Greenfunctie, die in elk gevorderd leerboek over elektrodynamica staat (...)". |
| 3 | Applied: "in de Greenfunctie zit de tijd ingebouwd die de informatie over de bron nodig heeft om naar buiten te reizen (pagina 4)." |
| 4 | Applied: quiz 1 explanation "kiest het moment waarop een signaal dat met de lichtsnelheid reist, $\vec x'$ moet hebben verlaten ...". |
| 5 | Applied: "en elke vergelijking van die vorm kun je oplossen met een **Greenfunctie** (pagina's 1–2)." |
| 6 | Applied: "De bron wordt geëvalueerd bij $t - r/c$:". |
| 7 | Applied: "de tijdafgeleiden (time derivatives)"; "een elektromagnetische potentiaal (electromagnetic potential)"; "na de ijktransformatie (gauge transformation)" in the Plot caption; "ijkafhankelijke grootheden (gauge-dependent quantities)"; "storingen (perturbations) van kosmologische ruimtetijden". |

parity.py: OK. spotcheck.py: no hits. status: draft.
