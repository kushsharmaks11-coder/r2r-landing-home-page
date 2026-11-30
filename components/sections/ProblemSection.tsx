"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, BookOpen, Filter, RotateCw } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";

const STAGE_META = {
  "First Attempt": {
    Icon: BookOpen,
    pillClass: "bg-[var(--accent-laurel-soft)] text-[var(--accent-laurel)]",
  },
  "Screened Out": {
    Icon: Filter,
    pillClass: "bg-[var(--accent-laurel-soft)] text-[var(--accent-laurel)]",
  },
  Repeater: {
    Icon: RotateCw,
    pillClass: "bg-[var(--accent-laurel-soft)] text-[var(--accent-laurel)]",
  },
} as const;

export function ProblemSection() {
  const { eyebrow, headline, voices, image, stakesLine, bridgeCtaLabel } =
    siteConfig.problemSection;

  const listRef = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-[var(--bg-paper)] py-7 md:py-20"
    >
      <Container>
        {/* Top Heading Block */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
            {eyebrow}
          </p>
          <h2
            id="problem-heading"
            className="mt-3 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.25rem]"
          >
            {headline}
          </h2>
          <p className="mt-3 text-base leading-[1.6] text-[var(--ink-body)] sm:text-[1.0625rem]">
            Most aspirants aren&apos;t short on effort. They&apos;re short on{" "}
            <strong className="font-semibold text-[var(--ink-navy)]">specific feedback</strong>.
          </p>
        </div>

        {/* Aligned 2-Column Split: 3 Staggered Cards Left / Flush Photo Right */}
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Cards Column */}
          <ul
            ref={listRef}
            className={`flex flex-col justify-between gap-3.5 lg:col-span-7 ${
              inView ? "r2r-in-view" : ""
            }`}
          >
            {voices.map((item, idx) => {
              const meta = STAGE_META[item.stage as keyof typeof STAGE_META];
              const StageIcon = meta.Icon;

              return (
                <li
                  key={item.stage}
                  style={{
                    transitionDelay: inView ? `${idx * 120}ms` : "0ms",
                  }}
                  className={`group relative overflow-hidden rounded-xl border border-[var(--border-light)] bg-white px-4 py-4 shadow-[0_1px_2px_rgba(15,30,46,0.04)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--accent-laurel)]/50 hover:shadow-md motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none sm:px-5 sm:py-5 ${
                    inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-95"
                  }`}
                >
                  {/* Faint Oversized Editorial Quote Mark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1 select-none font-serif-display text-6xl leading-none text-[var(--ink-navy)]/[0.06]"
                  >
                    &ldquo;
                  </span>

                  <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:items-baseline sm:gap-4">
                    <span
                      className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold uppercase tracking-[0.06em] ${meta.pillClass}`}
                    >
                      <StageIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.stage}</span>
                    </span>

                    <p className="font-serif-display text-[1.0625rem] leading-[1.55] text-[var(--ink-navy)] sm:text-[1.1875rem]">
                      &ldquo;{item.before}
                      <mark
                        style={{
                          transitionDelay: inView ? `${idx * 120 + 140}ms` : "0ms",
                        }}
                        className="r2r-highlight"
                      >
                        {item.highlight}
                      </mark>
                      {item.after}&rdquo;
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Flush-Aligned Classroom Reflection Photo */}
          <div className="flex flex-col lg:col-span-5">
            <div className="r2r-card-elevated flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white">
              <div className="relative flex-1 overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-video h-full w-full object-cover lg:aspect-auto"
                />
              </div>
              <p className="border-t border-[var(--border-light)] bg-white px-4 py-3 font-serif-display text-sm italic font-medium leading-snug text-[var(--accent-laurel)]">
                Written TAT, WAT &amp; SRT practice — where individual patterns actually show up.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Stakes Strip with Nudging Bridge Arrow */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[var(--accent-laurel)]/25 bg-[var(--accent-laurel-soft)]/70 px-5 py-4 sm:mt-10 sm:flex-row sm:items-center sm:px-8 sm:py-5">
          <p className="max-w-[62ch] font-serif-display text-lg font-medium leading-snug text-[var(--ink-navy)] sm:text-xl">
            {stakesLine}
          </p>
          <a
            href="#difference"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 py-2 text-sm font-semibold text-[var(--accent-laurel)] underline underline-offset-4 hover:text-[var(--accent-laurel-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]"
          >
            <span>{bridgeCtaLabel}</span>
            <ArrowDown className="r2r-nudge-arrow h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
