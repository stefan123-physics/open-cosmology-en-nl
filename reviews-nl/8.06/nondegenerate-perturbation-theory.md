Reviewer: Opus. Pair: content/year-3/8.06/nondegenerate-perturbation-theory.mdx / content-nl/year-3/8.06/nondegenerate-perturbation-theory.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, two flashcards, leadsTo as one plain string), every heading, the eleven Formula labels, the opening, the three examples of near-solvable systems, the role of λ, the spectrum picture, the perturbative equations, the orthogonality choice, the energy corrections, the first-order state, the second-order energy with the slip note, the worked example (problem and three steps) and the summary. Meaning and order match the English. The summary keeps the English's weight δH_kn/(E_n⁽⁰⁾ − E_k⁽⁰⁾) exactly. The quiz keeps its choices in order; the right one stays right and the three wrong ones stay wrong ("Altijd nul", "De reeks in $\lambda$ breekt af", "Niets: ontaarding doet er pas in derde orde toe", "Ze kan elk teken hebben"). Relative clauses checked for reversal: "een hamiltoniaan die een beetje verschilt van een hamiltoniaan die we al hebben opgelost", "de sterkte van een aangelegd veld, die vanaf nul kan worden opgevoerd" (die = de sterkte), "en die operator beeldt $|n^{(0)}\rangle$ af op nul" (operator is subject, as in "annihilates"), "de energienoemers (energy denominators), die het leven … maken" (plural verb, so the denominators make life hard), "het matrixelement $\delta H_{kn}$ dat de twee toestanden verbindt" (singular verb, so the element connects the states). None is reversed. Numbers in the worked example are inside TeX (decimal points stay for the build step) and match the English.

parity.py: OK. spotcheck.py: two hits. (1) line 73 of its count (body: "zou de vergelijking niet op te lossen zijn"): a false alarm, "de vergelijking" is the subject and needs no pronoun. (2) the label "Energie in orde k" has maths as plain text; it copies the English label "Energy at order k" (note below), so it is not a finding on the Dutch.

Terms asked about:
- "storingstheorie", "de storing (perturbation)", "de ongestoorde toestand (unperturbed state)": accepted; main list and the Dutch 8.05 spin-orbit page.
- "niet-ontaard / ontaard", "de niet-ontaarde storingstheorie", "de ontaarde storingstheorie": accepted, main list (decision 15).
- "in eerste orde", "de eersteordecorrectie", "de tweedeordecorrectie", next to "de correcties in eerste en tweede orde" and "de energie in tweede orde": accepted. Both forms are good Dutch and the 8.05 page uses "in eerste orde"; mixing the compound with the "in … orde" form on one page reads naturally.
- "de energienoemers (energy denominators)": accepted.
- "sport voor sport" for "one rung at a time": accepted. It keeps the English image (the English also mixes "tower" and "rung").
- "een parameter $\lambda$ zonder eenheid" for "a unit-free parameter": accepted, it is literal and the 8.05 spherical-well page already writes "zonder eenheid"; "dimensieloos" (8.05 Problem Set 11, 8.044) would be equally right. Not a finding.
- "machtreeksen (power series)": accepted; "machtreeks" without s is the Dutch spelling and matches the 8.05 problem sets.
- "de storingsansatz (perturbative ansatz)", "het afsplitsen van het kwadraat (complete the square)", "Bepaal", "de plaats (position)", "het linkerlid", "de identiteit (identity)" for $\sum_k|k^{(0)}\rangle\langle k^{(0)}|$ (it is the identity operator): as in TERMEN and the 8.05 pages.
- Transcript citations "(transcript L1.1, pagina's 1–6; aantekeningen hoofdstuk 1, inleiding en paragraaf 1.1)": accepted. They follow the 8.05 form "(transcript, pagina's …; aantekeningen …)" with the 8.06 segment id added, and the English order is kept. One double reference uses a comma where a semicolon belongs (finding 3).

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 52 | minor | "Neem aan dat $H^{(0)}$ is opgelost: het heeft een orthonormale (orthonormal) basis …" | $H^{(0)}$ is a hamiltoniaan (de-word, hij/zijn); "het heeft" points to nothing. | "Neem aan dat $H^{(0)}$ is opgelost: hij heeft een orthonormale (orthonormal) basis …" |
| 2 | 62 | minor | "Vul de reeksen in in de vergelijking van Schrödinger …" | "in in" stumbles. | "Substitueer de reeksen in de vergelijking van Schrödinger (Schrödinger equation) …" |
| 3 | 76 | minor | "(transcript L1.2, pagina 4, transcript L1.3, pagina 1)" | Two references separated by a comma read as one; elsewhere the page separates references with a semicolon. | "(transcript L1.2, pagina 4; transcript L1.3, pagina 1)" |
| 4 | 123 | minor | "Deel het een door het ander:" | Colloquial; the standard form is "het ene … het andere". | "Deel het ene door het andere:" |

Note for the English page (plain-text maths): the Formula label "Energy at order k" has its k outside `$…$`; the Dutch copies it as "Energie in orde k".

Overall: an accurate, natural translation with no meaning, physics, maths or number errors and no reversed clauses; brackets sit at the first use from the top (summary first) and none is in a quiz choice or stacked. The four findings are small: one pronoun gender, one "in in", one citation separator and one idiom.

## Resolution (2026-12-04, by the translator)

- Finding 1: "het heeft een orthonormale basis" is now "hij heeft een orthonormale (orthonormal) basis" ($H^{(0)}$ is a hamiltoniaan).
- Finding 2: "Vul de reeksen in in de vergelijking van Schrödinger" is now "Substitueer de reeksen in de vergelijking van Schrödinger (Schrödinger equation)".
- Finding 3: the double reference now has a semicolon: "(transcript L1.2, pagina 4; transcript L1.3, pagina 1)".
- Finding 4: "Deel het een door het ander:" is now "Deel het ene door het andere:".
- Also changed (not a finding): "**ontaarde storingstheorie** (degenerate perturbation theory) nodig (de volgende twee colleges)" had a term bracket stacked before a second bracket. It now reads "… nodig, het onderwerp van de volgende twee colleges, en …".
- The note on the English label "Energy at order k" (plain-text k) is left for the English page; the Dutch label still copies it.
- parity.py: OK. spotcheck.py: the same two hits as in the review, both explained there (a false alarm on "zijn", and the label that copies the English). status stays draft.
