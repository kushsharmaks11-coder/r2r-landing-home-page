import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/shared/Container";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-dark)] bg-[var(--ink-deep)] pb-24 pt-14 text-slate-300 md:pb-12">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (Human + Entity Summary for Local & AI Discovery) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.brand.logoUrl}
                alt="R2R — Road to Recommendation badge"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-contain"
              />
              <div>
                <p className="font-serif-display text-lg font-bold text-white">
                  {siteConfig.brand.name}
                </p>
                <p className="text-xs text-[var(--accent-gold-light)]">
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
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={siteConfig.contact.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3 py-1.5 text-white hover:bg-white/10"
              >
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3 py-1.5 text-white hover:bg-white/10"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 rounded-md border border-[var(--border-dark)] px-3 py-1.5 text-white hover:bg-white/10"
              >
                <span>Telegram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-[36px] items-center py-1 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Programmes
            </h3>
            <ul className="mt-3 space-y-1 text-sm">
              {siteConfig.footer.programmeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="inline-flex min-h-[36px] items-center py-1 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Semantic Delhi Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
              Contact &amp; Delhi Centre
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                Call:{" "}
                <a
                  href={siteConfig.contact.callPhoneHref}
                  className="font-semibold text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  {siteConfig.contact.callPhone}
                </a>
              </li>
              <li>
                WhatsApp:{" "}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  {siteConfig.contact.whatsappNumberDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-light)]" aria-hidden="true" />
                <address className="not-italic">
                  <p className="font-medium text-white">
                    Patel Nagar, New Delhi (Metro Gate No. 4)
                  </p>
                  <p className="text-xs text-slate-400">
                    Offline classroom (max 15 students) · 9:00 AM – 5:00 PM
                  </p>
                  <a
                    href={siteConfig.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold-light)] underline underline-offset-4 hover:text-white"
                  >
                    <span>Open on Google Maps</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Concise Factual Summary Strip for Local & AI Crawl Clarity */}
        <div className="mt-10 rounded-xl border border-[var(--border-dark)] bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-slate-300">
          <span className="font-semibold text-white">R2R SSB Preparation — New Delhi &amp; Online: </span>
          Small-batch offline SSB mentoring in Patel Nagar, New Delhi (15-day batch, ₹18,000, max 15
          students) &amp; Live Online Complete SSB Batch (₹12,037 incl. GST). Guided by Shashank Rai
          (AIR 19, recommended twice), Neha Vasishth (recommended thrice) &amp; Rahul Sharma (JAG AIR
          9). 530+ recommended students · 5.0 ★ Google rating (148 reviews). Recommendation decisions
          rest solely with the SSB board.
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-dark)] pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {siteConfig.footer.legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
