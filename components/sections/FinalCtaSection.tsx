import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

export function FinalCtaSection() {
  const { eyebrow, headline, support, primaryCtaLabel, secondaryCtaLabel } = siteConfig.finalCta;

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

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppCTA
              location="final"
              label={primaryCtaLabel}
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
