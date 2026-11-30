# Stage 3: Homepage Strategy, Architecture & Final Copy

---

## 1. Brand Positioning & Core Belief

- **Core Belief:** *At R2R, every aspirant deserves to be understood, guided and given the attention needed to work towards becoming an officer.*
- **Target Visitor Takeaway:** *"This institute understands what I need. I'd like to speak with their mentors."*
- **Positioning Statement:** R2R rejects one-size-fits-all SSB templates. Through capped 15-student offline batches, approachable one-on-one mentor conversations, and feedback grounded in each candidate's own responses, R2R helps aspirants understand their strengths, pinpoint what is holding them back, and prepare with clear direction.
- **Voice Guardrails:** Human, disciplined, encouraging, plain English, second-person ("you"). Zero hype words (*transform, revolutionary, proven formula, No. 1*), zero recommendation guarantees, zero fake urgency.

---

## 2. StoryBrand SB7 Map

| SB7 Element | R2R Homepage Application |
|---|---|
| **Character** | An Indian Armed Forces aspirant (first-timer or repeater) preparing for SSB. |
| **External Problem** | Preparing without knowing their specific shortcomings across Screening, Psychology, GTO, or Interview. |
| **Internal Problem** | *"I keep trying, but I don't know what I'm doing wrong."* Self-doubt after screen-outs or conference-outs. |
| **Philosophical Problem** | No two aspirants have the same life story or personality—so their preparation shouldn't be identical. |
| **Guide (Empathy)** | Mentors who have sat in the candidate's chair themselves and understand how frustrating generic advice feels. |
| **Guide (Authority)** | 5.0 ★ Google rating (135 reviews), Founder Shashank Rai (AIR 19 CDS-1 2018, recommended twice, teaching since 2019), 5 specialist mentors with verified ranks, and `400+ recommended students` `[TO CONFIRM]`. |
| **Plan (3 Steps)** | 1. **Understand yourself** → 2. **Understand what you're practising** → 3. **Develop with direction** (preceded by Step 0: Say Hi on WhatsApp). |
| **Direct CTA** | **Talk to a Mentor** (opens WhatsApp `wa.me/<whatsappNumber>?text=Hi`). |
| **Transitional CTA** | Free 5-day SSB Workshop · CDS/NDA Preparation Roadmap · Free YouTube sessions · Real student stories. |
| **Failure (Stakes)** | Without specific feedback on your own responses, the next attempt risks looking like the last one. |
| **Success** | Walking into your SSB self-aware, calm, and clear on what you have worked on—giving yourself your best honest preparation (never a guarantee). |

---

## 3. Persona Journeys

| Persona | Primary Question / Anxiety | Where Homepage Guides Them |
|---|---|---|
| **First-time aspirant** | "Where do I start? What happens in the 5 days?" | Hero → 3-Step Plan (S6) → Path Selector (*First attempt*) → Offline or Live Online Complete Batch (S7) → Free Workshop/Roadmap (S11) if still exploring. |
| **Screened-out candidate** | "Why did I not clear Day 1 PPDT/OIR?" | Problem mirror (S4) → Path Selector (*Screened out*) → Highlights **MSI: Mission Screen In** (`₹1,280 incl. GST`) + Complete Batches + **Talk to a Mentor**. |
| **Conference-out candidate** | "I cleared Stage 1, so what went wrong in Psych/GTO/Interview?" | Path Selector (*Conference out*) → **Talk to a Mentor** first + targeted live modules (**Sixth Sense**, **Sahyog**, **Prastuti**) → **Abhishek** & **Nitu** stories (S8). |
| **Repeater (multiple attempts)** | "Am I repeating blind mistakes? Will anyone actually listen to my case?" | S4 Empathy → S5 1:1 Feedback → S7 Path Selector (*Repeater*) → **Nitu**, **Ankit Dhaka**, **Yash Tanwar**, **Karan**, **Manish**, **Komal Yadav** stories (S8) → **Talk to a Mentor**. |
| **Parent (decision-maker)** | "Is this legitimate, safe, transparent on fees, and honest?" | Proof Strip (S3) → Offline batch transparency (`₹18,000`, `9 AM–5 PM`, optional accommodation details, Patel Nagar Metro Gate No. 4) → Mentors with real credentials (S9) → Google Reviews (S10) → Honest FAQ ("No guarantee", S12). |

