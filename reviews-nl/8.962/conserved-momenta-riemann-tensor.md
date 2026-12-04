Reviewer: Opus. Pair: content/year-5/8.962/conserved-momenta-riemann-tensor.mdx / content-nl/year-5/8.962/conserved-momenta-riemann-tensor.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the two leadsTo lines), every heading, all twelve Formula labels, the Plot caption, the three worked examples (problems and step titles and steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way, and no quiz choice carries a term bracket. Index positions, signs and index order are untouched; the only `\text{}` is the subscript label `V^\alpha_{\text{final}}`, correctly left as it is. The lecturer asides are all kept: the words about looking after one another, 75% not 65% of Hughes's papers, the lost factor $m$ and the student, the spring break, the Jerusalem archive and "Nein nein nein!", the "one-dimensional" and "partial derivatives" slips, the "The end is near" line, Schutz's wrong sign (around page 171), "the Earth and the moon", the pedant. Negations and "alleen" are right in the body and quiz ("Alleen $\Gamma^i_{00}$ ... doet ertoe", "blijft alleen een ruimtelijke gradiënt ... over", "hoeft niet constant te zijn"), but not in the Plot caption (finding 1). Pronouns are right: "de geodetische vergelijking ... ze beschrijft", "de ruimtetijd ... dat ze niet van de tijd ... afhangt", "de definitie ... haar meetkundige betekenis", "de Riemanntensor ... Hij is de relativistische beschrijving", "Zijn symmetrieën", "de draaihoek ... hij meet", "het leerboek van Carroll dat de cursus gebruikt". In quiz 3 "die geen enkele coördinatenverandering kan wegwerken" has the right subject (the verb is singular, so the change removes the derivatives). Citations follow Lectures 1 to 9: "(transcript, pagina's 1–2)" first, then "(pagina N)"; the citations moved to avoid stacking on a term bracket ("Verlaag nu, op pagina 4, ...", "Het gevolg is krachtig (pagina 5):", "Een metriek die niet van een hoek afhangt (pagina 8), ...", "Deze bewerking (pagina 14) heet") are accepted. No em dash, no abbreviation.

parity.py: `inline maths differs: only English ['\Phi', '\Phi', '\phi', 'R^\theta{}_{\phi\theta\phi} = \sin^2\theta'] ...; maths in quiz/frontmatter differs; prose numbers differ: only Dutch {'1': 3, '2': 1, '12': 2, '0': 2}`. Every one of these comes from the uncommitted edit of the English page (summary, both leadsTo lines, the WorkedExample title, the step title "The size of $\Phi$" and the Plot caption now written in `$...$`); the Dutch still has the earlier plain-text version. This is the orchestrator's matter: the Dutch summary, leadsTo, the two titles and the caption must follow the new English maths, and then the translatedFrom hash must be updated. Not counted as findings. Spot-check script: (a) "bracket 'term is nul (niets hangt van   af)' is not at the first use": a false hit, an ordinary aside, not a term bracket; (b) the caption's plain-text maths: the orchestrator's matter, as above (but see finding 1 for its wording).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Plot caption: "Ze is alleen op de polen nul omdat de φ-coördinaat daar ontaardt" | error | "alleen op de polen" reads as "it is zero only at the poles, because ...", which changes the claim. The English says it vanishes at the poles, and that this is only because the coordinate degenerates there (not because the sphere is flat there). Also "de component" is masculine: "hij". | "Hij is op de polen nul, maar alleen omdat de $\phi$-coördinaat daar ontaardt; gedeeld door de determinant van de metriek is de kromming overal $1/a^2$." (with the maths as the new English caption has it) |
| 2 | Wat de Riemanntensor doet, last paragraph: "en een combinatie van afgeleiden van de kromming die nul is, wat een divergentievrije (divergence-free) krommingstensor geeft" | error | "die nul is" attaches to the nearest de-noun, "de kromming", so the sentence says the curvature is zero. English: the combination of derivatives vanishes. | "en een combinatie van afgeleiden van de kromming; die combinatie is nul en levert een divergentievrije (divergence-free) krommingstensor op." |
| 3 | Summary, first sentence: "overleeft de geodetische vergelijking (geodesic equation) ... de limiet m → 0" | minor | "overleeft de limiet" is a calque of "survives the limit" (the 8.06 rule: never "de eerste orde overleeft"). | "... blijft de geodetische vergelijking (geodesic equation) $p^\beta\nabla_\beta p^\alpha = 0$ geldig in de limiet $m \to 0$, en dus beschrijft ze ook licht." |
| 4 | Behouden componenten, paragraph 1: "Werk $p^\alpha\nabla_\alpha p_\beta = 0$ uit (de benedenindex (lower index) komt met een minteken in zijn Christoffelterm), gebruik ..." | minor | A term bracket inside a bracketed aside (binding rule: never; make the aside its own sentence). | "Werk $p^\alpha\nabla_\alpha p_\beta = 0$ uit; de benedenindex (lower index) komt met een minteken in zijn Christoffelterm. Gebruik $p^\alpha\partial_\alpha = m\,d/d\tau$ en schrijf het Christoffelsymbool met alle indices beneden (pagina's 4–5):" |
| 5 | Momentum form, paragraph 2: "je kiest gewoon de parameter langs de lichtachtige (null) wereldlijn die de raakvector gelijk maakt aan de impuls" | minor | "die" after two de-nouns (de parameter, de wereldlijn) attaches to "de wereldlijn", so the world line makes the tangent equal to the momentum; it is the parameter. "wereldlijn" also lacks its bracket (Lectures 2, 7 and 9 give "wereldlijn (world line)"). | "... waarvoor de eigentijd (proper time) niet gedefinieerd is. Langs de wereldlijn (world line), die lichtachtig (null) is, kies je gewoon de parameter die de raakvector gelijk maakt aan de impuls, met $p^\alpha p_\alpha = -m^2 = 0$ (pagina's 3–4)." |
| 6 | Momentum form, paragraph 1: "dat mag, omdat je affiene parameters met een constante mag herschalen" | minor | "mag ... mag" repeated; "rescaled by a constant" is a constant factor. | "dat is toegestaan, omdat je affiene parameters met een constante factor mag herschalen (pagina 3):" |
| 7 | Behouden componenten, paragraph 2: "Bij een ingewikkelde ruimtetijd levert de opmerking dat ze niet van de tijd of van een hoek afhangt, meteen een behouden $p_t$ of $p_\phi$ op" | minor | "de opmerking" is a remark someone makes; "noticing" is seeing it. | "Merk je bij een ingewikkelde ruimtetijd op dat ze niet van de tijd of van een hoek afhangt, dan heb je meteen een behouden $p_t$ of $p_\phi$ (pagina 6)." |
| 8 | Newtoniaanse limiet, last paragraph: "waarin hij tensoren met de juiste symmetrieën zoekt en daarna de constante ervoor vastlegt" | minor | "zoekt" (searches) for "finds"; "de constante ervoor" (the constant in front of it) is unclear for "an overall constant". | "waarin hij tensoren met de juiste symmetrieën vindt en daarna een constante factor voor het geheel vastlegt door de newtoniaanse limiet te eisen" |
| 9 | Worked example "Hoe klein is Φ ...", problem: "en haal $g$ terug uit de gradiënt" | minor | "terughalen" is a calque of "recover". | "en leid $g$ af uit de gradiënt." |
| 10 | Introduction: "toen het onderwijs aan MIT op het punt stond" | minor | content-nl writes "aan het MIT" 7 times, "aan MIT" twice. | "toen het onderwijs aan het MIT op het punt stond verstoord te worden" |
| 11 | Introduction: "Hughes begint met een paar woorden over voor elkaar zorgen" | minor | "over voor" reads awkwardly. | "Hughes begint met een paar woorden over het zorgen voor elkaar." |
| 12 | Riemanntensor, paragraph 2: "Omdat $V$ parallel getransporteerd wordt, zijn zijn afgeleiden zelf $-\Gamma V$" | minor | "zijn zijn" stumbles. | "Omdat $V$ parallel getransporteerd wordt, zijn de afgeleiden ervan zelf $-\Gamma V$, ..." |
| 13 | Wat de Riemanntensor doet, last paragraph: "contracties van Riemann met de metriek" | minor | "contractie" (main-list term) has no bracket at its first body use (the leadsTo line is not reader prose in the body). | "contracties (contractions) van Riemann met de metriek, die krommingstensoren met twee indices opleveren, ..." |
| 14 | leadsTo, first line: "en leidt de Bianchi-identiteit af, die naar een divergentievrije krommingstensor leidt" | minor | "leidt ... af, die ... leidt" repeats the verb. | "... en leidt de Bianchi-identiteit af, die een divergentievrije krommingstensor oplevert." |

Overall: a faithful, readable translation at graduate level; the maths, numbers, citations, quiz logic and all lecturer asides are intact, and the terms agree with Lectures 1 to 9 and the binding lists. The two errors are readings that change the physics: "alleen op de polen" in the Plot caption, and "de kromming die nul is" in the look-ahead paragraph. The rest are a nested bracket, an ambiguous "die" with a missing "wereldlijn" bracket, a missing "contractie" bracket and small wording points. The parity differences come only from the English edit now in the working tree.

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with Lectures 1 to 9 and the main list: de geodetische vergelijking, de geodeet, de raakvector (tangent), de viersnelheid and de vierimpuls (the English spells them out), de affiene parameter, de eigentijd, tijdachtig, lichtachtig (null), de vrije index, de benedenindex, "met de index beneden" / "index beneden", de bovencomponent / de benedencomponent, het verhogen en verlagen van indices (index gymnastics, as the Lecture 3 title), de covariante afgeleide, het Christoffelsymbool, de Killingvector, de vergelijking van Killing, de bewegingsconstante (constant of the motion), de representatie, asymptotisch vlak, het impulsmoment, het lokale Lorentzstelsel, de Riemanntensor / de Riemannkrommingstensor (following the English word), de holonomie, de één-vorm (the English spells "one-form"), de dummy-index, de energie-impulstensor, divergentievrij, de signatuur, de veldvergelijking(en), de algemene / speciale relativiteitstheorie.

| English | Dutch | Note |
|---|---|---|
| conserved momenta; conserved | behouden impulsen; behouden (conserved) | Accepted: "impulsen" as the plural of the components meant |
| geodesic equation in momentum form | de geodetische vergelijking in impulsvorm | Accepted |
| the time–time term | de tijd-tijdterm | Accepted: hyphen between the repeated parts, compound with "term" |
| smaller by factors of $v/c$ | "met factoren $v/c$ onderdrukt" | Accepted |
| coordinate time | de coördinaattijd (coordinate time) | Accepted (as coördinaatbasis, coördinaatsingulariteit) |
| Newtonian limit; Newtonian gravitational potential | de newtoniaanse limiet; de newtoniaanse gravitatiepotentiaal (gravitational potential) | Accepted; "de gravitatiepotentiaal" matches decision 25's "gravitatie-energie" for the general form |
| weak-field limit | de limiet van een zwak veld | Accepted |
| spring break | de voorjaarsvakantie | Accepted |
| crossings-out; in the margin | doorhalingen; in de kantlijn | Accepted |
| working papers (Einstein's) | de werkpapieren | Accepted |
| holonomy | de holonomie (holonomy) | Accepted (main list) |
| angle excess | het hoekoverschot (angle excess); "dat overschot" in the quiz | Accepted |
| geodesic triangle; "a triangle with geodesic sides" in the Gauss–Bonnet aside | de geodetische driehoek (geodesic triangle); "een driehoek met geodeten als zijden" in the aside, bracket at the next use in the worked example | Accepted: keeps the bracket out of the aside |
| Gauss–Bonnet theorem | de stelling van Gauss en Bonnet (decision 2, two names); no bracket inside the aside | Accepted |
| turning angle; rotation | de draaihoek; de draaiing | Accepted |
| coordinate parallelogram | het coördinatenparallellogram (coordinate parallelogram) | Accepted |
| non-tensorial (pieces) | niet-tensoriële stukken | Accepted (as "tensorieel" in Lecture 9) |
| the slog | het zware rekenwerk | Accepted |
| "The end is near" line | de regel "The end is near", left in English | Accepted: a quotation of a printed line, in quotes |
| review article; future PhD supervisor | het overzichtsartikel; zijn latere promotor | Accepted |
| nonlinearity | de niet-lineariteit (nonlinearity) | Accepted |
| commutator | de commutator (no bracket, same word) | Accepted |
| first edition (of a textbook) | de eerste druk | Accepted |
| monopole; multipole structure | de monopool (monopoles); de multipoolstructuur (multipole structure) | Accepted |
| tides; precession of the equinoxes; (Earth's) bulge | de getijden / de getijdenwerking; de precessie van de equinoxen; de uitstulping (van de Aarde) | Accepted; "de equatoriale verdikking" would also do, "uitstulping" is clear |
| "the Earth and the moon" (Hughes's words) | (Hughes zegt "de Aarde en de Maan") | Accepted: a translated quote in an aside, capitals for the bodies (STIJL §5a) |
| pedant | de muggenzifter | Accepted |
| radius of curvature | de kromtestraal (radius of curvature) | Accepted |
| spatial sections; Robertson–Walker universe | de ruimtelijke doorsneden (spatial sections); een heelal met de metriek van Robertson en Walker | Accepted (STIJL §2's "de metriek van Robertson en Walker") |
| three-sphere; closed universe; open universe | de driesfeer (three-sphere); het gesloten heelal (closed universe); het open heelal | Accepted: "drie" because the English spells it out |
| apparent angular size | de schijnbare hoekgrootte | Accepted |
| cosmic microwave background | de kosmische achtergrondstraling | Accepted |
| North Pole; equator; northern hemisphere | de noordpool; de evenaar; het noordelijk halfrond | Accepted: lower case, not a celestial body |
| contraction (of Riemann with the metric) | de contractie (contraction) | Accepted (main list); bracket to be added, finding 13 |
| world line | de wereldlijn (world line) | As Lectures 2, 7 and 9; bracket to be added, finding 5 |

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied (error): "Hij is op de polen nul, maar alleen omdat de $\phi$-coördinaat daar ontaardt; gedeeld door de determinant van de metriek is de kromming overal $1/a^2$." |
| 2 | Applied (error): "en een combinatie van afgeleiden van de kromming; die combinatie is nul en levert een divergentievrije (divergence-free) krommingstensor op." |
| 3 | Applied: "blijft de geodetische vergelijking (geodesic equation) $p^\beta\nabla_\beta p^\alpha = 0$ geldig in de limiet $m \to 0$, en dus beschrijft ze ook licht." |
| 4 | Applied: the aside is now its own sentence, "…; de benedenindex (lower index) komt met een minteken in zijn Christoffelterm. Gebruik … en schrijf …". |
| 5 | Applied: "Langs de wereldlijn (world line), die lichtachtig (null) is, kies je gewoon de parameter die de raakvector gelijk maakt aan de impuls, …". |
| 6 | Applied: "dat is toegestaan, omdat je affiene parameters met een constante factor mag herschalen". |
| 7 | Applied: "Merk je bij een ingewikkelde ruimtetijd op dat ze niet van de tijd of van een hoek afhangt, dan heb je meteen een behouden $p_t$ of $p_\phi$ (pagina 6)." |
| 8 | Applied: "waarin hij tensoren met de juiste symmetrieën vindt en daarna een constante factor voor het geheel vastlegt door de newtoniaanse limiet te eisen". |
| 9 | Applied: "en leid $g$ af uit de gradiënt." |
| 10 | Applied: "aan het MIT". |
| 11 | Applied: "over het zorgen voor elkaar". |
| 12 | Applied: "zijn de afgeleiden ervan zelf $-\Gamma V$". |
| 13 | Applied: "contracties (contractions) van Riemann met de metriek". |
| 14 | Applied: "die een divergentievrije krommingstensor oplevert." |
| English | Mirrored the orchestrator's fix to the English page (translatedFrom "bd071eb01bdc"): the summary, both leadsTo lines, the WorkedExample title "Hoe klein is $\Phi$ aan het aardoppervlak?", the step title "De grootte van $\Phi$" and the Plot caption now have their maths in dollar signs with the English TeX (backslashes doubled in YAML, single in JSX attributes). |

parity.py: OK. spotcheck.py: one hit, "term is nul (niets hangt van … af)", a false alarm (an ordinary aside, not a term bracket); no plain-text maths left. No em dash. status: draft.

## Later fix (2026-12-04, Account B)

- "coördinaattijd" became "de coördinatentijd", the course form from the TERMEN row of 2026-12-01 (used on the 8.286 pages), as the review of 8.962 Problem Set 2 found.
