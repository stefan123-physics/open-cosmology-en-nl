# Vercel usage: Fast Origin Transfer (FOT)

Written 2026-12-03, after the Hobby plan's 10 GB of Fast Origin Transfer ran out (about 14.6 GB used). Deployments are paused until 2027-01-02. This page says what makes the site expensive to serve, what was changed on branch `claude/intelligent-vaughan-fcd7bd`, and what the owner should check and decide in Vercel.

## 1. Short answer

- **Pro does not include 100 GB of FOT.** The pricing page lists Pro FOT as "Starting at $0.06 per GB" with no included amount. Pro is $20 a month with **$20 of usage credit** for all metered resources, and is pay-as-you-go beyond that. Frankfurt (fra1) is $0.06/GB, the cheapest region; others go up to $0.43/GB. Fast Data Transfer (CDN to readers) includes 1 TB a month on Pro, then $0.15/GB.
- **Baseline from the Usage tab (screenshot, 2026-12-03):** 2.34 GB of FOT in the current period, all outgoing. About 0.1 GB a day on 30 November, 1 and 2 December; **2.1 GB on 3 December**, the day of the production deployments. So **a day with a production deployment costs about 2 GB, a quiet day about 0.1 GB**: almost all FOT comes from refilling the cache after a deployment.
- Estimate at $0.06/GB (Frankfurt), before this branch's changes:

  | Production deployments | FOT a month | FOT cost a month |
  |---|---:|---:|
  | One a day (merge once per run) | about 60 GB | about $3.60 |
  | Ten a day, if each costs as much as one | up to about 600 GB | up to about $36 |

  Ten deployments a day probably cost less than ten times one, because a page refetched within hours is the same few crawler and reader visits spread thinner. But each deployment does empty the cache, so the cost grows with the number of deployments. **One deployment a day keeps Pro at about $20 a month; ten a day could add $15 to $35.** This branch's changes make each refill 17 to 19 % smaller and remove most prefetch requests, which lowers both rows.
- New Pro teams get a default **spend amount of $200** that only sends notifications. Set it lower and turn on **"pause projects" at 100 %** if a hard cap is wanted (Settings → Billing → Spend Management).

Sources (read 2026-12-03): vercel.com/pricing, vercel.com/docs/manage-cdn-usage, vercel.com/docs/pricing/regional-pricing/fra1, vercel.com/docs/pricing/manage-and-optimize-usage, vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing. Prices change: check them again before deciding.

## 2. What FOT is

FOT is the traffic between Vercel's CDN and the "origin": Functions, and the ISR/Data Cache that holds the prerendered pages of a Next.js App Router site. It is counted in both directions, headers and body. A CDN cache **hit** costs no FOT (only Fast Data Transfer to the reader). A **miss** costs FOT for the whole response. Each deployment has its own cache, so after every production deployment each page is a miss again the first time it is asked for, in each CDN region.

So FOT ≈ (size of each page and its RSC payload) × (number of distinct pages fetched after each deployment, per region) × (deployments), plus every request that can never be a hit.

## 3. Measurements

### 3.1 Before (build of `nl/a` at 28577a2, 2026-12-03)

`.next/server/app`, every prerendered file. "gzip" is level 6 and "brotli" is quality 5, roughly what the CDN sends.

| Kind | Files | Raw | gzip | brotli |
|---|---:|---:|---:|---:|
| HTML pages | 947 | 1,442 MB | 117.6 MB | 69.9 MB |
| RSC payloads (`.rsc`, client navigation) | 947 | 736 MB | 65.5 MB | 45.3 MB |
| RSC segment files (`.segments/`, prefetch) | 2,841 | 1,464 MB | 130.7 MB | 90.6 MB |

Largest single files (raw): `/symbols/year-4.html` 12.6 MB, `/symbols/year-2.html` 9.6 MB, `/symbols/year-3.html` 9.1 MB, `/symbols/year-5.html` 8.4 MB, `/courses/8-962/8-962-problem-set-3.html` 7.3 MB, `/courses/8-05/8-05-problem-set-10.html` 7.2 MB (417 kB gzip). A typical lesson, `/courses/8-286/horizon-distance`, is 445 kB HTML (52 kB gzip) plus a 227 kB RSC payload.

Data files fetched by the pages (raw / gzip): `/flashcards.json` 16.5 MB / 915 kB, `/search-index.json` 3.4 MB / 884 kB, `/glossary-usage.json` 811 kB / 230 kB, `/symbols-usage.json` 316 kB / 81 kB, `/offline-manifest.json` 82 kB / 14 kB.

