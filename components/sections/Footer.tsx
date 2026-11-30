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
                src={siteConfig.brand.logoUrl}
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
              Personalised SSB interview, Psychology (TAT, WAT, SRT, Self Description), GTO &amp;
              Screening preparation in <strong className="font-semibold text-white">Patel Nagar, New Delhi</strong>{" "}
              (offline batches capped at 15 students) and live online across India for NDA, CDS,
              AFCAT, JAG &amp; Coast Guard aspirants.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 text-[13px] font-semibold">
              <a
                href={siteConfig.contact.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3.5 py-2 text-white hover:bg-white/10"
              >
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
                    Offline classroom (max 15 students) · 9:00 AM – 5:00 PM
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

        {/* Compact AI/Local SEO Summary at the bottom (>= 13px) */}
        <div className="mt-4 rounded-xl border border-[var(--border-dark)] bg-white/[0.03] px-4 py-3 text-[13px] leading-relaxed text-slate-300">
          <span className="font-semibold text-white">R2R SSB Preparation — New Delhi &amp; Online: </span>
          Small-batch offline SSB mentoring in Patel Nagar, New Delhi (15-day batch, ₹18,000, max 15
          students) &amp; Live Online Complete SSB Batch (₹12,037 incl. GST). Guided by Shashank Rai
          (AIR 19, recommended twice), Neha Vasishth (recommended thrice) &amp; Rahul Sharma (JAG AIR
          9). 530+ recommended students · 5.0 ★ Google rating (148 reviews). Recommendation decisions
          rest solely with the SSB board.
        </div>
      </Container>
    </footer>
  );
}
