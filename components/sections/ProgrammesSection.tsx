"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin, MessageCircle, Users } from "lucide-react";
import { formatINR, isBatchDateUpcoming, siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";

export function ProgrammesSection() {
  const { eyebrow, headline, offlineComplete, liveOnlineComplete } = siteConfig.programmesSection;
  const [mobileBatch, setMobileBatch] = useState<"offline" | "online">("offline");

  const offlineDateActive = isBatchDateUpcoming(offlineComplete.nextBatch.isoDate);
  const onlineDateActive = isBatchDateUpcoming(liveOnlineComplete.nextBatch.isoDate);

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="r2r-paper-mesh relative overflow-hidden bg-[var(--bg-paper)] py-9 md:py-20"
    >
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
            {eyebrow}
          </p>
          <h2
            id="programmes-heading"
            className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.375rem]"
          >
            {headline}
          </h2>
          <p className="mt-2.5 text-base leading-[1.6] text-[var(--ink-body)]">
            Choose between our 15-day Delhi classroom batch or live online batch—with full fees and
            schedule upfront.
          </p>
        </div>

        {/* Mobile Segmented Batch Switcher (< 1024px) */}
        <div
          role="group"
          aria-label="Choose batch format"
          className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--border-light)] bg-[var(--bg-sand)] p-1.5 lg:hidden"
        >
          <button
            type="button"
            aria-pressed={mobileBatch === "offline"}
            onClick={() => setMobileBatch("offline")}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] ${
              mobileBatch === "offline"
                ? "bg-[var(--ink-navy)] text-white shadow-xs"
                : "text-[var(--ink-body)] hover:text-[var(--ink-navy)]"
            }`}
          >
            Offline (Delhi)
          </button>
          <button
            type="button"
            aria-pressed={mobileBatch === "online"}
            onClick={() => setMobileBatch("online")}
            className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] ${
              mobileBatch === "online"
                ? "bg-[var(--ink-navy)] text-white shadow-xs"
                : "text-[var(--ink-body)] hover:text-[var(--ink-navy)]"
            }`}
          >
            Live Online
          </button>
        </div>

        {/* Two Flagship Programmes (one visible on mobile via toggle, side-by-side desktop) */}
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-2 lg:gap-8">
          {/* Flagship 1: Offline Complete SSB Batch */}
          <article
            className={`r2r-card-elevated relative flex-col justify-between overflow-hidden rounded-2xl border border-[var(--accent-laurel)]/25 bg-white p-5 transition-shadow sm:p-7 ${
              mobileBatch === "offline" ? "flex" : "hidden lg:flex"
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[var(--accent-laurel)] via-[#2d7a47] to-[var(--accent-gold)]"
            />
            <div>
              <span className="inline-flex rounded-full bg-[var(--accent-laurel-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--accent-laurel)]">
                {offlineComplete.badge}
              </span>

              <h3 className="mt-3.5 font-serif-display text-2xl font-semibold text-[var(--ink-navy)]">
                {offlineComplete.title}
              </h3>

              {/* Pricing */}
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border-light)] pb-3.5">
                <span className="font-serif-display text-3xl font-bold tabular-nums text-[var(--ink-navy)]">
                  {formatINR(offlineComplete.pricing.price)}
                </span>
                <span className="text-[13px] text-[var(--ink-muted)] sm:text-sm">
                  ({offlineComplete.pricing.priceNote})
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="grid gap-3 rounded-xl bg-[var(--bg-paper)] p-3.5 sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-laurel)]" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-[var(--ink-navy)]">
                        {offlineComplete.duration}
                      </span>
                      <span className="text-[13px] text-[var(--ink-muted)]">
                        {offlineComplete.timings}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-laurel)]" aria-hidden="true" />
                    <div>
                      <span className="block font-semibold text-[var(--ink-navy)]">
                        Max 15 students
                      </span>
                      <span className="text-[13px] text-[var(--ink-muted)]">Offline Delhi cap</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 sm:col-span-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-laurel)]" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-[var(--ink-body)]">
                      {offlineComplete.location}
                    </span>
                  </div>
                </div>

                {offlineDateActive ? (
                  <p className="text-sm">
                    <strong className="text-[var(--ink-navy)]">Next batch: </strong>
                    <span className="font-medium text-[var(--accent-laurel)]">
                      {offlineComplete.nextBatch.displayLabel}
                    </span>
                  </p>
                ) : null}

                <p className="text-sm text-[var(--ink-body)]">
                  <strong className="font-semibold text-[var(--ink-navy)]">
                    Covers all 4 stages:{" "}
                  </strong>
                  Screening · Psychology · GTO · Interview
                </p>

                <p className="text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                  {offlineComplete.accommodationNote}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-light)] pt-4">
              <a
                href={buildWhatsAppUrl(offlineComplete.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: "programmes",
                    programme: "offline_complete",
                  })
                }
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-laurel-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{offlineComplete.ctaLabel}</span>
              </a>
            </div>
          </article>

          {/* Flagship 2: Live Online Complete SSB Batch */}
          <article
            className={`r2r-card-elevated flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-5 transition-shadow sm:p-7 ${
              mobileBatch === "online" ? "flex" : "hidden lg:flex"
            }`}
          >
            <div>
              {/* Highlighted Starts 4 Dec 2026 Badge at Top */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-[var(--bg-sand)] px-3 py-1 text-[13px] font-semibold text-[var(--ink-navy)]">
                  {liveOnlineComplete.badge}
                </span>
                {onlineDateActive ? (
                  <span className="inline-flex rounded-full bg-[var(--accent-laurel-soft)] px-3 py-1 text-[13px] font-semibold text-[var(--accent-laurel)]">
                    Starts {liveOnlineComplete.nextBatch.displayLabel}
                  </span>
                ) : null}
                {liveOnlineComplete.nextBatch.seatsLeft ? (
                  <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-[13px] font-semibold text-amber-900">
                    {liveOnlineComplete.nextBatch.seatsLeft}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-3.5 font-serif-display text-2xl font-semibold text-[var(--ink-navy)]">
                {liveOnlineComplete.title}
              </h3>

              {/* Pricing */}
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border-light)] pb-3.5">
                <span className="font-serif-display text-3xl font-bold tabular-nums text-[var(--ink-navy)]">
                  {formatINR(liveOnlineComplete.pricing.price)}
                </span>
                {liveOnlineComplete.pricing.listPrice ? (
                  <span className="text-sm tabular-nums text-[var(--ink-muted)] line-through">
                    {formatINR(liveOnlineComplete.pricing.listPrice)}
                  </span>
                ) : null}
                <span className="text-[13px] font-medium text-[var(--accent-laurel)] sm:text-sm">
                  {liveOnlineComplete.pricing.priceNote}
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="grid gap-3 rounded-xl bg-[var(--bg-paper)] p-3.5 sm:grid-cols-2">
                  <div>
                    <span className="block font-semibold text-[var(--ink-navy)]">
                      {liveOnlineComplete.duration}
                    </span>
                    <span className="text-[13px] text-[var(--ink-muted)]">
                      {liveOnlineComplete.delivery}
                    </span>
                  </div>
                  <div>
                    <span className="block font-semibold text-[var(--ink-navy)]">
                      {onlineDateActive
                        ? `Starts ${liveOnlineComplete.nextBatch.displayLabel}`
                        : "Upcoming batch"}
                    </span>
                    <span className="text-[13px] text-[var(--ink-muted)]">
                      {onlineDateActive
                        ? "Limited seats · 1:1 reviews included"
                        : liveOnlineComplete.nextBatch.fallbackLabel}
                    </span>
                  </div>
                </div>

                {/* Single-Column Timetable on Mobile (Label left, non-wrapping slot right) */}
                <div>
                  <p className="font-semibold text-[var(--ink-navy)]">Daily timetable</p>
                  <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {liveOnlineComplete.timetable.map((row) => (
                      <div
                        key={row.area}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-light)] px-3 py-2 text-[13px]"
                      >
                        <span className="font-semibold text-[var(--ink-navy)]">{row.area}</span>
                        <span className="whitespace-nowrap tabular-nums text-[var(--ink-muted)]">
                          {row.slot}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-[var(--border-light)] pt-4">
              <a
                href={liveOnlineComplete.enrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("graphy_enrol_click", {
                    location: "programmes",
                    programme: "live_online_complete",
                  })
                }
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-[var(--ink-navy)] bg-[var(--ink-navy)] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[var(--ink-deep)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-navy)] focus-visible:ring-offset-2"
              >
                <span>{liveOnlineComplete.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-center text-[13px] text-[var(--ink-muted)]">
                Secure checkout on our learning platform
              </p>

              <div className="text-center">
                <a
                  href={buildWhatsAppUrl(liveOnlineComplete.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: "programmes",
                      programme: "live_online_complete_chat",
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[var(--accent-laurel)] underline underline-offset-4 hover:text-[var(--accent-laurel-hover)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{liveOnlineComplete.secondaryChatLabel}</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Compact Redirect Strip for Individual Area Modules & Recorded Courses */}
        <div
          id="other-courses"
          className="mt-5 flex flex-col justify-between gap-3.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-sand)] p-4 sm:p-7 lg:mt-7 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <h3 className="font-serif-display text-xl font-semibold text-[var(--ink-navy)] sm:text-2xl">
              Only need help with one area—or prefer recorded courses?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-body)] sm:text-base">
              Join individual live modules for{" "}
              <strong className="font-semibold text-[var(--ink-navy)]">
                Screening (MSI) · Psychology (Sixth Sense) · GTO (Sahyog) · Interview (Prastuti)
              </strong>
              , or pick self-paced recorded courses and practice material on Graphy.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center">
            <a
              href="https://r2rssb.graphy.com/s/store"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("graphy_enrol_click", {
                  location: "programmes",
                  programme: "graphy_all_courses",
                })
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-[var(--ink-navy)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink-navy)] transition-colors hover:bg-[var(--bg-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-navy)] sm:text-base"
            >
              <span>Browse All Courses</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={buildWhatsAppUrl("Hi, I'm looking for help choosing a specific SSB module or batch.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  location: "programmes",
                  programme: "module_guidance",
                })
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-[var(--accent-laurel)] underline underline-offset-4 hover:text-[var(--accent-laurel-hover)]"
            >
              <span>Not sure? Chat with us</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
