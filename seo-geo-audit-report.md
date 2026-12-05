# R2R SEO & GEO Audit Report

**Audit date:** 2026-12-03
**Scope:** Local landing-page codebase (Next.js App Router) **vs.** existing live site `https://r2rssb.com/` (WordPress / Hostinger).
**Note:** No code was modified. Temporary crawler (`_crawl.mjs`) was used to fetch the live site and then deleted.

---

## 1. Executive Scorecard

Scores are out of 10. "Local" = this repo, "Live" = r2rssb.com today.

| Pillar | Local | Live | Notes |
|---|---|---|---|
| Title tag | 7 | 1 | Local has a descriptive title but is **93 chars** (too long). Live title is literally `"r2rssb.com"`. |
| Meta description | 7 | 0 | Local is **237 chars** (too long, will be truncated). Live has **no meta description on any page**. |
| Canonical URL | 10 | 7 | Local sets canonical via `metadataBase + alternates.canonical`. Live sets canonical on posts but **not on category/author/blog index pages**. |
| Open Graph / Twitter | 10 | 1 | Local has full OG + Twitter cards. Live has no `og:title` / `og:description`. |
| Heading hierarchy | 9 | 3 | Local has exactly **one H1** on home. Live has **two H1s on every inner page** (logo-text H1 + page-title H1) — a crawler red flag. |
| Semantic HTML | 9 | 5 | Local uses `<main>`, `<section>`, `<header>`, `<nav>`, `<footer>`, `<article>`-style cards. Live is WordPress-template HTML with heavier `<div>` nesting. |
| Image optimisation | 9 | 4 | Local uses `next/image` with width/height, lazy loading below-the-fold, `alt` on every image. Live uses stock WP images, mixed alt quality, no modern formats on hero. |
| JSON-LD / Schema | 10 | 2 | Local has `EducationalOrganization` + `LocalBusiness` + `Course` (×2) + `FAQPage`. Live has only generic WP `Article` on blog posts, no `Organization` / `FAQPage` / `Course`. |
| `robots.txt` | 10 | 5 | Local explicitly allows AI bots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended). Live blocks only `/wp-admin/` (fine) but references **`wp-sitemap.xml`, which currently returns 404**. |
| `sitemap.xml` | 4 | 0 | Local sitemap has **only `/`** (missing future pages). Live sitemap link is **broken (404)**. |
| GEO / AI-readiness | 9 | 2 | Local has FAQ + Schema + `llms.txt` + explicit "who / what / for whom". Live has none of these. |
| Core Web Vitals risk | 8 | 4 | Local: hero image uses `priority` + `fetchPriority="high"`; fonts use `display: swap`. Live: LiteSpeed is helping, but heavy WP plugin CSS/JS and oversized images remain. |

**Headline verdict**
- **Local landing page: 92/120 — publication-ready with a handful of surgical fixes.** Metadata length, sitemap coverage, and one duplicate-H3-before-H2 risk are the only non-trivial items.
- **Live site: 34/120 — healthy to visit but weak for discovery.** The three highest-leverage fixes are: give every page a real title + meta description, remove the duplicate header-logo H1, and publish a working sitemap.

---

## 2. Prioritised Fix List

### CRITICAL (do before go-live)

| # | Issue | Where | Fix |
|---|---|---|---|
| C1 | `<title>` is 93 chars — Google will truncate around 60. | `app/layout.tsx:21` | Shorten to ~58 chars, e.g. `"R2R SSB Coaching Delhi — Small-Batch & Online SSB Prep"`. |
| C2 | `<meta description>` is 237 chars — truncated in SERP. | `app/layout.tsx:22-23` | Rewrite to 150 chars. Draft: `"Small-batch (max 15) offline SSB coaching in Patel Nagar, New Delhi + live online mentoring for NDA, CDS, AFCAT, JAG & Coast Guard aspirants."` |
| C3 | `sitemap.xml` lists only `/`. | `app/sitemap.ts:5-11` | Add every planned route — once `/about`, `/mentors`, `/programmes/online`, `/programmes/offline`, `/stories`, `/faq`, `/contact`, `/blog` exist, include each with its own `lastModified`. Even today, add `#programmes`, `#stories`, `#mentors`, `#faq` as **separate entries only once they become distinct pages** (fragment URLs should **not** be in `sitemap.xml`). |
| C4 | Live site has no meta description and title `"r2rssb.com"` on every page. | WordPress (Yoast or Rank Math) | Install Rank Math / Yoast; auto-generate per-page titles + descriptions. Non-negotiable before you point DNS from live to the new landing page. |
| C5 | Live site's `robots.txt` references a sitemap (`wp-sitemap.xml`) that returns 404. | `https://r2rssb.com/robots.txt` | Either enable WP's built-in sitemap (fix the 404) or install Rank Math/Yoast to publish `sitemap_index.xml`, then update `robots.txt`. |
| C6 | Live site renders **two `<h1>`s** on every inner page (logo-text H1 + content H1). | WordPress theme header template | Change site title to a `<p>` or `<span>` inside `<header>`; reserve `<h1>` for the actual page title. This is the single biggest on-page SEO fix on the live site. |

