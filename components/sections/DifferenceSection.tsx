"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ClipboardCheck,
  Compass,
  Eye,
  MessageSquare,
  Mic,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { SwipeCarousel } from "@/components/shared/SwipeCarousel";

const CHIP_ICONS = {
  mic: Mic,
  users: Users,
  eye: Eye,
  message: MessageSquare,
  compass: Compass,
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
  target: Target,
  trending: TrendingUp,
} as const;

export function DifferenceSection() {
  const { eyebrow, headline, subheadline, items } = siteConfig.differentiatorsSection;

  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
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
      id="difference"
      aria-labelledby="difference-heading"
      className="relative overflow-hidden border-y border-[var(--border-light)] bg-[var(--bg-sand)] py-9 md:py-20"
    >
      <div aria-hidden="true" className="r2r-bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative z-10">
        <div
          ref={sectionRef}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
              {eyebrow}
            </p>
            <h2
              id="difference-heading"
              className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.375rem]"
            >
              {headline}
            </h2>
            <p className="mt-2.5 text-base leading-[1.6] text-[var(--ink-body)]">{subheadline}</p>
          </div>

          {/* 50 Seats vs. 15 Seats (You) Visual Comparison */}
          <div
            aria-label="Batch size comparison: Typical 50-student coaching hall versus R2R max 15 Delhi offline batch"
            className="grid shrink-0 grid-cols-2 gap-4 rounded-2xl border border-[var(--border-light)] bg-white p-4 shadow-xs sm:gap-6"
          >
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                Typical hall (50+)
              </p>
              <div aria-hidden="true" className="mt-2 grid grid-cols-10 gap-1">
                {Array.from({ length: 50 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 w-1.5 rounded-full bg-slate-300 transition-opacity duration-500 motion-reduce:transition-none ${
                      inView && idx >= 15 ? "opacity-35" : "opacity-100"
                    }`}
                    style={{
                      transitionDelay: inView && idx >= 15 ? `${(idx - 15) * 12}ms` : "0ms",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="border-l border-[var(--border-light)] pl-4 sm:pl-6">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[var(--accent-laurel)]">
                R2R Delhi (max 15)
              </p>
              <div aria-hidden="true" className="mt-2 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 15 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2 w-2 rounded-full transition-transform duration-300 motion-reduce:scale-100 motion-reduce:transition-none ${
                      idx === 7
                        ? "bg-[var(--accent-gold)] ring-2 ring-[var(--accent-gold)]/35"
                        : "bg-[var(--accent-laurel)]"
                    } ${inView ? "scale-100" : "scale-75"}`}
                  />
                ))}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[var(--ink-navy)]">
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent-gold)]" />
                <span>You&apos;re heard every day</span>
              </p>
            </div>
          </div>
        </div>

        {/* Reusable Swipe Carousel below 768px / 3-Column Grid on Desktop */}
        <SwipeCarousel
          label="Three R2R mentoring commitments"
          slideLabels={items.map((i) => i.title)}
          desktopGridClassName="md:grid md:grid-cols-3 md:gap-6"
          className="mt-7 lg:mt-10"
        >
          {items.map((item, index) => (
            <article
              key={item.number}
              style={{
                transitionDelay: inView ? `${index * 100}ms` : "0ms",
              }}
              className={`r2r-card-elevated flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[var(--accent-laurel)]/45 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              {/* Compact 16:9 Photo on Mobile, 4:3 on Desktop */}
              <div className="overflow-hidden border-b border-[var(--border-light)] bg-[var(--ink-navy)]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  sizes="(max-width: 768px) 85vw, 32vw"
                  className={`aspect-video w-full object-cover md:aspect-[4/3] ${item.image.objectPosition}`}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif-display text-lg font-bold text-[var(--accent-laurel)]">
                      {item.number}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-[#F4E7C5]/85 px-2.5 py-0.5 text-[13px] font-semibold text-[var(--ink-navy)]">
                      {item.painFix}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif-display text-xl font-semibold leading-snug text-[var(--ink-navy)]">
                    {item.title}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[var(--border-light)] pt-4">
                  {item.chips.map((chip) => {
                    const Icon = CHIP_ICONS[chip.icon as keyof typeof CHIP_ICONS];
                    return (
                      <li
                        key={chip.label}
                        className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink-body)]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-laurel-soft)] text-[var(--accent-laurel)]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{chip.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          ))}
        </SwipeCarousel>
      </Container>
    </section>
  );
}
