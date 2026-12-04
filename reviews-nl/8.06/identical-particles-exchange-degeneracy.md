Reviewer: Opus. Pair: content/year-3/8.06/identical-particles-exchange-degeneracy.mdx / content-nl/year-3/8.06/identical-particles-exchange-degeneracy.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), every heading, all 7 Formula labels, the opening with its aside about the OCW file title, "Wat deeltjes identiek maakt", "Een uitstapje: isospin", "Identieke deeltjes in de klassieke mechanica", "Het probleem in de quantummechanica", "Hoe schrijf je de toestand op?" with the two bracketed notes, "Kunnen we ze equivalent verklaren?" with the slip bracket, "Meer deeltjes", the worked example (problem and three steps), the cosmology callout and the summary. Meaning, order, physics and numbers match the English. No sentence is left out or added.

Directions and contrasts are kept. Distinguishable/indistinguishable: "Identiek betekent ook **ononderscheidbaar** (indistinguishable)", "In de klassieke mechanica zijn identieke deeltjes **onderscheidbaar** (distinguishable)", "Voor **onderscheidbare** deeltjes weten we wat we moeten doen", flashcard "Klassiek zijn identieke deeltjes onderscheidbaar", summary "Onderscheidbare deeltjes worden beschreven met tensorproducten; voor identieke deeltjes …". Classical/quantum: quiz 2 "in de klassieke mechanica wel …, maar in de quantummechanica niet", its right choice "terwijl quantumdeeltjes geen banen hebben en geen onschuldig merkteken toelaten". Symmetric: "de hamiltoniaan … verandert niet als de deeltjes worden verwisseld", quiz 2 wrong choice "niet symmetrisch onder verwisseling" stays wrong, its explanation "Ook de klassieke hamiltoniaan is symmetrisch". Up/down: "één met spin omhoog (spin up) en één met spin omlaag (spin down)", "isospin omhoog voor het proton, isospin omlaag voor het neutron", step (c) "alleen ertoe waar de spin omlaag staat". Ranges: "van 0, voor $\beta = -\alpha$, tot $\frac12$, voor $\beta = \alpha$". Quiz choices keep their order and status (right answers: choices 2, 3, 4, 1).

Relative clauses checked for reversal: "het deeltje dat in een gekozen punt begint", "het deeltje dat in een gegeven punt begon, eindigt nog steeds op dezelfde plek", "alleen golven, die overlappen, iets doen en weer uit elkaar gaan", "twee identieke deeltjes … die botsen, met twee detectoren die klikken", "één voorspelling die er wel van afhangt", "de twee deeltjes die allebei omhoog staan", "elke soort deeltje … die praktisch massaloos is" (soort: de), leadsTo "permutatieoperatoren, die de toestanden van deeltjes verwisselen" (the operators exchange the states: right). None is reversed or ambiguous. "Deeltje 1 kan in de eerste detector zijn afgebogen en deeltje 2 in de tweede, of andersom": right.

Asides recast: line 41 "Het idee geldt niet alleen voor elementaire deeltjes (elementary particles); zie transcript L22.4, pagina 2." and line 49 "onderscheidbaar (distinguishable); zie transcript L22.4, pagina 3." avoid a term bracket before a citation bracket; line 121 "statistische mechanica (statistical mechanics); zie […]" likewise. Faithful. Line 37 brackets "massa (mass)", "lading (charge)", "magnetisch moment (magnetic moment)" at their second use: the first use is the summary's list, which is itself a bracket, where a term bracket may not stand. Right choice.

Script compare (python3): the 7 tex, 7 cite and 7 at values are identical and in the same order, apart from `\text{or}` → `\text{of}` in eq. (8.2.1); the inline formulas are the same multiset as in English apart from `\text{real part of }` → `\text{reëel deel van }` (STIJL §3; "reëel deel" uninflected without article: right).

