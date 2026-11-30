"use client";

import { useEffect, useState } from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function PersistentMobileBar() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const finalEl = document.getElementById("final-cta");
    if (!heroEl && !finalEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === "hero") {
            setHeroVisible(entry.isIntersecting);
          }
          if (entry.target.id === "final-cta") {
            setFinalVisible(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (heroEl) observer.observe(heroEl);
    if (finalEl) observer.observe(finalEl);

    return () => observer.disconnect();
  }, []);

  const shouldShow = !heroVisible && !finalVisible;

  return (
    <div
      aria-label="Quick contact bar"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-light)] bg-[var(--bg-paper)]/95 px-3 py-2.5 backdrop-blur-md transition-transform duration-200 md:hidden ${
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
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-3 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={siteConfig.contact.callPhoneHref}
          tabIndex={shouldShow ? 0 : -1}
          onClick={() => trackEvent("call_click", { location: "mobile_bar" })}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border-[1.5px] border-[var(--ink-navy)] bg-white px-3 py-2.5 text-sm font-semibold text-[var(--ink-navy)]"
        >
          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>
    </div>
  );
}
