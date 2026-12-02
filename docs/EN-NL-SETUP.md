# Setting up the English + Dutch project (2026-11-30)

This repository, `stefan123-physics/open-cosmology-en-nl`, is where the Dutch version is built (plan: [DUTCH-PLAN.md](DUTCH-PLAN.md)). It started as a clone of `stefan123-physics/open-cosmology` at commit 38c3c47, with its full history.

**Owner decision 2026-11-30: this is the only working repository.** The old `stefan123-physics/open-cosmology` is frozen: no more commits or pushes there, by either account. The owner may archive it on GitHub, but only after the switch: until then the live site's "Report a mistake on this page" link opens issues there, and an archived repository takes no new issues. English fixes are made here too. The live site (opencosmology.eu) keeps serving the old Vercel project's last deployment until the switch (see "The switch" below).

## Remotes

| Remote | Repository | Use |
|---|---|---|
| `origin` | `stefan123-physics/open-cosmology-en-nl` | all work, English and Dutch: pull and push here |
| `upstream` | `stefan123-physics/open-cosmology` (frozen) | read only, for the one-time check below. Its push address is set to `DISABLED`, so nothing can be pushed there by mistake |

## Account B (the Linux PC): done 2026-11-30

Folder `~/Documenten/Web Development/open-cosmology-en-nl`, remotes as above, `npm ci` run.

## Account A (the Windows PC): done 2026-11-30

- Folder `Web Development\open-cosmology-en-nl`.
- Remote `upstream` = `stefan123-physics/open-cosmology`, push address set to `DISABLED`.
- `npm install` run (`package-lock.json` unchanged, so the same as `npm ci`).
- `.venv` created from `requirements-dev.txt`; `npm run calc:test` passes (25,197 tests).

For a later new computer, the steps were:

```bash
git clone https://github.com/stefan123-physics/open-cosmology-en-nl.git
cd open-cosmology-en-nl
git remote add upstream https://github.com/stefan123-physics/open-cosmology.git
git remote set-url --push upstream DISABLED
npm ci
```

Then `python -m venv .venv` and `.venv/Scripts/pip install -r requirements-dev.txt` on Windows or `.venv/bin/pip install -r requirements-dev.txt` on Linux and macOS. Never copy an old project folder: that carries `node_modules`, `.next`, `.venv`, local settings and the old remote.

## Branches

As in DUTCH-PLAN.md §7.6: Account A works on `nl/a`, Account B on `nl/b`, and only Account A merges into `main`.

## One-time check of the old repository (no longer a routine)

Since the old repository is frozen, nothing has to be brought in from it regularly. Checked once by Account B on 2026-11-30 (`git fetch upstream`, then every `upstream/*` branch compared with `main`):

- `upstream/main` has nothing that `main` here lacks.
- `upstream/run/b-806-8962` holds copies of the two commits that went to `main` on 2026-11-30 (back-to-top button, Dutch plan) and **one file that is not here: `audits/reviews/fable-re-review-plan.md`** (commit dd07284, 2026-11-28, Account B's plan for a Fable re-review of a sample of the Opus-on-Opus pages, from 2026-12-03). Copied here on 2026-11-30 at the owner's request (`git checkout upstream/run/b-806-8962 -- <file>`), so nothing on the old repository is missing here any more.
- All other old branches (`ps-*`, `les-*`, `hs-block-*` …) only hold older versions of files that are on `main`.

If anyone ever needs something from the old repository after all: `git fetch upstream`, then `git checkout upstream/<branch> -- <file>` (or `git cherry-pick`) on a branch here, never a push there.

## Vercel

Create a new Vercel project from this repository in the Vercel dashboard (owner). Watch out:

- **Storage is counted per Vercel account (team), not per project.** The new project shares the same 10 GB as the old one. Set it up like the old project: Git auto-deployments off, preview deployments off, deploy by hand, keep at most the live deployment and one backup. The one exception is Account A's test of Dutch lessons built on first visit (DUTCH-PLAN.md §3.10), on one preview deployment that is deleted afterwards.
- Its address, https://open-cosmology-en-nl.vercel.app, **is the live site** (owner, 2026-12-02): check it there, not on opencosmology.eu.

## The switch (owner decision 2026-11-30; not current work)

**Owner, 2026-12-02:** the work is not on opencosmology.eu or the old repository. That domain still serves the old English-only deployment of `stefan123-physics/open-cosmology`; the plan below stays as a record in case the owner moves the domain later.

- **When:** early, as soon as Phase 1a (DUTCH-PLAN.md §4) is merged and the English site is unchanged, so English fixes are not held back for weeks.
- **How:** the owner removes opencosmology.eu (no hyphen) from the old Vercel project and adds it to the new one. Both projects are on the same Vercel account, so DNS does not change.
- **Changed at the switch, not before:** AGENTS.md (section "Git"), TASKS.md and the "Report a mistake on this page" link still name `stefan123-physics/open-cosmology`. They move to `open-cosmology-en-nl` in the same deploy as the domain, so mistake reports always go to the repository that serves the live site.