---

## 4. Navigation & CTA Hierarchy

### Sticky Navigation (`S1`)
- **Left:** R2R circular badge logo + wordmark (`R2R · Road to Recommendation`).
- **Center (Desktop):** `Programmes` (`#programmes`) · `Our Approach` (`#approach`) · `Success Stories` (`#stories`) · `Mentors` (`#mentors`) · `FAQ` (`#faq`) · `Blog` (`https://r2rssb.com/blog/`, external/proxied). Active section highlighted via IntersectionObserver.
- **Primary CTA (everywhere):** `Connect with us` (opens WhatsApp)
- **Site-wide Tagline:** `"Where Every Student Matters."`
- **Mobile:** Logo + compact **Talk to a Mentor** button + Hamburger menu button (`aria-expanded`, opens accessible full-screen Sheet with focus trap and `Esc` close).

### CTA Hierarchy (Consistent Rules)
1. **Primary Direct CTA (same label & green button style everywhere):** `Talk to a Mentor` → `https://wa.me/<whatsappNumber>?text=Hi` (tracked with `location`: `nav | hero | plan | programmes | stories | final | mobile_bar`). Visible phone number displayed beside desktop CTAs for easy copy/dial.
2. **Secondary Navigation CTA:** `Explore Programmes` (outline/ink button in Hero & Final CTA; smooth-scrolls to `#programmes`).
3. **Store / Self-Enrol CTA:** `Enrol on Graphy` / `View on Graphy` (for Live Online batch, individual modules, and recorded courses).
4. **Transitional CTAs (S11):** Free 5-day Workshop, CDS/NDA Roadmap, YouTube `@r2rssb` (zero-pressure entry).
5. **Fallback CTA (S13 + Mobile Bar):** Click-to-call (`tel:+917484058164`) + Callback Request Form (React Hook Form + Zod).

---

## 5. WordPress Blog Coexistence (Deferred to Phase 2)

**Current Decision:** WordPress (`r2rssb.com/blog/` and all root-level Signature Story post URLs) stays untouched for now and will be addressed in a later phase.

- **Immediate Homepage Integration:** All `Blog` links (Navigation `S1`, Footer `S14`) and all 7 Signature Story `"Read the full story"` links (`S8`) point directly to the live WordPress URLs on `https://r2rssb.com/...`.
- **Phase 2 Recommendation (kept on record for when you revisit hosting/DNS):** When ready to deploy the Next.js homepage at the apex domain `r2rssb.com`, move WordPress to an origin subdomain (`wp.r2rssb.com`) and configure Next.js `rewrites()` on Vercel for `/blog`, `/wp-content/:path*`, and existing post slugs so every existing SEO URL continues returning `200 OK` on `r2rssb.com`. *(Requires Hostinger/DNS access later.)*

---

## 6. Homepage Content Strategy & Section Rhythm

