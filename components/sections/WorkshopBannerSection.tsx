import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";

export function WorkshopBannerSection() {
  const { headline, ctaLabel, url } = siteConfig.workshopBanner;

  return (
    <section
      aria-label="Free 5-day SSB workshop"
      className="border-t border-[var(--border-light)] bg-white py-6 sm:py-8"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--accent-laurel)]/25 bg-[var(--accent-laurel-soft)]/55 px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[var(--accent-laurel)] shadow-xs">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="font-serif-display text-base font-semibold leading-snug text-[var(--ink-navy)] sm:text-lg">
              {headline}
            </p>
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-laurel-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] sm:w-auto"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
