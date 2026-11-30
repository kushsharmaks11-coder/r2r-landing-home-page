# R2R (Road to Recommendation) — Homepage Redesign: Final Build Prompt

> **How to use this prompt:** Give this whole file to the build agent, working in the project folder. Everything marked `[TO CONFIRM]` is an open fact. Build it as a configurable value with a visible placeholder. Never guess it.

---

## 0. ROLE AND HOW TO WORK

Act as a Senior Product Designer, CRO Specialist, UX Researcher, Brand Strategist and Senior Frontend Developer at the same time.

You are designing and building the **homepage** of **R2R (Road to Recommendation)**, an SSB coaching institute in New Delhi. It is a premium, trustworthy B2C homepage built to convert. Think like someone building an education brand people trust, not someone putting attractive components together.

**Do not start coding immediately.** Follow the stages in Section 13 in order. At the end of Stage 3 (Strategy) and Stage 4 (Wireframe), stop and present your output for approval.

**Scope:** the homepage only. Other pages (About, Programmes, Stories, Contact) are out of scope. Homepage links should point to the existing pages on r2rssb.com and r2rssb.graphy.com until those pages are rebuilt.

**The one belief the page must communicate:**
> At R2R, every aspirant deserves to be understood, guided and given the attention needed to work towards becoming an officer.

**The thought a visitor should leave with:**
> "This institute understands what I need. I'd like to speak with their mentors."

---

## 1. SOURCE MATERIAL IN THIS FOLDER

Read these before doing anything else:

| File | What it is | How to use it |
|---|---|---|
| `R2R_New_Signature_Stories_SB7_Team.pdf` | 7 real student journeys mapped to SB7, with messaging guardrails and the source blog URL for each | The main source for the Success Stories section and for brand voice. Follow its guardrails strictly. |
| `Steve_Krug_Don't_Make_Me_Think,.pdf` | The usability book | Apply its principles (Section 4B). |
| `Images/` (17 real photos) | Real R2R classroom photos | The only photography allowed. See Section 9.4 for which photos to use, which to avoid, and how to fix them. |
| `R2R_Signature_Stories_SB7_Playbook_Verified.pdf` | **The file is empty (0 bytes)** | Ignore it unless a working copy is supplied. |

Also study the live site before designing: https://r2rssb.com/ (WordPress + Elementor) and https://r2rssb.graphy.com/ (Graphy LMS: courses, checkout, login, webinars).

---

## 2. VERIFIED FACTS (THE ONLY FACTS YOU MAY PUBLISH)

**The one rule:** don't invent numbers, students, mentors, reviews, partnerships, guarantees, course details or ways of working. If a fact is not in this section, it is either `[TO CONFIRM]` or it does not go on the page.

Put every fact below in **one typed content file** (e.g. `content/site.ts`) so that R2R staff can update dates, fees and seat counts without touching any components.

### 2.1 Brand
- Name: **R2R — Road to Recommendation**
- Core philosophy and existing tagline: **"Where Every Individual Matters."** (already used on the current site)
- Brand thread (from the Signature Stories playbook): **"Understand yourself. Understand what you are practising. Develop with direction."**
- Location: **Patel Nagar, near Patel Nagar Metro Station Gate No. 4, New Delhi.** Full street address: `[TO CONFIRM]`
- Logo: a circular badge with a green laurel wreath, a blue sky/sea panel, a road leading to a soldier figure, and gold stars. Get the original logo file from r2rssb.com (`wp-content/uploads/2026/02/…png`) or ask R2R for an SVG.

### 2.2 Programmes

**A. Offline Complete SSB Batch (Delhi classroom). This is the flagship.**
- Duration: **15 days**
- Timings: **9 AM – 5 PM**
- Fee: **₹18,000**
- Registration: **₹2,000** to confirm a seat (included in the ₹18,000 fee)
- Accommodation: **₹8,000, optional, not included in the fee, food not included**
- Batch size: **maximum 15 students. This cap applies to OFFLINE batches only** (confirmed by R2R). The October 2026 batch was advertised at **10 seats**. Store both values in config: `maxBatchSize: 15` and `seatsThisBatch: 10`.
- Next batch date: `[CONFIG]`. The last advertised date was 16 Oct 2026, which has already passed.

**Pricing note (applies to everything on Graphy).** Graphy shows some prices with odd decimals. Each of them comes to a round figure once **18% GST is added**: ₹2,711.86 → ₹3,200 · ₹4,152.54 → ₹4,900 · ₹1,084.75 → ₹1,280 · ₹9,957.63 → ₹11,750. So these are **prices before GST**, not mistakes. Showing "₹2,711.86" on the homepage looks broken. **Show the round, GST-inclusive figure, with "incl. GST" beside it** `[TO CONFIRM with R2R that these round figures are what students actually pay]`. The 4 Dec live bundle is listed at a round ₹11,750 with no decimals, so whether that figure includes GST is also `[TO CONFIRM]`. Every price lives in config as `{ price, listPrice, gstInclusive }`.

**B. Live Online Complete SSB Batch (Graphy)**
- Current listing: **"[Live] Complete SSB Preparation 4th Dec 2026"**: **₹11,750** (list price ₹14,999). Next batch: **4 Dec 2026**.
- Enrol URL (it changes each batch, so keep it in config): `https://r2rssb.graphy.com/courses/Live-Complete-SSB-Preparation-4th-Dec-2026-6b09792874fec5080f6d4772`
- **It's a bundle of 5 courses:** Prastuti (Personal Interview) · Sixth Sense (Psychology) · Sahyog (GTO) · MSI, Mission Screen In (PPDT / Screening) · Practice Material for SSB
- Duration: **15 days**. Classes are **live, and recordings are also available.**
- Daily timetable, from the October 2026 batch flyer (show it; it tells visitors all four areas are covered) `[TO CONFIRM it is the same for each new batch]`:
  - 7–9 AM: Interview
  - 2–4 PM: GTO
  - 7–9 PM: Screening
  - 9–11 PM: Psychology