| # | Section | Layout Rhythm (No Two Adjacent Match) | Background |
|---|---|---|---|
| **S1** | Sticky Navigation | Full-width compact bar (logo, 6 links, 1 CTA + Login) | Off-white / translucent |
| **S2** | Hero | Asymmetric split: Dominant copy & CTA left + graded classroom photo (`12.41.04.jpeg`) right | Warm Paper (`#FAF8F3`) |
| **S3** | Proof Strip | Slim 4-column horizontal metric band with vertical hairline dividers | Deep Navy (`#0F1E2E`) |
| **S4** | Aspirant's Problem + Stakes | Editorial left-aligned intro + vertical quote-list of 5 candidate voices (NOT cards) | Warm Paper (`#FAF8F3`) |
| **S5** | The R2R Difference | 3 alternating split rows: 15-seat "you" diagram + real classroom & 1:1 photos | Soft Sand (`#F2EFE7`) |
| **S6** | The R2R Approach (3-Step Plan) | Entry badge (Step 0) + connected 3-step horizontal timeline (vertical stepper on mobile) + CTA | Deep Navy (`#0F1E2E`) |
| **S7** | Find Your Path & Programmes | Interactive 4-persona chip bar → 2 flagship cards → 4 compact module tiles → quiet recorded strip | Warm Paper (`#FAF8F3`) |
| **S8** | Signature Stories | Editorial asymmetric layout: 1 large featured story (Nitu) + 2 companion stories (Abhishek, Ankit) + 4 text links | Soft Sand (`#F2EFE7`) |
| **S9** | Mentors | Clean 6-card grid (Shashank Rai anchored first/wider on tablet/desktop) with initials badges | Warm Paper (`#FAF8F3`) |
| **S10** | Reviews & Video Feedback | Google 5.0 ★ summary + 6 concise review excerpts + 1 lite-youtube testimonial facade (Navdeep Bisht / podcast) | Deep Navy (`#0F1E2E`) |
| **S11** | Transitional CTA | Calm horizontal 3-column free-resource band + secondary links row | Soft Sand (`#F2EFE7`) |
| **S12** | FAQ | 2-column desktop (sticky intro left, accessible accordion right) | Warm Paper (`#FAF8F3`) |
| **S13** | Final CTA + Callback Fallback | Split closing band: Final encouragement + WhatsApp/Call left, Callback Form card right | Deep Navy (`#0F1E2E`) |
| **S14** | Footer | Structured 4-column footer + legal links + copyright | Deepest Ink (`#09131D`) |
| — | Persistent Mobile Bar | Fixed bottom bar (`md:hidden`): WhatsApp (primary) + Call; visible between S2 and S13 | Paper / Green + Ink |

---

## 7. Final Section-by-Section Copy (for Approval)

> *Note: Every `[TO CONFIRM]` item is stored in `content/site.ts` and rendered with a clear, honest configuration fallback or visible placeholder note where required.*

### S1. Navigation
- **Links:** `Programmes` · `Our Approach` · `Success Stories` · `Mentors` · `FAQ` · `Blog`
- **Actions:** `Talk to a Mentor` (Primary CTA) · `Login` (Graphy)

### S2. Hero
- **Eyebrow:** `Where Every Individual Matters`
- **H1:** `Your SSB journey is personal. Your preparation should be too.`
- **Subheadline:** `Small offline batches, one-on-one mentor interaction, and honest feedback on your own responses—so you understand your strengths and work on what's actually holding you back.`
- **Primary CTA:** `Talk to a Mentor`
- **Secondary CTA:** `Explore Programmes`
- **Micro-reassurance:** `Free first conversation · No obligation` *(`[TO CONFIRM]` via config)*
- **Photo (`12.41.04.jpeg`):** Alt: *"Small SSB classroom batch of seven aspirants listening to a mentor beside a whiteboard on personality development factors at R2R Delhi."*

### S3. Proof Strip
1. **`5.0 ★` on Google** — `Based on 148 reviews` *(links to Google profile)*
2. **`530+` recommended students** *(confirmed by R2R)*
3. **`AIR 19` · Recommended twice** — `Founder Shashank Rai (CDS-1 2018, teaching since 2019)`
4. **`Max 15` students per batch** — `Offline Delhi classroom cap`

### S4. The Aspirant's Problem + Stakes
- **Eyebrow:** `Sound familiar?`
- **H2:** `Preparing for SSB is hard. Knowing what to improve is harder.`
- **Intro line:** `Most aspirants aren't short on effort. They're short on specific feedback.`
- **Aspirant voices (3 stage voices paired beside classroom reflection photo, key pain points highlighted):**
  1. *First Attempt:* `"I've read the theory, but I still don't know **how to approach each test** as myself."`
  2. *Screened Out:* `"Everyone gives generic tips—I still don't know why I got **screened out on Day 1**."`
  3. *Repeater:* `"I keep repeating the same patterns—nobody reviews **my TAT stories or interview answers**."`
