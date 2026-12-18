"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/content/site";
import { RECOMMENDATIONS_TICKER } from "@/data/recommendations";
import { Container } from "@/components/shared/Container";
import { CountUpValue } from "@/components/shared/MotionPrimitives";

export function ProofStrip() {
  const [tapPaused, setTapPaused] = useState(false);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  const handleTickerTap = () => {
    setTapPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => setTapPaused(false), 5000);
  };

  const showTicker = RECOMMENDATIONS_TICKER.length >= 4;

  return (
    <section
      aria-label="Key credibility highlights"
      className="overflow-x-hidden border-y border-[var(--border-dark)] bg-[var(--ink-navy)] text-white"
    >
      <Container>
        <div className="grid grid-cols-2 divide-y divide-[var(--border-dark)] md:grid-cols-4 md:divide-x md:divide-y-0">
          {siteConfig.proofStrip.map((item, idx) => (
            <div
              key={item.id}
              className={`px-3 py-4 sm:px-6 sm:py-6 ${idx % 2 === 1 ? "border-l border-[var(--border-dark)] md:border-l-0" : ""}`}
            >
              <p className="font-serif-display text-3xl font-bold tracking-tight text-[var(--accent-gold-light)] sm:text-[2.25rem]">
                <CountUpValue
                  target={item.numericTarget}
                  decimals={item.decimals}
                  prefix={item.id === "batch-cap" ? "Max " : ""}
                  suffix={item.suffix}
                  fallback={item.value}
                />
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-100">{item.label}</p>

              {"href" in item && item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 py-2 text-[13px] text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
                >
                  <span>{item.sublabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-1 text-[13px] text-slate-300 sm:text-sm">{item.sublabel}</p>
              )}
            </div>
          ))}
        </div>
      </Container>

      {/* 8.1 Recommendations Ticker (thin strip with 28px candidate photos directly under stats band) */}
      {showTicker ? (
        <div
          className="r2r-marquee-wrap relative flex h-[48px] items-center overflow-hidden border-t border-[var(--border-dark)] bg-[#09131d]/75"
          data-paused={tapPaused ? "true" : "false"}
          onClick={handleTickerTap}
        >
          <ul className="sr-only">
            {RECOMMENDATIONS_TICKER.map((rec) => (
              <li key={rec.name}>
                Recommended · {rec.board ? `${rec.board} · ` : ""}
                {rec.entry} · {rec.name}
              </li>
            ))}
          </ul>

          <div aria-hidden="true" className="r2r-marquee-track flex w-max items-center whitespace-nowrap">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className={`flex items-center gap-3.5 px-2 ${dupIdx === 1 ? "r2r-marquee-dup" : ""}`}
              >
                {RECOMMENDATIONS_TICKER.map((rec) => (
                  <span
                    key={`${dupIdx}-${rec.name}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-sm text-slate-300"
                  >
                    {rec.photo ? (
                      <Image
                        src={rec.photo}
                        alt=""
                        width={28}
                        height={28}
                        loading="lazy"
                        className={`h-7 w-7 shrink-0 rounded-full border border-white/20 object-cover ${
                          rec.photoPosition ?? "object-top"
                        }`}
                      />
                    ) : null}
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-white">{rec.name}</span>
                    {rec.board ? (
                      <>
                        <span className="text-slate-500">·</span>
                        <span className="font-medium text-emerald-300">{rec.board}</span>
                      </>
                    ) : null}
                    <span className="text-slate-500">·</span>
                    <span>{rec.entry}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