- Seats are "strictly limited" so mentors can give focused attention and personal feedback. **No numeric cap for online: never apply "max 15" to online batches.**
- The current site advertises for this course: "One on One Mentorship", "Personalised reviews and Feedbacks", "live sessions"

**C. Individual live online modules (4 Dec 2026 batch, Graphy). These let a candidate work on one specific area.**

| Module | SSB area | Price on Graphy (before GST) | GST-inclusive price to show | Instructors on the listing | URL |
|---|---|---|---|---|---|
| **MSI: Mission Screen In** | Screening (PPDT) | ₹1,084.75 (list ₹1,500) | ₹1,280 | Shashank Rai & Saloni Kaintura | `…/courses/Live-MSI---SSB-PPDT-4th-Dec-2026-6b0977cdf3ef3219c005ef47` |
| **Sixth Sense** | Psychology | ₹4,152.54 (list ₹5,999) | ₹4,900 | Shashank Rai and team | `…/courses/Live-Sixth-Sense-SSB-Psychology-4th-Dec-2026-6b09765a3bbaa1c9aeb5fae0` |
| **Sahyog** | GTO | ₹2,711.86 (list ₹5,999) | ₹3,200 | Shashank Rai & Sachin Jangir | `…/courses/Live-Sahyog---SSB-GTO-4th-Dec-2026-6b09773574fec5080f6d46e6` |
| **Prastuti** | Personal Interview (includes mock interview sessions) | ₹2,711.86 (list ₹5,999) | ₹3,200 | Shashank Rai and team | `…/courses/Live-Prastuti---4th-Dec-2026-SSB-Personal-Interview-6b0974cd78d3e6b028fa78a9` |

(The base URL is `https://r2rssb.graphy.com`.) Graphy doesn't show validity, timings or detailed inclusions for these modules. Don't invent them.

**D. Recorded (self-paced) courses on Graphy**
- [Recorded] Complete SSB Preparation (4 courses): ₹8,999 (list ₹9,999)
- [Recorded] Mission Screen In: SSB PPDT: ₹600 (list ₹1,500)
- [Recorded] Sixth Sense: SSB Psychology: ₹3,999 (list ₹5,999)
- [Recorded] Sahyog: SSB GTO: ₹3,999 (list ₹5,999)
- [Recorded] Prastuti: SSB Personal Interview: ₹3,999 (list ₹5,999)
- Practice Material for SSB: ₹83.90

**E. Free resources on Graphy (use these for the transitional CTA, S11)**
- **Free SSB Workshop: 5 days of live sessions** (`…/courses/Free-SSB-workshop---5-days-live-sessions-67fcd095bdfd8e1efdb18506`)
- **CDS/NDA SSB Preparation Roadmap** (`…/courses/CDS-NDA-SSB-Preparation-Roadmap-6810f560f2c5af77742ed56b`)
- **Success Stories: recommended candidates' journeys through SSB** (`…/courses/Success-Stories---Recommended-candidates-journey-through-SSB-686cb8e280b01e0e05e74cf0`)
- **R2R product brochure** (`…/products/Road-to-Recommendation---Product-Brochure-6906cffe5f541e440f7cfe71`)
- Webinars: https://r2rssb.graphy.com/sessions

**F. One-to-one counselling.** The blog post on Abhishek mentions a "Psychology Batch" and "one-to-one counselling", but no such product is on the store. Whether 1:1 counselling can be bought on its own: `[TO CONFIRM]`. Until it's confirmed, don't list it as a product.

**Never display a past batch.** The store still lists an expired "18 Nov 2026" bundle. The homepage reads batches from config and hides any batch whose date has passed.

### 2.3 Credibility

| Claim | Status |
|---|---|
| **400+ recommended students** | On the current site. **Use it** once R2R confirms it. |
| **Google rating 5.0, based on 135 reviews** | On the current site. **Use it**, and re-check the count at build time (it changes). Link to the Google profile. |
| Founder **Shashank Rai**: "AIR 19, CDS-1 2018 · Recommended twice (Indian Army, CDS entry)" · teaching since 2019 | On the current site. **Use it.** |
| "300+ Commissioned Officers" | **Do not use** unless R2R provides evidence. |
| "4+ Years of Experience" | Contradicts "teaching since 2019". **Do not use**; ask R2R for the correct founding year. |
| "90% selection rate" (from one student review) | **Never use.** |

### 2.4 Mentors (source: the "Meet Our Mentors" section on r2rssb.com, as R2R instructed)
Use these six, in this order:
- **Shashank Rai**: Founder · AIR 19 (CDS-1 2018) | Recommended Twice · teaching since 2019
- **Neha Vasishth**: Psychology & Screening Mentor · Recommended Thrice | Master in Health Administration *(her surname comes from the Graphy course listing)*
- **Anushka Gusain**: Interview Mentor · AIR 137 & 194 | Recommended Twice
- **Rahul Sharma**: Interview Mentor · JAG-35 AIR 9 | Lawyer by profession
- **Jitesh**: International Relations & GK Mentor · Masters in Defence and Strategic Studies
- **Sachin Jangir**: Group Testing (GTO) Mentor · NDA AIR-128 & IMA-140

Spelling notes: the homepage says "Sachin Jagir", but both Graphy course listings say "**Jangir**", so use Jangir. Graphy spells Anushka as "Anshika", so keep the homepage spelling "Anushka" `[R2R to confirm both spellings]`. **Saloni Kaintura** is a co-instructor on the live MSI (PPDT) module but has no mentor card on the website, so leave her out of the mentor section until R2R supplies her role.

