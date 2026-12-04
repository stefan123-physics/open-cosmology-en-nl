Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/electrostatic-energy-self-energy.mdx / content-nl/year-4/8.07/electrostatic-energy-self-energy.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, three leadsTo lines), every heading, the twenty Formula labels (the new "$n$ ladingen, ..." labels match the English), both worked examples (problems and Step titles, "Uit $\rho V$" in dollars as in English), the Plot (axis words, curve and point labels, caption), the cosmology Callout and the summary. Quiz choices keep their order and stay right or wrong in the same way. `\text{all space}` under the integrals stays English (settled); `W_{\text{me}}`, `m_{\text{phys}}`, `\vec F_{\text{self}}` are subscript labels. Terms follow the term extract: "de zelfenergie (self-energy)", "de veldenergie (field energy)", "de oppervlakteterm (surface term)", "de klassieke elektronstraal (classical electron radius)", "de ladingsstraal (charge radius)", "de formule van Abraham en Lorentz (Abraham–Lorentz formula)" with "de Abraham-Lorentzkracht" as in the main list, "de stralingsreactie (radiation reaction)", "de wegloopoplossingen (runaway solutions)", "de demping (damping)", "de gravitatiewet van Newton", "gelijknamige ladingen", "de rustenergie (rest energy)", "de quantumelektrodynamica (quantum electrodynamics, QED)", "de Zon" with a capital. Numbers in prose use the decimal comma ("22,5 microjoule", "0,511 MeV"); numbers inside maths are untouched.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in Formula labels, captions or Step/WorkedExample/Callout titles.

spotcheck.py hits, judged:
- line 121 "Stel je de lading voor als een kleine bol met straal $r_0$. Zijn veldenergie telt mee in zijn massa": "zijn" refers to "de bol" (masculine): acceptable.
- line 125 "terwijl je $m_{\text{phys}}$ op zijn gemeten waarde vasthoudt": see finding 10.

