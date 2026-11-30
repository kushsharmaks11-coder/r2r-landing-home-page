# Stage 5: Visual Design System — R2R (Road to Recommendation)

---

## 1. Aesthetic Direction
**Established, disciplined, warm editorial education brand.**
- Feels like an institution parents trust and serious candidates respect.
- **Not** army-camouflage clichés, **not** neon SaaS gradients, **not** floating decorative blobs, **not** repetitive card walls.
- Generous whitespace, deliberate alternating light/dark section rhythm, and real classroom photography treated with a clean, warm exposure grade.

---

## 2. Colour Palette & Design Tokens

Colors are derived directly from the R2R circular badge logo (`r2r-logo.png`, sampled hexes: laurel green `#208040` / `#306838`, deep ink `#080808` / `#0F1E2E`, sea/sky `#303090` / `#00A8F0`, gold stars `#B88A28`), calibrated for **WCAG 2.2 AA** contrast:

| Token | CSS Variable | Hex | Role & Contrast Notes |
|---|---|---|---|
| **Paper (Primary BG)** | `--bg-paper` | `#FAF8F3` | Main warm off-white page surface |
| **Soft Sand (Alt BG)** | `--bg-sand` | `#F1EDE3` | Alternating editorial light sections (S5, S8, S11) |
| **Pure Surface** | `--bg-card` | `#FFFFFF` | Flagship programme cards & form surface on light/dark |
| **Deep Navy Ink (Dark BG & Text)** | `--ink-navy` | `#0F1E2E` | Primary body headings, sticky dark sections (S3, S6, S10, S13) |
| **Deepest Ink** | `--ink-deep` | `#09131D` | Footer (S14) & high-contrast hover states |
| **Body Slate** | `--ink-body` | `#2B3948` | Primary body copy on `#FAF8F3` (contrast > `10.5:1`) |
| **Muted Slate** | `--ink-muted` | `#556270` | Captions, labels, metadata on light backgrounds (`5.8:1` on `#FAF8F3`) |
| **Laurel Green (Primary Accent)** | `--accent-laurel` | `#175E31` | Primary CTAs (`Talk to a Mentor`) & active highlights. `#FFFFFF` text on `#175E31` = **`7.8:1` (AAA)**; on Paper = `7.4:1` |
| **Laurel Hover** | `--accent-laurel-hover` | `#114725` | Hover/active state for primary buttons |
| **Laurel Tint** | `--accent-laurel-soft` | `#E8F3EC` | Subtle badge/pill background on light surfaces |
| **Muted Gold (Sparingly)** | `--accent-gold` | `#B88622` | Google 5.0 ★ stars & subtle step/highlight accents (never used as button fill or body text on light) |
| **Gold on Dark** | `--accent-gold-light` | `#E4B649` | Star/highlight accent on `#0F1E2E` dark bands (`8.9:1`) |
| **Hairline Border (Light)** | `--border-light` | `#DDD6C7` | Card & section dividers on paper/sand |
| **Hairline Border (Dark)** | `--border-dark` | `#22364B` | Dividers on `#0F1E2E` dark bands |

---

## 3. Typography (`next/font/google`)

- **Display Serif:** `Source Serif 4` (`weights: 500, 600, 700`, `subsets: ['latin']`, `display: swap`) — authoritative, editorial, warm. Used for `H1`, `H2`, and pull-quote voices.
- **UI & Body Sans:** `Inter` (`weights: 400, 500, 600, 700`, `subsets: ['latin']`, `display: swap`) — crisp numbers (`tabular-nums` for prices/dates/stats), UI labels, tables, and body paragraphs.

### Type Scale & Measure
- **H1 (Hero):** `clamp(2.125rem, 4vw, 3.375rem)` (`34px` mobile → `54px` desktop), line-height `1.12`, letter-spacing `-0.02em`.
- **H2 (Section Headings):** `clamp(1.625rem, 2.8vw, 2.375rem)` (`26px` → `38px`), line-height `1.18`, letter-spacing `-0.015em`.
- **H3 (Card / Sub-headings):** `1.25rem` (`20px`) – `1.375rem` (`22px`), line-height `1.3`.
- **Body:** `1rem` (`16px` minimum on mobile) – `1.0625rem` (`17px`), line-height `1.65`, max line length `60–72ch`.
- **Eyebrow Label:** `0.75rem` (`12px`), `font-semibold`, `tracking-[0.12em]`, uppercase.

---

## 4. Layout, Spacing & Components

- **8px Spacing Scale:** Section vertical padding `py-16 md:py-24` (`64px` mobile, `96px` desktop). Max container width `max-w-6xl` (`1152px`) with `px-4 sm:px-6 lg:px-8`.
- **Consistent Buttons (same shape `rounded-lg`, height `min-h-[44px]` / `48px` primary):**
  - **Primary (`Talk to a Mentor`):** Solid `#1B6B38`, white text, WhatsApp/chat icon, `focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B6B38]`.
  - **Secondary (`Explore Programmes`):** `1.5px` solid `#0F1E2E` outline (or `#FAF8F3` on dark sections), transparent fill, subtle hover fill.
  - **Text Link (`Login`, `Read the full story`, `View on Graphy`):** Underlined or directional arrow (`→`), distinct from button styling.
- **Cards vs. Editorial Layouts:** Cards are used strictly for comparable sets (Flagship programmes, 4 single-area modules, 6 mentors, 6 Google reviews, 3 free resources). S4 uses an unboxed quote list; S5 uses alternating editorial split rows; S6 uses a connected timeline/stepper; S8 uses an asymmetric 1+2 editorial feature.

---

## 5. Photography Treatment (`public/images/`)

- **Excluded Photos:** `12.40.40`, `12.40.42`, `12.40.44`, `12.40.46`, and `12.40.48` (whiteboard shows internal lead-pipeline diagram).
- **Orientation Fixes:** Rotate `90°` clockwise before export: `12.40.49`, `12.40.51`, `12.40.55`, `12.40.57`, `12.41.02`.
- **Color & Exposure Grade:** Consistent natural lift (`brightness +10–14%`, lifted shadows, warm `+4` temperature balance) so indoor classroom lighting looks crisp without artificial HDR.
- **Optimization:** Exported via `sharp` into `public/images/` as responsive `.webp` (and `.avif` where applicable) with Next.js `next/image`, `sizes` attributes, and subtle blur/tone placeholders. Hero (`12.41.04`) uses `priority` and `fetchPriority="high"`.

---

## 6. Motion & Accessibility Rules

- **Purposeful Motion (Framer Motion):**
  - Subtle `16px` vertical fade-in (`0.45s`, `once: true`) on section headings and split content.
  - Connected timeline draw (`scaleX` / `scaleY`) on S6 scroll reveal.
  - One-time proof metric count-up on S3 intersection.
  - **Strict `prefers-reduced-motion` compliance:** Wrapped in `<MotionConfig reducedMotion="user">` and static fallbacks for count-ups.
- **Forbidden Motion:** No parallax, no auto-playing carousels, no video backgrounds, no layout-shifting animations (`CLS < 0.1`).
- **Accessibility (WCAG 2.2 AA):** Skip-to-content link, single `<h1>`, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), native `<details>`/`<summary>` or ARIA-compliant FAQ accordion, accessible mobile drawer (focus trap + `Esc` close), `44×44px` minimum touch targets, `pb-20 md:pb-0` on footer/body for the persistent mobile bar.