Build the mentor section from a config array. Use the real headshots from r2rssb.com if R2R approves them; otherwise use initials placeholders. A one-line teaching approach for each mentor: `[optional, R2R to supply]`. **Do not identify anyone in the classroom photos by name** unless R2R confirms who they are.

### 2.5 Contact and channels
- Call: **+91 74840 58164** (current site)
- WhatsApp (current site): **+91 81784 68749**
- **WhatsApp number used by the AI chat agent: `[TO CONFIRM]`.** This is the number every "Talk to a Mentor" CTA goes to. Store it in config as `whatsappNumber`.
- Email: currently a personal Gmail address. Recommend a brand address (e.g. hello@r2rssb.com) `[TO CONFIRM]`.
- YouTube: youtube.com/@r2rssb · Instagram: instagram.com/roadtorecommendation · Telegram: t.me/ssbclear
- Google Maps: https://maps.google.com/?cid=15046473334606419740
- **Never put the UPI ID or any payment details on the homepage.** That invites payment fraud and copycat scams. Registration payments happen inside the WhatsApp conversation or through Graphy.

### 2.6 Real student stories (from the Signature Stories PDF)

| Student | Documented outcome | What the story communicates |
|---|---|---|
| Ankit Dhaka | Recommended in 7th attempt | We help aspirants understand and own their personal story |
| Karan | Recommended in 7th attempt (CDS OTA 126) | Prepare naturally, with attention to the full assessment |
| Yash Tanwar | Coast Guard recommendation in 10th attempt after 8 screen-outs (medical status separate) | Learn from setbacks without making a past result your identity |
| Nitu | Recommended in 7th attempt after 4 screen-outs and 3 conference-outs | Feedback that develops judgement, not dependence |
| Abhishek | Recommended in 5th attempt (AFCAT 2 2025) | Theory turned into practical, individual feedback |
| Manish | Recommended through CDS IMA 161 in 5th SSB attempt, after an earlier medical rejection | Re-engage and develop a fresh approach |
| Komal Yadav | Recommended through AFCAT 1 2026 in 6th attempt | Develop your personality; don't manufacture one |

**Story guardrails (these are not optional):**
- Attempt counts, entry names and medical status must stay exactly as documented.
- Never imply R2R alone caused a recommendation.
- Keep recommendation separate from medical fitness and joining.
- Don't invent dialogue, emotions or scenes.
- Link each story to its original blog post.
- Get consent before using a student's photograph. Use name-only cards until consent is confirmed.

---

## 3. BRAND POSITIONING AND VOICE

**Positioning:** R2R doesn't give every aspirant the same preparation strategy. Small batches, one-on-one mentor interaction and individual feedback help each candidate understand their strengths, find their specific shortcomings, and work on them with direction.

**The three differentiators.** The page should be built around these:
1. **Small offline batches**: a maximum of 15 students in every offline (classroom) batch, so every student gets attention and real chances to participate. *(The cap applies to offline only. Online batches are described as "limited seats", with no number.)*
2. **One-on-one mentor interaction**: mentors get to know the candidate beyond their classroom performance. They should come across as approachable, personal and supportive.
3. **Individual weakness identification and feedback**: help the student (1) understand their strengths, (2) recognise their areas for improvement, (3) understand why those areas matter, (4) work on them with guidance, and (5) track their progress.

**Voice:** human, encouraging, disciplined, trustworthy, aspirational, professional, approachable. Use short sentences, plain English, and speak to the aspirant as "you".

