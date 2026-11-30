# Stage 7 & Stage 8: Test Report and Final 3-Persona Review

**Test Environment:** Local Next.js 15.5.29 production build (`npm run build` + `next start`), Windows 11, Google Chrome Headless, Playwright Core, Axe-Core (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`), Lighthouse CLI (mobile `390×844` Slow 4G simulation).

---

## 1. Stage 7 — Real Test Results

### A. Build, TypeScript & Lint
| Check | Result | Notes |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | 0 TypeScript errors |
| `npm run lint` | **PASS** | 0 ESLint / `eslint-config-next` warnings or errors |
| `npm run build` | **PASS** | `/` static (`45.3 kB`, `158 kB` First Load JS); `/api/callback` dynamic; `/robots.txt`, `/sitemap.xml`, `/icon.png` static |

### B. SEO, Metadata, JSON-LD & Content Guardrails
- **Heading hierarchy:** Verified exactly `1` `<h1>` in rendered HTML.
- **Metadata & Crawl files:** `/robots.txt` (`200 OK`), `/sitemap.xml` (`200 OK`), canonical URL, Open Graph (`1200×800` hero image), and Twitter summary card verified.
- **JSON-LD:** Parsed `<script type="application/ld+json">` `@graph` containing `EducationalOrganization` + `LocalBusiness`, 2 flagship `Course` schemas, and `FAQPage` (all 14 questions).
- **Guardrail assertions (`0` violations):** Verified absence of past batch dates (`16 Oct 2026`, `18 Nov 2026`), prohibited claims (`90% selection`, `300+ Commissioned`, `4+ Years of Experience`, `proven formula`), personal Gmail (`shashankrai434@gmail.com`), and unrounded pre-GST decimals (`2,711.86`, `4,152.54`, `1,084.75`, `9,321.19`). Verified confirmed `₹12,037` price is present.

### C. Responsive, Interactive & Browser Console Checks (Playwright + Headless Chrome)
Tested across all 6 target viewports: **`360×640`, `390×844`, `768×1024`, `1024×768`, `1280×800`, `1536×864`**:
- **Horizontal overflow:** `scrollWidth <= innerWidth` on all 6 viewports (`PASS`).
- **Console / 404 errors:** `0` console errors and `0` HTTP 404s across all viewports (`PASS`).
- **Above-the-fold check (`360×640`):** Primary Hero CTA (`Talk to a Mentor`) bounding box verified completely inside initial `640px` viewport without scrolling (`PASS`).
- **Mobile navigation drawer:** Hamburger opens `#mobile-nav-drawer`; `Escape` closes and removes drawer (`PASS`).
- **Persistent mobile bar:** Hidden at Hero (`y = 0`), slides into view mid-page at `#programmes` (`PASS`).
- **Persona Path Selector:** Clicking `"Screened out"` updates `aria-live="polite"` guidance to recommend `MSI: Mission Screen In` (`PASS`).
- **FAQ Accordion:** Clicking first `<summary>` opens native `<details>` element (`PASS`).
- **Local Image Assets:** All active assets (`r2r-logo.png`, `hero-classroom.webp`, `classroom-small-batch.webp`, `mentor-listening.webp`, `mentor-reviewing.webp`, `students-notes.webp`) returned `200 OK` (`PASS`).

### D. Accessibility Audit (`axe-core`)
- **Initial scan caught 4 serious issues** (all fixed immediately and re-verified):
  1. `aria-prohibited-attr` on star-rating `<div>`s → fixed by adding `role="img"`.
  2. `definition-list` invalid wrapper inside `<dl>` in `ProgrammesSection.tsx` → fixed by replacing outer `<dl>` with semantic `<div>`/`<p>` structure.
  3. `link-in-text-block` in `Footer.tsx` (`mailto:` link needed permanent underline) → fixed with `underline decoration-slate-500`.
  4. `color-contrast` (`--accent-gold` `#bd8e31` on `--bg-sand` `#f1ede3` = `2.53:1` in `DifferenceSection.tsx`, and `--accent-laurel` deepened to `#175e31`) → fixed using `--accent-laurel` (`6.7:1+`).
- **Final scan (`desktop-1280`):** **`0` critical/serious/moderate violations (`0 []`)** (`PASS`).

### E. Callback Form & API Route Tests (`/api/callback`)
| Test Case | Expected | Observed |
|---|---|---|
| Invalid input (`name: "A"`, `phone: "12345"`) | `400` inline/field errors | **`400` returned (`PASS`)** |
| Honeypot populated (`website: "https://spam.example"`) | Silent `200`, no forwarding | **`200` returned (`PASS`)** *(fixed Zod `max(0)` order bug found on first test run)* |
| Valid input with no env destination configured | Explicit `503 DESTINATION_NOT_CONFIGURED` | **`503` returned (`PASS`)** |
| Valid input (`+91 98765 43210`) with mock webhook active | `200 OK` + normalized `9876543210` delivered | **`200` + payload verified (`PASS`)** |

### F. Broken-Link Check (All 30 External Links in `content/site.ts`)
- Tested live HTTP GET responses across `r2rssb.com`, `r2rssb.graphy.com` (all live, recorded, workshop, roadmap, brochure, login, and policy URLs), all 7 Signature Story WordPress URLs, Google Maps, YouTube, Instagram, and Telegram: **`30 / 30` returned `200 OK` (`PASS`)**.

### G. Lighthouse Mobile Audit (`390×844` Slow 4G Simulation on Local `next start`)
- **Accessibility:** **`100`** (`PASS`, ≥ 90)
- **Best Practices:** **`100`** (`PASS`, ≥ 90)
- **SEO:** **`100`** (`PASS`, ≥ 90)
- **CLS:** **`0`** (`PASS`, < 0.1)
- **FCP:** **`1.1–1.2 s`**
- **Performance:** **`84–89`** (initial run `76` / TBT `590 ms` before removing `framer-motion`, converting `Hero` & `FinalCtaSection` to Server Components, and dynamically loading `CallbackForm`; post-optimization TBT improved to `150–270 ms`, LCP `3.0–3.7 s` on simulated Slow 4G over un-CDN'd localhost).
- **Honest gap note:** On a local un-CDN'd `next start` instance under Lighthouse's simulated 4x CPU / Slow 4G throttling, Performance measured `84–89` (LCP `3.0–3.7 s`) vs. the `≥ 90` / `< 2.5 s` production target. Deploying to Vercel's Edge CDN (HTTP/2 + Brotli + Edge-cached `/_next/image`) should be re-measured with PageSpeed Insights against the live preview URL. *(Vercel deployment itself requires user account/CLI auth and was not run here.)*

---

## 2. Stage 8 — Final 3-Persona Walkthrough & Refinements Made

| Persona | Walkthrough Evaluation | Refinements Applied |
|---|---|---|
| **1. First-time aspirant** | Understands within 5 seconds what R2R offers, sees the 3-step plan (`S6`), can select `First attempt` (`S7`) to compare Offline vs. Live Online Complete side by side, or start free via the 5-day workshop (`S11`). | Made `Hero` Server-rendered and cleaned up the hero micro-reassurance / WhatsApp number line-wrapping so desktop `1280px` shows zero orphan punctuation or bar dividers. |
| **2. Repeater (screened-out / conference-out)** | Immediately sees their own struggles mirrored in `S4`, sees the 15-seat "You" diagram vs. 48-seat classroom (`S5`), finds `MSI` (`₹1,280`) or targeted modules via the Stage selector (`S7`), and reads verified repeater journeys (`Nitu`, `Abhishek`, `Ankit`, `Karan`, `Yash`, `Manish`, `Komal`) without false promises. | Fixed `Navbar` scroll state near top (`scrollY < 280`) so returning to top cleanly clears any active-section underline; verified rotated classroom/mentor photos (`12.40.49`, `51`, `55`, `57`, `12.41.02`) are upright. |
| **3. Parent deciding whether to pay** | Finds Google `5.0 ★ (135 reviews)` and Founder AIR 19 immediately (`S3`), transparent fees (`₹18,000` + `₹8,000` optional stay; `₹12,037` incl. GST & internet charges), timings (`9–5`), Patel Nagar Metro location, 6 named mentors (`S9`), honest FAQ (`"No guarantee"`, `S12`), and zero UPI/payment-fraud links. | Fixed contrast on `Difference 01/02/03` badges and footer contact links (`axe-core` `0` violations, Lighthouse Accessibility `100`). |