parity.py: `identical-particles-exchange-degeneracy: OK`. spotcheck.py: three warnings, lines 87 (label "Beide spins langs +x"), 109 (step title "(a) Langs +x") and 112 ("(b) Langs +z"): maths as plain text. The English label and step titles have the same plain form ("Both spins along +x", "(a) Along +x", "(b) Along +z"); the Dutch copies them, as the rules ask (note 7). No em dashes; "Bepaal" (no "Vind"); no "hen"; numbers in prose in Dutch notation ("0,49", "0,25", "0,5", "0,01", "0,01 tot 0,5"), unchanged inside $…$. Recomputed: $\frac14(\alpha+\beta)^2$ = 0.49, 0.01, 0.25 ($|0.6 + 0.8i|^2 = 1$), 0.5; quiz 3: $\frac12(0.6 - 0.8) = -0.1$, probability 0.01; quiz 4: $3! = 6$; step (c): $4! = 24$, $3!/2! = 3$.

Terms asked about:
- **"merken (tagged)"**, with "het merkteken" for "a tag" (quiz 2) and "gemerkt" elsewhere: plain, clear Dutch for putting a mark on a ball; the 8.044 Dutch page uses "gemerkt" too. Accepted.
- **"de productkets (product kets)"**: a regular compound, like "de productoplossing"; "ket" stays as in the earlier 8.05/8.06 pages. Accepted.
- **"de kandidaattoestanden"** (label "Twee kandidaattoestanden", line 95) and **"kandidaat-kets"** (summary, line 129): the compound is right, but the hyphen in "kandidaat-kets" is not needed (no vowel clash, no letter or symbol) and differs from "kandidaattoestanden" and "productkets" (finding 1).
- **"praktisch massaloos"** for "effectively massless": follows the Account B rule ("in effect" = "praktisch"). Accepted.
- **"de uitwisselingsontaarding (exchange degeneracy)"**, **"de identieke deeltjes"**, **"ononderscheidbaar / onderscheidbaar"**, **"de permutatieoperatoren (permutation operators)"**, **"het tensorproduct (tensor product)"**, **"de hamiltoniaan (Hamiltonian)"**, **"het fermion / het boson"**: main list. "verwisselen / de verwisseling" for exchanging particles fits the list's "de verwisselingsoperator" (exchange operator). Accepted.
- Also accepted: "de intrinsieke eigenschappen (intrinsic properties)", "de banen (trajectories)", "de genormeerde combinatie (normalized combination)", "de impulstoestand (momentum state)", "de sterke wisselwerking (strong interactions)", "het spin-½-quantumgetal (quantum number)", "de isospin", "het nucleon", "het doublet", "de benaderende symmetrie (approximate symmetry)", "de grondtoestand (ground state)", "aangeslagen (excited)", "het inproduct (inner product)", "orthogonaal (orthogonal)", "de superpositie (superposition)", "de spintoestanden (spin states)", "het antideeltje (antiparticle)", "de energiedichtheid (energy density)", "de statistische mechanica (statistical mechanics)".
- Brackets: at the first use from the top (summary first); none in quiz choices; none inside asides; none stacked. Exception in finding 2.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 129 | minor | "zijn er $N!$ kandidaat-kets" | The hyphen is not required by Dutch spelling here and differs from "kandidaattoestanden" and "productkets" on the same page. | "zijn er $N!$ kandidaatkets" |
| 2 | 121 | minor | "waarbij fermionen (fermions) het gewicht 7/8 krijgen ten opzichte van fotonen" | Basic term without its bracket: "fotonen (photons)" is bracketed at first use on the other 8.06 pages. | "ten opzichte van fotonen (photons)" |
| 3 | 45 | minor | "dat het formalisme van de quantummechanica je deeltjes als identiek, in verschillende toestanden, laat behandelen telkens als je experimenten ze niet uit elkaar kunnen houden" | Two places where "je" can first be read as the subject pronoun and then turns out to be "your" (or the other way round): "je deeltjes … laat behandelen" (lets you treat / treats your particles) and "als je experimenten … kunnen". The reader has to back up. | "dat je in het formalisme van de quantummechanica deeltjes als identiek mag behandelen, in verschillende toestanden, telkens als jouw experimenten ze niet uit elkaar kunnen houden" |
| 4 | 45 | minor | "een doublet, ongeveer zoals een elektron spin omhoog en spin omlaag heeft" | "much as" means "in much the same way as"; "ongeveer" (approximately) sounds like a quantitative hedge. | "een doublet, net zoals een elektron spin omhoog en spin omlaag heeft" |
| 5 | 39 | minor | "Geen enkel experiment laat een van beiden zien of het eigen elektron is teruggekomen of dat van de vriend." | Right meaning, but "laat … zien" is a stiff rendering of "by which either person can tell", and "de vriend" sounds odd without a possessive. | "Met geen enkel experiment kan een van beiden nagaan of hij zijn eigen elektron terugkreeg of dat van zijn vriend." |
| 6 | 71 | minor | "(Denk ze je, zeggen de aantekeningen, als stilstaand en heel dicht bij elkaar, zelfs boven op elkaar.)" | "Denk ze je … als" is unusual word order; "Stel je ze voor als" is the usual phrase. | "(Stel je ze, zeggen de aantekeningen, voor als stilstaand en heel dicht bij elkaar, zelfs boven op elkaar.)" |
| 7 | 87, 109, 112 | note (owner, English page) | label "Beide spins langs +x"; step titles "(a) Langs +x", "(b) Langs +z" | spotcheck: maths as plain text. The English label and titles have the same form; not a translation fault. | Owner: decide whether the English should be "Both spins along $+x$", "(a) Along $+x$", "(b) Along $+z$"; then mirror it. |

