"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

const INITIAL_FAQ_COUNT = 5;

export function FaqSection() {
  const { eyebrow, headline, items } = siteConfig.faqSection;
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, INITIAL_FAQ_COUNT);
  const hasMore = items.length > INITIAL_FAQ_COUNT;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[var(--bg-paper)] py-9 md:py-20"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
                {eyebrow}
              </p>
              <h2
                id="faq-heading"
                className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.25rem]"
              >
                {headline}
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-[var(--ink-body)]">
                Everything from batch limits and fees to whether we guarantee recommendation—answered
                straight.
              </p>
              <div className="mt-5">
                <WhatsAppCTA location="faq" fullWidthOnMobile />
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-light)] rounded-2xl border border-[var(--border-light)] bg-white">
              {visibleItems.map((item) => (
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
                  <p className="pb-5 pr-4 text-sm leading-[1.65] text-[var(--ink-body)] sm:text-[0.9375rem]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>

            {hasMore ? (
              <div className="mt-4 text-center sm:text-left">
                <button
                  type="button"
                  aria-expanded={showAll}
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-light)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-navy)] shadow-xs transition-colors hover:border-[var(--accent-laurel)] hover:text-[var(--accent-laurel)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]"
                >
                  <span>
                    {showAll ? "Show fewer questions" : `View all ${items.length} questions`}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
