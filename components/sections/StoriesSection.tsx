"use client";

import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { SwipeCarousel } from "@/components/shared/SwipeCarousel";

export function StoriesSection() {
  const { eyebrow, headline, subheadline, blogUrl, featured } = siteConfig.storiesSection;

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="r2r-sage-mesh relative overflow-hidden border-y border-[#c7dbcd] bg-[#e4efe7] py-7 md:py-20"
    >
      <div aria-hidden="true" className="r2r-bg-grid pointer-events-none absolute inset-0 opacity-75" />
      <Container className="relative z-10">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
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
            <p className="mt-2 text-base leading-[1.6] text-[var(--ink-body)]">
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
        </Reveal>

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

                {/* Consented student photo (72px mobile / 80px desktop) + SSB board bib */}
                <div className="mt-3 flex items-center gap-3.5">
                  {story.photo ? (
                    <div className="relative shrink-0">
                      <Image
                        src={story.photo}
                        alt={story.photoAlt ?? `${story.name}, recommended R2R aspirant`}
                        width={80}
                        height={80}
                        loading="lazy"
                        className={`h-[72px] w-[72px] rounded-full border border-[var(--border-light)] object-cover md:h-20 md:w-20 ${
                          story.photoPosition ?? "object-top"
                        }`}
                      />
                      {story.boardNumber ? (
                        <span
                          aria-label={`${story.boardNumber} SSB`}
                          className="absolute -bottom-1 -right-1 rounded-md border border-[var(--ink-navy)]/30 bg-white px-2 py-0.5 text-[13px] font-extrabold leading-none tracking-tight text-[var(--ink-navy)] shadow-xs"
                        >
                          {story.boardNumber}
                        </span>
                      ) : null}
                    </div>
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

                <blockquote className="mt-3.5 border-l-2 border-[var(--accent-laurel)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm font-medium italic leading-relaxed text-[var(--ink-navy)]">
                  &ldquo;{story.takeaway}&rdquo;
                </blockquote>
              </div>

              <div className="mt-4 border-t border-[var(--border-light)] pt-3">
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

        {/* Mobile "Explore more" link connected to R2R Blog */}
        <div className="mt-5 flex justify-center md:hidden">
          <a
            href={blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("story_read_click", { location: "stories", student: "more_blog" })
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-light)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-navy)] shadow-xs transition-colors hover:border-[var(--accent-laurel)] hover:text-[var(--accent-laurel)]"
          >
            <BookOpen className="h-4 w-4 text-[var(--accent-laurel)]" aria-hidden="true" />
            <span>Explore more journeys</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
