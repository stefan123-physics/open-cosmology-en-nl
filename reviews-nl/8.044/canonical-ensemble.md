Reviewer: Opus. Pair: content/year-3/8.044/canonical-ensemble.mdx / content-nl/year-3/8.044/canonical-ensemble.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels, refrigerators and heat pumps (with slide 4's example), the third law and its consequences, the three ensembles, the derivation of the canonical ensemble (subsystem and remainder, the expansion of the bath's entropy, the "always" and "when thermodynamics applies" parts, the partition function and the notes' warning), the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Physics wording is right: "onttrekt warmte … aan de koude kant en staat … af aan de hete kant", "Ontwikkel $S_2$ in een reeks rond $E$ … er wordt niet echt energie verplaatst", "op de normering na", "die ook bestaat als die van het deelsysteem niet bestaat", "de ontaarding van de grondtoestand" (decision 15). Prose numbers in Dutch notation ("40°", "55 °F"); numbers inside maths untouched; no `\text{}` words in this page's formulas. Notes citations follow the 8.044 choice ("aantekeningen, pagina 2"; "pagina's 1–4"). Pronouns are right: "de statistische mechanica … haar nuttigste hulpmiddel", "een koelmachine … ze … Haar maatstaf", "De afgeleide … of je haar bij E berekent", "het systeem … zijn grondtoestand", "deelsysteem 1 … zet je het vast in één punt van zijn faseruimte", "de warmtepomp … ze".

The translator's choices:
- "de koelmachine (refrigerator)": accepted. It is the standard term in Dutch thermodynamics for the reversed engine ("koelkast" would be the household appliance); used consistently in title, summary, flashcards and body.
- "de prestatiecoëfficiënt" (coefficient of performance, quiz 1) and "de prestatie (performance)" (summary, labels): accepted. "Prestatiecoëfficiënt" is the usual Dutch name of the COP; "de prestatie" for the same ratio in short form is fine. The quiz term needs its own bracket, see #1.
- "de maatstaf (figure of merit)": accepted; it says exactly what the English means, and "de prestatiegraad" or "de kwaliteitsmaat" would be less clear.
- "deelsysteem 1 (subsystem)" and "rest 2 (remainder)": accepted. "Deelsysteem" is the standard term; "rest" mirrors Greytak's plain word "remainder", and the bracket makes the link to the notes.
- "de normeringsconstante (normalizing constant)", "de normeringsfactor", "normeert": accepted, standard Dutch.
- "de voorfactor (prefactor)": accepted, standard Dutch.
- "de vrije enthalpie van Gibbs", "het warmtebad (bath)", "de hamiltoniaan (Hamiltonian)", "volumes in de faseruimte", "tweeniveausysteem", "lid" for a member of a two-level system, "de toestandssom (partition function)", "een zuiver getal": consistent with TERMEN.md and the reviewed 8.044 pages (maxwell-relations, thermodynamic-variables, microcanonical-ensemble, entropy-thermodynamic-variable).

Spot-check script: two hits. (1) "bracket 'faseruimte (phase volumes)' is not at the first use": a false positive; the bracket belongs to the phrase "volumes in de faseruimte (phase volumes)", while "faseruimte (phase space)" got its own bracket at its first use one sentence earlier. Not a finding. (2) Label "Thermodynamica uit Z" has Z as plain text: it copies the English label "Thermodynamics from Z" exactly, so it is not a finding on the Dutch; see the note below.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 1, "Wat is de best mogelijke prestatiecoëfficiënt (onttrokken warmte per eenheid arbeid) …" | minor | "coefficient of performance" occurs only here and gets no English bracket (STIJL.md §2). Avoid stacking it with the existing bracket. | "Wat is de best mogelijke prestatiecoëfficiënt (coefficient of performance) van een koelmachine die werkt tussen $T_C$ en $T_H$, dat wil zeggen de onttrokken warmte per eenheid arbeid?" |
| 2 | Koelmachines en warmtepompen, "Het voorbeeld van dia 4: … gebruikelijk op een breedte (latitude) van 40°" | minor | "op een breedte van 40°" is unusual; Dutch says "breedtegraad". | "gebruikelijk op een breedtegraad (latitude) van 40°" |
| 3 | Worked example, problem (a), "Een vriezer (freezer) houdt 255 K aan in een keuken van 300 K." | minor | "houdt 255 K aan" is a calque of "holds 255 K"; (b) uses the natural "houdt een huis op 293 K". | "Een vriezer (freezer) houdt zijn inhoud op 255 K in een keuken van 300 K." |
| 4 | Ensembles, "Drie ensembles dekken de statistische mechanica (dia 7):" | minor | "dekken" is a calque of "cover". | "De statistische mechanica gebruikt drie ensembles (dia 7):" |
| 5 | Koelmachines en warmtepompen, "Net als bij warmtemachines (heat engines) is de Carnotkringloop de best mogelijke (dia 2)." | minor | "de best mogelijke" without a noun dangles in Dutch. | "… is de Carnotkringloop de best mogelijke kringloop (dia 2)." |
| 6 | Ensembles, "Het werkpaard (workhorse)." | minor | A metaphor, not a subject term; the bracket is not needed (STIJL.md §2). | "Het werkpaard." |
| 7 | Afleiding, "Als je elke variabele van 1 vastlegt, zet je het vast in één punt …" | minor | "vastlegt … zet je het vast" repeats the verb. | "Als je elke variabele van 1 vastlegt, ligt het in één punt van zijn faseruimte, dus …" |
| 8 | Summary (frontmatter), "Achteruit doorlopen is een Carnotkringloop (Carnot cycle) een koelmachine …" | minor | The opening participle phrase is stiff and briefly reads as "achteruit doorlopen is …". | "Een Carnotkringloop (Carnot cycle) die je achteruit doorloopt, is een koelmachine (refrigerator) of een warmtepomp (heat pump), …" |

Note on the English page (not a finding on the Dutch): the label "Thermodynamics from Z" (Formula at slide 15) has the symbol Z as plain text outside `$…$`; once it becomes "Thermodynamics from $Z$", the Dutch label should become "Thermodynamica uit $Z$".

The translation is faithful and accurate; there are no meaning, physics or number errors, and the derivation (the expansion as a purely mathematical step, the role of the bath's temperature, the meaning of the normalizing constant) comes across exactly. The findings are one missing English bracket and small calques and style points; the translator's term choices are sound and consistent with the earlier 8.044 pages.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Wat is de best mogelijke prestatiecoëfficiënt (coefficient of performance) van een koelmachine die werkt tussen $T_C$ en $T_H$, dat wil zeggen de onttrokken warmte per eenheid arbeid?" |
| 2 | Applied as "breedtegraad"; the "(latitude)" bracket was then removed, because it stood inside the bracketed aside "(55 °F, …)" (orchestrator rule: no nested brackets). |
| 3 | Applied: "Een vriezer (freezer) houdt zijn inhoud op 255 K in een keuken van 300 K." |
| 4 | Applied: "De statistische mechanica gebruikt drie ensembles (dia 7):" |
| 5 | Applied: "de best mogelijke kringloop (dia 2)". |
| 6 | Applied: "Het werkpaard." |
| 7 | Applied: "Als je elke variabele van 1 vastlegt, ligt het in één punt van zijn faseruimte". |
| 8 | Applied: "Een Carnotkringloop (Carnot cycle) die je achteruit doorloopt, is een koelmachine …". |

Orchestrator rule (no stacked or nested brackets), applied as well: the sentence on the Lecture 7 slides and "oscillatoren (oscillators)" now stands outside the bracketed aside; "variabelen (thermodynamic variables) (dia 5)" became "een constante (dia 5), onafhankelijk van de andere thermodynamische variabelen (thermodynamic variables)"; the sentence with "de constante van Planck (Planck's constant)" is no longer in brackets; "tweeniveausysteem (two-level system) (energieën …)" became "tweeniveausysteem (two-level system), met energieën …,"; "Ontwikkel … (alleen een wiskundige stap …) (dia 10)" became "Ontwikkel …; dat is alleen een wiskundige stap, …, en er wordt niet echt energie verplaatst (dia 10)". The label "Thermodynamica uit Z" stays as it is (orchestrator).

parity.py: OK. spotcheck.py: two known hits, not findings: "faseruimte (phase volumes)" (false positive, see the review) and the label "Thermodynamica uit Z" (copies the English label). status: draft.