- **Full-width stakes strip:** *`Without specific feedback on your own responses, the next attempt can look a lot like the last one.`* + `"See why R2R is different ↓"`

### S5. The R2R Difference
- **Eyebrow:** `The R2R Difference`
- **H2:** `No two aspirants are the same. Neither is our mentoring.`
- **Subhead:** `Three commitments that keep every session focused on you, not a batch script.`
- **3-Column "Pain → R2R Fix" Strip (zero paragraphs, photo-led):**
  1. **01 (`Crowded hall → Max 15 offline`):** Small batches built so you actually speak (`Speak daily` · `GDs every session` · `Observed individually`) + photo `12.41.10`.
  2. **02 (`Generic tips → 1:1 mentor context`):** Your story, gap years & background heard (`Your context understood` · `Gap-year clarity` · `No scripted answers`) + photo `12.41.02`.
  3. **03 (`Blind repeats → Your own work reviewed`):** Direct feedback on TAT, GTO & Interview (`TAT, WAT, SRT & SD reviewed` · `Mock interview feedback` · `Track real progress`) + photo `12.40.57`.
- **Footnote:** `Online batches also keep limited seats so every student gets live speaking time.`

### S6. The R2R Approach (3-Step Plan)
- **Eyebrow:** `How preparation works`
- **H2:** `Understand yourself. Understand what you are practising. Develop with direction.`
- **Step 0 (Entry Badge):** `Start with a simple "Hi" on WhatsApp — tell us your entry, attempt history, and what feels unclear.`
- **01 · Understand yourself:** `Speak with a mentor about your background, past attempts, and where you currently stand—before jumping into drills.`
- **02 · Understand what you're practising:** `Learn what Screening, Psychology, GTO, and the Personal Interview actually assess, and get direct feedback on your own responses.` *(`[TO CONFIRM]` exact practice wording with R2R)*
- **03 · Develop with direction:** `Work on your specific improvement areas with mentor guidance and track how your judgement and clarity evolve.`
- **CTA after plan:** `Talk to a Mentor`

### S7. Find Your Path & Programmes
- **Eyebrow:** `Programmes`
- **H2:** `Wherever you are in your SSB journey, there's a way forward.`
- **Step 1 — Path Selector:**
  - *All Programmes* (default — everything visible)
  - *First attempt:* `New to SSB? Start with a Complete Batch (Offline in Delhi or Live Online) to build clarity across all four stages.`
  - *Screened out:* `Focus on Stage 1 Screening first with MSI: Mission Screen In (PPDT), or join a Complete Batch for full-process guidance.`
  - *Conference out:* `Talk to a mentor to pinpoint your exact gap, then target Psychology (Sixth Sense), GTO (Sahyog), Interview (Prastuti), or a Complete Batch.`
  - *Repeater:* `Speak with a mentor before choosing a batch—see how repeaters worked on fresh perspective rather than repeating old patterns.`
- **Step 2 — Two Flagship Programmes:**
  1. **Offline Complete SSB Batch (New Delhi)**
     - *For:* Aspirants who want in-person classroom practice in a small, focused group.
     - *Details:* `15 days · 9 AM – 5 PM · Max 15 students (offline cap)` · `Patel Nagar, near Metro Gate No. 4, New Delhi`
     - *Fee:* `₹18,000` (`₹2,000` registration included to reserve your seat) · Optional accommodation: `₹8,000` (food not included).
     - *Next Batch:* Configured from `content/site.ts` (since 16 Oct 2026 has passed, fallback reads: `"New batch dates announced soon. Ask us on WhatsApp."`).
     - *Covers:* Screening, Psychology, GTO, and Personal Interview with direct classroom feedback.
     - *CTA:* `Ask about the offline batch` (opens WhatsApp)
  2. **Live Online Complete SSB Batch (Graphy)**
     - *For:* Aspirants preparing from home who want live mentor interaction plus recordings.
     - *Details:* `15 days · Live classes + recordings · Strictly limited seats for focused attention` · `Next batch: 4 Dec 2026` *(hidden automatically if past)*
     - *Fee:* **`₹12,037`** (`incl. GST & internet charges` · `List price ₹14,999`)
     - *Covers (5 courses bundled):* `Prastuti (Personal Interview) · Sixth Sense (Psychology) · Sahyog (GTO) · MSI: Mission Screen In (PPDT) · Practice Material for SSB` + One-on-One Mentorship & Personalised Reviews.
     - *Daily Timetable (from Oct 2026 schedule, `[TO CONFIRM for each new batch]`):* `7–9 AM Interview · 2–4 PM GTO · 7–9 PM Screening · 9–11 PM Psychology`
     - *CTA:* `Enrol on Graphy` + secondary link `Have questions? Chat with us` (WhatsApp)
