export type PriceConfig = {
  price: number;
  listPrice?: number;
  gstInclusive: boolean;
  priceNote?: string;
  provisional?: boolean;
};

export type PersonaKey = "all" | "first_attempt" | "screened_out" | "conference_out" | "repeater";

export type BatchDateConfig = {
  /** ISO date YYYY-MM-DD, or null when not yet announced */
  isoDate: string | null;
  displayLabel: string;
  fallbackLabel: string;
};

export const siteConfig = {
  brand: {
    name: "R2R — Road to Recommendation",
    shortName: "R2R",
    tagline: "Where Every Student Matters.",
    brandThread:
      "Understand yourself. Understand what you are practising. Develop with direction.",
    foundingYearLabel: "Teaching since 2019",
    // [TO CONFIRM] Ask R2R for exact founding year & SVG logo
    logoUrl: "/images/r2r-logo.png",
    // 160px copy for the navbar/footer (shown at 40px); the 300px original stays for Schema
    logoSmallUrl: "/images/r2r-logo-160.png",
    siteUrl: "https://r2rssb.com",
    graphyBaseUrl: "https://r2rssb.graphy.com",
  },

  contact: {
    callPhone: "+91 74840 58164",
    callPhoneHref: "tel:+917484058164",
    currentSiteWhatsapp: "+91 81784 68749",
    /**
     * TODO: OWNER CONTENT — Dedicated WhatsApp number connected to R2R's AI chat agent.
     * Defaults to the published R2R WhatsApp helpline digits until R2R supplies the AI-agent number.
     */
    whatsappNumber: "918178468749",
    whatsappNumberDisplay: "+91 81784 68749",
    whatsappNumberConfirmed: false,
    whatsappDefaultMessage: "Hi",
    /** TODO: OWNER CONTENT — Replace personal Gmail with brand address e.g. hello@r2rssb.com */
    email: "hello@r2rssb.com",
    emailConfirmed: false,
    locationShort: "Patel Nagar, near Patel Nagar Metro Station Gate No. 4, New Delhi",
    /** TODO: OWNER CONTENT — Full street address */
    fullAddressNote: "Full street address",
    googleMapsUrl: "https://maps.google.com/?cid=15046473334606419740",
    socials: {
      youtube: "https://www.youtube.com/@r2rssb",
      instagram: "https://www.instagram.com/roadtorecommendation",
      telegram: "https://t.me/ssbclear",
    },
  },

  analytics: {
    /** [TO CONFIRM] GA4 Measurement ID (e.g. G-XXXXXXXXXX) */
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    /** [TO CONFIRM] Microsoft Clarity Project ID */
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  },

  hero: {
    eyebrow: "Where Every Student Matters",
    headline: "SSB rejects scripts. It selects you.",
    subheadline:
      "SSB coaching for NDA, CDS, AFCAT, Coast Guard and JAG aspirants: small offline batches in Patel Nagar, Delhi, and live online classes.",
    primaryCtaLabel: "Connect with us",
    secondaryCtaLabel: "Explore Programmes",
    /** [TO CONFIRM] Confirm with R2R that the first WhatsApp chat/call is free */
    microReassurance: "Free first conversation · No obligation",
    microReassuranceConfirmed: false,
    image: {
      src: "/images/hero-classroom-800.webp",
      alt: "Small SSB classroom batch of seven aspirants seated at desks listening to a mentor beside a whiteboard on personality development factors at R2R Delhi",
      width: 1200,
      height: 800,
    },
  },

  proofStrip: [
    {
      id: "google",
      value: "5.0 ★",
      numericTarget: 5.0,
      decimals: 1,
      suffix: " ★",
      label: "Google Rating",
      sublabel: "Based on 148 reviews",
      href: "https://maps.google.com/?cid=15046473334606419740",
      confirmed: true,
    },
    {
      id: "recommended",
      value: "530+",
      numericTarget: 530,
      decimals: 0,
      suffix: "+",
      label: "Recommended Students",
      sublabel: "Across SSB entries",
      confirmed: true,
    },
    {
      id: "founder",
      value: "AIR 19",
      numericTarget: null,
      decimals: 0,
      suffix: "",
      label: "Founder Shashank Rai",
      sublabel: "CDS-1 2018 · Recommended twice · Teaching since 2019",
      confirmed: true,
    },
    {
      id: "batch-cap",
      value: "Max 15",
      numericTarget: 15,
      decimals: 0,
      suffix: "",
      label: "Students Per Offline Batch",
      sublabel: "Delhi classroom cap only",
      confirmed: true,
    },
  ],

  problemSection: {
    eyebrow: "Sound familiar?",
    headline: "Effort isn't the problem. Blind spots are.",
    intro: "Most aspirants aren't short on effort. They're short on specific feedback.",
    voices: [
      {
        stage: "First Attempt",
        before: "I've read the theory, but I still don't know ",
        highlight: "how to approach each test",
        after: " as myself.",
      },
      {
        stage: "Screened Out",
        before: "Everyone gives generic tips—I still don't know why I got ",
        highlight: "screened out on Day 1",
        after: ".",
      },
      {
        stage: "Repeater",
        before: "I keep repeating the same patterns—nobody reviews ",
        highlight: "my TAT stories or interview answers",
        after: ".",
      },
    ],
    image: {
      src: "/images/students-writing-class.webp",
      alt: "Five SSB aspirants seated in blue classroom desk-chairs writing practice responses in their notebooks at R2R",
    },
    bridgeCtaLabel: "Here's how we fix that",
  },

  differentiatorsSection: {
    eyebrow: "The R2R Difference",
    headline: "Built for your story, not templates.",
    subheadline: "Three commitments. Every session focused on you.",
    onlineFootnote: "Online batches: limited seats, so everyone gets live speaking time.",
    items: [
      {
        number: "01",
        painFix: "No 50-seat crowds",
        title: "Speak every day",
        chips: [
          { icon: "mic", label: "Speak daily" },
          { icon: "users", label: "GDs every session" },
          { icon: "eye", label: "Observed individually" },
        ],
        image: {
          src: "/images/classroom-discussion.webp",
          alt: "Mentor teaching a small group of SSB aspirants in the Patel Nagar classroom with whiteboard notes visible",
          objectPosition: "object-center",
        },
      },
      {
        number: "02",
        painFix: "No generic tips",
        title: "Your story heard",
        chips: [
          { icon: "message", label: "Your context understood" },
          { icon: "compass", label: "Gap-year clarity" },
          { icon: "shield", label: "No scripted answers" },
        ],
        image: {
          src: "/images/mentor-listening.webp",
          alt: "R2R mentor listening intently during a one-on-one student discussion with the R2R emblem displayed on the monitor behind",
          objectPosition: "object-top",
        },
      },
      {
        number: "03",
        painFix: "No blind repeats",
        title: "TAT, GTO & PI feedback",
        chips: [
          { icon: "clipboard", label: "TAT, WAT, SRT & SD reviewed" },
          { icon: "target", label: "Mock interview feedback" },
          { icon: "trending", label: "Track real progress" },
        ],
        image: {
          src: "/images/students-notes.webp",
          alt: "Aspirant writing his own SSB Psychology responses in a small Delhi classroom batch",
          objectPosition: "object-[50%_40%]",
        },
      },
    ],
  },

  approachSection: {
    eyebrow: "Our Approach",
    headline: "Understand yourself. Understand what you are practising. Develop with direction.",
    stepZero:
      'Step 0: Say "Hi" on WhatsApp — share your entry, past attempts, and what feels unclear.',
    /** [TO CONFIRM] R2R to verify exact description of practice process */
    steps: [
      {
        number: "01",
        title: "Understand yourself",
        description:
          "Start with a conversation with a mentor about your background, your previous attempts, and where you stand today.",
      },
      {
        number: "02",
        title: "Understand what you're practising",
        description:
          "Learn what Screening, Psychology, GTO, and the Personal Interview actually assess—practised with feedback on your own responses.",
      },
      {
        number: "03",
        title: "Develop with direction",
        description:
          "Work on your specific improvement areas with guided mentor support, and track how your clarity and judgement progress.",
      },
    ],
    ctaLabel: "Connect with us",
  },

  programmesSection: {
    eyebrow: "Find Your Path & Programmes",
    headline: "Choose your SSB batch: Delhi or live online.",
    subheadline:
      "Select your current stage to highlight the best starting point—all programmes and fees stay visible below.",
    personas: [
      {
        key: "all" as PersonaKey,
        label: "All Programmes",
        guidance:
          "Compare our Delhi offline classroom batch, live online complete batch, targeted single-area modules, and self-paced recordings.",
        highlightIds: [],
      },
      {
        key: "first_attempt" as PersonaKey,
        label: "First attempt",
        guidance:
          "New to SSB? Start with a Complete Batch (Offline in Delhi or Live Online) to build a structured foundation across all four stages.",
        highlightIds: ["offline-complete", "live-complete"],
      },
      {
        key: "screened_out" as PersonaKey,
        label: "Screened out",
        guidance:
          "If Stage 1 held you back, start with MSI: Mission Screen In (PPDT) or join a Complete Batch for full-process feedback.",
        highlightIds: ["msi", "offline-complete", "live-complete"],
      },
      {
        key: "conference_out" as PersonaKey,
        label: "Conference out",
        guidance:
          "Speak with a mentor first to identify your exact Stage 2 gap, then focus on Sixth Sense, Sahyog, Prastuti, or a Complete Batch.",
        highlightIds: ["sixth-sense", "sahyog", "prastuti", "live-complete", "offline-complete"],
      },
      {
        key: "repeater" as PersonaKey,
        label: "Repeater",
        guidance:
          "Start with a mentor chat so you don't repeat old habits, then choose the Offline or Live Online Complete Batch for a fresh perspective.",
        highlightIds: ["offline-complete", "live-complete"],
      },
    ],

    offlineComplete: {
      id: "offline-complete",
      badge: "Flagship · Delhi Classroom",
      title: "Offline Complete SSB Batch",
      whoItsFor:
        "Aspirants who want full-day, in-person classroom mentoring and live group interaction in New Delhi.",
      duration: "15 days",
      timings: "9:00 AM – 5:00 PM",
      batchCap: "Max 15 students per batch (offline cap)",
      /** Config-driven: 16 Oct 2026 has passed; page automatically shows fallback when date is past or null */
      nextBatch: {
        isoDate: "2026-12-19",
        displayLabel: "19 Dec 2026",
        fallbackLabel: "New batch dates announced soon. Ask us on WhatsApp.",
      } satisfies BatchDateConfig,
      location: "Patel Nagar, near Patel Nagar Metro Station Gate No. 4, New Delhi",
      pricing: {
        price: 18000,
        gstInclusive: true,
        priceNote: "₹2,000 registration included to reserve a seat",
      } satisfies PriceConfig,
      accommodationNote:
        "Optional accommodation: ₹8,000 (not included in course fee; food not included).",
      covers: [
        "Stage 1 Screening (OIR & PPDT)",
        "Psychology (TAT, WAT, SRT, Self Description)",
        "Group Testing (GTO tasks & group dynamics)",
        "Personal Interview preparation & feedback",
      ],
      support: "Small capped classroom (≤15), direct mentor observation, and personal discussion.",
      ctaLabel: "Ask about the offline batch",
      whatsappMessage: "Hi, I'm interested in the Offline Complete SSB Batch in Delhi.",
    },

    liveOnlineComplete: {
      id: "live-complete",
      badge: "Flagship · Live + Recordings",
      title: "Live Online Complete SSB Batch",
      whoItsFor:
        "Aspirants across India preparing from home who want live interactive classes, mentor reviews, and session recordings.",
      duration: "15 days",
      delivery: "Live sessions + recordings available",
      seatPolicy: "Strictly limited seats for focused attention (no fixed numeric cap)",
      nextBatch: {
        isoDate: "2026-12-23",
        displayLabel: "23 Dec 2026",
        fallbackLabel: "New batch dates announced soon. Ask us on WhatsApp.",
        /** TODO: OWNER CONTENT — optional live seats left text (e.g. "6 seats left"); null hides counter */
        seatsLeft: null as string | null,
      },
      /** Confirmed by R2R: ₹12,037 all-inclusive (incl. GST & internet charges) */
      pricing: {
        price: 12037,
        listPrice: 14999,
        gstInclusive: true,
        priceNote: "Incl. GST & internet charges",
      } satisfies PriceConfig,
      bundledCourses: [
        "Prastuti (Personal Interview)",
        "Sixth Sense (Psychology)",
        "Sahyog (GTO)",
        "MSI: Mission Screen In (PPDT / Screening)",
        "Practice Material for SSB",
      ],
      highlights: [
        "One-on-One Mentorship",
        "Personalised reviews and feedback",
        "Live interactive sessions + recordings",
      ],
      /** [TO CONFIRM] Daily timetable from Oct 2026 batch schedule */
      timetableNote: "Daily schedule (from recent batch timetable; confirm for your batch):",
      timetable: [
        { slot: "7:00 – 9:00 AM", area: "Interview" },
        { slot: "2:00 – 4:00 PM", area: "GTO" },
        { slot: "7:00 – 9:00 PM", area: "Screening" },
        { slot: "9:00 – 11:00 PM", area: "Psychology" },
      ],
      /** TODO: OWNER CONTENT — replace with direct 23 Dec 2026 Graphy course URL when published */
      enrolUrl: "https://r2rssb.graphy.com/s/store",
      ctaLabel: "Enrol on Graphy",
      secondaryChatLabel: "Have questions? Chat with us",
      whatsappMessage: "Hi, I have a question about the Live Online Complete SSB Batch.",
    },

    liveModulesNote:
      "Targeted 4 Dec 2026 live modules on Graphy. Prices shown include 18% GST over base Graphy listing prices (provisional — [TO CONFIRM with R2R]).",
    liveModules: [
      {
        id: "msi",
        area: "Screening (PPDT)",
        name: "MSI: Mission Screen In",
        focus: "Focused practice on PPDT perception, story framing, and Stage 1 group discussion.",
        instructors: "Shashank Rai & Saloni Kaintura",
        pricing: {
          price: 1280,
          listPrice: 1500,
          gstInclusive: true,
          provisional: true,
        } satisfies PriceConfig,
        url: "https://r2rssb.graphy.com/courses/Live-MSI---SSB-PPDT-4th-Dec-2026-6b0977cdf3ef3219c005ef47",
      },
      {
        id: "sixth-sense",
        area: "Psychology",
        name: "Sixth Sense",
        focus: "Connect TAT, WAT, SRT, and Self Description to your own life and natural thinking.",
        instructors: "Shashank Rai and team",
        pricing: {
          price: 4900,
          listPrice: 5999,
          gstInclusive: true,
          provisional: true,
        } satisfies PriceConfig,
        url: "https://r2rssb.graphy.com/courses/Live-Sixth-Sense-SSB-Psychology-4th-Dec-2026-6b09765a3bbaa1c9aeb5fae0",
      },
      {
        id: "sahyog",
        area: "GTO",
        name: "Sahyog",
        focus: "Group dynamics, practical structures, and constructive contribution in GTO tasks.",
        instructors: "Shashank Rai and team",
        pricing: {
          price: 3200,
          listPrice: 5999,
          gstInclusive: true,
          provisional: true,
        } satisfies PriceConfig,
        url: "https://r2rssb.graphy.com/courses/Live-Sahyog---SSB-GTO-4th-Dec-2026-6b09773574fec5080f6d46e6",
      },
      {
        id: "prastuti",
        area: "Personal Interview",
        name: "Prastuti",
        focus: "Self-introspection, PIQ clarity, and mock interview sessions with individual feedback.",
        instructors: "Shashank Rai and team",
        pricing: {
          price: 3200,
          listPrice: 5999,
          gstInclusive: true,
          provisional: true,
        } satisfies PriceConfig,
        url: "https://r2rssb.graphy.com/courses/Live-Prastuti---4th-Dec-2026-SSB-Personal-Interview-6b0974cd78d3e6b028fa78a9",
      },
    ],

    recordedCourses: [
      {
        name: "[Recorded] Complete SSB Preparation (4 courses)",
        price: "₹8,999",
        listPrice: "₹9,999",
        url: "https://r2rssb.graphy.com/s/store/courses/Recorded%20Courses",
      },
      {
        name: "[Recorded] Mission Screen In: SSB PPDT",
        price: "₹600",
        listPrice: "₹1,500",
        url: "https://r2rssb.graphy.com/s/store/courses/Recorded%20Courses",
      },
      {
        name: "[Recorded] Sixth Sense: SSB Psychology",
        price: "₹3,999",
        listPrice: "₹5,999",
        url: "https://r2rssb.graphy.com/s/store/courses/Recorded%20Courses",
      },
      {
        name: "[Recorded] Sahyog: SSB GTO",
        price: "₹3,999",
        listPrice: "₹5,999",
        url: "https://r2rssb.graphy.com/s/store/courses/Recorded%20Courses",
      },
      {
        name: "[Recorded] Prastuti: SSB Personal Interview",
        price: "₹3,999",
        listPrice: "₹5,999",
        url: "https://r2rssb.graphy.com/s/store/courses/Recorded%20Courses",
      },
      {
        name: "Practice Material for SSB",
        price: "₹83.90",
        listPrice: undefined,
        url: "https://r2rssb.graphy.com/s/pages/practice-material",
      },
    ],
  },

  workshopBanner: {
    headline: "Not ready to join a batch? Start with the free 5-day SSB workshop.",
    ctaLabel: "Join Free on Graphy",
    url: "https://r2rssb.graphy.com/courses/Free-SSB-workshop---5-days-live-sessions-67fcd095bdfd8e1efdb18506",
  },

  storiesSection: {
    eyebrow: "SSB Success Stories",
    headline: "Real aspirants. Real journeys.",
    subheadline: "Tap any story to read the full journey.",
    blogUrl: "https://r2rssb.com/blog/",
    /** TODO: OWNER CONTENT — student photos (with consent); set photo: null when unavailable */
    featured: [
      {
        name: "Ayush Tomar",
        photo: "/images/story-ayush-tomar.jpg" as string | null,
        photoAlt: "Ayush Tomar in SSB chest number bib after recommendation" as string | null,
        photoPosition: "object-[50%_28%]",
        boardNumber: "31" as string | null,
        outcomeTag: "Recommended · 2nd attempt",
        historyTag: "CDS 1 2026 (OTA) · 31 SSB",
        outcomeLine: "Consistent preparation and practising unfamiliar tasks built confidence.",
        takeaway: "Consistent preparation and practising unfamiliar tasks build real confidence.",
        blogUrl:
          "https://r2rssb.com/ayush-tomars-ssb-journey-from-nda-preparation-to-recommendation-in-his-2nd-attempt/",
      },
      {
        name: "Ankit Dhaka",
        photo: "/images/story-ankit-dhaka.jpg" as string | null,
        photoAlt: "Ankit Dhaka in SSB chest number bib after recommendation" as string | null,
        photoPosition: "object-top",
        boardNumber: "11" as string | null,
        outcomeTag: "Recommended · 7th attempt",
        historyTag: "5 consecutive screen-outs · Gap year",
        outcomeLine: "Learned to explain his degree and gap year honestly in the PI.",
        takeaway: "Don't hide your story—understand it and explain it honestly.",
        blogUrl:
          "https://r2rssb.com/ankit-dhakas-ssb-journey-from-a-gap-year-in-bachelors-five-consecutive-screen-outs-to-recommendation-in-his-7th-attempt/",
      },
      {
        name: "Gaurav Sharma",
        photo: "/images/story-gaurav-sharma.webp" as string | null,
        photoAlt: "Gaurav Sharma at 32 SSB after recommendation" as string | null,
        photoPosition: "object-[26%_22%]",
        boardNumber: "32" as string | null,
        outcomeTag: "Recommended · 7th attempt",
        historyTag: "12 yrs Indian Army · 32 SSB",
        outcomeLine: "Embraced self-awareness alongside 12 years of service experience.",
        takeaway: "Know yourself. Authenticity is the strongest quality in the SSB.",
        blogUrl:
          "https://r2rssb.com/after-12-years-in-the-indian-army-gaurav-sharma-learned-the-one-thing-ssb-truly-demands/",
      },
    ],
    additionalStories: [
      {
        name: "Karan",
        meta: "CDS OTA · 7th attempt",
        blogUrl:
          "https://r2rssb.com/what-changed-in-karans-7th-attempt-that-finally-got-him-recommended/",
      },
      {
        name: "Yash Tanwar",
        meta: "Coast Guard · 10th (med. separate)",
        blogUrl:
          "https://r2rssb.com/from-8-screen-outs-to-coast-guard-recommendation-yashs-incredible-comeback/",
      },
      {
        name: "Manish",
        meta: "CDS IMA · 5th attempt",
        blogUrl:
          "https://r2rssb.com/he-was-recommended-once-then-medically-rejected-what-happened-next/",
      },
      {
        name: "Komal Yadav",
        meta: "AFCAT · 6th attempt",
        blogUrl:
          "https://r2rssb.com/she-changed-one-thing-after-5-attempts-and-got-recommended/",
      },
    ],
    disclaimer:
      "Recommendation decisions are made by the SSB board. Medical fitness and joining are separate processes.",
    ctaPrompt: "Want to understand what you need to work on?",
    ctaLabel: "Connect with us",
  },

  mentorsSection: {
    eyebrow: "Meet Our Mentors",
    headline: "SSB mentors who've sat where you're sitting.",
    subheadline:
      "Guidance from recommended candidates who remember what the testing hall feels like.",
    mentorsUrl: "https://r2rssb.graphy.com/s/pages/about-mentors#p1",
    /** TODO: OWNER CONTENT — optional 60-second YouTube intro video ID from Shashank Rai (hidden when null) */
    founderVideo: {
      videoId: null as string | null,
      title: "How R2R mentors work with each aspirant — Shashank Rai",
    },
    /** Updated per R2R: only active core mentors (Shashank Rai, Neha Vasishth, Rahul Sharma) with R2R photos */
    mentors: [
      {
        name: "Shashank Rai",
        initials: "SR",
        photo: "/images/mentor-shashank.webp",
        photoAlt: "Shashank Rai, Founder of Road to Recommendation",
        role: "Founder",
        credentials: "AIR 19 (CDS-1 2018) · Recommended Twice (Indian Army) · Teaching since 2019",
        approach: "Closes individual response gaps beyond generic scripts.",
        isFounder: true,
      },
      {
        name: "Neha Vasishth",
        initials: "NV",
        photo: "/images/mentor-neha.webp",
        photoAlt: "Neha Vasishth, Psychology and Screening Mentor at R2R",
        role: "Psychology & Screening Mentor",
        credentials: "Recommended Thrice · Master in Health Administration (TISS)",
        approach: "Brings structure to your own real-life experiences.",
        isFounder: false,
      },
      {
        name: "Rahul Sharma",
        initials: "RS",
        photo: "/images/mentor-rahul.webp",
        photoAlt: "Rahul Sharma, Interview Mentor at R2R",
        role: "Interview Mentor",
        credentials: "JAG-35 AIR 9 · Lawyer by profession",
        approach: "Guides self-introspection for clear, honest interviews.",
        isFounder: false,
      },
    ],
  },

  reviewsSection: {
    eyebrow: "Independent Reviews",
    headline: "5.0 ★ based on 148 Google reviews.",
    googleProfileUrl: "https://maps.google.com/?cid=15046473334606419740",
    /** TODO: OWNER CONTENT — add verified Google review dates and real reviewer avatar paths (public/images/...) when available */
    reviews: [
      {
        author: "Dipanshu",
        avatarUrl: "/images/review-dipanshu.jpg" as string | null,
        source: "Google review",
        date: null as string | null,
        excerpt:
          "Had an amazing PPDT session. Got to know about my shortcomings and areas which I need to improve.",
      },
      {
        author: "Kaushal",
        avatarUrl: "/images/review-kaushal.jpg" as string | null,
        source: "Google review",
        date: null as string | null,
        excerpt:
          "Before coming here I was confused by misinformation. Here your shortcomings are discussed honestly—connecting major areas with TAT, WAT, SRT and SD made all the difference.",
      },
      {
        author: "Kamal Singh",
        avatarUrl: "/images/review-kamal.jpg" as string | null,
        source: "Google review",
        date: null as string | null,
        excerpt:
          "It was a great journey of learning many things, not only for SSB but also for life. Shashank sir really taught us psych and major areas that help in WAT, SD and Interview.",
      },
    ],
  },

  transitionalCta: {
    eyebrow: "Not ready to talk yet?",
    headline: "Start here, for free.",
    subheadline:
      "Explore how R2R thinks about preparation at your own pace before joining any batch.",
    primaryCards: [
      {
        title: "Free SSB Workshop: 5 days of live sessions",
        description:
          "Attend five live introductory sessions to understand the SSB process and what assessors look for.",
        ctaLabel: "Join Free on Graphy",
        url: "https://r2rssb.graphy.com/courses/Free-SSB-workshop---5-days-live-sessions-67fcd095bdfd8e1efdb18506",
      },
      {
        title: "CDS / NDA SSB Preparation Roadmap",
        description:
          "A free structured roadmap to help you organise your preparation by entry and timeline.",
        ctaLabel: "Access Roadmap on Graphy",
        url: "https://r2rssb.graphy.com/courses/CDS-NDA-SSB-Preparation-Roadmap-6810f560f2c5af77742ed56b",
      },
      {
        title: "Watch free sessions on YouTube",
        description:
          "Explore psychology breakdowns, candidate journeys, and practical Q&As on our YouTube channel.",
        ctaLabel: "Watch @r2rssb",
        url: "https://www.youtube.com/@r2rssb",
      },
    ],
    secondaryLinks: [
      {
        label: "Upcoming Webinars",
        url: "https://r2rssb.graphy.com/sessions",
      },
      {
        label: "Download Product Brochure",
        url: "https://r2rssb.graphy.com/products/Road-to-Recommendation---Product-Brochure-6906cffe5f541e440f7cfe71",
      },
      {
        label: "Success Stories Course",
        url: "https://r2rssb.graphy.com/courses/Success-Stories---Recommended-candidates-journey-through-SSB-686cb8e280b01e0e05e74cf0",
      },
    ],
  },

  faqSection: {
    eyebrow: "SSB Coaching FAQs",
    headline: "Clear answers before you reach out.",
    items: [
      {
        question: "What makes R2R different from other SSB coaching institutes?",
        answer:
          "R2R (Road to Recommendation), an SSB coaching institute in Patel Nagar, New Delhi, focuses on individual clarity rather than one-size-fits-all templates: small offline classroom batches (max 15 students), one-on-one mentor conversations to understand your context, and feedback on your own actual responses.",
      },
      {
        question: "What is the maximum batch size?",
        answer:
          "Offline classroom batches in New Delhi are strictly capped at 15 students so every aspirant gets real participation and mentor attention. Online batches have limited seats for interaction, with no fixed numeric cap.",
      },
      {
        question: "How much does the Live Online Complete batch cost?",
        answer:
          "The Live Online Complete SSB Batch is ₹12,037 (all-inclusive, including GST and internet charges; list price ₹14,999). It runs for 15 days with live classes, recordings, and 5 bundled courses. Individual live modules start at ₹1,280 (provisional GST-inclusive).",
      },
      {
        question: "Can I join just one area, like Personal Interview or GTO?",
        answer:
          "Yes. You can enrol in individual live online modules—MSI: Mission Screen In (Screening/PPDT), Sixth Sense (Psychology), Sahyog (GTO), or Prastuti (Personal Interview)—or choose recorded self-paced versions on Graphy.",
      },
      {
        question: "Is one-on-one mentor interaction available?",
        answer:
          "Yes. One-on-one mentorship and personalised reviews are part of our live online complete course, and offline batches are capped at 15 students for direct individual interaction. Ask our mentors on WhatsApp if you'd like details on offline 1:1 scheduling.",
      },
      {
        question: "How does individual feedback work?",
        /** [TO CONFIRM] R2R to supply the step-by-step feedback cadence across offline and online batches */
        answer:
          "Mentors review your actual TAT, WAT, SRT, Self Description, Screening, GTO participation, and interview answers to help you identify specific areas to improve.",
      },
      {
        question: "Which SSB tests are covered?",
        answer:
          "R2R covers all four core SSB assessment areas: Stage 1 Screening (OIR & PPDT), Psychology (TAT, WAT, SRT, Self Description), Group Testing (GTO tasks), and the Personal Interview.",
      },
      {
        question: "Are online programmes available?",
        answer:
          "Yes. R2R runs a 15-day Live Online Complete SSB batch (with recordings included), individual live area modules, and self-paced recorded courses on Graphy.",
      },
      {
        question: "What does the offline batch in Delhi cost?",
        answer:
          "The 15-day Offline Complete SSB Batch fee is ₹18,000, which includes ₹2,000 registration to confirm your seat. Optional accommodation is available at ₹8,000 (not included in the fee; food not included).",
      },
      {
        question: "What are the batch timings?",
        answer:
          "Offline classroom sessions run from 9:00 AM to 5:00 PM over 15 days. Recent Live Online Complete batch slots run at 7–9 AM (Interview), 2–4 PM (GTO), 7–9 PM (Screening), and 9–11 PM (Psychology).",
      },
      {
        question: "Which course suits a first-time candidate?",
        answer:
          "A Complete SSB Batch—either Offline in Delhi or Live Online—works best for first-timers because it covers all four stages coherently. You can chat with a mentor on WhatsApp if you're unsure which format fits you.",
      },
      {
        question: "Can repeaters join R2R?",
        answer:
          "Yes. Many aspirants join R2R after screen-outs or conference-outs because they want specific feedback on what they have been missing — including Nitu, Yash Tanwar, Karan, and Ankit Dhaka, whose journeys are documented in R2R's success stories.",
      },
      {
        question: "Where is the offline institute located?",
        answer:
          "R2R's offline SSB coaching centre is in Patel Nagar, New Delhi, near Patel Nagar Metro Station Gate No. 4. You can open the exact Google Maps pin from the Contact section or ask on WhatsApp for directions.",
      },
      {
        question: "Do you guarantee SSB recommendation?",
        answer:
          "No. Recommendation decisions belong solely to the Services Selection Board. R2R's role is to help you understand yourself, improve your specific weak areas, and walk into your SSB with honest preparation.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Take the first step",
    headline: "Ready to start your SSB preparation?",
    support:
      "Message us on WhatsApp or call for batch dates, fees, and which format fits you.",
    primaryCtaLabel: "Connect with us",
    secondaryCtaLabel: "Explore Programmes",
  },

  navigation: {
    links: [
      { label: "Programmes", href: "#programmes", external: false },
      { label: "Our Approach", href: "#difference", external: false },
      { label: "Success Stories", href: "#stories", external: false },
      { label: "Mentors", href: "#mentors", external: false },
      { label: "FAQ", href: "#faq", external: false },
      { label: "Blog", href: "https://r2rssb.com/blog/", external: true },
    ],
    loginUrl: "https://r2rssb.graphy.com/s/dashboard",
  },

  footer: {
    quickLinks: [
      { label: "Programmes", href: "#programmes", external: false },
      { label: "Our Approach", href: "#difference", external: false },
      { label: "Success Stories", href: "#stories", external: false },
      { label: "Mentors", href: "#mentors", external: false },
      { label: "FAQ", href: "#faq", external: false },
      { label: "Blog", href: "https://r2rssb.com/blog/", external: true },
      { label: "Webinars", href: "https://r2rssb.graphy.com/sessions", external: true },
      { label: "Student Login", href: "https://r2rssb.graphy.com/s/dashboard", external: true },
    ],
    programmeLinks: [
      { label: "Offline Complete Batch (Delhi)", href: "#programmes", external: false },
      { label: "Live Online Complete Batch", href: "#programmes", external: false },
      { label: "Individual & Recorded Courses", href: "https://r2rssb.graphy.com/s/store", external: true },
      {
        label: "Free SSB Workshop (5 Days)",
        href: "https://r2rssb.graphy.com/courses/Free-SSB-workshop---5-days-live-sessions-67fcd095bdfd8e1efdb18506",
        external: true,
      },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "https://r2rssb.graphy.com/privacypolicy" },
      { label: "Terms of Use", href: "https://r2rssb.graphy.com/termsofuse" },
      { label: "Refund Policy", href: "https://r2rssb.graphy.com/refundpolicy" },
    ],
  },
} as const;

export function isBatchDateUpcoming(isoDate: string | null): boolean {
  if (!isoDate) return false;
  const target = new Date(`${isoDate}T23:59:59+05:30`);
  if (Number.isNaN(target.getTime())) return false;
  return target.getTime() >= Date.now();
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
