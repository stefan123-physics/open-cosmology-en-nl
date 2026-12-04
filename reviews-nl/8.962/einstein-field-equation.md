Reviewer: Opus. Pair: content/year-5/8.962/einstein-field-equation.mdx / content-nl/year-5/8.962/einstein-field-equation.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, six flashcards, the five leadsTo lines), every heading, all twenty-seven Formula labels, the two worked examples (problems, step titles and steps), the bracketed notes on Hughes's slips, the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way, and no quiz choice or bracketed aside carries a term bracket. Index positions, signs and index order are untouched; the only `\text{}` contents are unit symbols (km, s, m, kg/m³), correctly left as they are. Pronouns are right: "de Einsteintensor ... zijn spoor", "de Riemanntensor ... zijn laatste indexpaar", "de meetkunde ... haar bronnen", "de veldvergelijking ... Dit college vindt haar", "de vergelijking van Poisson ... zodat ze lijkt op", "de metriek is er een: haar covariante afgeleide", "de vloeistof met $P = -\rho$ ... drijft ze", "een bol water ... zijn straal". Citations follow the earlier 8.962 pages: "(transcript, pagina 18)" first, then "(pagina N)" / "(pagina's N–M)"; the moved citations ("**Bianchi-identiteit** (pagina's 2–3)", "Neem als bron (pagina's 13–14)", "dezelfde eenheid (pagina's 18–19)") change nothing and keep source brackets off term brackets. Lecture 1 to 4 terms: no slot, outer product or number density on this page; "de dummy-index (dummy index)", "met de indices boven / beneden", "het stof (dust)" agree with TERMEN. No em dash, no abbreviation, "afgeleide-index" correctly hyphenated (e + i).

Liberties judged, all accepted:
- "met omgekeerd spoor" for trace-reversed (adjective and in "de vorm met omgekeerd spoor", "Controle van de vorm met omgekeerd spoor"), and "kun je ook van dezelfde vergelijking het spoor omkeren" for "can be trace-reversed": natural Dutch, clear, and used consistently; the main list's "spoor-omgekeerd" is not Dutch word formation. This settles the "?" row.
- "Hughes laat de constante staan" for "Hughes keeps it": avoids an extra inline $G$ (parity) and reads naturally.
- "Yakov Zeldovich": a name, spelt as the English page spells it (STIJL §3); decision 4's "Zel'dovich" governs compounds and pages whose English has the apostrophe.
- "energie en impuls" for stress-energy as a noun ("een bijzondere bron van energie en impuls", "heel veel energie en impuls geven heel weinig kromming"): right; Dutch has no noun "energie-impuls" outside compounds (but see finding 9 for the one flashcard that uses it).
- "De kosmologische constante als energie-impulstensor" for the label "The cosmological constant as stress-energy": the formula is the tensor $T^{(\Lambda)}_{\mu\nu}$, so naming the tensor is accurate and avoids the bare noun.
- "die de theorie van Newton heeft bepaald": not accepted as it stands (finding 5).
- "Hughes herinnert zich vijf of zes cijfers" for "Hughes recalls five or six digits": as literal as the English, clear in context.
- "het tijddeel", "de tijdafgeleiden", "de ruimtetijddimensies", "het aardoppervlak": correct compounds.

parity.py: `einstein-field-equation: OK`. Spot-check script: no hits. The plain-text maths copied from the English (the summary, the three headings with g₀₀, κ = 8πG and G = 1, the labels "Rechterlid, 00-component" and "R₀₀ in de newtoniaanse limiet", the leadsTo lines, the bracketed note with "4π ρ") is the orchestrator's matter and is not counted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Ingrediënt 1, "Twee voorbeelden" paragraph: "Lokaal behoud (local conservation) van energie en impuls (momentum), een divergentie van de energie-impulstensor die nul is, wordt een covariante divergentie die nul is" | error | "die nul is" attaches to the nearest noun, so the Dutch reads "a divergence of the stress-energy tensor, which (the tensor) is zero": the vanishing quantity becomes the tensor instead of its divergence. | "Lokaal behoud (local conservation) van energie en impuls (momentum), een energie-impulstensor met divergentie nul, wordt een energie-impulstensor met covariante divergentie nul (pagina's 6–7):" |
| 2 | De Bianchi-identiteit contraheren, Formula label "Een divergentievrije krommingstensor" | minor | First use of "divergentievrij" on the page (the summary says "waarvan de divergentie nul is"); the bracket "(divergence-free)" comes only in "De veldvergelijking kiezen". | Label: "Een divergentievrije (divergence-free) krommingstensor"; later: "vereist een **divergentievrije** krommingstensor met twee indices (pagina 12)." |
| 3 | Summary: "een krommingstensor (curvature tensor) met twee indices waarvan de divergentie nul is" | minor | First use of "divergentie" is in the summary; the bracket "(divergence)" is only in the body ("blijft de divergentie (divergence) van de Riemanntensor ... over"). | Summary: "... met twee indices waarvan de divergentie (divergence) nul is, ..."; body: "en blijft de divergentie van de Riemanntensor op zijn derde index over." |
| 4 | De constante vastleggen, Formula label "Viersnelheid van de statische vloeistof" | minor | First (and only) use of "viersnelheid" without its English bracket; a subject term bracketed on earlier pages still gets its bracket here. ("Vier-" in words is right, since the English spells "Four-velocity".) | "Viersnelheid (four-velocity) van de statische vloeistof" |
| 5 | De veldvergelijking kiezen, first paragraph: "vermoedelijk overheerste één component in elke situatie die de theorie van Newton heeft bepaald" | minor | A "die" clause after two de-nouns: it can be read as "the theory of Newton determined each situation". "bepaald" (determined) also misses "shaped". | "vermoedelijk overheerste één component in elke situatie waarop de theorie van Newton is gebouwd." |
| 6 | Uitgewerkt voorbeeld "Controle van de vorm met omgekeerd spoor", Opgave: "Neem het spoor van $G_{\mu\nu} = \kappa T_{\mu\nu}$ en laat zien dat het gelijkwaardig is aan ..." | minor | "het" now refers to "het spoor", so the task asks to show that the trace is equivalent to the trace-reversed equation; the English "it" is the equation. | "Neem het spoor van $G_{\mu\nu} = \kappa T_{\mu\nu}$ en laat zien dat de vergelijking gelijkwaardig is aan $R_{\mu\nu} = \kappa(T_{\mu\nu} - \frac12 g_{\mu\nu}T)$." |
| 7 | Uitgewerkt voorbeeld "Hoeveel kromming maakt een glas water?", Opgave: "Vergelijk dit met $GM/c^2$ voor de Aarde, met $M_\oplus = …$ kg." | minor | "dit" adds a comparison the English does not make (the curvature or radius against the Earth's $GM/c^2$); the English asks for the Earth's $GM/c^2$ as a comparison, and the step compares it with the Earth's radius. | "Bekijk ter vergelijking ook $GM/c^2$ voor de Aarde, met $M_\oplus = 5.97\times10^{24}$ kg." |
| 8 | Same example, step "Kromtestraal": "en een iets grotere bol zou een zwart gat zijn" | minor | "iets grotere" means "slightly larger"; the English "somewhat larger" (the radius must grow by a factor √3, about 1,7) is "wat grotere". | "en een wat grotere bol zou een zwart gat zijn." |
| 9 | Flashcard "Handige omrekeningen met $G = c = 1$", back: "is de koppeling tussen kromming en energie-impuls" | minor | "energie-impuls" as a stand-alone noun is not Dutch; the body renders stress-energy as a noun "energie en impuls" throughout. | "... en $8\\pi G/c^4$ is de koppeling tussen kromming en energie en impuls." |
| 10 | leadsTo, second line: "... en maakt die systematisch, met elke component van de veldvergelijking tot de eerste orde in h." | minor | "met elke component ... tot de eerste orde" is loose and drops "keeping". | "... en maakt die systematisch, waarbij elke component van de veldvergelijking tot de eerste orde in h wordt meegenomen." |

The translation is accurate, complete and reads as natural graduate-level Dutch: the two contractions of the Bianchi identity, the Newtonian limit and the fixing of κ are rendered step by step with the right logic, and Hughes's slips are carried over faithfully. One relative clause shifts "vanishing" from the divergence to the stress-energy tensor (finding 1); the rest are late first-use brackets, two ambiguous references in the worked examples and small wording points.

## Term choices

Accepted for the 8.962 course standard (English → Dutch). Shared terms agree with Lectures 1 to 11 and the main list: de Riemanntensor, de krommingstensor, de Riccitensor, de Ricciscalar, de Einsteintensor, de Bianchi-identiteit, de contractie / contraheren, het spoor, de dummy-index, de cyclische som, de geodetische deviatie, de geodetische vergelijking, het Christoffelsymbool, de covariante afgeleide, de energie-impulstensor, de perfecte vloeistof, het stof (dust), het lokale Lorentzstelsel, het vrij vallende stelsel, de signatuur (van de metriek), de normering, de inverse metriek, divergentievrij, de newtoniaanse limiet, "met $c$ weer ingevoerd", "de indices laten kloppen", opgewaardeerd, de kromtestraal, de vergelijkingen van Friedmann.

| English | Dutch | Note |
|---|---|---|
| trace-reversed (Ricci tensor; form of the equation); to trace-reverse | met omgekeerd spoor (de Riccitensor met omgekeerd spoor; de vorm met omgekeerd spoor); het spoor omkeren | Accepted: settles the main list's "?" row; replaces "spoor-omgekeerd" |
| Einstein field equation; field equation | de veldvergelijking van Einstein; de veldvergelijking | Accepted (Lecture 1 row) |
| minimal coupling; minimal coupling principle | minimale koppeling; het principe van minimale koppeling | Accepted (main list) |
| principle of equivalence | het equivalentieprincipe | Accepted |
| action principle; Einstein–Hilbert action | het werkingsprincipe; de werking van Einstein en Hilbert | Accepted (decision 9; the "van" form with two names, decision 2, preferred over the main list's "Einstein-Hilbertwerking") |
| Laplace operator | de laplaciaan, bracket "(Laplace operator)" following the English word | Accepted (main list; as 8.07 and 8.03) |
| inertial coordinates | de inertiaalcoördinaten | Accepted (as "inertiaalstelsel", "inertiaalwaarnemer") |
| coordinate-invariant; "semi" coordinate-invariant | coördinaatinvariant; "semi"-coördinaatinvariant | Accepted (as "coördinaatstationair", "coördinaatdifferentialen"; content-nl already has "coördinaatinvariant") |
| tensorial; tensor law; tensor form; tensor equation | tensorieel (tensoriële vorm); de tensorwet; de tensorvorm; de tensorvergelijking | Accepted |
| acceleration operator | de versnellingsoperator | Accepted |
| tidal effect; gravitational tides; tides | het getijdeneffect (main list); de getijdenwerking van de zwaartekracht; de getijden | Accepted |
| stress-energy (noun) | energie en impuls ("een bron van energie en impuls"); never "energie-impuls" on its own | Accepted (finding 9 for the flashcard) |
| the cosmological constant as stress-energy (label) | de kosmologische constante als energie-impulstensor | Accepted |
| conversion factors; conversions | de omrekeningsfactoren; de omrekeningen | Accepted |
| metric signature | de signatuur van de metriek | Accepted (Lecture 2 row) |
| derivative index | de afgeleide-index (hyphen: e + i) | Accepted |
| weak field; weak-field expansion; slow motion | het zwakke veld ("bij een zwak veld"); de ontwikkeling voor een zwak veld; langzame beweging | Accepted |
| Kronecker delta | de Kroneckerdelta | Accepted (main list) |
| equation of motion | de bewegingsvergelijking | Accepted |
| left-hand side / right-hand side; both sides | het linkerlid / het rechterlid; beide leden | Accepted (binding rules) |
| mass density; energy density | de massadichtheid; de energiedichtheid | Accepted |
| four-velocity (English in words) | de viersnelheid; "4-snelheid" only where the English has the digit | Accepted (finding 4 for its bracket) |
| zero-point energy; vacuum energy; quantum field theory | de nulpuntsenergie; de vacuümenergie; de quantumveldentheorie | Accepted |
| relative uncertainty (of a measured constant) | de relatieve onzekerheid | Accepted (measurement sense; "onbepaaldheid" stays for quantum ΔA) |
| relativists | de relativisten | Accepted |
| ad hoc | ad hoc (no bracket, same words) | Accepted |
| "spacetime is hard to bend"; "how stiff spacetime is" | "de ruimtetijd is moeilijk te krommen"; "hoe stijf de ruimtetijd is" | Accepted |
| Yakov Zeldovich (as the English page spells it) | Yakov Zeldovich | Accepted; follow the English page's spelling of the name |

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied (error): "Lokaal behoud (local conservation) van energie en impuls (momentum), een energie-impulstensor met divergentie nul, wordt een energie-impulstensor met covariante divergentie nul (pagina's 6–7):" |
| 2 | Applied: label "Een divergentievrije (divergence-free) krommingstensor"; bracket removed from "vereist een **divergentievrije** krommingstensor" |
| 3 | Applied: summary "waarvan de divergentie (divergence) nul is"; bracket removed from the body ("en blijft de divergentie van de Riemanntensor ...") |
| 4 | Applied: label "Viersnelheid (four-velocity) van de statische vloeistof" |
| 5 | Applied: "in elke situatie waarop de theorie van Newton is gebouwd." |
| 6 | Applied: "en laat zien dat de vergelijking gelijkwaardig is aan ..." |
| 7 | Applied: "Bekijk ter vergelijking ook $GM/c^2$ voor de Aarde, ..." |
| 8 | Applied: "en een wat grotere bol zou een zwart gat zijn." |
| 9 | Applied: flashcard back "... is de koppeling tussen kromming en energie en impuls." |
| 10 | Applied: leadsTo "... en maakt die systematisch, waarbij elke component van de veldvergelijking tot de eerste orde in h wordt meegenomen." |

parity.py: OK. spotcheck.py: no hits. No em dash. status: draft.
