Reviewer: Claude Opus 5.5. Pair: content/year-5/8.902/big-bang-nucleosynthesis.mdx / content-nl/year-5/8.902/big-bang-nucleosynthesis.mdx.

I checked the page paragraph by paragraph against the English: frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the bracketed notes (the "gluon-gluon plasma" slip, the missing square in eq. (478), the misprinted subscript in eq. (479), the 1.25 for 1.2 in eq. (489), the step from $T$ to $t$), both Plots (labels, point labels and captions), the worked example, the "What BBN measures" list, the callout and the summary. Maths, numbers and attributes match; quiz choices keep the English order with Dutch decimal commas ("0,17", "0,24", "0,33", "0,5") and the right one stays right. "billion" is "miljard" (one billion photons per baryon). "pas" renders "only … once/until" correctly ("blijft deuterium pas bestaan zodra", "pas bij 300 s"); "alleen" means "only" ("laat alleen de richting van het effect zien"). "drie keer zoveel" for "three times more" is right. Who-does-what is right in the relative clauses ("dat ontstaat in de sterke reactie", "om elk deuteron dat ontstaat, uiteen te slaan", "waarvan de overgebleven abundantie sterk daalt met $\Omega_b$"). No em dashes. Parity: `big-bang-nucleosynthesis: OK`.

Spotcheck, three hits, all false positives: line 114 ("ongeveer 7,6 × 10⁸ K" in the caption is plain text, exactly as the English caption writes "about 7.6 × 10⁸ K"; see the note at the end), line 144 ("890 s" in the caption) and line 154 (step title "(b) Na 200 s"): a number with a unit symbol, not maths.

The translator's choices (all accepted):
- **de deuteriumflessenhals (deuterium bottleneck)**: main-list term; then "de flessenhals". Accepted.
- **de sterke reactie (strong reaction)**, **de referentiewaarde (fiducial value)**, **Lymanlimietsystemen en gedempte systemen** (inside the bracketed aside, so rightly without English brackets), **de baryon-fotonverhouding**, **de heliummassafractie**, **de oerknalnucleosynthese (Big Bang nucleosynthesis, BBN)** (as on the 8.286 pages): accepted.
- **"β-verval (beta decay)"**: accepted; the English writes $\beta$-decay, so the symbol stays, and the aside with the reaction became its own sentence ("Ze ondergaan $\beta$-verval (beta decay): …"), as did the half-life aside ("De aantekeningen noemen het een halveringstijd (half-life), maar …"). Nothing lost.
- "de zwakke wisselwerking (weak interactions)" for the plural "weak interactions" (the reactions of eq. (477)): accepted; the singular reads naturally in Dutch and the summary keeps "zwakke reacties (weak reactions)" where the English says "reactions".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wanneer ontstaat deuterium?, "Met $m_p \approx m_n \approx m_D/2$ worden de constanten samen" | minor | "worden … samen" is incomplete Dutch for "combine into"; the sentence has no predicate before the formula. | "Met $m_p \approx m_n \approx m_D/2$ vallen de constanten samen tot" |
| 2 | Wat BBN meet, "gaswolken voor verre quasars absorberen bij de licht verschoven lijnen van waterstof en deuterium" | minor | "licht verschoven" is ambiguous on a page about light: it can be read as "light-shifted". | "gaswolken voor verre quasars absorberen bij de iets verschoven lijnen van waterstof en deuterium" |
| 3 | Wanneer ontstaat deuterium?, "Met $n_n = n_p/5$ is de baryondichtheid $n_b = …$" | minor | Subject term without its English bracket at its first body use (the quiz comes last). | "Met $n_n = n_p/5$ is de baryondichtheid (baryon density) $n_b = n_p + n_n = \tfrac65 n_p$, …" |
| 4 | Callout "Latere metingen", "De meting van deuterium met absorbeerders voor quasars … (ongeveer 5% van de kritieke dichtheid in baryonen)" | minor | Two subject terms without their bracket at their first possible place: "absorbeerders" (its earlier use is inside the bracketed aside, where no bracket may stand) and "kritieke dichtheid" (bracketed 25 times on other pages). "kritieke dichtheid" stands inside a bracketed aside, where no term bracket may go, so the fix turns the aside into its own sentence. | "De meting van deuterium met absorbeerders (absorbers) voor quasars en de meting van $\Omega_b$ met de CMB komen nauw overeen: in baryonen zit ongeveer 5% van de kritieke dichtheid (critical density). Dat is een van de sterkste toetsen van de hete oerknal." |
| 5 | Neutronen en protonen in evenwicht, "In vergelijking (479) van de aantekeningen staat een verkeerd gedrukt subscript" | minor | "verkeerd gedrukt" is a word-for-word "misprinted"; Dutch says "drukfout". | "In vergelijking (479) van de aantekeningen staat een drukfout in het subscript bij de neutronmassa in de exponent." |
| 6 | Een eerste schatting, "Het verschil zijn de neutronen die tijdens de flessenhals vervielen." | minor | "Het verschil zijn de neutronen" is a calque of "The difference is the neutrons"; Dutch explains a difference with "komt door" or "zit in". | "Het verschil komt door de neutronen die tijdens de flessenhals vervielen." |

Note on the English page (not a finding on the Dutch): the Plot 1 caption writes "about 7.6 × 10⁸ K" as plain text outside `$…$`; the Dutch copies it as "7,6 × 10⁸ K".

Overall: an accurate and natural translation with no meaning, physics or number errors; the notes on the lecture-notes slips and the half-life/mean-lifetime point are rendered exactly. The findings are one incomplete phrase, one ambiguity, two calques and three missing English-term brackets.

## Resolution (2026-12-04, by the translator)

- #1 applied: "Met $m_p \approx m_n \approx m_D/2$ vallen de constanten samen tot".
- #2 applied: "bij de iets verschoven lijnen".
- #3 applied: "de baryondichtheid (baryon density) $n_b = …$".
- #4 applied as suggested: "absorbeerders (absorbers)", the aside turned into a sentence with "kritieke dichtheid (critical density)", then "Dat is een van de sterkste toetsen van de hete oerknal."
- #5 applied: "staat een drukfout in het subscript bij de neutronmassa in de exponent."
- #6 applied: "Het verschil komt door de neutronen die …".

parity.py: OK. status: draft.
