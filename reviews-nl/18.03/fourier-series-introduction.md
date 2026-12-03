Reviewer: Opus. Pair: content/year-2/18.03/fourier-series-introduction.mdx / content-nl/year-2/18.03/fourier-series-introduction.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels, the superposition argument, the orthogonality theorem and its proof via the differential equation, the coefficient formulas and the constant term, the square wave with the bracketed note on the lecture's "four over n", the Plot labels and caption, the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way.

Points the orchestrator asked about:
- "de Fouriercoëfficiënt(en)": correct under decision 1. The "van" form is only for laws, equations, constants, series, theorems and the like; a coefficient is not in that list, so it is one word with the capital kept, like "de Fouriertransformatie" and "de Fouriermatrix" in TERMEN. It does not clash with "de reeks van Fourier" (series are in the "van" list). No other Dutch page writes "fouriercoëfficiënt"; the only lower-case "fourierreeks" hits are not on 18.03 pages. Accepted. (The Woordenlijst may write such eponyms in small letters; decision 1 leaves that check to the owner.)
- "de blokgolf (square wave)": the standard Dutch term. Accepted. Its bracket is in the Plot caption, the first running text in the body that names it (the heading and two labels come before it); acceptable.
- "Bewijs via de differentiaalvergelijking" for "Proof via the ODE": right; the site writes "differentiaalvergelijking" in full (no abbreviations). Accepted.
- "de periode (period)" here is the period of a function, so "periode" is right; "de trillingstijd" (STIJL) is for physical oscillations. Accepted.
- "het superpositiebeginsel" matches 18.03 linear-operators-and-wronskian, 8.02 and the High School; 18.03 sinusoidal-input-response writes "het superpositieprincipe" (see report).

Spot-check script: one hit, line 91, the Plot caption "(4/π) Σ sin(nt)/n over oneven n": plain-text maths copied from the English caption (note on the English below), not a finding on the Dutch.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Samenvatting, last bullet, "Blokgolf: $\frac{4}{\pi}\sum_{n \text{ odd}}$" | minor | English word "odd" left in a stand-alone `\text{}` (STIJL §3); the worked example and the Formula label already write "oneven". | `\sum_{n \text{ oneven}}\frac{\sin nt}{n}` |
| 2 | Orthogonaliteit, "**elke twee verschillende functies uit de verzameling**" | minor | "elke twee" is a calque of "any two"; the summary already says it better. | "**elk tweetal verschillende functies uit de verzameling $\sin nt$ ($n \ge 1$) en $\cos mt$ ($m \ge 0$) is orthogonaal op $[-\pi, \pi]$.**" |
| 3 | Waarom reeksen van Fourier, "$\sin 2t$ heeft hem ook." | minor | "hem" for "de periode" reads oddly in written Dutch for an abstract noun. | "$\sin 2t$ heeft die ook." |
| 4 | Waarom reeksen van Fourier, "sommige termen uit de reeks van de invoer kunnen eruit worden gepikt" | minor | "uit ... eruit" doubles the preposition. | "sommige termen van de reeks van de invoer kunnen eruit worden gepikt" |

Note on the English page (not a finding on the Dutch): the Plot caption has maths as plain text, "(4/π) Σ sin(nt)/n over odd n"; it should be "$\frac{4}{\pi}\sum \sin(nt)/n$ over odd $n$" or similar, with the Dutch following.

Overall: a faithful, natural translation with no meaning, maths or number errors; terms follow decision 1, TERMEN and the earlier 18.03 pages. Only the English "odd" in the summary formula needs a real fix; the rest is style.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Not applied (orchestrator decision): the `\text{}` in `\sum_{n \text{ odd}}` stands after `_`, so it is a subscript label, which the brief says must equal the English. |
| 2 | Applied: "**elk tweetal verschillende functies uit de verzameling $\sin nt$ ($n \ge 1$) en $\cos mt$ ($m \ge 0$) is orthogonaal op $[-\pi, \pi]$.**" |
| 3 | Applied: "$\sin 2t$ heeft die ook." |
| 4 | Applied: "sommige termen van de reeks van de invoer kunnen eruit worden gepikt". |

"het superpositiebeginsel" and "de Fouriercoëfficiënt(en)" kept (orchestrator decision). The plain-text maths in the Plot caption is copied from the English, which the orchestrator fixes in both languages.

parity.py: OK. spotcheck.py: one hit, line 91 (the Plot caption's plain-text maths, copied from the English). status: draft.
