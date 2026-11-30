"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

export function ApproachSection() {
  const { eyebrow, headline, stepZero, steps, ctaLabel } = siteConfig.approachSection;
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineDrawn, setLineDrawn] = useState(false);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLineDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLineDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-[var(--ink-navy)] py-10 text-white md:py-20"
    >
      <div aria-hidden="true" className="r2r-navy-glow pointer-events-none absolute inset-0" />
      <Container className="relative z-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-light)]">
            {eyebrow}
          </p>
          <h2
            id="approach-heading"
            className="mt-3 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.375rem]"
          >
            {headline}
          </h2>

          {/* Step 0 Entry Point */}
          <div className="mt-6 inline-flex items-start gap-2.5 rounded-xl border border-[var(--border-dark)] bg-white/5 px-4 py-3 text-sm text-slate-200">
            <MessageSquare
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-light)]"
              aria-hidden="true"
            />
            <span>{stepZero}</span>
          </div>
        </Reveal>

        {/* Connected 3-Step Timeline: Horizontal on Desktop, Vertical Stepper on Mobile */}
        <div className="relative mt-7 md:mt-12">
          <div
            ref={lineRef}
            className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-[var(--border-dark)] md:block"
            aria-hidden="true"
          >
            <div
              className={`h-full w-full origin-left bg-[var(--accent-gold-light)]/60 transition-transform duration-700 ease-out motion-reduce:scale-x-100 ${
                lineDrawn ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <ol className="relative space-y-5 border-l border-[var(--border-dark)] pl-6 md:grid md:grid-cols-3 md:gap-8 md:space-y-0 md:border-l-0 md:pl-0">
            {steps.map((step, index) => (
              <li key={step.number} className="relative">
                <Reveal delay={index * 0.08}>
                  <div className="absolute -left-[39px] top-0 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-gold-light)] bg-[var(--ink-navy)] text-[13px] font-bold text-[var(--accent-gold-light)] md:static md:mb-5 md:h-12 md:w-12 md:text-sm">
                    {step.number}
                  </div>

                  <h3 className="font-serif-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.6] text-slate-300">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--border-dark)] pt-6 md:mt-12 md:pt-8">
          <WhatsAppCTA
            location="plan"
            label={ctaLabel}
            size="lg"
            darkSurface
            showNumberBeside
            fullWidthOnMobile
          />
        </div>
      </Container>
    </section>
  );
}
