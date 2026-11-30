"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.round(delay * 1000)}ms` }}
      className={`transition-all duration-300 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-95"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CountUpValue({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  fallback,
}: {
  target: number | null;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(fallback);
      return;
    }

    let frameId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const duration = 700;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          const formatted =
            decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
          setDisplay(`${prefix}${formatted}${suffix}`);
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          } else {
            setDisplay(fallback);
          }
        };
        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [target, decimals, prefix, suffix, fallback]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
