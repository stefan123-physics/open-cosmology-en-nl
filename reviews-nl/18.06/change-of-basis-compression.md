Reviewer: Opus. Pair: content/year-2/18.06/change-of-basis-compression.mdx / content-nl/year-2/18.06/change-of-basis-compression.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the ten Formula labels and their free-standing `\text{}` words ("eerst basistransformatie, verliesvrij; daarna afkappen, met verlies", "en hetzelfde paar ... verschoven naar de posities": translated), the image as a vector, the better basis, JPEG with its two steps, the FBI and video stories, the Haar wavelets, what makes a basis good, the same transformation in two bases, the recap with Strang's index slip, the eigenvector basis, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. "a billion-dollar decision" is correctly "een beslissing van een miljard dollar". Terms follow the term extract and the earlier 18.06 pages: "de basistransformatie (change of basis)" (main list), "verliesvrij (lossless)" and "met verlies (lossy)" (main list), "het afkappen (thresholding)" (main list), "de wavelet" (main list), "gelijkvormig (similar)" (decision 19), "de matrix van de basistransformatie" for the change-of-basis matrix, "de Fourierbasis / Fouriermatrix" with brackets, "het inproduct (dot product)", "orthogonaal / orthonormaal" with brackets, "de fout" for the error vector (18.06 additions), "OpenCourseWare" in full (decision 23), "college 32 is een herhaling voor de toets" ("quiz" = "de toets", orchestrator note). Pronouns are right ("de lineaire transformatie ... haar matrix", "de standaardbasis ... Ze negeert", "het schaakbord ... dat", "de projectie ... haar matrix", "JPEG ... Het knipt"). Numbers in prose and maths match; no em dashes.

The translator's questions and new terms:
- Brackets for terms named in passing, "(compression; transcript, pagina 1)" and "(coordinates; pagina 1)": accepted. Term-and-page brackets are allowed, and both terms are subject terms first used there.
- "de snel wisselende schaakbordvector" for "the fast checkerboard vector": accepted and good; "fast" means the highest frequency, which "snel wisselend" says exactly, while "de snelle schaakbordvector" would be meaningless in Dutch.
- No bracket on "de discrete cosinustransformatie": accepted. The sentence is a bracketed aside, and the orchestrator note forbids a bracket inside one; the same holds for "de DC-vector", also inside brackets.
- `\text{kept } i` left in English: accepted. It is a label in a subscript, which STIJL.md §3 says is never translated, and parity.py would flag a change.
- New terms: "de beeldcompressie", "het grijswaardenbeeld (gray-scale image)", "de pixelbasis", "de schaakbordvector", "de Haarwavelets" (one word with the name's capital, decision 1), "de waveletmatrix", "de wavelettransformatie", "de discrete cosinustransformatie", "de DC-vector" (hyphen before an abbreviation, decision 1), "het beeld (frame)", "piekjes" for "blips", "waardeloos" for "lousy" (in quotation marks, as in English), "herhaling voor de toets". All correct and natural.

spotcheck.py: no hits. parity.py: "inline maths differs: only English ['\mathbf{R}^8', 'A']", caused by the English label change (finding 1); nothing else.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wavelets, Formula label "Haarwaveletbasis van R⁸"; Dezelfde transformatie, Formula label "Kolommen van A" | minor | The English labels now carry their maths in dollars ("Haar wavelet basis of $\mathbf{R}^8$", "Columns of $A$"); the Dutch still has plain text, which parity.py reports. | `label="Haarwaveletbasis van $\mathbf{R}^8$"` and `label="Kolommen van $A$"` |
| 2 | Summary (frontmatter), "dus W⁻¹ is Wᵀ na normeren" preceded by "de kolommen van de wavelets zijn orthogonaal" | minor | "wavelet columns" are the columns of W, which are the wavelets; "de kolommen van de wavelets" suggests the wavelets have columns. | "(FFT; de waveletkolommen zijn orthogonaal, dus W⁻¹ is Wᵀ na normeren)" |
| 3 | Wavelets, "De concurrentie voor Fourier zijn de **wavelets**" | minor | Calque of "The competition for Fourier is"; Dutch does not say "concurrentie voor". | "Fourier krijgt concurrentie van de **wavelets**" |
| 4 | Wat een basis goed maakt, "De snelste keuze, helemaal niets veranderen, faalt hierop" | minor | "faalt hierop" is a calque of "fails this". | "De snelste keuze, helemaal niets veranderen, voldoet hier niet aan" |
| 5 | Dezelfde transformatie, "Het antwoord, waar dit gecomprimeerde deel van het college naartoe springt, zoals Strang toegeeft, is dat ze **gelijkvormig** zijn" | minor | Two inserted clauses make the sentence hard to follow, and "ze" right after "heeft ze matrix $B$" (the transformation) can be read as the transformation instead of the two matrices. | "Strang geeft toe dat dit gecomprimeerde deel van het college meteen naar het antwoord springt: de twee matrices zijn **gelijkvormig** (similar; pagina 17)" |
| 6 | Worked example, Problem "houd daarna alleen de twee grootste coëfficiënten" and Step "(a) Compressie": "Houd $c_1 = 4$ en $c_2 = 2$" | minor | "houden" without "over" or "aan" reads as incomplete for "keep". | "behoud daarna alleen de twee grootste coëfficiënten"; "Behoud $c_1 = 4$ en $c_2 = 2$" |

Overall: a faithful and readable translation with no meaning, maths or number errors; the compression vocabulary is well chosen and the terms match the term extract and the earlier 18.06 pages. The findings are small: the two labels to mirror from the English, one unclear phrase in the summary, two calques, one tangled sentence with an ambiguous "ze", and "houd" for "keep".

## Resolution (2026-12-04, by the translator)

1. Applied, mirroring the English: `label="Haarwaveletbasis van $\mathbf{R}^8$"` and `label="Kolommen van $A$"`.
2. Applied: "(FFT; de waveletkolommen zijn orthogonaal, dus W⁻¹ is Wᵀ na normeren)".
3. Applied: "Fourier krijgt concurrentie van de **wavelets**".
4. Applied: "De snelste keuze, helemaal niets veranderen, voldoet hier niet aan".
5. Applied: "Strang geeft toe dat dit gecomprimeerde deel van het college meteen naar het antwoord springt: de twee matrices zijn **gelijkvormig** (similar; pagina 17)".
6. Applied: "behoud daarna alleen de twee grootste coëfficiënten" and "Behoud $c_1 = 4$ en $c_2 = 2$".

translatedFrom refreshed to "9283ff452419". parity.py: OK. spotcheck.py: no hits. status: draft.