**One full fetch of every prerendered page and payload costs about 180 MB gzip (115 MB brotli), or 310 MB including the prefetch segments, in one region.** The 2.1 GB of 3 December is about 12 to 18 such fetches: crawlers and prefetching walking much of the site in a few CDN regions after that day's deployments is enough to explain it.

### 3.2 What makes the pages large

Payload broken down by content (Python parser of the RSC rows, in the scratch notes):

| Part of the RSC payload | Problem Set 10 (8.05), 3.4 MB | horizon-distance, 194 kB |
|---|---:|---:|
| Inline maths ($…$ in MDX) as React element trees | **48.6 %** | 21.1 % |
| Display maths (`<Formula>`, already HTML strings) | 27.5 % | 25.3 % |
| Other page elements and text | 18 % | 41 % |
| "Symbols on this page" (`symbols` prop with KaTeX HTML) | 4.9 % | 6.2 % |
| "Words on this page" (`terms` prop) | 0.5 % | 3.7 % |

- **KaTeX inline maths was the largest single cause.** rehype-katex turned each formula into hundreds of small hast elements. React then wrote every one of them into the RSC payload as JSON (`["$","span",null,{"className":"vlist-r","children":…}]`), which is about 1.6 times longer than the same HTML. Every page has this maths twice: once as HTML and once in the flight data inside the HTML. The `.rsc` file and its segment copy repeat it again.
- **HTML and RSC duplicate each other** by design in the App Router: the HTML contains the full RSC payload in `self.__next_f.push` scripts (4.65 MB of the 7.2 MB problem-set HTML). This cannot be switched off without leaving the App Router.
- **The symbols pages** (`/symbols/year-N`) are large because they list every symbol with its rendered KaTeX and meanings. The usage lists were already moved to `/symbols-usage.json`. They are big, but readers seldom fetch them. Crawlers do (see 5.3).
- The glossary marks and the per-page symbol and word lists are small (under 10 %).

## 4. What multiplies FOT

1. **Link prefetching.** No `<Link>` set `prefetch`, so Next prefetched the full RSC payload of every internal link that scrolled into view. The homepage has 134 internal links, and course pages list every lesson. Every page view started tens of background downloads, and each was a cache miss once per region after every deployment. Readers never used most of them.
2. **The version check.** `components/offline/UpdateNotice.tsx` fetched `/offline-manifest.json?check=<timestamp>` 3 s after every page load, on every return to the tab and every 30 minutes. A new query string each time means the CDN can never answer from its cache, so every check was a miss that cost FOT (82 kB raw).
3. **No `robots.txt`.** Crawlers, including AI crawlers, may fetch everything: the 16.5 MB flashcards file, the search index, 130 MB of PhET simulations, and the English copies of the symbol and glossary pages under `/nl`. Those copies are built on their first visit after every deployment (`dynamicParams = true`) and are up to 12.6 MB each.
4. **Deployments.** Every production deployment starts with an empty cache, so the cost of 3.1 is paid again after each one. Ten deployments a day means ten times the cache fills of one deployment a day.
5. **Offline copies.** After a new version, readers' saved courses are re-downloaded in the background. This was already limited to once a day, never on mobile data, one page at a time. It is small next to the rest, but grows with the number of deployments if readers save whole courses.

## 5. Changes made (branch `claude/intelligent-vaughan-fcd7bd`, not pushed)

| Change | Files | Effect |
|---|---|---|
| Inline maths drawn as **one HTML string per formula** instead of an element tree, the way `<Formula>` already worked. The HTML on the page is KaTeX's own output. Dutch pages still get their original TeX back in the annotation, and `translate="no"` is still set. | `lib/rehype-maths.tsx` (new; replaces rehype-katex and `rehypeRestoreTex`), `lib/mdx.tsx`, `lib/tex.ts` (`katexHtml` exported), `lib/remark-dutch-numbers.ts`, `lib/rehype-no-translate.ts` | See 5.1 |
| **Prefetch on intent only**: a link prefetches once the pointer is over it, it is touched, or it gets keyboard focus. Not when it scrolls into view. This is Next's documented "hover-triggered prefetch". Navigation stays client-side. | `components/ui/Link.tsx` (new); every `import Link from "next/link"` in `app/` and `components/` now imports it | Removes most prefetch requests (often tens per page view) |
| **Version check** reads a 40-byte `/version.json` without a query string, so the CDN answers from cache. `/offline-manifest.json` is loaded only when saved copies need refreshing, and once per tab and version for the clean-up of old files. | `app/version.json/route.ts` (new), `lib/offline.ts`, `components/offline/UpdateNotice.tsx` | Removes one guaranteed cache miss per page load, per tab return and per half hour |
| **`robots.txt`** keeps crawlers out of the data files, the search index, `/phet/` and the `/nl/symbols/` and `/nl/glossary/` English copies (already noindex). Lessons, courses and the English symbol and glossary pages stay open. It also names the sitemap. | `app/robots.ts` (new) | Well-behaved crawlers stop fetching the largest files |

