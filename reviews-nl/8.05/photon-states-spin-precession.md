Reviewer: Opus. Pair: content/year-3/8.05/photon-states-spin-precession.mdx / content-nl/year-3/8.05/photon-states-spin-precession.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the three leadsTo lines), every heading, the fifteen Formula labels and the `\text{}` words, the cosmology callout, the worked example with its three steps and the summary. `spotcheck.py` reports no hits. Formulas, numbers and quiz logic match the English.

Terms asked about:
- "de mode" (field mode), plural "modes", feminine ("Hoeveel fotonen bevat ze", "elke mode houdt haar ½ħω"): accepted. It is the usual Dutch physics word and matches "de trillingsmode" (8.044) and "de normaalmode, normaalmodes" (18.03); no bracket is needed, the word is the same as the English.
- "de afsnijding (cutoff)": accepted; "de afkapping" is equally common in Dutch, and the English bracket removes any doubt.
- "overaftelbaar veel modes": accepted, the main-list term for "non-denumerable"; the page gives no bracket (finding 5).
- `\sqrt{\text{energie}}`: correct. A stand-alone English word in `\text{}` is translated (STIJL §3), and "energie" is a word, not a unit symbol.
- The English brackets: all at first use, none in a heading or choice, none stacked. The summary carries 12; "fotonen (photons)", "elektrisch veld (electric field)" and "magnetisch veld (magnetic field)" are near-transparent for a third-year student but are not identical words, so STIJL §2 asks for them.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "Elke mode houdt een nulpuntsenergie (zero-point energy), en die merkt alleen de zwaartekracht op." | error | With "die" first, the clause reads most naturally as "and it (the zero-point energy) notices only gravity", the reverse of "which only gravity notices". | "..., en alleen de zwaartekracht merkt die op." |
| 2 | leadsTo, line 2: "Nulpuntsenergieën van quantumvelden zijn een vorm van vacuümenergie, en die voelt de zwaartekracht." | error | Same ambiguity: it reads as "and that (vacuum energy) feels gravity", while the English says gravity feels it. | "..., en de zwaartekracht voelt die." |
| 3 | Summary, callout and summary bullet 3: "Elke mode houdt een nulpuntsenergie", "elke mode houdt haar $\frac{1}{2}\hbar\omega$" | minor | "houden" for "keep" without an object complement is a calque; Dutch says "behouden" or "heeft altijd". | "Elke mode behoudt een nulpuntsenergie", "elke mode behoudt haar $\frac{1}{2}\hbar\omega$" |
| 4 | Summary: "met de hoeksnelheid van Larmor (Larmor angular velocity)" | minor | The body and main list use the compound "de Larmorfrequentie" (decision 2: the "van" form is for laws, equations and constants). | "met de Larmorhoeksnelheid (Larmor angular velocity)" |
| 5 | Nulpuntsenergie: "Op de vraag naar overaftelbaar veel modes" | minor | Main-list subject term without its English bracket; "deltafunctie" in the same sentence also has none. | "Op de vraag naar overaftelbaar (uncountably) veel modes ... op een deltafunctie (delta function) genormeerd" |
| 6 | Eén mode van het elektromagnetische veld: "niets met plaats en impuls te maken" | minor | First use of "plaats" and "impuls" without brackets; the other Dutch 8.05 pages give "impuls (momentum)". | "niets met plaats (position) en impuls (momentum) te maken" |
| 7 | Callout: "waarom de quantumveldentheorie geen reden geeft waarom die nul zou zijn" | minor | Double "waarom" reads clumsily. | "waarom de quantumveldentheorie geen reden geeft om aan te nemen dat die nul is" |
| 8 | Spinprecessie, last paragraph: "Telkens als een spinhamiltoniaan een vector is die met $\vec S$ in een scalair product staat" | minor | Literal rendering of "some vector dotted into S" says the Hamiltonian is a vector. | "Telkens als een spinhamiltoniaan het scalair product van een vector met $\vec S$ is" |
| 9 | Het algemene systeem met twee toestanden: "Voor de tijdsevolutie maakt ..." | minor | Subject term without bracket (the Dutch wave-mechanics page gives "tijdsevolutie (time evolution)"). | "Voor de tijdsevolutie (time evolution) maakt ..." |
| 10 | Same section, last sentence: "Het ammoniakmolecuul en NMR komen hierna" | minor | The leadsTo line and the main list say "kernspinresonantie"; the bare abbreviation is the only Dutch-unfriendly form on the page. | "Het ammoniakmolecuul en kernspinresonantie (nuclear magnetic resonance, NMR) komen hierna" |
| 11 | Uitgewerkt voorbeeld, Opgave: "Vind $g_0$, $\vec g$, ... en de as en de snelheid van de precessie." | minor | "Find" is "Bepaal" (term extract, 2026-12-04); "rate" of precession is an angular speed. | "Bepaal $g_0$, $\vec g$, ... en de as en de hoeksnelheid van de precessie." |

Overall: a careful and accurate translation; terms, pronouns and `\text{}` words are right. The two errors are the same word-order trap ("en die merkt/voelt de zwaartekracht"), which reverses who notices whom; the rest is wording and a few missing brackets.

Note for the English page (plain-text maths): the summary writes ½(p² + ω²q²), ħω(N + ½), a†, H = −γB·S, −γB, g₀ + g·σ (without the I of the body), g₀ ± |g| and 2g/ħ outside `$…$`; the Dutch copies them.

## Resolution (2026-12-04, by the translator)

1. Applied (error): "Elke mode behoudt een nulpuntsenergie (zero-point energy), en alleen de zwaartekracht merkt die op."
2. Applied (error): leadsTo line 2 now "..., en de zwaartekracht voelt die."
3. Applied: "behoudt" in the summary, the callout and summary bullet 3.
4. Applied: "de Larmorhoeksnelheid (Larmor angular velocity)".
5. Applied: "overaftelbaar (uncountably) veel modes" and "op een deltafunctie (delta function) genormeerd".
6. Applied: "niets met plaats (position) en impuls (momentum) te maken".
7. Applied: "geen reden geeft om aan te nemen dat die nul is".
8. Applied: "Telkens als een spinhamiltoniaan het scalair product van een vector met $\vec S$ is".
9. Applied: "de tijdsevolutie (time evolution)".
10. Applied: "kernspinresonantie (nuclear magnetic resonance, NMR)".
11. Applied: "Bepaal $g_0$, ..." and "de hoeksnelheid van de precessie".

parity.py: OK. spotcheck.py: no hits. status: draft.
