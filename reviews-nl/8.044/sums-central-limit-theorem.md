Reviewer: Opus. Pair: content/year-3/8.044/sums-central-limit-theorem.mdx / content-nl/year-3/8.044/sums-central-limit-theorem.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the five Formula labels, the examples and "Vormen die blijven", the central limit theorem section, "Hoe snel?", the Plot (labels "exact", "Gaussisch" and caption), the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. `\text{prob}` is `\text{kans}`; `\text{Var}` is unchanged, as decided. Numbers in prose are in Dutch notation ("3,5", "29,2", "5,40", "44,5", "0,039"), "bij $n \approx 20$" follows STIJL §4, and numbers inside maths are untouched. Pronouns are right: "de kansdichtheid ... haar gemiddelde", "de convolutie ... haar voor te stellen", "de functie $q$ ... verschuif haar", "de standaardafwijking ... ze", "de Lorentzkromme ... haar variantie".

New 8.044 terms, judged against what a Dutch physics student knows:
- "de centrale limietstelling (central limit theorem)": standard; good.
- "de convolutie (convolution)", "de omhullende (envelope)", "de deltafunctie", "de Fouriertransformatie", "de halve breedte (half-width)": standard; good.
- "statistisch onafhankelijk (statistically independent)": standard; good.
- "de toevalsbeweging (random walk)": as TERMEN.md and the orchestrator's choice, so accepted. A Dutch student most often hears the English "random walk" itself (or "de toevalswandeling"); "toevalsbeweging" is understandable but not the usual term, so the owner may want to look at it (TERMEN.md already marks it with "?").
- "gelijk verdeeld" for "identically distributed": not the standard term, see #1.
- "de Lorentzkromme" for the Lorentzian density: TERMEN.md's term (marked "?"), but for a probability density Dutch statistics says "de Cauchyverdeling" or "de Lorentzverdeling"; see #3.
- "de waterstofmaser", "de opslagkolf", "scheef" (lopsided), "stuksgewijs": good.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter) "veel onafhankelijke, gelijk verdeelde variabelen"; flashcard 3 "onafhankelijke, gelijk verdeelde variabelen"; De centrale limietstelling: "Als alle $n$ variabelen onafhankelijk en gelijk verdeeld (identically distributed) zijn" | error | "gelijk verdeeld" in a probability text reads as "uniformly distributed" ("de gelijkverdeling" is a Dutch name for the uniform distribution), which turns the theorem's condition into the wrong one. The standard Dutch for "identically distributed" is "identiek verdeeld" (as in "onafhankelijk en identiek verdeeld"). | "veel onafhankelijke, identiek verdeelde variabelen"; flashcard "De som van $n$ onafhankelijke, identiek verdeelde variabelen ..."; "Als alle $n$ variabelen onafhankelijk en identiek verdeeld (identically distributed) zijn" |
| 2 | Introduction: "tot hun volledige kansdichtheden" | minor | First body use of "kansdichtheid"; its bracket comes only in the next section ("hun kansdichtheden (probability densities)"). | "tot hun volledige kansdichtheden (probability densities)", and drop the later bracket. |
| 3 | Vormen die blijven: "de som van onafhankelijke **Lorentzkrommen** (Lorentzians, Cauchydichtheden)"; quiz 3 and 4; label "Lorentzische kansdichtheid" | minor | "Lorentzkrommen optellen" reads as adding curves, and the page mixes "Lorentzkromme", "Lorentzisch verdeeld" and "Lorentzische kansdichtheid". The English bracket also contains a Dutch word ("Cauchydichtheden"). | Either keep TERMEN.md's term but put the Dutch alternative outside the English bracket: "de som van onafhankelijke **Lorentzkrommen** (Lorentzians), ook Cauchyverdelingen genoemd," or (better, and a TERMEN.md change) use "de Lorentzverdeling" for the density throughout: "de som van onafhankelijke **Lorentzverdelingen** (Lorentzians), ook Cauchyverdelingen genoemd," |
| 4 | Quiz 4, explanation: "Een Lorentzkromme valt zo langzaam af" | minor | "afvallen" is a calque of "falls off". | "Een Lorentzkromme neemt zo langzaam af dat haar variantie divergeert" |
| 5 | Hoe snel?: "een stuksgewijs derdegraads functie (piecewise cubic)" | minor | Spelling: the adjective needs its -e and "derdegraadsfunctie" is one word. | "een stuksgewijze derdegraadsfunctie (piecewise cubic)" |
| 6 | Hoe snel?: "zelf een som van Poissonverdelingen" | minor | The English "a sum of Poissons" means Poisson variables; one adds variables, not distributions. | "zelf een som van Poissonvariabelen" |
| 7 | Worked example, step (a): "met de correctie van een halve stap voor een discrete som (half-step correction)" | minor | The bracket stands after "som" instead of after the term; the usual Dutch name is "de continuïteitscorrectie". | "met de continuïteitscorrectie (half-step correction) van een halve stap voor een discrete som, bij 44,5" |
| 8 | Worked example, step (b): "thermisch licht is helder in uitbarstingen" | minor | Calque of "bright in bursts". | "thermisch licht is bij vlagen helder." |
| 9 | Summary (frontmatter): "daarom zijn Gaussische verdelingen overal in de natuurkunde" | minor | Calque of "are everywhere"; Dutch needs a verb. | "daarom kom je Gaussische verdelingen overal in de natuurkunde tegen." |

The translation is complete, faithful in its physics and mostly natural Dutch. The one real problem is "gelijk verdeeld" for "identically distributed" (#1), which sits in the statement of the central limit theorem itself and can be read as "uniformly distributed"; the rest are bracket, term-consistency and idiom points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (error): "identiek verdeeld" in the summary, flashcard 3 and the central limit theorem section (orchestrator rule). |
| 2 | Applied: bracket moved to the first use "kansdichtheden (probability densities)"; the later bracket dropped. |
| 3 | Applied with the orchestrator's rule: the density is "de Lorentzverdeling" throughout (quiz 3 and 4, "Vormen die blijven", the Formula label "Lorentzverdeling", the central limit theorem section, the summary); first use in the body "**Lorentzverdelingen** (Lorentzian), ook Cauchyverdelingen genoemd". "Lorentzkromme" no longer occurs, since the page always means the density. |
| 4 | Applied: "Een Lorentzverdeling neemt zo langzaam af ...". |
| 5 | Applied: "een stuksgewijze derdegraadsfunctie (piecewise cubic)". |
| 6 | Applied: "zelf een som van Poissonvariabelen". |
| 7 | Applied with the orchestrator's rule: "met de continuïteitscorrectie (half-step correction) van een halve stap voor een discrete som, bij 44,5". |
| 8 | Applied: "thermisch licht is bij vlagen helder." |
| 9 | Applied: "daarom kom je Gaussische verdelingen overal in de natuurkunde tegen." |

New binding rule (mean = "het gemiddelde"): already so on this page; no change needed.

parity.py: OK. spotcheck.py: no hits. status: draft.
