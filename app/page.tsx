import { siteConfig } from "@/content/site";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { WorkshopBannerSection } from "@/components/sections/WorkshopBannerSection";
import { DifferenceSection } from "@/components/sections/DifferenceSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ProgrammesSection } from "@/components/sections/ProgrammesSection";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { MentorsSection } from "@/components/sections/MentorsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/sections/Footer";
import { PersistentMobileBar } from "@/components/sections/PersistentMobileBar";

function buildStructuredData() {
  const orgId = `${siteConfig.brand.siteUrl}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": orgId,
        name: siteConfig.brand.name,
        alternateName: ["R2R SSB", "Road to Recommendation", "R2R Delhi"],
        description:
          "Personalised SSB interview, Screening (OIR & PPDT), Psychology (TAT, WAT, SRT, Self Description), and GTO mentoring in Patel Nagar, New Delhi (offline batches capped at 15 students) and live online across India.",
        url: siteConfig.brand.siteUrl,
        logo: `${siteConfig.brand.siteUrl}${siteConfig.brand.logoUrl}`,
        image: `${siteConfig.brand.siteUrl}/images/hero-classroom.webp`,
        telephone: "+91-7484058164",
        priceRange: "₹12,037 - ₹18,000",
        hasMap: siteConfig.contact.googleMapsUrl,
        areaServed: [
          { "@type": "City", name: "New Delhi" },
          { "@type": "AdministrativeArea", name: "Delhi NCR" },
          { "@type": "Country", name: "India" },
        ],
        founder: {
          "@type": "Person",
          name: "Shashank Rai",
          jobTitle: "Founder & SSB Mentor",
          description: "AIR 19 in CDS-1 2018, recommended twice for Indian Army, teaching SSB since 2019.",
        },
        knowsAbout: [
          "SSB Interview Preparation",
          "SSB Coaching in Delhi",
          "Stage 1 Screening (OIR and PPDT)",
          "SSB Psychology (TAT, WAT, SRT, Self Description)",
          "Group Testing Officer (GTO) Tasks",
          "Personal Interview Preparation",
          "NDA CDS AFCAT JAG Coast Guard SSB",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Patel Nagar Metro Station Gate No. 4, Patel Nagar",
          addressLocality: "New Delhi",
          addressRegion: "DL",
          addressCountry: "IN",
        },
        sameAs: [
          siteConfig.contact.socials.youtube,
          siteConfig.contact.socials.instagram,
          siteConfig.contact.socials.telegram,
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "148",
          bestRating: "5",
        },
      },
      {
        "@type": "Course",
        name: siteConfig.programmesSection.offlineComplete.title,
        description:
          "15-day offline classroom SSB preparation batch in Patel Nagar, New Delhi, capped at 15 students, covering Screening, Psychology, GTO, and Personal Interview (9:00 AM - 5:00 PM).",
        provider: { "@id": orgId },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Onsite",
          location: {
            "@type": "Place",
            name: "R2R Patel Nagar Centre, New Delhi",
            address: "Near Patel Nagar Metro Station Gate No. 4, Patel Nagar, New Delhi",
          },
        },
        offers: {
          "@type": "Offer",
          price: String(siteConfig.programmesSection.offlineComplete.pricing.price),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "Course",
        name: siteConfig.programmesSection.liveOnlineComplete.title,
        description:
          "15-day live interactive online SSB complete preparation batch with mentor reviews, session recordings, and 5 bundled area courses across Interview, GTO, Screening, Psychology, and Practice Material.",
        provider: { "@id": orgId },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
        },
        offers: {
          "@type": "Offer",
          price: String(siteConfig.programmesSection.liveOnlineComplete.pricing.price),
          priceCurrency: "INR",
          url: siteConfig.programmesSection.liveOnlineComplete.enrolUrl,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: siteConfig.faqSection.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default function HomePage() {
  const jsonLd = buildStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProofStrip />
        <ProblemSection />
        <WorkshopBannerSection />
        <DifferenceSection />
        <ApproachSection />
        <ProgrammesSection />
        <StoriesSection />
        <MentorsSection />
        <ReviewsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <PersistentMobileBar />
    </>
  );
}