The service worker's logic did not change, so its `VERSION` stays. Nothing new is stored in the browser and nothing goes to another host, so the privacy pages (English and Dutch) need no change. `/version.json` is a same-site request and the CSP already allows it.

### 5.1 After

Same measurement on this branch's production build (`next build`, after `content:check` at 0 errors and 0 warnings):

| Kind | Raw before → after | gzip before → after | brotli before → after |
|---|---:|---:|---:|
| HTML pages (947) | 1,442 → 1,064 MB (−26 %) | 117.6 → 97.4 MB (−17 %) | 69.9 → 60.3 MB (−14 %) |
| RSC payloads (947) | 736 → 500 MB (−32 %) | 65.5 → 53.0 MB (−19 %) | 45.3 → 38.9 MB (−14 %) |
| RSC segment files (2,841) | 1,464 → 992 MB (−32 %) | 130.7 → 105.7 MB (−19 %) | 90.6 → 77.8 MB (−14 %) |

| Page | HTML gzip before → after | RSC gzip before → after |
|---|---:|---:|
| 8.05 Problem Set 10 | 414 → 262 kB (−37 %) | 230 → 138 kB (−40 %) |
| 8.286 horizon-distance | 51.7 → 49.3 kB (−5 %) | 28.8 → 26.7 kB (−7 %) |
| Homepage, `/symbols/year-4` | unchanged (no inline MDX maths) | unchanged |

Pages with a lot of inline maths (problem sets and the later courses) gain the most. The sizes are a floor: the larger saving per page view comes from the prefetch change, which removes most `?_rsc=` requests (each 20 to 140 kB gzip) rather than making them smaller.

Checked in a production build (`prod` launch config) at http://localhost:3001:
- inline maths renders as before, with `translate="no"` on every formula and no `katex-error`;
- a Dutch problem set draws `9,81 × 2,2404` while the annotation keeps `9.81 \times 2.2404` for read-aloud;
- opening a lesson starts no `?_rsc=` request; hovering a link prefetches it, and a click navigates client-side;
- the version check fetches `/version.json`, and `/offline-manifest.json` without a query string, once;
- no console errors; `npx tsc --noEmit` clean.

Not checked: a real phone (touch prefetch), a screen reader, and a Vercel deployment. The measurement shows sizes, not the FOT a deployment will really use: compare the Usage tab for a week after the next deployment.

Also seen: `robots.txt` (and the sitemap, canonical addresses and share images) name `https://opencosmology.eu`, the default in `lib/site-url.ts`, unless `NEXT_PUBLIC_SITE_URL` is set in the Vercel project. AGENTS.md says the live site is open-cosmology-en-nl.vercel.app, so check that variable in Settings → Environment Variables. This was already so before this branch.

## 6. What the owner should check and decide in Vercel

These are recommendations. Nothing was changed in Vercel or the account.

