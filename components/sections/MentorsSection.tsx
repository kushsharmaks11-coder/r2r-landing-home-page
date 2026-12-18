"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { SwipeCarousel } from "@/components/shared/SwipeCarousel";

function FounderVideoSlot({ videoId, title }: { videoId: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-4 shadow-xs sm:p-5">
      <div className="grid items-center gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
            60-Second Intro
          </p>
          <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[var(--ink-navy)] sm:text-2xl">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-body)]">
            Hear how our mentors work through actual student responses before you reach out.
          </p>
        </div>

        <div className="lg:col-span-7">
          {loaded ? (
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              aria-label={`Play video: ${title}`}
              className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-[var(--ink-navy)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                alt={title}
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-75 transition-opacity group-hover:opacity-90"
              />
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-laurel)] text-white shadow-lg transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function MentorsSection() {
  const { eyebrow, headline, mentorsUrl, founderVideo, mentors } = siteConfig.mentorsSection;

  return (
    <section
      id="mentors"
      aria-labelledby="mentors-heading"
      className="r2r-paper-mesh relative overflow-hidden bg-[var(--bg-paper)] py-9 md:py-20"
    >
      <Container className="relative z-10">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
              {eyebrow}
            </p>
            {/* SEO: this h2 must stay ABOVE FounderVideoSlot, which contains an h3 */}
            <h2
              id="mentors-heading"
              className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.375rem]"
            >
              {headline}
            </h2>
          </div>

          <a
            href={mentorsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[var(--border-light)] bg-white px-4 py-2 text-sm font-semibold text-[var(--ink-navy)] shadow-xs transition-colors hover:border-[var(--accent-laurel)] hover:text-[var(--accent-laurel)] md:inline-flex md:self-auto"
          >
            <span>Read more about our mentors</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        {/* Optional 60s Founder Video Slot (hidden unless founderVideo.videoId is set) */}
        {founderVideo.videoId ? (
          <FounderVideoSlot videoId={founderVideo.videoId} title={founderVideo.title} />
        ) : null}

        {/* Reusable Swipe Carousel below 768px / 3-Column Grid on Desktop */}
        <SwipeCarousel
          label="Core R2R mentors"
          slideLabels={mentors.map((m) => `${m.name}, ${m.role}`)}
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-8"
          className="mt-7 lg:mt-9"
        >
          {mentors.map((mentor) => (
            <article
              key={mentor.name}
              className={`r2r-card-elevated group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-0.5 ${
                mentor.isFounder
                  ? "border-[var(--accent-laurel)]/45 ring-1 ring-[var(--accent-laurel)]/10"
                  : "border-[var(--border-light)]"
              }`}
            >
              {mentor.isFounder ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[var(--accent-laurel)] via-[#2d7a47] to-[var(--accent-gold)]"
                />
              ) : null}

              {/* Compact 16:10 portrait on mobile (<11,000px mobile target), 1:1 on desktop */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-sand)] md:aspect-square">
                <Image
                  src={mentor.photo}
                  alt={mentor.photoAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 85vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                {mentor.isFounder ? (
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--ink-navy)]/90 px-3 py-1 text-[13px] font-semibold text-[var(--accent-gold-light)] backdrop-blur-xs">
                    Founder
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-serif-display text-xl font-semibold text-[var(--ink-navy)] sm:text-2xl">
                    {mentor.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--accent-laurel)]">
                    {mentor.role}
                  </p>
                  <p className="mt-3 border-t border-[var(--border-light)] pt-3 text-sm font-medium leading-relaxed text-[var(--ink-navy)]">
                    {mentor.credentials}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </SwipeCarousel>

        {/* Mobile "Read more about our mentors" link */}
        <div className="mt-5 flex justify-center md:hidden">
          <a
            href={mentorsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-light)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-navy)] shadow-xs transition-colors hover:border-[var(--accent-laurel)] hover:text-[var(--accent-laurel)]"
          >
            <span>Read more about our mentors</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