- **Step 3 — Need help with one area? (Live Online Modules — 4 Dec 2026 Batch):**
  - *Note displayed:* `Provisional GST-inclusive figures (18% GST added to Graphy base prices) — [TO CONFIRM with R2R].`
  - **MSI: Mission Screen In (Screening / PPDT):** `Focuses on Stage 1 PPDT perception, story structure, and group discussion. Instructors: Shashank Rai & Saloni Kaintura.` · `₹1,280 incl. GST` (list `₹1,500`) · `View on Graphy`
  - **Sixth Sense (Psychology):** `Focuses on TAT, WAT, SRT, and Self Description connected to your real life. Instructors: Shashank Rai and team.` · `₹4,900 incl. GST` (list `₹5,999`) · `View on Graphy`
  - **Sahyog (GTO):** `Focuses on Group Testing tasks, group dynamics, and practical problem-solving. Instructors: Shashank Rai & Sachin Jangir.` · `₹3,200 incl. GST` (list `₹5,999`) · `View on Graphy`
  - **Prastuti (Personal Interview):** `Focuses on self-introspection, PIQ clarity, and mock interview sessions. Instructors: Shashank Rai and team.` · `₹3,200 incl. GST` (list `₹5,999`) · `View on Graphy`
  - *Helper link:* `Not sure which area needs work? Ask a mentor` (WhatsApp)
- **Step 4 — Prefer to learn at your own pace? (Recorded Courses on Graphy):**
  - Compact quiet list: `[Recorded] Complete SSB Preparation (4 courses) — ₹8,999` · `MSI (PPDT) — ₹600` · `Sixth Sense (Psychology) — ₹3,999` · `Sahyog (GTO) — ₹3,999` · `Prastuti (Interview) — ₹3,999` · `Practice Material for SSB — ₹83.90` (all link to Graphy).

### S8. Signature Stories
- **Eyebrow:** `Success Stories`
- **H2:** `Real aspirants. Real journeys.`
- **Subhead:** `Understand yourself. Understand what you are practising. Develop with direction.`
- **Featured Story — Nitu (Recommended in 7th attempt after 4 screen-outs & 3 conference-outs):**
  - *Where she started:* Returning to SSB after four screen-outs and three conference-outs.
  - *What she struggled with:* Repeated setbacks caused her to overthink and second-guess her own responses in TAT and Self Description.
  - *What she worked on:* Reviewing her actual responses with detailed feedback, revising notes deliberately, and trusting her own judgement instead of relying on scripts.
  - *Outcome:* Recommended in her 7th SSB attempt.
  - *Takeaway:* Feedback that develops judgement, not dependence. → `Read the full story`
- **Story 2 — Abhishek (Recommended in 5th attempt — AFCAT 2 2025):**
  - *Where he started:* Understood Psychology concepts in theory, preparing for his 5th attempt.
  - *What he struggled with:* Knowing what to adjust in his own TAT stories, Self Description, and interview presentation.
  - *What he worked on:* Joined the Psychology Batch and opted for one-to-one counselling reviewing specific story actions, emotions, realism, and conclusions.
  - *Outcome:* Recommended in his 5th attempt (AFCAT 2 2025).
  - *Takeaway:* Theory turned into practical, individual feedback. → `Read the full story`
