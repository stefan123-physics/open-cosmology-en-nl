Reviewer: Opus. Pair: content/year-2/18.03/resonance-and-beats.mdx / content-nl/year-2/18.03/resonance-and-beats.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the twelve Formula labels, the recap with the bracketed board note, the swing and Tacoma paragraph with this page's own note, the undamped response and the transcript note, exact resonance, the L'Hôpital limit, the beats identity and product, the Plot labels and caption ("1,05" in prose, maths untouched), the damping notation paragraph, practical resonance with the page's own derivation, the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way ("geen" for "none"). Terms follow the term extract and 8.02: "de eigenfrequentie (natural frequency)", "de aandrijffrequentie (driving frequency)" (driven-rlc-circuits), "de zwevingen (beats)", "de omhullende (envelope)", "de pseudofrequentie", "de praktische resonantie" (TERMEN), "de homogene oplossing (complementary solution)" (decision), "de karakteristieke veelterm", "de regel van l'Hôpital", "de respons", "de invoer".

Points the orchestrator asked about:
- "de ongedempte eigenfrequentie (natural undamped frequency)" and "gedempte eigenfrequentie (natural damped frequency)": both are the usual Dutch physics terms and say exactly what the English says; accepted.
- "het aero-elastisch fladderen (aeroelastic flutter)": correct spelling (hyphen at the vowel clash), understandable; Dutch engineers often say "flutter" itself, but with the English bracket the Dutch word is fine. Accepted.
- "de periode" for the envelope's period: right here. STIJL §5a's "trillingstijd" is for a physical oscillation; the envelope is a slowly varying factor of a function in a maths course, and TERMEN has "period: de periode". Accepted (its bracket "(period)" is nearly the same word and could go, but is harmless).
- "in feite" for "to all intents and purposes": "in feite" means "in fact, actually" and loses the hedge (near resonance counts as resonance for practical purposes, before the next section treats exact resonance). Finding 2. Avoid "praktisch", which the page reserves for "praktische resonantie".

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een ongedempte oscillator aandrijven, "alleen de amplitude verandert, en wel sterk" | minor | "dramatically so" softened to "sterk". | "alleen de amplitude verandert, en wel drastisch als $\omega_1$ dicht bij $\omega_0$ ligt" |
| 2 | Same section, "Dat is in feite resonantie" | minor | "in feite" (actually) drops the hedge of "to all intents and purposes". | "Dat is in wezen resonantie (pagina 5)." or "Dat is zo goed als resonantie (pagina 5)." |
| 3 | Exacte resonantie, "Als $\omega_1 = \omega_0$, faalt de formule" | minor | "faalt" is a calque of "fails". | "Als $\omega_1 = \omega_0$, werkt de formule niet:" |
| 4 | Van bijna-resonantie naar resonantie, "Maar ze is niet de enige particuliere oplossing" | minor | First prose use of the term on this page without its English bracket (STIJL §2); the term carries this section. | "Maar ze is niet de enige particuliere oplossing (particular solution)." |
| 5 | Same section, "een raam op de eerste verdieping" | minor | In American usage (Mattuck, MIT) a "first-floor window" is on the ground floor; Dutch "eerste verdieping" is one floor up. The image works either way, but the literal level differs. | "een raam op de begane grond" |
| 6 | Zwevingen, "een sinus met een heel lage frequentie (frequency)" | minor | The bracket comes late ("frequentie" is used earlier on the page) and is not needed: Dutch and English are nearly the same word (decision: no bracket for the same word). | "een sinus met een heel lage frequentie" |
| 7 | Demping en praktische resonantie, "De veer $mx'' + cx' + kx = f(t)$ wordt na delen door $m$ gelijk aan" | minor | A spring does not become an equation; the English is loose too, but "wordt gelijk aan" makes it read as an equality. | "De veervergelijking $mx'' + cx' + kx = f(t)$ wordt na delen door $m$: $y'' + 2py' + \omega_0^2y = f(t)$, en pas dan ..." |

Overall: a faithful, readable translation with no meaning, physics, maths or number errors, and terms consistent with TERMEN, 8.02 and the earlier 18.03 pages. All findings are small: one lost hedge ("in feite"), a softened "dramatically", a calque, a missing bracket and two wording points.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "en wel drastisch als $\omega_1$ dicht bij $\omega_0$ ligt". |
| 2 | Applied with the orchestrator's decision: "Dat is in wezen resonantie (pagina 5)." |
| 3 | Applied: "Als $\omega_1 = \omega_0$, werkt de formule niet:". |
| 4 | Applied: "Maar ze is niet de enige particuliere oplossing (particular solution)." |
| 5 | Applied: "een raam op de begane grond". |
| 6 | Applied: bracket "(frequency)" removed. |
| 7 | Applied: "De veervergelijking $mx'' + cx' + kx = f(t)$ wordt na delen door $m$: $y'' + 2py' + \omega_0^2y = f(t)$, en pas dan ...". |

The orchestrator's label "Respons op $\cos\omega_1t$" and translatedFrom "7317bf50f6c3" are kept.

parity.py: OK. spotcheck.py: no hits. status: draft.
