# Stage 6: Implementation Notes & Updated Open Items (`[TO CONFIRM]`)

## 1. Architecture Summary
- **Stack:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, React Hook Form + Zod, Lucide icons, Sharp (build-time image processing).
- **Single Source of Truth:** Every brand fact, price, batch date, mentor entry, signature story, Google review, FAQ, and link lives in [`content/site.ts`](../content/site.ts).
  - **Automatic Past-Date Guard:** `isBatchDateUpcoming()` checks `isoDate` against current IST time (`+05:30`). Expired or `null` batch dates automatically display `"New batch dates announced soon. Ask us on WhatsApp."`.
  - **WhatsApp AI Agent Boundary:** The homepage builds `https://wa.me/<whatsappNumber>?text=Hi` (or programme-specific prefill) and tracks `whatsapp_click` events. The conversational AI agent, WhatsApp Business API integration, and call scheduling operate externally on R2R's WhatsApp Business number.
- **Callback Fallback Endpoint:** [`app/api/callback/route.ts`](../app/api/callback/route.ts) validates Indian 10-digit mobile numbers via Zod (`lib/validation.ts`), checks a hidden honeypot field (`website`), enforces per-IP in-memory rate limiting (5 req / 10 min), and forwards submissions to `CALLBACK_WEBHOOK_URL` (Google Apps Script / CRM) and/or Resend (`RESEND_API_KEY` + `CALLBACK_TO_EMAIL`). When unconfigured, it explicitly returns `503 DESTINATION_NOT_CONFIGURED` instead of failing silently.
- **Photos (`public/images/`):** Rotated the 5 sideways images (`12.40.49`, `12.40.51`, `12.40.55`, `12.40.57`, `12.41.02`) upright (`270°`), lifted exposure/shadows naturally, exported WebP, and excluded all 5 sales-whiteboard photos (`12.40.40`, `42`, `44`, `46`, `48`).

---

## 2. Updated Open Items Checklist (`[TO CONFIRM]` by R2R)

| # | Item | Current Status / Config Placeholder |
|---|---|---|
| 1 | **AI-agent WhatsApp number** | Currently set to published WhatsApp `918178468749` with visible `[TO CONFIRM]` tag beside desktop CTAs (`whatsappNumberConfirmed: false`). |
| 2 | **First conversation free?** | Hero micro-copy reads `Free first conversation · No obligation [TO CONFIRM]` (`microReassuranceConfirmed: false`). |
| 3 | **Live Online Complete fee** | **RESOLVED:** Confirmed by user at **₹12,037** (`incl. GST & internet charges`; list `₹14,999`). |
| 4 | **Individual live module GST prices** | Provisional 18% GST-inclusive figures (`₹1,280 / ₹4,900 / ₹3,200`) shown with `[TO CONFIRM]`. |
| 5 | **Next offline batch date & online timetable** | Offline `isoDate: null` (shows fallback `"announced soon"`); 4 Dec 2026 online timetable marked `[TO CONFIRM per batch]`. |
| 6 | **Recommended students count, reviews & founding year** | **RESOLVED:** Confirmed by R2R at **530+** recommended students (`confirmed: true`) and **148 Google reviews**. Using `"Teaching since 2019"` instead of conflicting `"4+ Years"`. |
| 7 | **Mentor spellings, headshots, Saloni Kaintura & 1-liners** | Using `Sachin Jangir` and `Anushka Gusain`, initials avatars until headshot approval, Saloni excluded from mentor grid, `approach: null`. |
| 8 | **1:1 counselling standalone & feedback process** | Not listed as a standalone product; FAQ #6 notes `[TO CONFIRM]` on exact feedback cadence. |
| 9 | **Course validity / access duration** | Not stated on Graphy; omitted until R2R supplies exact validity. |
| 10 | **Full street address & brand email** | Placeholder `hello@r2rssb.com [TO CONFIRM]` and `"Patel Nagar, near Patel Nagar Metro Station Gate No. 4, New Delhi"`. |
| 11 | **Student story & photo consent** | Name-only Signature Story cards linking to existing R2R blog posts; zero fabricated portraits. |
| 12 | **Callback destination & GA4 / Clarity IDs** | `.env.example` documents `CALLBACK_WEBHOOK_URL`, `RESEND_API_KEY`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`. |
| 13 | **WordPress blog & DNS migration** | **DEFERRED (Phase 2):** Blog links point directly to `https://r2rssb.com/...`; reverse-proxy rewrite strategy preserved in `docs/03-strategy.md`. |
| 14 | **Vector SVG logo** | Using original badge PNG (`r2r-logo.png`); SVG still pending from R2R. |