- **Story 3 — Ankit Dhaka (Recommended in 7th attempt):**
  - *Where he started:* Four-year English literature graduate with a gap in his academic timeline, after earlier screen-outs.
  - *What he struggled with:* Anxiety about how his academic choices and gap year would be perceived in the Personal Interview.
  - *What he worked on:* Guided by Rahul Sir to examine the genuine reasons behind his choices rather than concealing them.
  - *Outcome:* Recommended in his 7th SSB attempt.
  - *Takeaway:* Understand and own your personal story. → `Read the full story`
- **More Documented Journeys (compact links):**
  - **Karan** — Recommended in 7th attempt (CDS OTA 126): *Prepared naturally across Psychology, GTO, and Interview while managing a job.*
  - **Yash Tanwar** — Coast Guard recommendation in 10th attempt after 8 screen-outs: *Learned from each attempt without letting past outcomes define him (medical status separate).*
  - **Manish** — Recommended via CDS IMA 161 in 5th SSB attempt after an earlier medical rejection: *Re-engaged with group dynamics and Psychology with a fresh approach.*
  - **Komal Yadav** — Recommended via AFCAT 1 2026 in 6th attempt: *Focused on developing genuine personality habits rather than manufacturing one.*
- **Disclaimer:** `Recommendation decisions are made by the SSB board. Medical fitness and joining are separate processes.`
- **Repeated Primary CTA:** `Want to understand what you need to work on?` → `Talk to a Mentor`

### S9. Mentors
- **Eyebrow:** `Meet Your Mentors`
- **H2:** `Mentors who've sat where you're sitting.`
- **Subhead:** `Guidance from recommended candidates who remember the pressure of the testing hall.`
- **Order (exact per prompt):**
  1. **Shashank Rai** — `Founder` · `AIR 19 (CDS-1 2018) · Recommended Twice (Indian Army) · Teaching since 2019`
  2. **Neha Vasishth** — `Psychology & Screening Mentor` · `Recommended Thrice · Master in Health Administration`
  3. **Anushka Gusain** — `Interview Mentor` · `AIR 137 & 194 · Recommended Twice` *(`[TO CONFIRM]` spelling)*
  4. **Rahul Sharma** — `Interview Mentor` · `JAG-35 AIR 9 · Lawyer by profession`
  5. **Jitesh** — `International Relations & GK Mentor` · `Masters in Defence and Strategic Studies`
  6. **Sachin Jangir** — `Group Testing (GTO) Mentor` · `NDA AIR-128 & IMA-140` *(`[TO CONFIRM]` spelling)*
- *(Initials placeholders used for photos until R2R approves headshots; optional one-line teaching approach slot in config `[TO CONFIRM]`.)*

### S10. Reviews & Video Feedback
- **Eyebrow:** `Independent Reviews`
- **H2:** `5.0 ★ from 148 Google reviews.`
- **Link:** `View all reviews on Google` (`https://maps.google.com/?cid=15046473334606419740`)
- **Curated Excerpts (from real Google reviews on `r2rssb.com`, ≤40 words each, zero unverified claims):**
  - **Dipanshu:** `"Had an amazing PPDT session. Got to know about my shortcomings and areas which I need to improve."` — *Google review*
  - **Yash:** `"The instructors guide us patiently through every task... Psych sessions help you dig deeper into your own thoughts, and detailed interview feedback helped me feel prepared."` — *Google review*
  - **Kaushal:** `"Before coming here I was confused by misinformation. Here your shortcomings are discussed honestly—connecting major areas with TAT, WAT, SRT and SD made all the difference."` — *Google review*
  - **Vansh:** `"Best not just for SSB, but for life also. All the minute details were taught with examples and practice."` — *Google review*
  - **Kamal:** `"Shashank sir taught us how Psychology is connected with your life, thoughts, and emotions—helping in WAT, SD, and Interview."` — *Google review*
  - **Sneha:** `"The environment is learning oriented. They address your individual issues by giving personal one-on-one attention and constructive interview feedback."` — *Google review*
