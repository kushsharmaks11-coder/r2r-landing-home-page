# 08 — SEO & GEO Baseline ("Before" Snapshot)

Started: 2026-12-04. Purpose: record where r2rssb.com stands BEFORE the rebuild, so every improvement can be measured and shown in the portfolio case study.

## 1. Verified by Claude on 2026-12-04

| Check | Live site (r2rssb.com) | Status |
|---|---|---|
| robots.txt | Blocks only /wp-admin/, points to `wp-sitemap.xml` | OK rules, broken sitemap link |
| wp-sitemap.xml | Fails to load (error) | Broken (audit C5) |

Findings in the NEW codebase that the audit missed:

| # | Finding | File | Why it matters |
|---|---|---|---|
| N1 | Home H1 is "SSB rejects scripts. It selects you." — contains no primary keyword ("SSB coaching in Delhi"). Breaks the CLAUDE.md single-H1 rule. | components/sections/Hero.tsx:42 | The H1 is a top signal of what the page is about. A brand hook alone tells Google nothing about Delhi or coaching. |
| N2 | Schema says 148 Google reviews; docs/03-strategy.md says 135. | app/page.tsx:67-72 | Inconsistent numbers = untrustworthy data. Another reason to remove `aggregateRating` (audit H2/H3). |
| N3 | Every nav and footer link is a `#fragment` or points to the old WordPress blog. | content/site.ts:764-798 | A multi-page site needs real routes (`/programmes/...`, `/stories`) so Google can index each page. |

## 2. To fill in by Kush (Phase 0)

| Metric | Value on 2026-12-05 | How to measure |
|---|---|---|
| PageSpeed mobile — Performance | 47 (poor) | pagespeed.web.dev → r2rssb.com → Mobile |
| PageSpeed mobile — Best Practices | 73 | same report |
| PageSpeed mobile — SEO | 92 | same report |
| PageSpeed mobile — Accessibility | 91 | same report |
| PageSpeed mobile — Agentic Browsing | 1/2 checks passed | same report |
| FCP (mobile, s) | 2.2 (needs work; good ≤ 1.8) | same report |
| LCP (mobile, s) | 7.1 (poor; good ≤ 2.5) | same report |
| TBT (mobile, ms) | 830 (poor; good ≤ 200) | same report |
| Speed Index (mobile, s) | 8.4 (poor; good ≤ 3.4) | same report |
| CLS (mobile) | 0 (good; ≤ 0.1) | same report |
| Pages indexed (GSC) | 46 indexed, 13 not indexed (up from ~29 in Sep) | Search Console → Indexing → Pages (after 2–3 days) |
| Impressions, last 3 months (GSC) | 5,220 |
| Average CTR (GSC) | 14.6% |
| Average position (GSC) | 4.2 (inflated by brand searches) | Search Console → Performance |
| Clicks, last 3 months (GSC) | 764 | Search Console → Performance |
| Google rank: "SSB coaching Delhi" | | Incognito search; count position |
| Google rank: "SSB coaching Patel Nagar" | | Incognito search |
| Google rank: "online SSB coaching" | | Incognito search |
| Google rank: "SSB psychology coaching" | | Incognito search |
| Google rank: "R2R SSB" | | Incognito search |
| Cited by ChatGPT for "best SSB coaching in Delhi"? | Yes — R2R listed 4th, with a link to r2rssb.com (a citation) | Ask, note sources listed |
| Cited by Perplexity? | No — R2R not mentioned | Ask, note sources listed |
| Shown in Google AI Overview? | | Search, check the AI summary |
| Google Business Profile review count | | Google Maps listing |

## 3. PageSpeed diagnostics — live site, mobile (2026-12-05, Lighthouse 13.6, emulated Moto G Power, slow 4G)

| Problem | Size of it | Plain meaning |
|---|---|---|
| Reduce JavaScript execution time | 2.6 s | The phone spends 2.6 s just running scripts. |
| Minimize main-thread work | 5.5 s | The browser is busy for 5.5 s and can't respond to taps. |
| Reduce unused JavaScript | 1,263 KiB | About 1.2 MB of scripts download but are never used (plugins). |
| Reduce unused CSS | 209 KiB | Style files for features the page doesn't use. |
| Avoid enormous network payloads | 4,177 KiB total | The page weighs ~4.2 MB; aim for under ~1.5 MB. |
| Image elements lack width/height | — | Risk of layout jumps (CLS), though CLS is 0 today. |
| Long main-thread tasks | 17 | Tasks over 50 ms that freeze the page. |
| Non-composited animations | 31 elements | Animations the browser can't hand to the GPU, so they slow the page. |

Agentic Browsing failure: "Links must have discernible text" — the YouTube icon link in `div.social-menu` has no text or aria-label, so AI agents and screen readers can't tell what it is.

Diagnosis: the live site is slow mainly because of JavaScript and CSS from WordPress plugins, not images. LCP 7.1 s is the headline number to beat with the new site.

## 4. Search Console top queries (last 3 months, as of 2026-12-05)

| Query | Clicks | Impressions | Type |
|---|---|---|---|
| road to recommendation | 356 | 1,409 | Branded |
| r2r ssb | 66 | 205 | Branded |
| road to recommendation ssb | 29 | 117 | Branded |
| ayush tomar ssb | 6 | 89 | Story |
| r2r coaching | 2 | 16 | Branded |
| r2r | 1 | 310 | Branded (ambiguous) |
| road to recommendation reviews | 1 | 64 | Branded |
| ayush tomar | 1 | 55 | Story |
| india's role in g20 | 1 | 7 | Blog |
| role of india in g20 | 1 | 6 | Blog |

Diagnosis: about 455 of 764 clicks (~60%) come from the top branded queries alone — people who already know R2R. No non-branded query like "SSB coaching Delhi" reaches the top 10. Winning non-branded searches is the main goal of the rebuild. 107 queries total.

## 5. New homepage — Lighthouse "before fixes" (2026-12-05)

Run by Claude on a production build (`next build` + `next start`) of the current code, Lighthouse 13.7, mobile, simulated slow 4G. 3 runs; median shown. Tested on localhost, so real hosting will add some server delay — re-test after deploying.

| Metric | Live site (WordPress) | New homepage (median) | Target |
|---|---|---|---|
| Performance | 47 | 98 (runs: 93, 100, 98) | 90+ |
| Accessibility | 91 | 100 | 90+ |
| Best Practices | 73 | 100 | 90+ |
| SEO | 92 | 100 | 90+ |
| Agentic Browsing | 1/2 | all passed | all |
| FCP | 2.2 s | 0.9 s | ≤ 1.8 s |
| LCP | 7.1 s | 1.5 s | ≤ 2.5 s |
| TBT | 830 ms | 170 ms (range 70–250) | ≤ 200 ms |
| CLS | 0 | 0 | ≤ 0.1 |
| Speed Index | 8.4 s | 0.9 s | ≤ 3.4 s |
| Page weight | 4,177 KiB | 500 KiB | < 1,500 KiB |
| JavaScript (first load) | ~1.2 MB unused alone | 131 kB total | — |

Remaining watch-items: main-thread work 2.0 s, 5 long tasks, TBT occasionally above 200 ms (likely framer-motion animations + analytics). A 100 Lighthouse SEO score does NOT mean the SEO is finished: audit issues C1, C2, N1 (H1 keyword) and H2/H3 are still open.
