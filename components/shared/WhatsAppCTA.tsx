"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent, type AnalyticsLocation } from "@/lib/analytics";

type WhatsAppCTAProps = {
  location: AnalyticsLocation;
  label?: string;
  customMessage?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showNumberBeside?: boolean;
  darkSurface?: boolean;
  fullWidthOnMobile?: boolean;
};

export function WhatsAppCTA({
  location,
  label = siteConfig.hero.primaryCtaLabel,
  customMessage,
  size = "md",
  className = "",
  showNumberBeside = false,
  darkSurface = false,
  fullWidthOnMobile = false,
}: WhatsAppCTAProps) {
  const sizeClasses = {
    sm: "min-h-[44px] px-4 py-2 text-sm",
    md: "min-h-[48px] px-6 py-3 text-base",
    lg: "min-h-[52px] px-7 py-3.5 text-base",
  }[size];

  const widthClass = fullWidthOnMobile ? "w-full sm:w-auto" : "";

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-3 ${fullWidthOnMobile ? "w-full sm:w-auto" : ""}`}
    >
      <a
        href={buildWhatsAppUrl(customMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location })}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-laurel-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] focus-visible:ring-offset-2 ${darkSurface ? "focus-visible:ring-offset-[var(--ink-navy)]" : "focus-visible:ring-offset-[var(--bg-paper)]"
          } ${sizeClasses} ${widthClass} ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>

      {showNumberBeside ? (
        <span
          className={`hidden text-sm font-medium sm:inline-flex sm:items-center sm:gap-1.5 ${darkSurface ? "text-slate-300" : "text-[var(--ink-muted)]"
            }`}
        >
          <span>WhatsApp:</span>
          <span className={`select-all font-semibold ${darkSurface ? "text-white" : "text-[var(--ink-navy)]"}`}>
            {siteConfig.contact.whatsappNumberDisplay}
          </span>
        </span>
      ) : null}
    </div>
  );
}
