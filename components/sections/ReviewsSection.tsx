import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { SwipeCarousel } from "@/components/shared/SwipeCarousel";

function GoogleGMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6 shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export function ReviewsSection() {
  const { eyebrow, headline, googleProfileUrl, reviews } = siteConfig.reviewsSection;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-[var(--ink-navy)] py-9 text-white md:py-16"
    >
      <div aria-hidden="true" className="r2r-navy-glow pointer-events-none absolute inset-0" />
      <Container className="relative z-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-light)]">
              {eyebrow}
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-xs">
                <GoogleGMark />
              </span>
              <h2
                id="reviews-heading"
                aria-label={headline}
                className="font-serif-display text-[1.5rem] font-semibold leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.25rem]"
              >
                <span className="text-[var(--accent-gold-light)]">5.0 ★</span> based on{" "}
                <span className="text-[var(--accent-gold-light)]">148</span> Google reviews.
              </h2>
            </div>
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

        {/* Swipe Carousel below 768px / 3-Column Grid on Desktop */}
        <SwipeCarousel
          label="Google student reviews"
          slideLabels={reviews.map((r) => `Google review by ${r.author}`)}
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-4"
          darkDots
          className="mt-7"
        >
          {reviews.map((review) => (
            <blockquote
              key={review.author}
              className="flex h-full flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-white/[0.05] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="flex items-center gap-1 text-[var(--accent-gold-light)]"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[0.9375rem]">
                  &ldquo;{review.excerpt}&rdquo;
                </p>
              </div>

              <footer className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-dark)] pt-2 text-[13px] text-slate-300">
                <div className="flex items-center gap-2.5">
                  {review.avatarUrl ? (
                    <Image
                      src={review.avatarUrl}
                      alt={`${review.author} Google profile photo`}
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-10 w-10 shrink-0 rounded-full border border-[var(--border-dark)] object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-laurel)] text-sm font-bold text-white"
                    >
                      {review.author.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <span className="block text-sm font-semibold text-white">{review.author}</span>
                    {review.date ? (
                      <span className="block text-[13px] text-slate-400">{review.date}</span>
                    ) : null}
                  </div>
                </div>
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center px-1 text-[13px] underline decoration-slate-500 underline-offset-4 hover:text-white"
                >
                  {review.source}
                </a>
              </footer>
            </blockquote>
          ))}
        </SwipeCarousel>
      </Container>
    </section>
  );
}
