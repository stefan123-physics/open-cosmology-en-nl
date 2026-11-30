# Setting up the English + Dutch project (2026-11-30)

This repository, `stefan123-physics/open-cosmology-en-nl`, is where the Dutch version is built (plan: [DUTCH-PLAN.md](DUTCH-PLAN.md)). It started as a clone of `stefan123-physics/open-cosmology` at commit 38c3c47, with its full history. The live site (opencosmology.eu) still deploys from the old repository until the owner decides to switch.

## Remotes

| Remote | Repository | Use |
|---|---|---|
| `origin` | `stefan123-physics/open-cosmology-en-nl` | all Dutch work: pull and push here |
| `upstream` | `stefan123-physics/open-cosmology` | fetch only, to bring in English fixes. Its push address is set to `DISABLED`, so nothing from here can be pushed to the live site's repository by mistake |

## Account B (this Linux PC): done

Folder `~/Documenten/Web Development/open-cosmology-en-nl`, remotes as above, `npm ci` run.

## Account A (the other PC): to do once

In the folder where the projects live:

```bash
git clone https://github.com/stefan123-physics/open-cosmology-en-nl.git
cd open-cosmology-en-nl
git remote add upstream https://github.com/stefan123-physics/open-cosmology.git
git remote set-url --push upstream DISABLED
npm ci
```

Then the Python tests: `python -m venv .venv`, then `.venv/Scripts/pip install -r requirements-dev.txt` on Windows or `.venv/bin/pip install -r requirements-dev.txt` on Linux and macOS.

Do not copy the old folder: that would carry `node_modules`, `.next`, `.venv` and local settings (several GB) and the old remote.

## Branches

As in DUTCH-PLAN.md §7.6: Account A works on `nl/a`, Account B on `nl/b`, and only Account A merges into `main`.

## Bringing in English changes

When the old repository gets a fix that the Dutch project needs (Account A, before a merge):

```bash
git fetch upstream
git merge upstream/main
```

Fix conflicts, run the checks of TASKS.md rule 8, then push to `origin`.

## Vercel

Create a new Vercel project from this repository in the Vercel dashboard (owner). Watch out:

- **Storage is counted per Vercel account (team), not per project.** A new project on the same Hobby account shares the same 10 GB as the live site. Set it up like the old project: Git auto-deployments off, preview deployments off, deploy by hand, keep at most the live deployment and one backup.
- Do not add the opencosmology.eu domain to it; it gets its own `*.vercel.app` address until the owner decides to switch.
- Build Dutch lessons on first visit (DUTCH-PLAN.md §3.10), so each deployment stays about as small as now.

## Still pointing at the old repository

AGENTS.md (section "Git"), TASKS.md and the "Report a mistake on this page" link still name `stefan123-physics/open-cosmology`. Change them when this project becomes the live site, not before: mistake reports should keep going to the live site's repository.
