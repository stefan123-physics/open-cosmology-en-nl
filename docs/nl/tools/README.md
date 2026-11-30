# Tools for the Dutch translation (Account B, 2026-11-30)

Used for the High School translation (docs/nl/PILOT-HS1.md). Not part of the site build.

- `TRANSLATOR.md`, `REVIEWER.md`: the instructions every translator and reviewer agent reads first. A task message names the pages and the term extract.
- `extract.py <block> <out.md>`: run from the repository root; writes a term extract for one High School block (TERMEN.md decisions, the terms that occur in that block's English pages, and Account B's additions). Append the orchestrator's choices for the block at the end of the extract; earlier blocks' choices were kept in the extracts themselves (outside the repository), and the stable ones are in STIJL.md §5a and TERMEN.md decisions 1 to 27.
- `parity.py <repo> <slug> ...`: python3 -I; the stand-in parity check until Account A's is in `content:check`: components and their fixed attributes, inline maths, headings, quiz counts, and every number in the prose and the translated frontmatter (thousands separators removed, decimal comma read as a point, "the 1700s" read as the 18th century). Words in a stand-alone `\text{}` are left out of the comparison.
- `NOTES-HS7-HS8.md`: the orchestrator notes for Blocks 7 and 8 (terms chosen, recurring review findings). Append it to the Block 8 extract when resuming.
