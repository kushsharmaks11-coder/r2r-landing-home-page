import { ArrowUpRight, Star } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function ReviewsSection() {
  const { eyebrow, headline, googleProfileUrl, reviews } = siteConfig.reviewsSection;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-[var(--ink-navy)] py-12 text-white md:py-16"
    >
      <div aria-hidden="true" className="r2r-navy-glow pointer-events-none absolute inset-0" />
      <Container className="relative z-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-light)]">
              {eyebrow}
            </p>
            <h2
              id="reviews-heading"
              aria-label={headline}
              className="mt-2 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.25rem]"
            >
              <span className="text-[var(--accent-gold-light)]">5.0 ★</span> based on{" "}
              <span className="text-[var(--accent-gold-light)]">148</span> Google reviews.
            </h2>
          </div>

          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[var(--border-dark)] bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[var(--accent-gold-light)]/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Explore all 148 reviews on Google</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <blockquote
              key={review.author}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-white/[0.05] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="flex items-center gap-1 text-[var(--accent-gold-light)]"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  &ldquo;{review.excerpt}&rdquo;
                </p>
              </div>

              <footer className="mt-4 flex items-center justify-between border-t border-[var(--border-dark)] pt-3 text-xs text-slate-300">
                <span className="font-semibold text-white">{review.author}</span>
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-500 underline-offset-4 hover:text-white"
                >
                  {review.source}
                </a>
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
