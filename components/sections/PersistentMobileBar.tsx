"use client";

import { useEffect, useState } from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function PersistentMobileBar() {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const finalEl = document.getElementById("final-cta");
    const footerEl = document.getElementById("site-footer");
    if (!heroEl && !finalEl && !footerEl) return;

    const inViewport = (el: HTMLElement | null) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight - 10 && r.bottom > 10;
    };

    const syncVisibility = () => {
      const hidden = inViewport(heroEl) || inViewport(finalEl) || inViewport(footerEl);
      setShouldShow(!hidden);
    };

    syncVisibility();

    const observer = new IntersectionObserver(syncVisibility, { threshold: [0, 0.05] });
    if (heroEl) observer.observe(heroEl);
    if (finalEl) observer.observe(finalEl);
    if (footerEl) observer.observe(footerEl);

    window.addEventListener("scroll", syncVisibility, { passive: true });
    window.addEventListener("resize", syncVisibility, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncVisibility);
      window.removeEventListener("resize", syncVisibility);
    };
  }, []);

  return (
    <div
      aria-label="Quick contact bar"
      aria-hidden={!shouldShow}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-light)] bg-[var(--bg-paper)]/95 px-3 py-2.5 backdrop-blur-md transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        shouldShow ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={shouldShow ? 0 : -1}
          onClick={() => trackEvent("whatsapp_click", { location: "mobile_bar" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-3 py-2 text-sm font-semibold text-white shadow-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>

        <a
          href={siteConfig.contact.callPhoneHref}
          tabIndex={shouldShow ? 0 : -1}
          onClick={() => trackEvent("call_click", { location: "mobile_bar" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-[var(--ink-navy)] bg-white px-3 py-2 text-sm font-semibold text-[var(--ink-navy)]"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
