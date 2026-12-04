Reviewer: Opus. Pair: content/year-3/8.06/interaction-picture-time-dependent-perturbations.mdx / content-nl/year-3/8.06/interaction-picture-time-dependent-perturbations.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the two leadsTo strings), every heading, all fifteen Formula labels, the opening, "Een hamiltoniaan die in de tijd verandert", "Het interactiebeeld", "De vergelijking in een basis", the two-level example, the worked example (problem and three steps), "De storingsreeks opzetten", the cosmology callout and the summary. Meaning, order, physics and numbers match the English; no sentence is left out or added. The only reordering is harmless: the opening lists "de gulden regel van Fermi (Fermi's golden rule), ionisatie (ionization) en straling" where the English has "radiation and ionization".

Directions and pairs are kept: "tot een zeker begintijdstip … na een eindtijdstip", "Ervoor en erna", "aangeslagen naar een hoger energieniveau", "$U^\dagger$ **brengt toestanden tot rust**", "Het idee is om het Heisenbergbeeld te laten zorgen voor $H^{(0)}$ … en het Schrödingerbeeld voor $\delta H$" (not swapped), "wat geen interactie is, wordt à la Heisenberg behandeld, en de interactie à la Schrödinger", "Het systeem is vóór de tik in $|a\rangle$ … in $|b\rangle$ aan te treffen", "Zwiebach schrijft dat eerst op en neemt het dan terug", "ongeveer 10% te hoog", "veel groter dan de energiekloof (gap) van 2 eV", "Een puls die langer duurt dan ongeveer … zou dat niet doen", "hoe snel atomen licht absorberen en uitzenden en hoe snel licht waterstof ioniseert". The quiz keeps its choices in order: the right one stays right (choice 2, 3, 4, 1 of the four questions) and the wrong ones stay wrong ("Dat kan wel: je bepaalt de eigentoestanden van $H(t)$ bij $t = 0$ en houdt die aan" stays wrong; "$|\alpha|^2/\hbar^2$, precies" stays wrong).

Relative clauses checked for reversal: "een vergelijking van Schrödinger … die alleen door de storing wordt aangedreven" (summary and body: the perturbation drives the equation, right), "een bekende hamiltoniaan … die niet van de tijd afhangt, en waarvan we de eigentoestanden en energieën kennen", "een systeem dat in een daarvan zit, krijgt alleen een fase erbij", "voor $H^{(0)}$, die we begrijpen" ("die" cannot refer to het Heisenbergbeeld, so it is $H^{(0)}$, as the English), "elke superpositie … die vlak na $t = 0$ bestaat, behoudt haar kansen", "de fotonen, die al snel niet meer werden verstrooid, vrijkwamen", "de storingsreeks …, die orde voor orde wordt opgelost". None is reversed.

`\text{}` in tex: the page has no English words in `\text{}`. All fifteen tex attributes and all 211 inline formulas are identical to the English (checked by script).

parity.py: `interaction-picture-time-dependent-perturbations: OK`. spotcheck.py: no hits. No em dashes; no "Vind" (problem (b) has "Bepaal"); no "hen".

Numbers in prose: "0,03 radialen", "10%" (as the English "%"); numbers inside $…$ (`2.0`, `1.0 \times 10^{-17}`, `6.582`, `0.030`, `0.33`, `0.25`, `0.75`, `0.274`, `2.47`) are unchanged, as STIJL §3 asks.

Terms asked about:
- "het interactiebeeld (interaction picture)" (main list), "het Heisenbergbeeld (Heisenberg picture)", "het Schrödingerbeeld (Schrödinger picture)" (main list, as the 8.05 model time-evolution-heisenberg-picture): accepted. Recasting the citation as "…; zie transcript L9.1, pagina 3." avoids a term bracket before a citation bracket: right.
- "de overgangskans per tijdseenheid (transition rates)" in the callout: accepted, see the recommendation in the review of fermis-golden-rule-constant-perturbations (I recommend this form over "de overgangssnelheid").
- "de overgangskansen" (leadsTo): accepted.
- "bevriezen" for the coefficients that "freeze" when the pulse ends: right; "uitvriezen" is kept for the cosmological freeze-out on the next page.
- "de tik" (decision for kick), "de geregulariseerde vergelijkingen" (TERMEN: regulated), "heel klein" (tiny), "zonder eenheid" (unit-free), "de energiekloof (gap)", "het rechterlid (right-hand side)", "Ter herinnering", "krijgt alleen een fase erbij", "de tijdsevolutieoperator (time-evolution operator)", "de tijdsevolutie (time evolution)": accepted, all as the binding lists.
- Also accepted: "het tweeniveausysteem (two-level system)", "gekoppelde vergelijkingen (coupled equations)", "de storingsreeks (perturbation series)", "de deltafunctie (delta function)", "de Heisenbergversie", "de Schrödingeroperator", "de continuümtoestanden (continuum states)", "matrixelementen (matrix elements)" (in a Formula label, its first use; one bracket only), "orthonormale (orthonormal)", "de plaats (position)", "de grondtoestand (ground state)", "het energieniveau (energy level)", "de kansen (probabilities)" in the summary, "de recombinatie (recombination)", "de kosmische achtergrondstraling (cosmic microwave background)", "ogenblikkelijk", "op het tijdstip $t = 0$".
- Brackets: at the first use from the top (summary first), none in quiz choices or asides, none stacked, none before a citation bracket; basic terms (eigentoestand, hamiltoniaan, verwachtingswaarde, superpositie, grondtoestand) have theirs on this page.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 91 | minor | "Omdat $\delta(t)$ de eenheid van een omgekeerde tijd heeft" | "omgekeerde tijd" reads as "reversed time"; the English "inverse time" means one over a time. | "Omdat $\delta(t)$ de eenheid van een inverse tijd heeft" |
| 2 | 95 | minor | "omdat de deltafunctie bij $t = 0$ leeft" | "leeft" is a calque of Zwiebach's "lives"; in Dutch a function does not "live" at a point. | "omdat de deltafunctie alleen bij $t = 0$ van nul verschilt" |

Totals: 0 errors, 2 minor.

## Resolution (2026-12-04, by the translator)

- Finding 1: "de eenheid van een omgekeerde tijd" is now "de eenheid van een inverse tijd".
- Finding 2: "omdat de deltafunctie bij $t = 0$ leeft" is now "omdat de deltafunctie alleen bij $t = 0$ van nul verschilt".

No tex, cite, at, digit or maths changed; status stays draft. parity.py: OK; spotcheck.py: no hits.