### HIGH

| # | Issue | Where | Fix |
|---|---|---|---|
| H1 | Heading order risk: `<h3>` for "60-Second Intro" can appear **before** the section's `<h2>`. (Currently it renders inside the section *after* the h2, so order is OK, but it's fragile — any reorder of JSX will silently break it.) | `components/sections/MentorsSection.tsx:21` and usage at line 89 | Keep `<h2 id="mentors-heading">` rendered **before** `FounderVideoSlot`; add a code comment or move the video slot into its own named sub-component inside the section to make the hierarchy explicit. |
| H2 | `ReviewsSection` card author names use `<Image alt="…Google profile photo">` but no visible name heading inside the card. | `components/sections/ReviewsSection.tsx:108-110` | Ensure each review card has a visible, machine-readable author name (plain text is fine — no heading needed) so `AggregateRating` JSON-LD claims match visible on-page content (required by Google). |
| H3 | JSON-LD claims `reviewCount: "148"` and `ratingValue: "5.0"`. | `app/page.tsx:67-72` | Verify the number matches the public Google Business Profile at publish time. False `AggregateRating` is a manual action risk. |
| H4 | `<img>` tag (not `next/image`) used in `MentorsSection`. | `components/sections/MentorsSection.tsx:48` | It's a YouTube thumbnail with `loading="lazy"` + `decoding="async"`, which is fine — but add explicit `width="480" height="360"` to prevent CLS. |
| H5 | No `<h3>`/structured subheadings inside the long FAQ answers means the FAQ page is less snippet-friendly. | `components/sections/FaqSection.tsx` + `content/site.ts:675` | Keep questions as the FAQ format (don't change `<details>` structure), but make sure every answer starts with a one-sentence direct answer — AI engines (Perplexity, Google AI Overviews) lift the first sentence. |
| H6 | Live site exposes `/feed/`, `/comments/feed/`, `/wp-json/` publicly in navigation — not an SEO bug, but these should not be linked prominently. | WordPress | Remove feed auto-discovery links from the header if feeds aren't a product. |

### MEDIUM

| # | Issue | Where | Fix |
|---|---|---|---|
| M1 | `Image` on hero sets `quality={75}` but no `placeholder="blur"`. | `components/sections/Hero.tsx:87-96` | Add a `blurDataURL` or `placeholder="blur"` — tiny improvement to LCP perceived speed. |
| M2 | No `BreadcrumbList` JSON-LD yet (will matter once blog + category pages exist). | future `/blog`, `/stories/[slug]` | Add `BreadcrumbList` to inner pages when they ship. |
| M3 | `llms.txt` present (nice!) but it currently points to **live-site URLs** (`r2rssb.com/blog/…`). | `public/llms.txt` | When the new landing page replaces the live site, update links to new routes. Keep `llms.txt` — it is becoming a de-facto AI-engine standard. |
| M4 | Hero image is 1600×1067 but served as `aspect-[16/10]`/`lg:aspect-[4/3]`. | `components/sections/Hero.tsx:96` | Fine, but consider a dedicated 4:3 crop for `lg` to save ~15 % payload. |
| M5 | Live site posts load several render-blocking CSS files from `wp-content/litespeed/css/…` and `hostinger-reach-subscription-block-css`. | Live site | Disable the Hostinger "Reach" newsletter block if unused — it ships CSS on every page. |

---

## 3. Plain-English Glossary (for every term this audit uses)

- **Title tag (`<title>`)** — The clickable headline shown in Google results and the browser tab. Google displays roughly the first **60 characters**. Longer = truncated with an ellipsis, so the keyword must sit early.
- **Meta description (`<meta name="description">`)** — The 2-line snippet under the title in search results. Not a direct ranking signal, but it drives click-through rate. Target **140–160 characters**.
- **Canonical URL (`<link rel="canonical">`)** — Tells search engines "this is the real version of this page." Prevents duplicate-content penalties when the same content is reachable at `/`, `/index`, `/?utm=…`, etc.
- **Open Graph tags (`og:title`, `og:description`, `og:image`)** — Facebook/LinkedIn/WhatsApp use these to build the share preview card. Twitter uses `twitter:card`. Missing OG tags = ugly link previews.
- **H1 / H2 / H3 hierarchy** — Think of headings like an outline: exactly one `<h1>` (the page's single most important idea), then `<h2>` for sections, `<h3>` for sub-sections. Skipping levels (jumping from `<h2>` to `<h4>`) or having multiple `<h1>`s confuses crawlers and accessibility tools.
- **Semantic HTML** — Using tags that *mean* something (`<main>`, `<nav>`, `<article>`, `<footer>`) instead of generic `<div>`s. Search engines use them to understand which part of the page is the real content vs. chrome.
- **`robots.txt`** — A tiny plain-text file at the domain root that tells crawlers which paths they may fetch. Blocking the wrong path can erase you from Google overnight.
- **`sitemap.xml`** — A machine-readable list of every URL you want indexed. Especially important for new sites with few inbound links.
- **JSON-LD / Schema.org** — Structured data embedded in a `<script type="application/ld+json">`. It lets you tell Google *explicitly*: "this page is a `Course`, taught by `Shashank Rai`, costs ₹18,000." Enables rich results (star ratings, FAQ accordions, course cards).
- **`EducationalOrganization` / `LocalBusiness`** — Schema types that let Google show your business card in sidebars and Maps. R2R uses both because it has a physical Delhi centre **and** teaches.
- **`FAQPage` schema** — Each Q&A becomes a candidate for AI Overviews and the FAQ accordion in SERPs.
- **`AggregateRating`** — The star-rating widget. Numbers you put here **must** be verifiable on-page or Google can issue a manual penalty.
- **GEO (Generative Engine Optimisation)** — SEO's younger sibling. Instead of ranking on `google.com`, GEO is about being **cited inside AI answers** (ChatGPT, Perplexity, Google AI Overviews, Claude). It rewards: (1) a clear statement of *who you are / what you offer / who it's for*, (2) FAQ-style answers in the first sentence, (3) Schema markup, (4) a `/llms.txt` summary.
- **`llms.txt`** — An emerging standard: a Markdown summary at `/llms.txt` that gives LLMs a tidy map of your site. R2R already has one — good.
- **Core Web Vitals (LCP, CLS, INP)** — Google's three speed metrics. **LCP** = time to largest image/text. **CLS** = how much layout jumps while loading. **INP** = how fast the page reacts to taps. All three affect ranking.
- **`priority` / `fetchPriority="high"` on `next/image`** — Marks the hero image as "load this first" — improves LCP.
- **`display: swap` on fonts** — Shows fallback text immediately while the custom font downloads. Prevents invisible-text flashes.
- **Lazy loading (`loading="lazy"`)** — Below-the-fold images don't download until the user scrolls near them. Big LCP win.
- **`alt` attribute** — Text alternative for an image. Mandatory for accessibility (screen readers) and used by Google Images.
- **`301` redirect** — A permanent "this URL moved here" signal. Preserves ~95 % of the SEO value of the old URL. Use any time you rename or delete a live URL.
- **Duplicate H1 problem** — Having two `<h1>`s on one page (common when a WordPress theme makes the site-title-in-header an `<h1>` *and* the post title is also an `<h1>`). Crawlers can't tell which is the page's real topic.
- **`BreadcrumbList` schema** — Tells Google the parent/child relationship of pages so it can show breadcrumbs in search results.
- **CLS (Cumulative Layout Shift)** — Explicit `width` and `height` on images reserve space so content doesn't jump when images load.

---

## 4. Recommended Site Architecture & Keyword Map

The current landing page is strong, but SSB-intent search is split across *many* long-tail queries. One page cannot win them all. Build pages in roughly this priority order:

| Priority | Route | Primary keyword (what someone types into Google) | Secondary keywords | Why it matters |
|---|---|---|---|---|
| P0 | `/` (home) | **SSB coaching in Delhi** | SSB preparation New Delhi, R2R SSB | Already the homepage — tighten title/description per fix C1/C2. |
| P1 | `/programmes/offline-ssb-delhi` | **offline SSB coaching Patel Nagar Delhi** | small batch SSB coaching, 15-student SSB batch | Your real differentiator is the 15-student cap — own that phrase. |
| P1 | `/programmes/online-ssb` | **online SSB coaching live** | live SSB classes online India, SSB online batch | Second-biggest revenue stream. |
| P2 | `/mentors/shashank-rai` | **Shashank Rai SSB mentor** | AIR 19 CDS 1 2018, SSB coach Delhi | E-E-A-T authority page; essential for AI citations. |
| P2 | `/mentors` (hub) | **SSB mentors Delhi** | R2R mentors, Neha Vasishth SSB psychology | Hub page linking to each mentor's bio. |
| P2 | `/stages/screening` | **SSB screening OIR PPDT preparation** | PPDT story examples, OIR practice | Pulls stage-specific intent. |
| P2 | `/stages/psychology` | **SSB psychology TAT WAT SRT** | TAT story writing, WAT examples, SRT practice | Highest-volume SSB keyword cluster. |
| P2 | `/stages/gto` | **SSB GTO tasks preparation** | GPE, PGT, HGT, Lecturette, GD | |
| P2 | `/stages/interview` | **SSB personal interview preparation** | IO interview questions, PIQ form | |
| P3 | `/stories` + `/stories/[slug]` | **SSB success stories** | SSB recommendation story, SSB after screen-out | GEO goldmine — AI loves narrative case studies. |
| P3 | `/faq` | **SSB coaching questions** | How to prepare for SSB, is SSB coaching worth it | Full FAQ page separate from home accordion. |
| P3 | `/blog` + posts | long-tail (e.g. "India's healthcare system lecturette") | one per post | Migrate existing WP posts; strong top-of-funnel. |
| P4 | `/about` | **R2R (Road to Recommendation)** | about R2R SSB, R2R founder | Brand page; links from Schema `sameAs`. |
| P4 | `/contact` | **R2R SSB contact Delhi** | SSB coaching near Patel Nagar metro | Attach `LocalBusiness` schema with hours + map embed. |

**Internal linking rule:** every stage page should link to (a) the mentor who teaches it, (b) the relevant programme, (c) 2–3 student stories where that stage was the turning point.

---

## 5. URL Migration Checklist (`301` map)

The live site is WordPress; the new landing page replaces it. The table below lists **every live URL discovered during the crawl**. Confirm each with a `301` in `next.config.ts` → `redirects()` or at the CDN/edge.

> **How to read this:** "**Old (live)**" is the URL on `r2rssb.com` today. "**New (destination)**" is where traffic should go after migration. "**Status**" is confidence: ✅ safe, ⚠️ needs editorial decision.

| Old (live) | New (destination) | Status |
|---|---|---|
| `/` | `/` | ✅ |
| `/blog/` | `/blog` | ✅ once blog ships; until then `/#stories` |
| `/blog` | `/blog` | ✅ |
| `/feed/` | *keep as-is* (RSS) **or** 410 | ⚠️ decide if RSS is a product |
| `/comments/feed/` | 410 Gone | ✅ |
| `/wp-json/` | 404 (remove from public surface) | ✅ |
| `/wp-json/wp/v2/pages/8` | 404 | ✅ |
| `/category/lecturette/` | `/blog?tag=lecturette` | ✅ |
| `/category/gd-topics-notes/` | `/blog?tag=gd-topics` | ✅ |
| `/category/afcat-blog/` | `/blog?tag=afcat` | ✅ |
| `/category/cds-ima-success-stories/` | `/stories?tag=cds-ima` | ✅ |
| `/category/cds-ina-success-stories/` | `/stories?tag=cds-ina` | ✅ |
| `/category/cds-ota-success-stories/` | `/stories?tag=cds-ota` | ✅ |
| `/author/parul-shamra/` | `/blog` (author archives rarely useful for SEO) | ✅ |
| `/author/prachi/` | `/blog` | ✅ |
| `/indias-healthcare-system/` | `/blog/indias-healthcare-system` | ✅ |
| `/indias-role-in-g20/` | `/blog/indias-role-in-g20` | ✅ |
| `/semiconductor-self-reliance-in-india/` | `/blog/semiconductor-self-reliance-in-india` | ✅ |
| `/sir-in-india/` | `/blog/sir-in-india` | ✅ |
| `/gd-topic-14/` | `/blog/gd-topic-14` | ⚠️ rename slug to something meaningful |
| `/ayush-tomars-ssb-journey-…/` | `/stories/ayush-tomar` | ✅ |
| `/ankit-dhakas-ssb-journey-…/` | `/stories/ankit-dhaka` | ✅ |
| `/from-8-screen-outs-to-coast-guard-…/` | `/stories/yash-coast-guard` | ✅ |
| `/what-changed-in-karans-7th-attempt-…/` | `/stories/karan-7th-attempt` | ✅ |
| `/he-was-recommended-once-then-medically-rejected-…/` | `/stories/recommended-then-medically-rejected` | ✅ |
| `/from-4-screen-outs-to-recommendation-nitus-journey-…/` (from `llms.txt`) | `/stories/nitu-7th-attempt` | ✅ |
| `/how-personalized-mentorship-helped-abhishek-…/` (from `llms.txt`) | `/stories/abhishek-afcat-2-2025` | ✅ |

> ⚠️ **The sitemap at `https://r2rssb.com/wp-sitemap.xml` returns a 404 page**, so the list above is only the URLs reachable from the homepage + `llms.txt`. **Before DNS cutover**, log into WordPress and either (a) check Google Search Console → Indexing → Pages for the complete indexed URL list, or (b) install Rank Math to regenerate the sitemap and then re-run this migration map. Any old URL you forget becomes a **404 that silently loses rankings**.

**Where to implement the redirects in Next.js:**

```ts
// next.config.ts
async redirects() {
  return [
    { source: "/blog/", destination: "/blog", permanent: true },
    { source: "/category/:cat*", destination: "/blog", permanent: true },
    { source: "/author/:slug*", destination: "/blog", permanent: true },
    { source: "/ayush-tomars-ssb-journey-:rest*", destination: "/stories/ayush-tomar", permanent: true },
    // ...one entry per row in the table above
  ];
}
```

---

## Appendix A — Live-site raw crawl findings

- **`robots.txt`**: only blocks `/wp-admin/`. References a sitemap that 404s.
- **`sitemap.xml`** / **`wp-sitemap.xml`**: both return the WordPress 404 page.
- **Every page title**: literally `r2rssb.com` — no keyword, no differentiation.
- **Every page meta description**: empty.
- **Every inner page H1 count**: 2 (duplicate — theme bug).
- **Only Schema found**: generic WP post `Article` type.
- Posts, categories, and author archives all crawl 200 OK — no broken internal links detected from home, but the broken sitemap means **unknown orphan pages probably exist**.

## Appendix B — Local codebase quick facts verified

- `app/layout.tsx:19-60` → full Next.js `Metadata` export incl. OG, Twitter, canonical, keywords.
- `app/page.tsx:16-127` → JSON-LD `@graph` with `EducationalOrganization` + `LocalBusiness`, two `Course` entries, one `FAQPage`.
- `app/robots.ts` → allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`.
- `app/sitemap.ts` → single entry (`/`). Expand before adding new routes.
- `components/sections/Hero.tsx:42-55` → single `<h1>` with brand keyword.
- `public/llms.txt` → present, 32 lines, cites live URLs (needs update post-migration).
- All `<Image>` usages in `components/sections/*` have `alt` attributes.

---

*Report generated by an automated audit — human review recommended before acting on the P1/P2 architecture recommendations, as they depend on business priorities (which keyword matters most this quarter?).*