The translator's open questions:
- (2) not on this page. (3) "gelijkmatig geladen bol" for the uniformly charged ball: accepted; but the gravitational ball is called "homogene bol" (finding 5).
- (4) Guth's quotes in Dutch inside quotation marks ("een willekeurig groot heelal bouwt, uitgaande van iets ongelooflijk kleins", "duidelijk een fout die samenhangt met de behandeling van de puntlading"): accepted; they are faithful and read naturally, as on the earlier Dutch pages.
- Terms chosen: "de zelfkracht (self-force)", "de kale massa" (bare mass), "de virtuele arbeid" (leadsTo) are good.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een stel puntladingen opbouwen: "(De arbeid die het kostte om $q_1$ zelf te maken, ... die komt later terug als de zelfenergie (self-energy).)" | minor | English-term bracket inside a bracketed aside (orchestrator rule), and two brackets end together ".))". | Drop the bracket here and put it at the next use: "dan bevat $W$ de **zelfenergie** (self-energy) van elke puntlading". |
| 2 | Een stel puntladingen opbouwen: "Om de energie van een opstelling te vinden, bouw je haar lading voor lading op, en tel je de arbeid die ik verricht" | minor | "je bouwt" and "die ik verricht" in one sentence: the reader and "I" are mixed. | "Om de energie van een opstelling te vinden, bouw haar lading voor lading op, en tel de arbeid die ik daarbij verricht" |
| 3 | De energie in het veld: "Ver van een eindige ladingsverdeling neemt $V$ af als $1/R$" | minor | First use of "ladingsverdeling" on the page without "(charge distribution)". | "Ver van een eindige ladingsverdeling (charge distribution) neemt $V$ af als $1/R$" |
| 4 | Sterren: "Als een ster krimpt, wordt zijn gravitatieveld binnen het volume dat hij vroeger vulde sterker" | minor | Pronoun gender: "de ster" is feminine. | "Als een ster krimpt, wordt haar gravitatieveld binnen het volume dat ze vroeger vulde sterker" |
| 5 | Sterren: "Voor een homogene bol is de energie ..."; "Een homogene bol met de massa en de straal van de Zon" | minor | The page and the term choice keep "homogeen" for a field and "gelijkmatig" for a distribution; the charged twin is "de gelijkmatig geladen bol". | "Voor een bol met gelijkmatige dichtheid is de energie ..."; "Zo'n bol met de massa en de straal van de Zon" |
| 6 | Stralingsreactie: "voor de kracht van de stralingsreactie (radiation reaction) (aantekeningen, pagina 9):" | minor | Two brackets stacked. | "Volgens de aantekeningen (pagina 9) geeft deze limiet, ..., de **formule van Abraham en Lorentz** (Abraham–Lorentz formula) voor de kracht van de stralingsreactie (radiation reaction):" |
| 7 | Stralingsreactie: "(... deze pagina noemt haar de zelfkracht (self-force), zodat voorlezen ...)" | minor | English-term bracket inside a bracketed aside. "self-force" is this page's own name, so the bracket can go. | "deze pagina noemt haar de zelfkracht, zodat voorlezen ..." |
| 8 | Stralingsreactie: "en noemt de afleiding uit een uitgebreid geladen voorwerp onbeslist" | minor | "onbeslist" means "undecided, a draw"; "inconclusive" is "niet sluitend". | "en noemt de afleiding uit een uitgebreid geladen voorwerp niet sluitend, omdat ze van het model afhangt" |
| 9 | Stralingsreactie: "dus de kracht doet alleen ertoe bij zeer snelle veranderingen" | minor | Word order: "er ... toe doen" splits. | "dus de kracht doet er alleen toe bij zeer snelle veranderingen van de versnelling" |
| 10 | De zelfenergie van een puntlading: "terwijl je $m_{\text{phys}}$ op zijn gemeten waarde vasthoudt"; Een veel kleinere bol: "Als $R \to 0$ gaat ze naar $-\infty$" | minor | The first "zijn" refers to "de massa" (feminine); the second "ze" has no clear antecedent (the English "it" is $m_0c^2$). | "terwijl je $m_{\text{phys}}$ op de gemeten waarde vasthoudt"; "Als $R \to 0$ gaat $m_0c^2$ naar $-\infty$" |
| 11 | Flashcard 3: "Klassiek kun je de gemeten massa vast houden" | minor | Spelling: one word. | "Klassiek kun je de gemeten massa vasthouden" |
| 12 | Samenvatting, last bullet: "vraagt een kale massa die naar min oneindig gaat" | minor | First use of the subject term "kale massa" without "(bare mass)". | "vraagt een kale massa (bare mass) die naar min oneindig gaat" |

Overall: an accurate translation; every sentence is there, the physics (signs of the gravitational energy, damping versus runaway, the field-energy shares) is right and the numbers match. The findings are about bracket placement (two inside asides, one stacked pair, two missing), pronoun gender, the "homogeen/gelijkmatig" choice and a few wordings.

## Resolution (2026-12-04, by the translator)

1. "(self-energy)" removed from the aside and placed at "de **zelfenergie** (self-energy) van elke puntlading".
2. Now "bouw haar lading voor lading op, en tel de arbeid die ik daarbij verricht".
3. "ladingsverdeling (charge distribution)" at its first body use.
4. "wordt haar gravitatieveld binnen het volume dat ze vroeger vulde sterker".
5. "Voor een bol met gelijkmatige dichtheid is de energie ..."; "Zo'n bol met de massa en de straal van de Zon ...".
6. Now "Volgens de aantekeningen (pagina 9) geeft deze limiet, ..."; the stacked "(aantekeningen, pagina 9)" after "(radiation reaction)" removed.
7. "(self-force)" dropped from the aside.
8. "onbeslist" is now "niet sluitend".
9. "doet er alleen toe bij zeer snelle veranderingen".
10. "op de gemeten waarde vasthoudt"; "Als $R \to 0$ gaat die waarde naar $-\infty$" (the antecedent $m_0c^2$ is in the sentence before; repeating it as inline maths would break parity).
11. Flashcard 3: "vasthouden".
12. Summary: "een kale massa (bare mass)".

parity.py: OK. spotcheck.py: only the hits judged false positive or correct above. plain-maths.mts: 0. Control characters: 0. translatedFrom matches nl:hash. status: draft.