1. **Usage tab → Fast Origin Transfer → group by Path** (and by Project, if other projects share the team). Expect `/symbols/…`, problem sets, `/nl/courses/…` and `?_rsc=` requests near the top. If `/offline-manifest.json` is high, that was the version check, now fixed.
2. **Usage tab → Requests, filtered by bot / user agent**, and **Observability → Edge Requests**. If GPTBot, ClaudeBot, Bytespider, Amazonbot, meta-externalagent or similar are a large share, decide (owner's decision, since the licences allow non-commercial AI use) whether to turn on **Firewall → Bot Management → "AI Bots" managed ruleset** (included on Hobby and Pro). Requests the Firewall denies cost no CDN Requests or Fast Data Transfer, and do not reach the origin. **"Bot Protection"** (also included) challenges unverified bots; search engines stay allowed.
3. **Deployments.** Found by the owner on 2026-12-03 in the project's Activity log. A push to `main` does **not** deploy: `vercel.json` correctly skips it (`git.deploymentEnabled.main: false`). The production deployments are started **from the owner's own Vercel account** ("You deployed open-cosmology-en-nl from stefan123-physics/open-cosmology-en-nl (bd4afa7 in main) to production"). That happens every 5 to 7 hours, with Vercel cloning `main` from GitHub, after which the previous deployment is deleted. A deployment started by hand or through the API with a Git source ignores `deploymentEnabled`. There are no deploy hooks and no GitHub Action that calls Vercel. Nothing in this repository calls `api.vercel.com` or the Vercel CLI. This PC has no crontab, systemd timer or Claude scheduled task that does so; the Vercel CLI is logged in here, but the CLI uploads files rather than cloning from GitHub. The rhythm matches the routine in docs/EN-NL-SETUP.md ("deploy by hand, keep at most the live deployment and one backup") done after each 5-hour run, by a person or by an agent with the account's token. To find out which: **Account Settings → Tokens** shows when each token was last used. Revoke any token that should not deploy, and tell agents in TASKS.md not to deploy. Merging once per run and **deploying at most once a day** is what keeps FOT down, because each deployment empties the cache. On Pro, consider **Settings → Git → Ignored Build Step** `exit 0` for non-production branches as a second safeguard: preview deployments have their own empty cache, and crawlers sometimes find preview URLs. Until 2027-01-02 nothing deploys anyway: the team is paused for exceeding the Hobby FOT limit.
4. **Region.** Keep the Functions region in **Frankfurt (fra1)**, the cheapest FOT price ($0.06/GB, against up to $0.43/GB elsewhere): Settings → Functions → Region.
5. **Spend Management** on Pro: set an amount (for example $40) with notifications at 50 % and 75 %, and decide whether to pause projects at 100 %.
6. **Dutch copies of untranslated pages.** `/nl/symbols/[year]` and `/nl/glossary/[letter]` render the English page again under `/nl` on the first visit after every deployment (Functions + ISR writes + FOT). A cheaper choice is a permanent redirect to the English page until a Dutch version exists. This changes behaviour (the reader leaves `/nl`), so it is the owner's decision. Its FOT effect is small once `robots.txt` keeps crawlers out.

## 7. Further reductions not made (bigger changes)

- **"Symbols on this page"** is passed to a client component with each symbol's KaTeX HTML (about 5 % of a payload). It could be loaded from a static `/symbols-<course>.json` when opened, as `/symbols-usage.json` already is.
- **The `/symbols/year-N` pages** (8 to 12.6 MB) could be split by course or letter, as the glossary was.
- **`/flashcards.json`** (16.5 MB raw, 915 kB gzip) loads whole on `/review`. Splitting it per course would let Review load only the courses a reader studies.
- **`/search-index.json`** (3.4 MB, 884 kB gzip) loads on the first search. It could hold titles only, since Pagefind already does the full text.

## Tracking the cost (added 2026-12-03, Pro plan)

`npm run usage` prints what the team has used and cost in the current billing period: per Vercel service (Fast Origin Transfer, Fast Data Transfer, Edge Requests, Functions …), per project and per day, with a forecast for the whole period at the current pace. `npm run usage -- --days 90` shows a longer window. It reads Vercel's billing API (`GET /v1/billing/charges`, FOCUS v1.3, one row per service and day; `scripts/vercel-usage.mts`) and saves each raw answer to `~/.local/share/open-cosmology/usage/` so later runs can be compared.

Setup, once, by the owner:
1. Vercel → Account Settings → Tokens → **Create**: scope the team, a short expiry (it can be renewed). The token only needs to read; never use the token that deploys.
2. Team ID: team Settings → General → **Team ID** (`team_…`); the team slug works too.
3. Put both in `~/.config/open-cosmology/vercel-usage.env`, outside the repository:
   ```
   VERCEL_USAGE_TOKEN=…
   VERCEL_TEAM=team_…
   ```
   Never commit the token or put it in a page.

"Cost" is the usage at list price; "Billed" is the part not covered by credits. The $20 Pro fee is not a usage row, and the included amounts change, so check vercel.com/pricing rather than relying on numbers in this file. The data are per day in Los Angeles time and can lag by about a day. Visitor statistics (page views, visitors) are a different thing: see Web Analytics in the Vercel dashboard, which is not switched on (it would add a script to every page, so the privacy pages and the CSP would change first).
