Reviewer: Opus. Pair: content/year-2/8.033/expanding-universe-history.mdx / content-nl/year-2/8.033/expanding-universe-history.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the three Formula labels and the translated `\text{}` words of the solutions formula ("straling", "materie", "vacuümenergie"), the opening, the two key facts, the balloon picture and all thirteen questions with their answers and slips, the 2006 values, the solutions, the brief history (slide 11), the callout, the worked example and the summary. Meaning and order match the English; the quiz choices keep their order and stay right or wrong in the same way; the slide slips (Hubble's 1930 paper, "14 billion light years old", the struck-through 200 million years) are reported as in English, the quoted slide slip being translated ("14 miljard lichtjaar oud"). Terms agree with TERMEN's 8.286 list and the Dutch 8.286 pages: "de meebewegende coördinaten", "de schaalfactor", "de Hubbleparameter", "de wet van Hubble", "de Hubbletijd", "de oerknal", "de hete oerknal", "de singulariteit", "de inflatie", "de inflatiemodellen", "de kosmische achtergrondstraling (cosmic microwave background)", "de laatste verstrooiing" (as 8.286), "de structuurvorming" (TERMEN), "de terugwijksnelheid", "de horizonafstand", "vlak heelal". Numbers in prose: "379 000 jaar", "13,7 miljard jaar", "0,05; 0,25; 0,7 en 0,3" (semicolons), "9,7846 Gyr"; "billion" is "miljard" throughout. No summary bracket, as on every earlier 8.033 lesson. No em dashes, no abbreviations.

spotcheck.py:
- "'alleen materie (matter)' is not at the first use" and "'vlak heelal (flat universe)' is not at the first use": accepted. The earlier uses are inside bracketed asides (question 7, "(In een vlak heelal met alleen materie ...)", and "**Oplossingen** (die van deze pagina zelf, voor een vlak heelal ...)"), where the 8.033 rule bars a term bracket; the brackets sit at the first use outside an aside.

Points the orchestrator asked about:
- "de fluctuatiegenerator (fluctuation generator)" and "de fluctuatieversterker (fluctuation amplifier)": accepted; they render the slide's labels clearly and the brackets show the original wording.
- The split "(Zoals deze pagina het leest: ...)" as its own bracketed sentence, to avoid a bracket right after "(fluctuation amplifier)": meaning and order kept; only the full stop is misplaced (finding 3).
- "horizon distance" without bracket: both uses ("de [horizonafstand]" in question 7 and in the callout) are inside bracketed asides, so no bracket is possible; accepted.
- "Hubble distance" without bracket: it appears only in the Step title "(c) De Hubbleafstand", and the step's prose says "die afstand"; accepted, as titles carry no term brackets.
- "Hubble's law" bracketed in the callout: the first body use is the Formula label, which takes no bracket, so the callout is the first prose use; accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter), "van waarin het heelal uitdijt tot sterrenstelsels die" | minor | "van waarin ..." lacks a noun; reads as a fragment. | "van de vraag waarin het heelal uitdijt tot sterrenstelsels die sneller dan het licht terugwijken" |
| 2 | Twee kernfeiten, "dus ze groeit met als tempo $\dot a/a$ maal zichzelf" | minor | "groeit met als tempo" is clumsy. | "dus ze groeit met een snelheid van $\dot a/a$ maal zichzelf" |
| 3 | Een korte geschiedenis, "(Zoals deze pagina het leest: ... de dichte plekken dichter)." | minor | A bracketed sentence standing on its own takes its full stop inside the bracket. | "(Zoals deze pagina het leest: inflatie laat het heelal vrijwel perfect glad achter, met minieme kiemfluctuaties, en de zwaartekracht maakt daarna de dichte plekken dichter.)" |
| 4 | Een korte geschiedenis, "van heet, dicht en glad op vroege tijden naar"; Friedmann, "omdat de uitdijing op late tijden versnelt" | minor | Calques of "at early/late times". | "van heet, dicht en glad in het begin naar koel, ijl en klonterig vandaag"; "omdat de uitdijing later versnelt" |
| 5 | Flashcard 3, "vandaag is na 13,7 miljard jaar." | minor | Ungrammatical ("vandaag is na ..."). | "vandaag, na 13,7 miljard jaar." or "vandaag is het 13,7 miljard jaar later." |

Overall: a faithful translation with no errors of meaning, physics or numbers; the thirteen questions, the slips and the history read naturally and keep the English attributions ("de korte antwoorden zijn van deze pagina zelf"). The findings are small points of idiom and punctuation. English page: no maths as plain text in titles, labels or captions (the quiz explanation's plain "v = Hr" and the summary's are frontmatter text).

## Resolution (2026-12-04, by the translator)

1. Applied: summary "van de vraag waarin het heelal uitdijt tot sterrenstelsels die sneller dan het licht terugwijken".
2. Applied: "dus ze groeit met een snelheid van $\dot a/a$ maal zichzelf".
3. Applied: full stop moved inside the bracket ("... de dichte plekken dichter.)").
4. Applied: "van heet, dicht en glad in het begin naar koel, ijl en klonterig vandaag"; "omdat de uitdijing later versnelt".
5. Applied: flashcard 3 "vandaag, na 13,7 miljard jaar."

parity.py: OK. spotcheck.py: 2 hits, "materie (matter)" and "vlak heelal (flat universe)", whose earlier uses are inside bracketed asides (accepted in the review). status: draft.
