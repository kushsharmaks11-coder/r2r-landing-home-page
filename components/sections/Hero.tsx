import Image from "next/image";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { isBatchDateUpcoming, siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

export function Hero() {
  const onlineUpcoming = isBatchDateUpcoming(
    siteConfig.programmesSection.liveOnlineComplete.nextBatch.isoDate
  );

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="r2r-paper-mesh relative overflow-hidden bg-[var(--bg-paper)] pb-8 pt-4 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      <div aria-hidden="true" className="r2r-bg-dots pointer-events-none absolute inset-0" />

      {/* Subtle Compass Bearing Hairline Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        fill="none"
        className="pointer-events-none absolute -right-20 -top-16 hidden h-[440px] w-[440px] text-[var(--ink-navy)]/[0.045] lg:block"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="132" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="82" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
        <line x1="200" y1="8" x2="200" y2="392" stroke="currentColor" strokeWidth="1" />
        <line x1="8" y1="200" x2="392" y2="200" stroke="currentColor" strokeWidth="1" />
      </svg>

      <Container className="relative z-10">
        <div className="grid items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Dominant Copy Column */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-laurel)]/15 bg-[var(--accent-laurel-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-laurel)]">
              {siteConfig.hero.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-serif-display text-[1.875rem] font-semibold leading-[1.13] tracking-[-0.02em] text-[var(--ink-navy)] sm:mt-4 sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              Your SSB journey is{" "}
              <em className="italic text-[var(--accent-laurel)]">personal</em>. Your{" "}
              <em className="italic text-[var(--accent-laurel)]">preparation</em>{" "}
              should be too.
            </h1>

            <p className="mt-2.5 max-w-[60ch] text-[15px] leading-[1.52] text-[var(--ink-body)] sm:mt-4 sm:text-[1.0625rem] sm:leading-[1.6]">
              {siteConfig.hero.subheadline}
            </p>

            {/* Primary + Secondary Action */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <WhatsAppCTA
                location="hero"
                size="md"
                fullWidthOnMobile
                className="!min-h-[46px] !px-3 !text-[13.5px] sm:!min-h-[52px] sm:!px-7 sm:!text-base"
              />

              <a
                href="#programmes"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-1 rounded-lg border-[1.5px] border-[var(--ink-navy)] bg-white/75 px-2 py-2.5 text-[13px] font-semibold text-[var(--ink-navy)] backdrop-blur-xs transition-colors hover:bg-[var(--bg-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-navy)] focus-visible:ring-offset-2 sm:min-h-[52px] sm:w-auto sm:gap-2 sm:px-6 sm:py-3 sm:text-base"
              >
                <span className="whitespace-nowrap">{siteConfig.hero.secondaryCtaLabel}</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Single Proof Line Above the Fold (>=13px, 44px link target) */}
            <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[13px] font-medium text-[var(--ink-body)] sm:mt-3 sm:text-sm">
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-navy)]">
                <Star className="h-3.5 w-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" aria-hidden="true" />
                <span>5.0</span>
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={siteConfig.reviewsSection.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-0.5 font-semibold text-[var(--accent-laurel)] underline underline-offset-4 hover:text-[var(--accent-laurel-hover)]"
              >
                <span>148 Google reviews</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <span>530+ recommended</span>
            </p>
          </div>

          {/* Layered Classroom Photography + Overlapping Frosted Batch Proof Card */}
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 hidden rounded-3xl bg-gradient-to-br from-[var(--accent-laurel)]/12 via-transparent to-[var(--accent-gold)]/15 blur-xl sm:block"
            />
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--ink-navy)] shadow-[0_18px_40px_-18px_rgba(15,30,46,0.28)] ring-1 ring-white/50">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                width={1200}
                height={800}
                priority
                fetchPriority="high"
                quality={75}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 90vw, 560px"
                className="aspect-[16/10] w-full object-cover object-center brightness-[1.12] contrast-[1.05] lg:aspect-[4/3]"
              />
              {/* Compact mobile corner badge (no Max 15 repetition, >=13px) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09131D]/85 via-[#09131D]/30 to-transparent p-3 sm:hidden">
                <span className="inline-flex items-center rounded-md bg-[#0F1E2E]/90 px-2.5 py-1 text-[13px] font-medium text-white backdrop-blur-sm">
                  Patel Nagar, Delhi · Next online batch 4 Dec
                </span>
              </div>
            </div>

            {/* Overlapping Frosted Live Proof Pill on Desktop/Tablet (no Max 15 repetition) */}
            <div className="r2r-card-elevated relative z-10 hidden rounded-xl border border-white/90 bg-white/95 px-4 py-2.5 backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-5 sm:inline-flex sm:items-center sm:gap-3">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent-laurel)] ring-4 ring-[var(--accent-laurel-soft)]"
              />
              <div className="text-[13px] leading-tight">
                <p className="font-semibold text-[var(--ink-navy)]">
                  Patel Nagar, Delhi · Real classroom
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
                  {onlineUpcoming
                    ? "Next online batch 4 Dec · 1:1 reviews"
                    : "Individual mentoring · 1:1 response reviews"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