Totals: 0 errors, 6 minor (plus 1 note for the owner about the English page).

## Proposed term-list additions (Account B section)

| English | Nederlands | Note | Page |
|---|---|---|---|
| tag (a particle); a tag | merken / gemerkt; het merkteken | | identical-particles-exchange-degeneracy |
| product kets; candidate states / kets | de productkets; de kandidaattoestanden / de kandidaatkets | no hyphen | identical-particles-exchange-degeneracy |
| intrinsic properties; trajectories (classical) | de intrinsieke eigenschappen; de banen | | identical-particles-exchange-degeneracy |
| exchange (of particles); symmetric under exchange | de verwisseling, verwisselen; symmetrisch onder verwisseling | "uitwisselings-" only in "de uitwisselingsontaarding" | identical-particles-exchange-degeneracy |
| isospin; nucleon; doublet; approximate symmetry | de isospin; het nucleon; het doublet; de benaderende symmetrie | | identical-particles-exchange-degeneracy |
| normalized combination; momentum state | de genormeerde combinatie; de impulstoestand | | identical-particles-exchange-degeneracy |
| effectively massless | praktisch massaloos | Account B rule "in effect" = "praktisch" | identical-particles-exchange-degeneracy |
| six-fold (degeneracy) | zesvoudig | | identical-particles-exchange-degeneracy |

## Resolution (2026-12-04, by the translator)

1. Applied: "zijn er $N!$ kandidaatkets".
2. Applied: "ten opzichte van fotonen (photons)". So that the term bracket does not stand right before the bracketed link, the link that follows is now "; zie [Neutrino's en het tellen van deeltjessoorten](…)." instead of "(zie […])".
3. Applied: "dat je in het formalisme van de quantummechanica deeltjes als identiek mag behandelen, in verschillende toestanden, telkens als jouw experimenten ze niet uit elkaar kunnen houden".
4. Applied: "een doublet, net zoals een elektron spin omhoog en spin omlaag heeft".
5. Applied: "Met geen enkel experiment kan een van beiden nagaan of hij zijn eigen elektron terugkreeg of dat van zijn vriend."
6. Applied: "(Stel je ze, zeggen de aantekeningen, voor als stilstaand en heel dicht bij elkaar, zelfs boven op elkaar.)"
7. Note for the owner: no change; the label and step titles mirror the English page.

parity.py: OK. spotcheck.py: the three plain-text-maths hits of note 7 remain (English-page form). status: draft.
