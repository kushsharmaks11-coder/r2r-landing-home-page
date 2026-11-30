"use client";

import { useState } from "react";
import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

const STAGE_INTENTS = [
  {
    id: "first-attempt",
    label: "First Attempt",
    message: "Hi, I'm a First Attempt aspirant looking for SSB guidance with R2R.",
  },
  {
    id: "screened-out",
    label: "Screened Out",
    message: "Hi, I was Screened Out earlier and want guidance on what to work on with R2R.",
  },
  {
    id: "repeater",
    label: "Conference Out / Repeater",
    message:
      "Hi, I'm a Conference Out / Repeater candidate looking for personalised SSB mentorship at R2R.",
  },
] as const;

export function FinalCtaSection() {
  const { eyebrow, headline, support, primaryCtaLabel, secondaryCtaLabel } = siteConfig.finalCta;
  const [selectedStageId, setSelectedStageId] = useState<string | null>(null);

  const selectedStage = STAGE_INTENTS.find((item) => item.id === selectedStageId) ?? null;

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[var(--ink-navy)] py-10 text-white md:py-20"
    >
      <div aria-hidden="true" className="r2r-navy-glow pointer-events-none absolute inset-0" />
      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold-light)]">
            {eyebrow}
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 font-serif-display text-[1.75rem] font-semibold leading-[1.18] tracking-[-0.015em] text-white sm:text-[2.5rem]"
          >
            {headline}
          </h2>
          <p className="mx-auto mt-3.5 max-w-[48ch] text-base leading-[1.65] text-slate-300 sm:text-[1.0625rem]">
            {support}
          </p>

          {/* 1-Tap High-Intent Stage Selector (>= 44px hit area & >= 8px spacing) */}
          <div className="mt-6">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-slate-300">
              Tap your stage to pre-fill your WhatsApp message (optional)
            </p>
            <div
              role="group"
              aria-label="Select your current SSB stage"
              className="mt-2.5 flex flex-wrap items-center justify-center gap-2.5"
            >
              {STAGE_INTENTS.map((stage) => {
                const isSelected = selectedStageId === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedStageId((prev) => (prev === stage.id ? null : stage.id))
                    }
                    className={`min-h-[44px] rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold-light)] sm:text-sm ${
                      isSelected
                        ? "border-[var(--accent-gold-light)] bg-[var(--accent-gold-light)]/15 text-[var(--accent-gold-light)]"
                        : "border-[var(--border-dark)] bg-white/5 text-slate-200 hover:border-slate-400 hover:bg-white/10"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>
            {selectedStage ? (
              <p className="mt-2 text-[13px] text-[var(--accent-gold-light)]">
                WhatsApp note pre-filled for {selectedStage.label}
              </p>
            ) : null}
          </div>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppCTA
              location="final"
              label={primaryCtaLabel}
              customMessage={selectedStage?.message}
              size="lg"
              darkSurface
              fullWidthOnMobile
            />

            <a
              href="#programmes"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg border-[1.5px] border-slate-400 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-x-6 gap-y-2 border-t border-[var(--border-dark)] pt-5 text-sm text-slate-300 sm:flex-row">
            <p className="py-1.5">
              WhatsApp:{" "}
              <strong className="select-all text-white">
                {siteConfig.contact.whatsappNumberDisplay}
              </strong>
            </p>
            <p>
              Prefer a call?{" "}
              <a
                href={siteConfig.contact.callPhoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 py-2 font-semibold text-white underline underline-offset-4 hover:text-[var(--accent-gold-light)]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.callPhone}</span>
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
