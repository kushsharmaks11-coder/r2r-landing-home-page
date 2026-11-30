# Stage 1: Current Site & Asset Audit — R2R (Road to Recommendation)

**Audited:** `https://r2rssb.com/` (WordPress + Elementor) · `https://r2rssb.graphy.com/` (Graphy LMS) · Local project `Images/` (17 photos) · `R2R_New_Signature_Stories_SB7_Team.pdf`

---

## 1. Technical Setup & Architecture
| Property | Current State (`r2rssb.com`) | Current State (`r2rssb.graphy.com`) |
|---|---|---|
| **Platform** | WordPress 7.1.5 + Elementor 4.4.1 | Graphy LMS (white-label course storefront) |
| **Hosting / CDN** | Hostinger (`cdn-reach.hostinger.com` reference in head) | Graphy CloudFront (`d502jbuhuh9wk.cloudfront.net`) |
| **Analytics / SEO** | Google Site Kit 1.187.0, GTM tag; `<title>` is simply `r2rssb.com` (unoptimized) | Basic Graphy meta tags (`Road to Recommendation`) |
| **Reviews Integration** | `widget-google-reviews` plugin loading Google Place `ChIJ9_ci-Mx_OgIRHFeaN8fPz9A` | Inline testimonial carousel (7 long text reviews) |
| **Video** | YouTube channel links (`youtube.com/@r2rssb`) | Embedded YouTube `<iframe>`s (`tfrAXD6-viM`, `LR9gHswjpMk`, `3dWxD_s4qYc`, `rbjhWzvsG-s`, `woNhl4F1q0g` autoplay muted loop) |
| **Navigation** | Top utility bar (`+91 7484058164`, `shashankrai434@gmail.com`, Brochure) + Nav (`Home`, `Courses`, `Webinars`, `Blog`, `Practice Material`, `Contact`, `Login`, social icons) | Identical header + Cart drawer (`Cart (0 Items)`), `Courses`, `Blog`, `Webinars`, `Practice Material`, `Contact`, `Login` |

---

## 2. Pages & Content Inventory

### Existing Pages (to preserve / link until rebuilt)
- **WordPress (`r2rssb.com`):**
  - `/` (Homepage — target of this redesign)
  - `/blog/` (Active SSB articles, GD/Lecturette notes, and **all 7+ recommended student signature stories** at root-level post slugs such as `/ankit-dhakas-ssb-journey-from-a-gap-year-in-bachelors-five-consecutive-screen-outs-to-recommendation-in-his-7th-attempt/`)
- **Graphy (`r2rssb.graphy.com`):**
  - Store & Courses: `/s/store`, `/s/store/courses/Live%20Courses`, `/s/store/courses/Recorded%20Courses`
  - Webinars / Sessions: `/sessions`
  - Practice Material: `/s/pages/practice-material`
  - About Mentors: `/s/pages/about-mentors#p1` .. `#p6`
  - Legal & Info: `/aboutus`, `/termsofuse`, `/privacypolicy`, `/refundpolicy`, `/faqs`, `/contact`
  - Student Login / Dashboard: `/s/dashboard`

### Brand Assets
- **Logo:** Circular badge with green laurel wreath, blue sky/sea panel, road leading to a soldier figure, 5 gold stars at top, `ROAD TO RECOMMENDATION` arc text and `R2R` at bottom.
  - Live PNG URL: `https://r2rssb.com/wp-content/uploads/2026/02/672b589289142679bcbd3ff8.png` (and `150x150` crop; CloudFront copy on Graphy).
  - **Gap:** No vector SVG exists yet (`[TO CONFIRM]` — ask R2R for an SVG).
- **Tagline (already on site):** *"Where Every Individual Matters"*
- **Brand Thread (Signature Stories PDF):** *"Understand yourself. Understand what you are practising. Develop with direction."*

### Photography Audit (`Images/` — 17 local photos vs. live site)
Live site currently uses generic banners (`ChatGPT-Image-Feb-24-2026...png`, `Road-to-recommendation-10-1-scaled.webp`, numbered `6-scaled.png`–`31-scaled.png`, and `pexelspramodtiwari` stock on Graphy). Replacing those with the authentic `Images/` set is a major credibility upgrade:

| Local Filename(s) | Subject | Audit Status & Required Processing |
|---|---|---|
| `WhatsApp Image 2026-11-28 at 12.41.04.jpeg` | Mentor teaching "Personality Dev Factors" to ~7 seated students; Capt. Vikram Batra poster & R2R monitor logo visible | **Use as Hero.** Correct exposure/warmth slightly; export WebP/AVIF. |
| `12.41.08.jpeg`, `12.41.06.jpeg`, `12.41.10 - Copy.jpeg` | Small-batch classroom angles showing engaged students and mentor | **Use in S5 (R2R Difference).** Natural exposure/shadow lift. |
| `12.40.53.jpeg` | 5 students seated writing notes in blue desk-chairs | **Use (horizontal orientation OK).** Exposure lift. |
| `12.40.49.jpeg`, `12.40.51.jpeg` | Students writing notes in class | **Use in S5/S6.** **Rotated 90° CCW** — rotate 90° CW + exposure lift. |
| `12.40.55.jpeg`, `12.40.57.jpeg`, `12.41.02.jpeg` | Mentor listening/reviewing sheet with R2R logo on monitor behind him | **Use in S5/S6 (1:1 & feedback).** **Rotated 90° CCW** — rotate 90° CW + exposure lift. |
| `12.40.40.jpeg`, `12.40.42.jpeg`, `12.40.44.jpeg`, `12.40.46.jpeg`, **`12.40.48.jpeg`** | Whiteboard showing internal sales/CRM lead pipeline ("Lead arrives → Pipeline... New enquiry... Calls due") | **AVOID ALL FIVE.** Note: `12.40.48.jpeg` also shows the exact same lead-pipeline whiteboard and must be excluded alongside `40/42/44/46`. |

