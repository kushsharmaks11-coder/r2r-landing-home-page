"use client";

import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

export function FaqSection() {
  const { eyebrow, headline, items } = siteConfig.faqSection;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[var(--bg-paper)] py-16 md:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
                {eyebrow}
              </p>
              <h2
                id="faq-heading"
                className="mt-3 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.25rem]"
              >
                {headline}
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-[var(--ink-body)]">
                Everything from batch limits and fees to whether we guarantee recommendation—answered
                straight.
              </p>
              <div className="mt-6">
                <WhatsAppCTA location="faq" fullWidthOnMobile />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-light)] rounded-2xl border border-[var(--border-light)] bg-white">
              {items.map((item) => (
                <details
                  key={item.question}
                  className="r2r-faq group px-5 py-1 sm:px-6"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) {
                      trackEvent("faq_open", { location: "faq", question: item.question });
                    }
                  }}
                >
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-base font-semibold text-[var(--ink-navy)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="r2r-faq-chevron h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 pr-6 text-sm leading-[1.65] text-[var(--ink-body)] sm:text-[0.9375rem]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
