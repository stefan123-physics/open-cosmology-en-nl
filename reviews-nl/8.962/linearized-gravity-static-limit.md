Reviewer: Opus. Pair: content/year-5/8.962/linearized-gravity-static-limit.mdx / content-nl/year-5/8.962/linearized-gravity-static-limit.mdx.

I read the pair side by side: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the three leadsTo lines), every heading, all seventeen Formula labels, the two worked examples (problems, step titles and steps), the Plot labels and caption, the two bracketed notes on Hughes's board slips, the Lorenz/Lorentz aside, the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way ("Ongeveer 1,75" right, "0,88" the $h_{00}$-only trap), and no quiz choice, link text or bracketed aside carries a term bracket. Signs and comparisons are right throughout ("$-\partial_\mu\xi_\nu - \partial_\nu\xi_\mu$", "maal $-4$", "twee keer zo sterk wordt afgebogen als", "Slechts de helft ervan", "veel extremere systemen hebben meer nodig dan de lineaire orde", "het ruimtelijke deel ervan verdubbelt de afbuiging"). The only translated `\text{}` word is `\text{if}` → `\text{als}`; `\text{new}`/`\text{old}` are superscript labels and the unit symbols stay, correctly. Pronouns are right: "de veldvergelijking ... lost haar op", "de schrijfwijze ... ze verbindt", "De nieuwe ruimtetijd ... haar beschrijving", "een homogene bol ... zijn newtoniaanse potentiaal", "De storing van de metriek ... Buiten de bol komt ze overeen", "De rotatieterm ... hij lijkt", "de waarde ... bevestigen haar". Relative clauses checked: "de newtoniaanse zwaartekracht, die op het Coulombveld lijkt", "termen $h_{0i}$ buiten de diagonaal ... die op bewegende lichamen werken" (plural verb fixes the antecedent), "de fotonen ... die eruit omhoog klimmen", "een kleine verschuiving van de coördinaten die van plaats tot plaats verschilt" (singular verb), all fine; one in the introduction reverses who does what (finding 1). Citations follow the earlier 8.962 pages: "(transcript, pagina's 1–2)" first, then "(pagina N)" / "(pagina's N–M)", never directly after a term bracket. No em dash, no abbreviation; numbers in prose are Dutch ("0,1%", "0,88 boogseconde"), maths keeps its points.

parity.py: `linearized-gravity-static-limit: OK`. spotcheck.py: no hits.

English physics checked and correct: the gauge transformation of $h$ and $\bar h$, the worked pure-gauge example ($h_{xx} = -2kx$, largest component 0.02), the linearized Riemann, Ricci and Einstein tensors (standard forms, indices consistent), the divergence step to the Lorenz condition, $\Box\bar h = -16\pi G T$, the EM sign in Gaussian units with $\Box = -\partial_t^2 + \nabla^2$, $\bar h_{00} = -4\Phi$, $\bar h = 4\Phi$, $h_{00} = h_{xx} = -2\Phi$, the uniform-sphere curve ($3 - (r/R)^2$ inside, $2R/r$ outside in units of $GM/R$), $|\Phi_\odot| \approx 2.12\times10^{-6}$, $h_{00} \approx 4.25\times10^{-6}$, deflection $8.49\times10^{-6}$ rad ≈ 1.75″. No English error. No plain-text maths in the English titles, labels or caption.

Translator's uncertain points, judged:
- The three citations moved earlier in their sentence ("(pagina 8)" after "**ijktransformatie**", "(pagina's 9–10)" before "; de acht termen ...", "De rotatieterm is kwalitatief anders (pagina 15):"): each still covers the claim it covered in English and keeps source brackets off term brackets. Accepted.
- "waarbij Hughes aan het bord niet zeker is van het teken (met $\Box = -\partial_t^2 + \nabla^2$ is het min)": same content as the English aside, the colon list that follows still attaches to the structure comparison. Accepted.
- No bracket on "algemene relativiteitstheorie": it is covered by "gelineariseerde algemene relativiteitstheorie (linearized general relativity)". Accepted.
- "deflection" without bracket: "afbuiging" first appears as a step title (titles carry no brackets) and the term list has "de afbuiging van licht" without a bracket rule. Accepted.
- "studenten op masterniveau" for graduate students: matches the TERMEN row. Accepted.
- "de storing van de metriek" (metric perturbation): both nouns are bracketed already; clear. Accepted.
- "zuiver ijk" / "een zuivere ijk (pure gauge)": the usual Dutch physics phrasing; the bracket sits in the step text, not the title. Accepted.
- "de Lorenzijk" / "de Lorentzijk": as the main list and the maxwell-equations-four-potential row. Accepted.
- "een scherende lichtstraal": consistent with the quiz ("langs de Zon scheert") and the main list's "scherende inval". Accepted.
- "rechttoe rechtaan maar langdradig": "rechttoe rechtaan" is fine; "langdradig" is not (finding 2).
- Also accepted: "(perturbation)" on "de storing" after "storing met omgekeerd spoor (trace-reversed perturbation)" in the summary, and "lenswerking (lensing)" after "zwaartekrachtlenswerking (gravitational lensing)": separate terms, as earlier reviews allowed; "Gausseenheden" as the main list.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, sentence 3: "... de afleiding van de metriek van een zwak veld (weak-field metric) die de newtoniaanse limiet al had gesuggereerd" | error | Both nouns are singular de-words, so "die" is read as the subject: "the metric that had suggested the Newtonian limit". The English says the Newtonian limit had suggested the metric (the who-does-what trap of the binding rules). | "... en eindigt met de afleiding van de metriek van een zwak veld (weak-field metric), waarop de newtoniaanse limiet (Newtonian limit) al had gewezen." |
| 2 | De gelineariseerde kromming, sentence 1: "is "rechttoe rechtaan maar langdradig"" | minor | "langdradig" means long-winded (of a speaker or text), as the einstein-hilbert-action review found; the main list gives "tedious" = "omslachtig". | "is "rechttoe rechtaan maar omslachtig"" |
| 3 | De Lorenzijk en de golfvergelijking, last paragraph: "een vertraagde Greenfunctie (retarded Green's function), die het volgende college uitwerkt" | minor | "die" is first read as the subject (the Green's function works out the next lecture); sense rescues it, but the word order is the known trap. | "..., die in het volgende college wordt uitgewerkt (pagina 13)." |
| 4 | Waarom de veldvergelijking moeilijk is, item 3: "dat pas in het laatste college kort wordt geïntroduceerd" | minor | "pas" means "not until"; the English "only briefly" limits how much, not when. | "..., het onderwerp van hele loopbanen, dat in het laatste college alleen kort wordt geïntroduceerd." |
| 5 | Bijna-Lorentzcoördinaten, "Lorentztransformaties": "In de gekromde ruimtetijd zijn Lorentztransformaties niet bijzonder" | minor | "niet bijzonder" reads as "unremarkable / not much"; the English means they have no special status. | "In de gekromde ruimtetijd hebben Lorentztransformaties geen bijzondere status, maar ..." |
| 6 | Bijna-Lorentzcoördinaten, paragraph 2: "in coördinaten van bolvormig type" | minor | "bolvormig" describes a shape; coordinates are not sphere-shaped. Parallel to "van cartesisch type": the type of spherical coordinates. | "in coördinaten van het type bolcoördinaten groeien sommige componenten ..." |
| 7 | Quiz 2, explanation: "en de termen van eerste orde houdt" | minor | "houden" for "keeping" terms is a calque; the summary already says "meeneemt". | "als je die toepast op $\\eta + h$ en alleen de termen van eerste orde meeneemt, krijg je ..." |
| 8 | Uitgewerkt voorbeeld (Zon), step "Langzame lichamen tegenover licht": "dus zijn geodeet merkt in wezen alleen $h_{00}$" | minor | "merken" needs "iets van" in this sense; "feels" is "voelt". | "dus zijn geodeet voelt in wezen alleen $h_{00}$" |
| 9 | Formula label "De metriek van een zwak veld (de newtoniaanse limiet)" | minor | The bracket now names the metric itself "the Newtonian limit"; the English "(Newtonian-limit)" qualifies the metric. | "De metriek van een zwak veld (metriek van de newtoniaanse limiet)" |

The translation is accurate, complete and reads as good graduate-level Dutch: the linearization, the gauge freedom, the trace reversal, the Lorenz gauge and the static limit follow the English step by step, the board slips and the Lorenz/Lorentz note are carried over faithfully, and all terms agree with the term list and the earlier 8.962 pages. One relative clause in the introduction reverses who suggested what (finding 1); the rest are a word the earlier review already flagged ("langdradig"), one more ambiguous "die", and small wording points.

## Term choices

Accepted for the 8.962 course standard (English → Dutch), new on this page:

| English | Dutch | Note |
|---|---|---|
| linearized general relativity; linearized gravity | de gelineariseerde algemene relativiteitstheorie; de gelineariseerde zwaartekracht | main list |
| nearly flat spacetime; nearly Lorentz coordinates | de bijna vlakke ruimtetijd; de bijna-Lorentzcoördinaten | hyphen before the name compound; accepted |
| (metric) perturbation; background; trace-reversed perturbation | de storing (van de metriek); de achtergrond; de storing met omgekeerd spoor | "met omgekeerd spoor" as the einstein-field-equation row |
| gauge invariant; gauge generators; pure gauge | ijkinvariant; de ijkgeneratoren; zuiver ijk / een zuivere ijk | accepted |
| Lorenz gauge; Lorentz gauge (Hughes's name) | de Lorenzijk; de Lorentzijk | main list and maxwell-equations-four-potential row |
| weak-field metric; weak gravity | de metriek van een zwak veld; zwakke zwaartekracht | as "de limiet van een zwak veld" |
| retarded Green's function; Gaussian units | de vertraagde Greenfunctie; Gausseenheden | main list |
| gravitoelectric; gravitomagnetic; mass currents | gravito-elektrisch; gravitomagnetisch; de massastromen | main list |
| grazing ray; deflection | een scherende lichtstraal; de afbuiging | as "scherende inval" |
| graduate students | studenten op masterniveau | TERMEN row |
| tedious | omslachtig (never "langdradig") | finding 2; main list |

## Resolution (2026-12-05, by the translator)

| # | What changed |
|---|---|
| 1 | Applied (error): "... en eindigt met de afleiding van de metriek van een zwak veld (weak-field metric), waarop de newtoniaanse limiet (Newtonian limit) al had gewezen." The bracket stays: this is the first use of "newtoniaanse limiet" on the page. |
| 2 | Applied: "rechttoe rechtaan maar omslachtig". |
| 3 | Applied: "..., die in het volgende college wordt uitgewerkt (pagina 13)." |
| 4 | Applied: "dat in het laatste college alleen kort wordt geïntroduceerd". |
| 5 | Applied: "In de gekromde ruimtetijd hebben Lorentztransformaties geen bijzondere status, maar ...". |
| 6 | Applied: "in coördinaten van het type bolcoördinaten groeien sommige componenten ...". |
| 7 | Applied: quiz 2 explanation "en alleen de termen van eerste orde meeneemt, krijg je ...". |
| 8 | Applied: "dus zijn geodeet voelt in wezen alleen $h_{00}$". |
| 9 | Applied: label "De metriek van een zwak veld (metriek van de newtoniaanse limiet)". |

parity.py: OK. spotcheck.py: no hits. status: draft.
