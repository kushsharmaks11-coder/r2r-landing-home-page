import Image from "next/image";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-[var(--border-dark)] bg-[var(--ink-deep)] pb-6 pt-9 text-slate-300 md:pb-12 md:pt-14"
    >
      <Container>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column (Human + Entity Summary for Local & AI Discovery) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.brand.logoSmallUrl}
                alt="R2R — Road to Recommendation badge"
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-full object-contain"
              />
              <div>
                <p className="font-serif-display text-lg font-bold text-white">
                  {siteConfig.brand.name}
                </p>
                <p className="text-[13px] text-[var(--accent-gold-light)]">
                  {siteConfig.brand.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Personalised SSB interview, Psychology, GTO &amp; Screening mentoring in Patel Nagar,
              New Delhi and live online across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 text-[13px] font-semibold">
              <a
                href={siteConfig.contact.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-[#FF0000]" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-[#E4405F] stroke-[2]" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-[#E4405F] stroke-none" />
                </svg>
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-[#26A5E4]" aria-hidden="true">
                  <path d="M12 0a12 12 0 1 0 12 12A12 12 0 0 0 12 0Zm5.8 8.2-2 9.4c-.1.7-.5.8-1.1.5l-3-2.2-1.4 1.4a.8.8 0 0 1-.6.3l.2-3 5.5-5c.2-.2-.1-.3-.4-.1l-6.8 4.3-2.9-.9c-.6-.2-.6-.6.1-.9l11.4-4.4c.5-.2 1 .1.8.9Z" />
                </svg>
                <span>Telegram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links: Mobile Accordion / Desktop Open List */}
          <div className="lg:col-span-2">
            <details className="r2r-faq border-b border-[var(--border-dark)] pb-2 md:hidden">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <span>Quick Links</span>
                <ChevronDown className="r2r-faq-chevron h-4 w-4 text-slate-400 transition-transform" aria-hidden="true" />
              </summary>
              <ul className="mt-1 space-y-0.5 text-sm">
                {siteConfig.footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-[44px] items-center py-2 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <div className="hidden md:block">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Quick Links
              </h3>
              <ul className="mt-3 space-y-0.5 text-sm">
                {siteConfig.footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-[44px] items-center py-1.5 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Programmes: Mobile Accordion / Desktop Open List */}
          <div className="lg:col-span-3">
            <details className="r2r-faq border-b border-[var(--border-dark)] pb-2 md:hidden">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-white">
                <span>Programmes</span>
                <ChevronDown className="r2r-faq-chevron h-4 w-4 text-slate-400 transition-transform" aria-hidden="true" />
              </summary>
              <ul className="mt-1 space-y-0.5 text-sm">
                {siteConfig.footer.programmeLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-[44px] items-center py-2 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <div className="hidden md:block">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Programmes
              </h3>
              <ul className="mt-3 space-y-0.5 text-sm">
                {siteConfig.footer.programmeLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-[44px] items-center py-1.5 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Semantic Delhi Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Contact &amp; Delhi Centre
            </h3>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a
                  href={siteConfig.contact.callPhoneHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-semibold text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  <span className="font-normal text-slate-300">Call:</span>
                  <span>{siteConfig.contact.callPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 font-semibold text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  <span className="font-normal text-slate-300">WhatsApp:</span>
                  <span>{siteConfig.contact.whatsappNumberDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 py-1.5 text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  <span className="text-slate-300">Email:</span>
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2 pt-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-light)]" aria-hidden="true" />
                <address className="not-italic">
                  <p className="font-medium text-white">
                    Patel Nagar, New Delhi (Metro Gate No. 4)
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate-400">
                    Offline classroom · 9:00 AM – 5:00 PM
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 py-2 text-[13px] font-semibold text-[var(--accent-gold-light)] underline underline-offset-4 hover:text-white"
                  >
                    <span>Open on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-dark)] pt-4 text-[13px] text-slate-400 sm:flex-row sm:items-center md:mt-8 md:pt-5">
          <p className="py-1">© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {siteConfig.footer.legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center py-2 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Compact AI/Local SEO Summary at the bottom (13px) */}
        <div className="mt-4 rounded-xl border border-[var(--border-dark)] bg-white/[0.03] px-4 py-3 text-[13px] leading-relaxed text-slate-300">
          R2R — personalised SSB coaching in Patel Nagar, New Delhi (offline batches of max 15) and
          live online across India for NDA, CDS, AFCAT, JAG &amp; Coast Guard aspirants.
          Recommendation decisions rest solely with the SSB board.
        </div>
      </Container>
    </footer>
  );
}
