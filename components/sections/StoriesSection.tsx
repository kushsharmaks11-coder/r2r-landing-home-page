"use client";

import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";
import { SwipeCarousel } from "@/components/shared/SwipeCarousel";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

export function StoriesSection() {
  const {
    eyebrow,
    headline,
    subheadline,
    blogUrl,
    featured,
    additionalStories,
    disclaimer,
    ctaPrompt,
    ctaLabel,
  } = siteConfig.storiesSection;

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="border-y border-[var(--border-light)] bg-[var(--bg-sand)] py-7 md:py-20"
    >
      <Container>
        {/* Header with Hero-Style Laurel Italic Keywords & Direct Blog Link */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
              {eyebrow}
            </p>
            <h2
              id="stories-heading"
              aria-label={headline}
              className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.375rem]"
            >
              Real <em className="italic text-[var(--accent-laurel)]">aspirants</em>. Real{" "}
              <em className="italic text-[var(--accent-laurel)]">journeys</em>.
            </h2>
            <p className="mt-2.5 text-base leading-[1.6] text-[var(--ink-body)]">
              {subheadline}
            </p>
          </div>

          <a
            href={blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("story_read_click", { location: "stories", student: "all_blog" })}
            className="hidden min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--border-light)] bg-white px-4 py-2 text-sm font-semibold text-[var(--ink-navy)] shadow-xs transition-colors hover:border-[var(--accent-laurel)] hover:text-[var(--accent-laurel)] md:inline-flex md:self-auto"
          >
            <BookOpen className="h-4 w-4 text-[var(--accent-laurel)]" aria-hidden="true" />
            <span>Explore all R2R blogs</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Story Cards in Swipe Carousel on Mobile / 3 Columns on Desktop */}
        <SwipeCarousel
          label="Featured aspirant journeys"
          slideLabels={featured.map((s) => `${s.name} story`)}
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-5"
          className="mt-5 md:mt-7"
        >
          {featured.map((story) => (
            <article
              key={story.name}
              className="r2r-card-elevated group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-laurel)]/50 sm:p-6"
            >
              <div>
                <span
                  className="pointer-events-none absolute right-5 top-4 select-none font-serif-display text-3xl leading-none text-[var(--border-light)] transition-colors group-hover:text-[var(--accent-laurel)]/25"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <div className="pr-7">
                  <span className="inline-flex rounded-full bg-[var(--accent-laurel-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--accent-laurel)]">
                    {story.outcomeTag}
                  </span>
                </div>

                {/* Optional consented student photo (hidden when null) */}
                <div className="mt-3 flex items-center gap-3">
                  {story.photo ? (
                    <Image
                      src={story.photo}
                      alt={story.photoAlt ?? `${story.name}, recommended R2R aspirant`}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-full border border-[var(--border-light)] object-cover object-top"
                    />
                  ) : null}
                  <div>
                    <h3 className="font-serif-display text-2xl font-semibold text-[var(--ink-navy)]">
                      {story.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                      {story.historyTag}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm leading-relaxed">
                  <p className="text-[var(--ink-body)]">
                    <span className="font-semibold text-[var(--ink-navy)]">Before: </span>
                    {story.before}
                  </p>
                  <p className="text-[var(--ink-body)]">
                    <span className="font-semibold text-[var(--accent-laurel)]">Shift: </span>
                    {story.shift}
                  </p>
                </div>

                <blockquote className="mt-4 border-l-2 border-[var(--accent-laurel)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-medium italic leading-relaxed text-[var(--ink-navy)]">
                  &ldquo;{story.takeaway}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 border-t border-[var(--border-light)] pt-3.5">
                <a
                  href={story.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("story_read_click", { location: "stories", student: story.name })
                  }
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-semibold text-[var(--accent-laurel)] transition-colors hover:bg-[var(--accent-laurel-soft)]"
                >
                  <span>Read {story.name.split(" ")[0]}&apos;s full story</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </SwipeCarousel>

        {/* Horizontal Scrollable Row of Chips on Mobile / 4 Columns on Desktop */}
        <div className="mt-4 rounded-2xl border border-[var(--border-light)] bg-white/90 p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-navy)]">
              Want to explore more journeys? Jump straight to a story:
            </p>
            <a
              href={blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("story_read_click", { location: "stories", student: "more_blog" })
              }
              className="inline-flex min-h-[44px] items-center gap-1 py-2 text-sm font-semibold text-[var(--accent-laurel)] underline underline-offset-4 hover:text-[var(--accent-laurel-hover)]"
            >
              <span>Open R2R Blog</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="swipe-chips mt-2 flex gap-2.5 overflow-x-auto pb-1 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
            {additionalStories.map((story) => (
              <a
                key={story.name}
                href={story.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("story_read_click", { location: "stories", student: story.name })
                }
                className="group flex min-h-[44px] shrink-0 items-center justify-between gap-3 rounded-xl border border-[var(--border-light)] bg-[var(--bg-paper)] px-3.5 py-2 transition-colors hover:border-[var(--accent-laurel)] hover:bg-[var(--accent-laurel-soft)]/50 md:shrink"
              >
                <div className="min-w-0">
                  <span className="block truncate font-serif-display text-[15px] font-semibold text-[var(--ink-navy)] group-hover:text-[var(--accent-laurel)]">
                    {story.name}
                  </span>
                  <span className="block truncate text-[13px] text-[var(--ink-muted)]">
                    {story.meta}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-laurel)]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <p className="mt-3 text-[13px] text-[var(--ink-muted)] sm:text-sm">{disclaimer}</p>
        </div>

        {/* Compact Primary CTA Strip */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-light)] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="font-serif-display text-lg font-semibold text-[var(--ink-navy)] sm:text-xl">
            {ctaPrompt}
          </p>
          <WhatsAppCTA location="stories" label={ctaLabel} fullWidthOnMobile />
        </div>
      </Container>
    </section>
  );
}
