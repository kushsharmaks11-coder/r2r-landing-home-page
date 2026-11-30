"use client";

import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type SwipeCarouselProps = {
  children: ReactNode;
  label: string;
  slideLabels?: string[];
  desktopGridClassName: string;
  className?: string;
  darkDots?: boolean;
};

export function SwipeCarousel({
  children,
  label,
  slideLabels,
  desktopGridClassName,
  className = "",
  darkDots = false,
}: SwipeCarouselProps) {
  const items = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = slides.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { root: track, threshold: 0.6 }
    );

    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [items.length]);

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      setActiveIndex(clamped);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`swipe ${desktopGridClassName} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            role="group"
            aria-roledescription="slide"
            aria-label={slideLabels?.[idx] ?? `Slide ${idx + 1} of ${items.length}`}
            className="flex flex-col"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Dot indicators for mobile swipe */}
      {items.length > 1 ? (
        <div
          className="mt-2 flex items-center justify-center gap-1 md:hidden"
          role="tablist"
          aria-label={`${label} slide selector`}
        >
          {items.map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${slideLabels?.[idx] ?? `slide ${idx + 1}`}`}
                onClick={() => scrollToSlide(idx)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-laurel)]"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-all duration-200 motion-reduce:transition-none ${
                    active
                      ? darkDots
                        ? "h-2.5 w-6 bg-[var(--accent-gold-light)]"
                        : "h-2.5 w-6 bg-[var(--accent-laurel)]"
                      : darkDots
                        ? "h-2 w-2 bg-slate-500"
                        : "h-2 w-2 bg-[var(--border-light)]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
