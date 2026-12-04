Reviewer: Opus. Pair: content/year-3/8.05/ammonia-maser-nmr.mdx / content-nl/year-3/8.05/ammonia-maser-nmr.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels and the `\text{}` words of the formulas, the ammonia two-state system, the electric field and the Stark shift, the maser with the slow amplitudes and the Townes paragraph, the NMR set-up and the moving-frame Hamiltonian, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "met de stikstof boven, oscilleert tussen boven en onder", "dat omlaag wijst als de stikstof boven zit", "23 miljard keer per seconde" (billion checked), "de snel oscillerende $e^{2i\omega_0t}$ middelt op hun tijdschaal uit tot nul", "In een holte die twee keer te lang is, zou het molecuul het foton weer absorberen", "geen van de recepten voor $U$ is bruikbaar", "op een manier die met röntgenstraling niet kan" (NMR page). parity.py: OK. spotcheck.py: no hits.

Every "en die …" and "die …" clause was checked for reversed subject and object: "en samen vormen die de nieuwe hamiltoniaan" (quiz 4, die = the two terms, subject), "moleculen die … doorbrengen, verlaten haar", "de moleculen die uitzenden", "de fotonen die een holte gemakkelijk kan bevatten": all correct. Only quiz 3 has an attachment problem (finding 6).

Terms asked about:
- `\text{up}` / `\text{down}` translated as `\text{boven}` / `\text{onder}` in the Formula tex, with `P_{\text{up}}` kept: accepted. The words stand alone in the formula (STIJL §3, translated); `up` in the subscript is a symbol label (never translated). The quiz, summary and prose use the same "boven"/"onder", so the formula and the text agree.
- "stikstof boven / stikstof onder" for "nitrogen up / down": accepted; short, natural, and the same words as the formula.
- "spin omhoog / spin omlaag": accepted (no bracket, finding 3).
- "de dubbele potentiaalput (double-well potential)", later "een dubbele put" for "a double well": accepted.
- "de verblijftijd in de maser" for "maser timing" (worked-example title): accepted; it names exactly what part (b) computes. "de verblijftijd in de holte" would be one step more precise but is not needed.
- "de holte (cavity)": as in TERMEN (conductors-and-capacitors); "haar" for the holte is used consistently.
- "het roterende assenstelsel (rotating frame)", "de Starkverschuiving", "het energieverschil" for "the gap": accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "daardoor kan een veldgradiënt (field gradient) aangeslagen moleculen scheiden van moleculen in de grondtoestand." | minor | "grondtoestand" has no English bracket anywhere on the page; seven other Dutch 8.05 pages bracket it ("grondtoestand (ground state)"). | "… scheiden van moleculen in de grondtoestand (ground state)." |
| 2 | Same sentence, "aangeslagen moleculen"; bracket now in the body: "de eerste aangeslagen toestand (excited state)" | minor | The first use of "aangeslagen" is in the summary, but the bracket stands in the body. | Summary: "aangeslagen (excited) moleculen"; body: "de eerste aangeslagen toestand antisymmetrisch" without bracket. |
| 3 | Intro: "speelt de rol van spin omhoog en de tweede die van spin omlaag" | minor | Subject term without its English bracket; no earlier Dutch 8.05 page uses "spin omhoog" with a bracket either. | "speelt de rol van spin omhoog (spin up) en de tweede die van spin omlaag (spin down)" |
| 4 | Intro: "om botsing met de energie $E_0$ te vermijden" | minor | "botsing" is a calque of "clash"; in Dutch it reads as a collision. | "om verwarring met de energie $E_0$ te voorkomen" |
| 5 | Ammoniak als systeem met twee toestanden: "beide toestanden zijn stabiel, gescheiden door een barrière" | minor | The English says "both are stable" about the two positions. Calling them "toestanden" clashes with the sentence a few lines on, that nitrogen up is not a stationary state. | "beide standen zijn stabiel, gescheiden door een barrière" |
| 6 | Quiz 3, explanation: "laat de aangeslagen moleculen overgaan in moleculen in de grondtoestand, die fotonen uitzenden die het veld versterken" | minor | "die" attaches to the ground-state molecules, as if they emit photons after the transition; the English has the transition itself emit them. | "laat de aangeslagen moleculen overgaan in de grondtoestand, waarbij ze fotonen uitzenden die het veld versterken" |
| 7 | Quiz 4, question: "met een tijdafhankelijke unitaire $U(t)$" | minor | Adjective without its noun reads unfinished in Dutch. | "met een tijdafhankelijke unitaire operator $U(t)$" |
| 8 | Summary "een hamiltoniaan die op verschillende tijden niet met zichzelf commuteert"; NMR set-up "op verschillende tijden commuteert hij **niet**" | minor | "op verschillende tijden" is a calque; Dutch says "tijdstippen". | "op verschillende tijdstippen" (both places) |
| 9 | De maser: "bouwden in 1953 aan Columbia de ammoniakmaser" | minor | "aan Columbia" is unclear to a Dutch reader (Columbia is also a country and a river). | "bouwden in 1953 aan de Columbia-universiteit de ammoniakmaser" |
| 10 | De maser: "groeit uit tot een zelfconsistent veld (self-consistent field) (transcript, pagina's 11–12)." | minor | Two brackets stacked (term bracket, then citation). | "groeit uit tot een zelfconsistent veld (self-consistent field), zie transcript, pagina's 11–12." |

Note for the English page (plain-text maths): the summary writes its maths as plain text (P_excited, E₀ ± √(Δ² + μ²F²) and others), and the Dutch copies it, as the rules ask; no title, label or caption has maths outside `$…$`.

Overall: an accurate translation with no meaning, physics, maths or number errors; the two-state picture, the Stark shift, the slow-amplitude argument, the maser condition and the moving-frame Hamiltonian are all correct, and the terms asked about work well. The findings are small: missing or misplaced brackets for ground state, excited state and spin up/down, one stacked bracket, a quiz explanation whose "die" points to the wrong molecules, and a few calques ("botsing", "op verschillende tijden", "aan Columbia").

## Resolution (2026-12-04, by the translator)

1. Applied: "moleculen in de grondtoestand (ground state)" in the summary.
2. Applied: "aangeslagen (excited) moleculen" in the summary; the body bracket after "de eerste aangeslagen toestand" removed.
3. Applied: "spin omhoog (spin up)" and "spin omlaag (spin down)".
4. Applied: "om verwarring met de energie $E_0$ te voorkomen".
5. Applied: "beide standen zijn stabiel".
6. Applied: "laat de aangeslagen moleculen overgaan in de grondtoestand, waarbij ze fotonen uitzenden die het veld versterken".
7. Applied: "met een tijdafhankelijke unitaire operator $U(t)$".
8. Applied: "op verschillende tijdstippen" in both places.
9. Applied: "aan de Columbia-universiteit".
10. Applied: "zelfconsistent veld (self-consistent field), zie transcript, pagina's 11–12."

parity.py: OK. spotcheck.py: no hits. status: draft.
