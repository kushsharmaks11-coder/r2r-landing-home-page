"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { Container } from "@/components/shared/Container";

const SECTION_IDS = ["difference", "programmes", "stories", "mentors", "faq"] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  // Track active homepage section, reading progress, and scroll-hide direction
  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 280) {
        setActiveId("");
      }

      const delta = currentY - lastScrollY.current;
      if (currentY < 80) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }
      lastScrollY.current = currentY;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (currentY / docHeight) * 100)));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return () => window.removeEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 280) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Accessible mobile drawer: Esc closes + basic focus trap + body scroll lock
  useEffect(() => {
    if (!menuOpen) return;
    setHeaderHidden(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;
    const focusables = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables?.[0];
    const last = focusables?.[focusables.length - 1];
    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && first && last) {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`r2r-header-glass border-b border-[var(--border-light)]/90 shadow-[0_1px_0_rgba(15,30,46,0.04)] transition-transform duration-200 motion-reduce:transition-none ${
          headerHidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Razor-thin reading progress indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
        >
          <div
            className="h-full bg-[var(--accent-laurel)] transition-[width] duration-75 ease-out motion-reduce:hidden"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Left: Brand Logo */}
            <a
              href="#"
              className="flex min-h-[44px] items-center gap-2.5 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]"
            >
              <Image
                src={siteConfig.brand.logoSmallUrl}
                alt="R2R — Road to Recommendation badge logo"
                width={40}
                height={40}
                className="h-9 w-9 rounded-full object-contain sm:h-10 sm:w-10"
                priority
              />
              <div className="leading-tight">
                <span className="block font-serif-display text-base font-bold tracking-tight text-[var(--ink-navy)] sm:text-lg">
                  R2R
                </span>
                <span className="hidden text-[13px] font-medium text-[var(--ink-muted)] sm:block">
                  Road to Recommendation
                </span>
              </div>
            </a>

            {/* Center: Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
              {siteConfig.navigation.links.map((item) => {
                const targetId = item.href.startsWith("#") ? item.href.slice(1) : "";
                const isActive = targetId !== "" && activeId === targetId;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`inline-flex min-h-[44px] items-center gap-1 rounded-sm py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] ${
                      isActive
                        ? "border-b-2 border-[var(--accent-laurel)] text-[var(--ink-navy)]"
                        : "text-[var(--ink-body)] hover:text-[var(--accent-laurel)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.external ? <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                  </a>
                );
              })}
            </nav>

            {/* Right: Desktop WhatsApp CTA + Login + Mobile Hamburger (<768px keeps Logo + Hamburger only) */}
            <div className="flex items-center gap-2 sm:gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "nav" })}
                className="hidden min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-laurel-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] focus-visible:ring-offset-2 md:inline-flex"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={siteConfig.navigation.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden min-h-[44px] items-center px-2 text-sm font-medium text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-navy)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] lg:inline-flex"
              >
                Login
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-light)] bg-white/80 text-[var(--ink-navy)] hover:bg-[var(--bg-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)] lg:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Rendered OUTSIDE <header> so fixed inset-0 ALWAYS covers full viewport solidly */}
      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[var(--bg-paper)] px-6 pb-8 pt-4 lg:hidden"
        >
          <div>
            <div className="flex h-12 items-center justify-between border-b border-[var(--border-light)] pb-3">
              <span className="font-serif-display text-lg font-bold text-[var(--ink-navy)]">
                R2R Menu
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-light)] bg-white text-[var(--ink-navy)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="mt-4 flex flex-col gap-1">
              {siteConfig.navigation.links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[48px] items-center justify-between border-b border-[var(--border-light)] px-1 text-lg font-medium text-[var(--ink-navy)] hover:text-[var(--accent-laurel)]"
                >
                  <span>{item.label}</span>
                  {item.external ? <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" /> : null}
                </a>
              ))}
              <a
                href={siteConfig.navigation.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between border-b border-[var(--border-light)] px-1 text-lg font-medium text-[var(--ink-muted)]"
              >
                <span>Student Login (Graphy)</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>

          <div className="mt-6 space-y-3 border-t border-[var(--border-light)] pt-5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("whatsapp_click", { location: "nav" });
                setMenuOpen(false);
              }}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-laurel)] px-5 py-3 text-base font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={siteConfig.contact.callPhoneHref}
              onClick={() => {
                trackEvent("call_click", { location: "nav" });
                setMenuOpen(false);
              }}
              className="flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[var(--ink-navy)] bg-white px-5 py-3 text-base font-semibold text-[var(--ink-navy)]"
            >
              Call {siteConfig.contact.callPhone}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