**Avoid:**
- Promising or implying a guaranteed recommendation. The decision belongs to the SSB board.
- Hype words: "transform", "revolutionary", "unparalleled", "best", "No. 1", "proven formula".
- Motivational poster lines and fake urgency ("only 2 seats left!" unless it's true and pulled from config).
- Sounding like a military recruitment organisation.
- Generic AI-sounding marketing copy. Every sentence should say something specific to R2R.

---

## 4. FRAMEWORKS

### 4A. StoryBrand SB7: the aspirant is the hero, R2R is the guide

| SB7 element | R2R version |
|---|---|
| **Character** | An aspirant who wants to become an officer in the Indian Armed Forces |
| **Problem: external** | Preparing for SSB without knowing their own specific shortcomings |
| **Problem: internal** | "I keep trying, but I don't know what I'm doing wrong." Self-doubt after screen-outs or conference-outs |
| **Problem: philosophical** | No two aspirants are the same, so their preparation shouldn't be the same |
| **Guide: empathy** | "We've been aspirants too." The founder and mentors were recommended themselves, and some needed several attempts |
| **Guide: authority** | 400+ recommended students `[TO CONFIRM]` · Google 5.0 (135 reviews) · mentor ranks (AIR 19, JAG AIR 9…) |
| **Plan (3 steps)** | 1. **Understand yourself** → 2. **Understand what you're practising** → 3. **Develop with direction** |
| **Direct CTA** | **Talk to a Mentor** (opens WhatsApp) |
| **Transitional CTA** | Read real student stories / watch free sessions on YouTube / join a webinar |
| **Failure (stakes)** | Another attempt that looks like the last one: the same mistakes, generic feedback, no clear direction |
| **Success** | A self-aware, prepared, confident candidate who walks into SSB knowing what they've worked on. Their best chance at a recommendation, never a guarantee |

### 4B. Don't Make Me Think (Steve Krug)
- Within 5 seconds, the hero must answer: what is this, who is it for, why is it different, and what do I do next?
- Use **one primary action everywhere**: "Talk to a Mentor". Never put two competing primary buttons side by side.
- Buttons should look like buttons. Links should look like links. The same action should always look the same.
- Make every section scannable: a headline, one short supporting line, and then content in chunks. No paragraph longer than three lines on mobile.
- Remove anything that doesn't help the visitor understand, navigate, trust or act.
- Don't hide essential information (fees, location, duration, timings) behind tabs, carousels or modals.
- On mobile, the page should feel designed for the phone, not like a shrunk desktop page.

### 4C. Homepage principles from Wes McDowell's "How to Create the PERFECT Homepage (Step-by-Step)"
*(The transcript couldn't be retrieved. These are his well-known StoryBrand-based homepage principles. Refine them if the transcript is supplied.)*
1. **Clear beats clever** in the hero. The headline says the outcome and who it's for, the subheadline says how, and there is one obvious CTA.
2. **Social proof immediately below the hero**: a slim proof strip (rating, recommendation count, mentor credentials).
3. **Name the stakes**: show the cost of carrying on as before, gently and without fear-mongering.
4. **Guide = empathy + authority**: "we understand" before "we're qualified".
5. **A simple 3-step plan** that makes starting feel easy.
6. **Repeat the primary CTA** at natural decision points (after the plan, after the stories, at the end), always worded and styled the same way.
7. **Give a transitional CTA to visitors who aren't ready yet**, so they stay connected instead of leaving.
8. **End with a final CTA section** that briefly recaps the success outcome.

---

## 5. AUDIENCE AND PERSONAS

| Persona | What they need | Where the homepage sends them |
|---|---|---|
| **First-time aspirant** | To understand the SSB process, structured preparation, and confidence | Offline or Live Online Complete batch (free SSB Workshop / Roadmap if not ready yet) |
| **Screened-out candidate** | To understand screening (OIR, PPDT), practice and feedback | **MSI: Mission Screen In** (live PPDT module) or a Complete batch + a mentor chat |
| **Conference-out candidate** | A detailed look at their performance, individual discussion, and specific improvement areas | Mentor chat first → the specific live module (Sixth Sense / Sahyog / Prastuti) or a Complete batch |
| **Repeater** | A fresh perspective, help spotting recurring mistakes, personalised preparation | Mentor chat first + stories from repeaters (Nitu, Yash, Karan, Ankit) |
| **Parent** (secondary audience) | Trust, safety, clear fees, location, who the mentors are, no false promises | Proof strip, mentors, fees, location and FAQ, all easy to find |

---

## 6. HOMEPAGE INFORMATION ARCHITECTURE (FINAL ORDER)

Each section lists its **purpose** first. If a section doesn't achieve its purpose, simplify it. Sections must not all look the same: vary the layout rhythm (full-bleed photo, split layout, timeline, editorial story, dense info block).

### S1. Navigation (sticky)
- **Purpose:** orientation, plus the primary action always within reach.
- Logo on the left. Links: **Programmes · Our Approach · Success Stories · Mentors · FAQ** (anchor links on the homepage) + **Blog** (external, the existing WordPress blog).
- On the right: **"Talk to a Mentor"** (primary, opens WhatsApp) + a small "Login" text link (Graphy).
- Sticky on scroll with a compact height. The current section is highlighted as the active state.
- Mobile: logo + "Talk to a Mentor" button + a hamburger menu that opens a full-screen, accessible panel (focus trap, Esc closes it, `aria-expanded`).

### S2. Hero
- **Purpose:** pass the 5-second test.
- Eyebrow: *Where Every Individual Matters*
- Headline direction: **"Your SSB journey is personal. Your preparation should be too."**
- Subheadline direction: "Small offline batches, one-on-one mentor interaction and feedback on your own responses, so you understand your strengths and work on what's actually holding you back."
- Primary CTA: **Talk to a Mentor** (WhatsApp). Secondary CTA: **Explore Programmes** (styled as a text or outline button that scrolls to S7).
- Micro-reassurance under the CTAs: "Free conversation · No obligation" `[TO CONFIRM that the first chat/call is free]`.
- Image: a real classroom photo (`12.41.04.jpeg`, see 9.4). The headline and CTA must stay dominant.
- No carousel, no video background, no auto-play.
- Mobile: put the headline and CTA above the image, or over a graded crop of it, and make sure the CTA shows without scrolling on a 360×640 screen.

### S3. Proof strip
- **Purpose:** instant credibility right below the hero.
- 3–4 items in a single row: **Google 5.0 ★ (135 reviews)** with a link · **400+ recommended students** `[TO CONFIRM]` · **Founder: AIR 19, recommended twice** · **Offline batches capped at 15 students**.
- Numbers may count up once when they come into view. Respect `prefers-reduced-motion`.

### S4. The aspirant's problem + stakes
- **Purpose:** the visitor feels understood, not frightened.
- Headline direction: **"Preparing for SSB is hard. Knowing what to improve is harder."**
- 4–5 short problem statements written in the aspirant's own voice, e.g. "I don't know why I got screened out." · "Everyone gives me the same generic tips." · "I keep repeating the same mistakes." · "I never get to discuss my own responses with a mentor." · "I'm not sure how to approach each test."
- Close with one line on the stakes: *"Without specific feedback, the next attempt can look a lot like the last one."*
- These should be visually distinct (a quote-style list, not another grid of cards).

### S5. The R2R difference
- **Purpose:** the main differentiation section. Show that R2R puts the individual first, not the batch.
- Headline direction: **"Because no two aspirants are the same."**
- The three differentiators (Section 3). For each one, say **what it is → why it matters to you → what it changes in your preparation**.
- Make the batch-size point visual. For example, a simple illustration of 15 seats in which one seat is highlighted with the label "you", set against a generic crowded classroom. Pair it with real photos (`12.41.08.jpeg`, `12.40.49.jpeg`).
- Not three identical feature cards. Use alternating split rows or an editorial layout.

### S6. The R2R approach (the 3-step plan)
- **Purpose:** make starting feel simple and show the real teaching philosophy.
- **Step 0 (the entry point):** say Hi on WhatsApp.
- **01: Understand yourself.** A conversation with a mentor about your background, your attempts and where you stand.
- **02: Understand what you're practising.** What each test (Screening, Psychology, GTO, Interview) actually assesses, practised with feedback on *your own* responses.
- **03: Develop with direction.** Work on your specific improvement areas with mentor support, and track how you improve.
- Show it as a connected horizontal timeline on desktop and a vertical stepper on mobile.
- Repeat the primary CTA after this section.
- Only describe practices R2R actually follows. Have R2R check the wording `[TO CONFIRM]`.

### S7. Find your path and programmes (one merged section)
- **Purpose:** each persona finds the right programme in seconds, without reading long descriptions.
- Headline direction: **"Wherever you are in your SSB journey, there's a way forward."**
- **Step 1, the path selector:** 4 chips/tabs: *First attempt · Screened out · Conference out · Repeater*. Choosing one shows a one-line recommendation and highlights the matching programme. The default state shows everything, so nothing is hidden.
- **Step 2, the two flagship cards** (same layout, side by side on desktop, stacked on mobile):
  - **Offline Complete SSB Batch (Delhi)**: 15 days · 9 AM–5 PM · max 15 students · ₹18,000 (₹2,000 registration to reserve, included) · optional accommodation ₹8,000 (food not included) · next batch: `[CONFIG]` · CTA: "Ask about the offline batch" (WhatsApp)
  - **Live Online Complete SSB Batch**: 15 days · live + recordings · all 4 areas (Screening, Psychology, GTO, Interview), with the daily timetable shown in a compact table · 5 courses bundled · ₹11,750 (list ₹14,999) · next batch 4 Dec 2026 (from config) · limited seats (no number) · CTA: "Enrol on Graphy" + a "Have questions? Chat with us" link
  - Each card answers: **who it's for · what it covers · how it's delivered · what support is included · how to enquire**.
- **Step 3, "Need help with one area?" (the live online modules):** four compact tiles, one per SSB area, so a screened-out or conference-out candidate can go straight to their weak area:
  - Screening → **MSI: Mission Screen In**, ₹1,280 incl. GST
  - Psychology → **Sixth Sense**, ₹4,900 incl. GST
  - GTO → **Sahyog**, ₹3,200 incl. GST
  - Interview → **Prastuti**, ₹3,200 incl. GST
  - Each tile: the area, the module name, one line on what it focuses on, the price, "View on Graphy", and a small link: "Not sure which? Ask a mentor" (WhatsApp).
  - Treat the GST-inclusive figures as provisional until confirmed (see the pricing note in 2.2). Prices come from config.
- **Step 4, "Prefer to learn at your own pace?" (recorded):** a single compact list: Recorded Complete ₹8,999 · MSI ₹600 · Sixth Sense ₹3,999 · Sahyog ₹3,999 · Prastuti ₹3,999 · Practice Material ₹83.90. All link to Graphy. Keep this visually quiet so it doesn't compete with the flagships.
- The path selector (Step 1) highlights the matching items: First attempt → flagships · Screened out → MSI + flagships · Conference out → the specific modules + mentor chat · Repeater → mentor chat + flagships.
- **Batch date logic:** if `nextBatchDate` is in the past or empty, show "New batch dates announced soon. Ask us on WhatsApp" instead of a stale date. Never show a date that has passed.

### S8. Signature stories
- **Purpose:** the biggest trust-builder. Stories, not isolated quotes.
- Headline direction: **"Real aspirants. Real journeys."** + the brand thread as a subhead.
- Feature 3 stories, chosen to cover different personas: **Nitu** (repeater, screen-outs and conference-outs), **Abhishek** (individual feedback, 1:1 counselling), **Ankit** (owning your story). Show the others as smaller links.
- Story card structure: **where they started → what they struggled with → what they worked on → what they learned → outcome (stated exactly)** → "Read the full story" (opens the original blog post).
- Use an editorial layout: one large featured story and two smaller ones. Use a carousel only if it has visible controls, no auto-play, and stays usable with the keyboard and by swiping.
- Every claim must follow the guardrails in 2.6. Add a small note: "Recommendation decisions are made by the SSB board. Medical fitness and joining are separate processes."
- Repeat the primary CTA: "Want to understand what *you* need to work on? Talk to a Mentor."

### S9. Mentors
- **Purpose:** make the people approachable and credible.
- Headline direction: **"Mentors who've sat where you're sitting."**
- Cards with photo, name, role, and a verified credential line, plus `[TO CONFIRM]` a one-line teaching approach per mentor written by R2R. The founder gets slightly more prominence.
- Data comes from config. If there's no headshot, use a tasteful placeholder with initials, never a stock photo.

### S10. Reviews
- **Purpose:** independent third-party proof.
- Show the Google rating summary + 3–6 short excerpts from real Google reviews (reviewer first name + "Google review" + a link to the profile). Keep each excerpt under about 40 words.
- Optionally add the existing YouTube video testimonials (e.g. the Navdeep Bisht feedback video). Use lite-youtube facades so nothing loads until clicked.
- Don't load a heavy third-party review widget that hurts LCP or CLS.

### S11. Transitional CTA (for visitors not ready to talk yet)
- **Purpose:** keep undecided visitors connected.
- "Not ready to talk yet? Start here, for free." → 3 low-commitment options (all real, all free):
  - **Free SSB Workshop: 5 days of live sessions** (Graphy)
  - **CDS/NDA SSB Preparation Roadmap** (Graphy)
  - **Watch free sessions on YouTube** (@r2rssb)
- Below them, small secondary links: Upcoming webinars · Download the brochure · Success stories course.

### S12. FAQ
- **Purpose:** handle objections. Use an accordion (native `<details>` or an accessible equivalent). Only give verified answers:
  - What makes R2R different? → small batches, 1:1 interaction, individual feedback.
  - What is the maximum offline batch size? → 15 students. (Online batches have limited seats too, but no fixed number. Don't state one.)
  - How much does the online batch cost? → The Live Online Complete batch is ₹11,750 (5 courses, 15 days, live + recordings). Individual live modules start at ₹1,280. Prices come from config.
  - Can I join just one area, like the Interview or GTO? → Yes: the live modules Prastuti (Interview), Sahyog (GTO), Sixth Sense (Psychology) and MSI (Screening/PPDT), plus recorded versions.
  - Is one-on-one mentor interaction available? → Yes (the live course lists one-on-one mentorship and personalised reviews; confirm the details for the offline batch).
  - How does individual feedback work? → `[TO CONFIRM: R2R to describe the actual process]`.
  - Which SSB tests are covered? → Screening, Psychology, GTO and Personal Interview.
  - Are online programmes available? → Yes: a 15-day live batch with recordings, plus recorded courses.
  - What does the offline batch cost? → ₹18,000 for 15 days (₹2,000 registration included). Optional accommodation ₹8,000, food not included.
  - What are the timings? → Offline 9 AM–5 PM. Online: the timetable above.
  - Which course suits a first-time candidate? → The Complete batch (offline or live online). A mentor can help you choose.
  - Can repeaters join? → Yes. Link to the repeater stories.
  - Where is the institute? → Patel Nagar, near Patel Nagar Metro Gate No. 4, New Delhi, with a map link.
  - Do you guarantee recommendation? → No. Say so honestly and explain what R2R *does* do.

### S13. Final CTA
- **Purpose:** the last decision point.
- Headline direction: **"Your journey deserves personal guidance."**
- Support: "Say hi on WhatsApp. We'll understand where you are, answer your questions, and set up a call with a mentor."
- Primary: **Talk to a Mentor** (WhatsApp). Secondary: **Explore Programmes**.
- Fallback for people who don't use WhatsApp: a short "Request a callback" form (see 7.3) and a click-to-call link.

### S14. Footer
- A short brand line + "Where Every Individual Matters"
- Quick links (homepage anchors + Blog, Webinars, Login)
- Programmes
- Contact: phone, WhatsApp, email, address + map link
- Social links: YouTube, Instagram, Telegram
- Legal: Privacy Policy, Terms of Use, Refund Policy (existing Graphy pages, until migrated)
- © R2R — Road to Recommendation

### Persistent mobile bar
- A sticky bottom bar on mobile with two equal buttons: **WhatsApp** (primary) and **Call**.
- It appears after the hero scrolls out of view and hides when the S13 Final CTA is on screen. Make sure it never covers content (add bottom padding).

---

## 7. CONVERSION SYSTEM

### 7.1 The primary flow: WhatsApp → AI agent → scheduled call
- Every "Talk to a Mentor" CTA opens `https://wa.me/<whatsappNumber>?text=Hi`.
- The prefilled message is **"Hi"**. An LLM agent on R2R's WhatsApp number then takes over: it chats, gives details and schedules a call.
- **The website only handles the link and tracking.** The WhatsApp AI agent (WhatsApp Business API setup, LLM integration, call scheduling) is a **separate system outside this build**. Document that dependency clearly, and don't pretend the website controls it.
- Keep the prefilled text in config. If the agent can later accept context, programme-specific CTAs can send e.g. "Hi, I'm interested in the Offline Batch" without any code changes.
- On desktop, `wa.me` opens WhatsApp Web or the desktop app. Next to the button, show the number as text too, so people can copy it.

### 7.2 Secondary paths
- Click-to-call: `tel:+917484058164` (from config)
- "Enrol on Graphy" for the live online batch
- "Explore Programmes" scrolls smoothly to S7

### 7.3 Fallback callback form (in S13)
- Fields: **Name***, **Phone***, **Current SSB stage*** (First attempt / Screened out / Conference out / Repeater), **Programme of interest** (optional), **Message** (optional). No email field: these are phone-first users.
- Built with React Hook Form + Zod. Validate Indian mobile numbers (10 digits, optional +91). Errors appear inline and are accessible to screen readers.
- Submissions go to a **Next.js server action / route handler**, then to a configurable destination: email (e.g. Resend), Google Sheets (via Apps Script webhook), or R2R's CRM `[TO CONFIRM which]`. Add a honeypot field and rate limiting. Keep all secrets in env vars.
- Show a consent line ("We'll contact you about SSB preparation. See our Privacy Policy.") and a clear success state.
- If no destination is configured, the form must say so in development. Never let it fail silently in production.

### 7.4 Analytics
- GA4 (via `@next/third-parties` or a lightweight script) + optionally Microsoft Clarity for heatmaps `[TO CONFIRM IDs]`.
- Track these events, each with a `location` parameter (nav / hero / plan / programmes / stories / final / mobile_bar): `whatsapp_click`, `call_click`, `graphy_enrol_click`, `explore_programmes_click`, `path_selected` (with persona), `story_read_click`, `callback_form_submit`, `faq_open`.
- Keep UTM parameters so traffic sources can be told apart.
- Don't promise conversion rates.

---

## 8. COMPETITIVE AND DESIGN RESEARCH (Stage 2)

Briefly look at prominent SSB coaching institutes' websites. Compare their hero messaging, how they present courses, testimonials, mentors, batch-size claims, fees and enquiry flow, mobile experience, and trust signals. Find where R2R can stand out: most competitors push volume, toppers and urgency, while R2R can lead with individual attention and honest feedback.

Design references, for principles only (don't copy them):
- **Linear**: spacing, hierarchy, polish
- **Stripe**: clear messaging and storytelling typography
- **Intercom**: explaining a service simply
- **HubSpot**: conversion structure and navigation
- **Zapier**: making complex workflows simple
- Premium education sites and editorial layouts, for photography and testimonials

The output is a **concise research summary** (1–2 pages) in `docs/02-research.md`.

---

## 9. VISUAL DESIGN SYSTEM

### 9.1 Direction
A modern, established, credible education brand: minimal, premium and editorial. Disciplined, but warm. Not "army camouflage", not neon gradients, not a SaaS clone.

### 9.2 Colour
Build the palette from the **existing logo**. Extract exact hex values from the logo file:
- **Ink / deep navy** for text, the nav and dark sections
- **Laurel green** (from the logo wreath) as the single accent, used for primary CTAs and key highlights
- **Warm off-white / paper** as the main background
- **Muted gold** (from the logo stars), used very sparingly for ratings and small emphasis
- Neutral greys for borders and secondary text

Define everything as design tokens (CSS variables + Tailwind theme). Meet WCAG AA contrast, including button text on green. No random gradients and no floating blobs.

### 9.3 Typography
- One characterful display face for headlines (e.g. a modern serif such as Fraunces or Source Serif 4) + one clean sans for UI and body text (e.g. Inter or Geist). Load them with `next/font`, using subsets and `display: swap`.
- Use a clear type scale with tight headline leading. Body text at least 16px on mobile, with lines of roughly 60–75 characters.

### 9.4 Photography (only the real photos in `Images/`)
- **Hero:** `WhatsApp Image 2026-11-28 at 12.41.04.jpeg`. It shows a small batch of about 7 students, a mentor teaching personality development factors, and the Capt. Vikram Batra poster. It best represents a real, small, focused classroom.
- **Small-batch / classroom support:** `12.41.08.jpeg`, `12.41.10 - Copy.jpeg`
- **Students engaged / taking notes:** `12.40.49.jpeg`, `12.40.51.jpeg`
- **Mentor in conversation / listening (for the 1:1 and feedback sections):** `12.40.55.jpeg`, `12.40.57.jpeg`, `12.41.02.jpeg` (the R2R logo on the monitor behind him is a nice brand detail)
- **Avoid:** `12.40.40.jpeg`, `12.40.42.jpeg`, `12.40.44.jpeg`, `12.40.46.jpeg`. The whiteboard shows a sales and lead-pipeline discussion ("Lead arrives → Pipeline… New enquiry… Calls due"), not SSB teaching.
- **Fixes needed:** several photos are stored rotated 90° (49, 51, 55, 57, 12.41.02), so correct their orientation. Most are **underexposed**: apply a consistent, natural grade (lift exposure and shadows, slightly warm). Export them as AVIF/WebP at responsive sizes, with blur placeholders.
- Every image needs meaningful alt text describing what's actually in it.
- **Photos still to get from R2R:** mentor headshots, GTO / outdoor group-task practice, a 1:1 session where both faces are visible, and (with consent) recommended students. Until then, use clearly labelled neutral placeholders. **No stock photos of people.**

### 9.5 Components and layout
- Use an 8px spacing scale, a consistent container width, and generous whitespace.
- Buttons: Primary (green, filled), Secondary (outline / ink), and Text link. Each has the same shape and size in every section, with visible focus rings.
- Cards: only where content really is a set of comparable items (programmes, mentors). Don't overload the page with cards.
- Section rhythm: alternate light and dark sections, and full-bleed and contained ones, so no two adjacent sections look the same.

### 9.6 Motion
- Use motion with a purpose: subtle fade/slide-in on reveal, a timeline that draws as you scroll, hover lift on cards, and counting proof numbers.
- Use Framer Motion only where it's needed (or CSS where that's enough). Respect `prefers-reduced-motion`.
- Avoid: parallax, auto-playing carousels, video backgrounds, and anything that delays content or causes layout shift.

---

## 10. TECHNICAL REQUIREMENTS

### 10.1 Stack (decided)
- **Next.js (App Router) + React + TypeScript + Tailwind CSS**, with shadcn/ui where it helps (Accordion, Sheet for the mobile nav), Framer Motion for selected animations, and React Hook Form + Zod for the form.
- Deploy on **Vercel**.
- **The existing WordPress blog stays.** Plan how the new homepage and the WP blog will live together without breaking the existing blog and success-story URLs, which have SEO value. Options: Next.js rewrites that proxy `/blog` and post slugs to WordPress, or moving WP to a subdomain with 301 redirects. Recommend one in `docs/03-strategy.md` and list the DNS steps needed. `[Needs R2R hosting access]`
- Graphy stays as the place for checkout, login, webinars and courses. The homepage links out to it.

### 10.2 Structure
```
app/            (page.tsx, layout.tsx, api/ or actions for the form, sitemap.ts, robots.ts)
components/     (sections/*, ui/*, shared: Button, WhatsAppCTA, Section, Container…)
content/        (site.ts: all facts, programmes, batches, mentors, stories, faq, reviews, contact)
lib/            (analytics.ts, whatsapp.ts, validation.ts)
public/images/  (processed photos)
docs/           (audit, research, strategy, wireframes, design system, test report)
```
- Reusable, typed components. Semantic HTML (`header`, `nav`, `main`, `section` with headings, `footer`). Readable code.

### 10.3 SEO
- Metadata API: title, description, canonical, Open Graph and Twitter cards with a branded OG image.
- JSON-LD: `EducationalOrganization` + `LocalBusiness` (address, geo, phone, rating only if it's pulled from a verifiable source), `Course` for the two flagship programmes, `FAQPage`.
- `sitemap.ts`, `robots.ts`, and a logical heading hierarchy (exactly one H1).
- Local SEO: name, address and phone matching the Google Business Profile exactly.

### 10.4 Performance (targets)
- **LCP < 2.5s, INP < 200ms, CLS < 0.1** on mobile 4G.
- Serve the hero image with `next/image` and `priority`. Lazy-load everything below the fold. YouTube via a facade. No render-blocking third-party scripts. Analytics loads after interaction or idle.
- Aim for Lighthouse mobile ≥ 90 on all four categories.

### 10.5 Accessibility
- WCAG 2.2 AA: keyboard navigation everywhere, a skip link, visible focus, proper labels, accessible accordion and menu patterns, colour contrast, alt text, touch targets of at least 44×44px.

### 10.6 Responsive
Design mobile-first. Test at 360, 390, 768, 1024, 1280 and 1536px+. The mobile layout should have its own considered layout, not a stacked-down desktop.

---

## 11. RESTRICTIONS (NON-NEGOTIABLE)
1. No generic AI-template look. No excessive gradients or random floating shapes.
2. Don't overload the page with cards, and don't make every section look the same.
3. Use real R2R photos only. No stock photos of people, and no fabricated student images.
4. Don't fabricate testimonials, student counts, reviews, achievements or course details.
5. Never guarantee or imply a guaranteed recommendation.
6. Don't hide essential information (fees, duration, location, timings) behind interactions.
7. Don't put animation ahead of usability.
8. No UPI or payment details on the page.
9. No broken links, dead buttons or dummy forms. If an integration needs credentials, show it as a clearly documented dependency.
10. No past batch dates shown anywhere.

---

## 12. OPEN ITEMS `[TO CONFIRM]` (to be answered by R2R)
*Resolved: the offline cap is 15 (offline only). Online fees come from the Graphy store. Mentors come from r2rssb.com. Free resources exist on Graphy.*
1. The WhatsApp number connected to the AI agent (R2R will supply it later; use a config placeholder until then).
2. Is the first conversation/call free? (Affects the hero micro-copy.)
3. Confirm the GST-inclusive prices (₹3,200 / ₹4,900 / ₹1,280), and whether the ₹11,750 bundle price already includes GST.
4. The next offline batch date. Is the online timetable the same for the 4 Dec batch?
5. 400+ recommended students: confirm it. Founding year.
6. Mentor spellings (Jangir, Anushka), approval to use the headshots from the website, and Saloni Kaintura's role.
7. Whether 1:1 counselling exists as a separate offering. A description of how individual feedback works in practice.
8. Validity/access period for the live and recorded courses (not shown on Graphy).
9. The full street address and a brand email address.
10. Consent for named student stories and photos.
11. The form submission destination (email / Google Sheet / CRM) and the GA4 / Clarity IDs.
12. Hosting / DNS access, and the decision on how the blog will be served.
13. The logo as an SVG.

---

## 13. EXECUTION WORKFLOW
Write each stage's output to `docs/`. **Pause for approval after Stages 3 and 4.**

1. **Audit** (`docs/01-audit.md`): the current site's pages, content, images, brand assets, courses, testimonials, mentors, contact details and technical setup. List strengths, weaknesses and missing information. Keep anything useful. (Section 2 is a head start; check it against the live sites.)
2. **Research** (`docs/02-research.md`): see Section 8.
3. **Strategy** (`docs/03-strategy.md`): positioning, the SB7 map, persona journeys, homepage content strategy, navigation, CTA hierarchy, how the blog will be served, and the final copy for every section. **→ Pause for approval.**
4. **Wireframe** (`docs/04-wireframes.md`, or as low-fidelity HTML): complete desktop + mobile wireframes, focused on hierarchy, not styling. **→ Pause for approval.**
5. **Visual design** (`docs/05-design-system.md`): tokens, type, colour, spacing, components, photo treatment, motion, and responsive rules.
6. **Development**: build the homepage with reusable components, with all content coming from `content/site.ts`.
7. **Testing** (`docs/07-test-report.md`): desktop and mobile responsiveness, navigation, every CTA (WhatsApp, tel, Graphy, anchors), the form (valid, invalid and failure cases), images, accessibility (axe + keyboard), SEO (metadata, JSON-LD validation), Lighthouse/CWV results, and a broken-link check. Report the real results, including failures.
8. **Final review**: walk through the page as (1) a first-time aspirant, (2) a repeater who has been screened out or conference-out, and (3) a parent deciding whether to pay for coaching. For each, answer: Do they understand right away what R2R offers? Can they see why R2R is different? Do they trust it? Can they find the right programme? Is it easy to get in touch? Does it feel personal and credible? Make improvements based on the answers, and document what changed.

---

## 14. DEFINITION OF DONE
- The homepage is live on a Vercel preview URL, with all 14 sections and the mobile bar working.
- Every fact on the page traces back to Section 2, and anything unresolved is a visible, labelled config placeholder.
- WhatsApp, call, Graphy and anchor links all work, and the form submits to a configured destination (or clearly reports that none is configured).
- Lighthouse mobile ≥ 90 across categories, CWV targets met, axe shows no critical issues.
- All docs (01–07) written, and the open items list updated.

**The final product should feel like a professionally designed, established and trustworthy SSB coaching brand. Clarity, authenticity, credibility, usability and conversion come before visual gimmicks.**