- **Missing photography (to request from R2R):** Approved mentor headshots, outdoor GTO group-task photos, a 1:1 session showing both faces, and consented student portraits.

---

## 3. Programmes, Pricing & Conversion Audit
- **Offline Complete SSB Batch (Delhi):** Flagship (15 days, 9 AM–5 PM, max 15 students, ₹18,000 incl. ₹2,000 registration; optional ₹8,000 accommodation excl. food) is **not clearly presented as a structured product card on the current homepage**. Last advertised date (16 Oct 2026) has passed.
- **Live Online Complete Batch (4 Dec 2026):** Graphy listing shows ₹11,750 (list ₹14,999), 5 courses bundled, 15 days, live + recordings; **confirmed all-inclusive payable total is ₹12,037 (including GST & internet charges)**. Currently, `r2rssb.com` shows an older `₹9,321.19` figure (pre-GST!) and Graphy still retains an expired `18 Nov 2026` listing.
- **Individual Live Modules:** Pre-GST decimals on Graphy (`₹1,084.75`, `₹4,152.54`, `₹2,711.86`) look like broken pricing in a B2C homepage. Adding 18% GST yields clean round figures (`₹1,280`, `₹4,900`, `₹3,200`) — marked `[TO CONFIRM]`.
- **Conversion flow:** Currently fractured across `Courses`, `Enroll Now`, `Go ahead`, `Let's Go`, `Watch More`, `Brochure`, phone numbers (`+91 7484058164`, `+91 8178468749`), and personal Gmail (`shashankrai434@gmail.com`). There is **no unified WhatsApp-first CTA** on `r2rssb.com`, and **no fallback callback form**.

---

## 4. Mentors & Social Proof Audit
- **Mentors on `r2rssb.com`:** Shashank Rai, Neha (surname *Vasishth* verified from Graphy), Anushka Gusain (spelled *Anshika* on Graphy), Sachin Jangir (spelled *Jagir* on WP homepage, *Jangir* on Graphy), Jitesh, Rahul Sharma. Saloni Kaintura appears as co-instructor on Live MSI only.
  - Mentor images on live site (`RkstEshashybhaismiling.jpg`, `XexQ5file.png`, `WhatsApp-Image-2025-11-01...`) require R2R approval before reuse; default to initials placeholders until approved.
- **Credibility & Compliance Risks Found on Current Site:**
  - Contradictory claims: *"4+ Years of Experience"* conflicts with *"teaching since 2019"*.
  - Unsubstantiated claim: *"300+ Commissioned Officer"* (do not carry over without proof).
  - Dangerous claim inside raw Google review widget: Anil Singh's review states *"The selection rate here is 90%"* — **must be excluded** from homepage excerpts.
  - Google Reviews: Live site shows **5.0 ★ based on 135 reviews** (`Dipanshu Pal`, `vansh negi`, `Sneha`, `Kamal singh`, `kaushal kumar`, `YASH JHA` are genuine, detailed excerpts).
  - Heavy third-party Elementor Google Reviews widget + un-facaded YouTube iframes hurt mobile LCP and CLS.

---

## 5. Summary: Keep vs. Fix

| Keep (Verified Strengths) | Fix / Replace (Weaknesses) | Missing (`[TO CONFIRM]`) |
|---|---|---|
| Core tagline: *"Where Every Individual Matters"* | Duplicate hero banners + hype copy (*"Your Uniform Awaits!"*, *"proven training"*) | Dedicated AI-agent `whatsappNumber` |
| Google 5.0 ★ (135 reviews) + real student quotes | Conflicting/unverified stats (*"4+ years"*, *"300+ officers"*, *"90% selection"*) | Confirm *"400+ recommended"* & founding year |
| 6 verified mentors + credentials | Pre-GST decimal prices (`₹2,711.86`, `₹9,321.19`) & expired batches | Confirm individual module GST prices (`₹1,280 / ₹4,900 / ₹3,200`) |
| 7 real Signature Stories on WP blog | AI-generated hero images & Pexels stock | Next offline batch date & Dec online timetable |
| Active WP blog SEO URLs & Graphy checkout | Fractured CTAs (`Go ahead`, `Let's Go`, `shashankrai434@gmail.com`) | Brand email (`hello@r2rssb.com`), full Patel Nagar street address |
| Free Graphy workshop, roadmap & brochure | Un-facaded YouTube iframes & heavy WP review widget | Consent for student names/photos, mentor headshots & 1-liners, logo SVG, form destination & analytics IDs |