- **Video Testimonial (Lite YouTube Facade — loads only on click):**
  - `Navdeep Bisht & Recommended Candidates on YouTube (@r2rssb)` (embedded via lightweight facade thumbnail using YouTube ID from Graphy / channel link).

### S11. Transitional CTA
- **Eyebrow:** `Not ready to talk yet?`
- **H2:** `Start here, for free.`
- **Subhead:** `Explore how R2R teaches before you ever book a batch.`
- **3 Free Cards:**
  1. **Free SSB Workshop (5 Days Live)** — `Five live introductory sessions covering how to approach SSB without guesswork.` → `Join Free on Graphy`
  2. **CDS / NDA SSB Preparation Roadmap** — `A structured roadmap to orient your self-preparation by entry and stage.` → `View Roadmap on Graphy`
  3. **Free Sessions on YouTube** — `Watch psychology breakdowns, interview insights, and candidate podcasts.` → `Watch @r2rssb`
- **Secondary Links:** `Upcoming Webinars` · `Download R2R Brochure` · `Success Stories Course`

### S12. FAQ
- **Eyebrow:** `Common Questions`
- **H2:** `Clear answers before you reach out.`
- **14 Accessible `<details>` / Accordion Questions (all strictly verified):**
  1. What makes R2R different from other SSB coaching institutes?
  2. What is the maximum batch size for offline and online batches?
  3. How much does the Live Online Complete batch cost? (`₹12,037 incl. GST & internet charges` for 5 courses, 15 days, live + recordings.)
  4. Can I join just one area, such as Interview or GTO?
  5. Is one-on-one mentor interaction available?
  6. How does individual feedback work? *(`[TO CONFIRM]` placeholder note)*
  7. Which SSB tests are covered?
  8. Are online programmes and recordings available?
  9. What does the offline batch in Delhi cost, and what about accommodation?
  10. What are the batch timings?
  11. Which course suits a first-time candidate?
  12. Can repeaters join R2R?
  13. Where is the offline institute located?
  14. Do you guarantee SSB recommendation? *(Honest "No" + explanation of what R2R does.)*

### S13. Final CTA + Callback Form Fallback
- **Eyebrow:** `Take the first step`
- **H2:** `Your journey deserves personal guidance.`
- **Support copy:** `Say hi on WhatsApp. We'll understand where you are, answer your questions, and set up a call with a mentor.`
- **Primary CTA:** `Talk to a Mentor` (with visible WhatsApp number beside it)
- **Secondary CTA:** `Explore Programmes` + Click-to-call `+91 74840 58164`
- **Callback Form ("Prefer a phone call instead?"):**
  - Fields: `Name*`, `Mobile Number*` (10-digit Indian mobile validation), `Current SSB Stage*` (*First attempt / Screened out / Conference out / Repeater*), `Programme of Interest` *(optional)*, `Message` *(optional)* + hidden honeypot field.
  - Consent: `We'll contact you about SSB preparation. See our Privacy Policy.`
  - Submit button: `Request a Callback`

### S14. Footer
- **Brand:** R2R badge + `"Road to Recommendation — Where Every Individual Matters"`
- **Columns:** Quick Links (`Programmes`, `Our Approach`, `Success Stories`, `Mentors`, `FAQ`, `Blog`, `Webinars`, `Login`) · Programmes (`Offline Batch`, `Live Online Complete`, `Individual Modules`, `Recorded Courses`, `Free Resources`) · Contact (`+91 74840 58164`, WhatsApp, `[TO CONFIRM]` Brand Email, `Patel Nagar, near Metro Gate No. 4, New Delhi` + Google Maps link) · Social (`YouTube`, `Instagram`, `Telegram`)
- **Bottom Bar:** `Privacy Policy` · `Terms of Use` · `Refund Policy` · `© 2026 R2R — Road to Recommendation`
