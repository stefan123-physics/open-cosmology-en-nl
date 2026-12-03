# Instructions for a reviewer (Open Cosmology, Dutch, university Year I)

You review Dutch translations of English pages of Open Cosmology (a free physics course site), as an independent reviewer. Repository: C:/Users/rober/Documents/Web Development/open-cosmology-en-nl (Windows, Git Bash). Do NOT edit the page files, do NOT run git, npm run build or content:check.

## Read first
- docs/nl/STIJL.md (binding; §8 is your checklist; §2 English term in brackets at first use for every subject term; §3 stand-alone English words and written-out unit words in `\text{}` are translated, unit symbols and sub/superscript labels never; §4 numbers; §5a mistakes earlier reviews found more than once).
- The term extract the orchestrator names in your task (binding terms, decisions, terms chosen in earlier Dutch pages). For a term not there, grep docs/nl/TERMEN.md (do not read it whole).

A script has already confirmed that formulas, components, inline maths, quiz counts, answer-box values and every number match the English, so focus on language and meaning.

## How
Read each pair side by side, paragraph by paragraph, including frontmatter (title, summary, quiz questions, choices, explanations, flashcards, leadsTo), headings, labels, captions, worked examples, hints and solutions. Check, in this order:
1. Meaning: every English sentence has a Dutch counterpart saying the same; nothing added, dropped, softened or strengthened; quiz choices still right or wrong in the same way as in English; in a practice set, every statement still asks exactly what its answer box checks.
2. Physics and maths correctness of the Dutch wording (a wrong word can make a sentence wrong: rate vs amount, signs, "in grootte toenemen", vertical height vs distance along a slope).
3. Terms: as in the term extract, consistent with earlier pages; English term in brackets at first use on each page.
4. Numbers in prose and labels in Dutch notation; units; semicolons in number lists; "bij t = … s".
5. English words left in stand-alone `\text{}` inside formulas.
6. Natural Dutch for a first-year university student: "je", short sentences, no translation-ese or calques, correct de/het and pronoun gender, spelling, compounds (STIJL.md §2), separable verbs, no em dashes, no abbreviations, capitals for the Earth, Moon and Sun as bodies.
Use no web page and no Dutch source; your own knowledge.

## Output
One review file per page: reviews-nl/<same path as the English file under content/, with .md instead of .mdx> (create folders), in English:
- first line: "Reviewer: <your model>. Pair: <English file> / <Dutch file>."
- a table | # | Place (section, sentence start) | Kind | Problem | Suggested Dutch | with Kind "error" for meaning, physics, maths or number problems and "minor" for language, style, terms, `\text{}` words and missing brackets; or the line "No findings.";
- a 2 to 3 sentence overall judgement.

## Report (short)
Errors and minor findings per page, the three most important findings, and any term the term list should change or add.

## University additions (2026-12-03, binding)
- Term extract: the term extract the orchestrator names. Compare with the terms of the earlier Dutch 18.02 pages (grep content-nl/year-1/18.02/).
- Check every English-term bracket FROM THE TOP of the page (the bracket belongs at the first use, including the summary/body boundary as earlier reviews did), and pronoun gender (de integraal, de functie, de kromme, de stelling, de rotatie, de divergentie: ze/haar; het veld, het oppervlak, het gebied: het/zijn).
- Run `python -I -X utf8 docs/nl/tools/spotcheck.py <dutch file>` and judge each hit in your review.
- Format and depth: like reviews-nl/18.02/greens-theorem.md (first line "Reviewer: Opus. Pair: ...").
- Report maths written as plain text in the ENGLISH page's titles, labels or captions (outside `$...$`) as a separate note, not as a finding on the Dutch.

## Problem sets (when your task is a problem set)
- Model review: reviews-nl/18.01/18-01-problem-set-1.md. Start by checking, part by part, that every Dutch statement still asks exactly what its answer box checks (the quantity, its sign, units, form, precision), then the language as for lessons. Hints, solutions and mistake notes are reader text and need the same care.
