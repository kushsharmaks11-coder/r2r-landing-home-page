"use client";

import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { CountUpValue } from "@/components/shared/MotionPrimitives";

export function ProofStrip() {
  return (
    <section
      aria-label="Key credibility highlights"
      className="border-y border-[var(--border-dark)] bg-[var(--ink-navy)] text-white"
    >
      <Container>
        <div className="grid grid-cols-2 divide-y divide-[var(--border-dark)] md:grid-cols-4 md:divide-x md:divide-y-0">
          {siteConfig.proofStrip.map((item, idx) => (
            <div
              key={item.id}
              className={`px-3 py-5 sm:px-6 sm:py-6 ${idx % 2 === 1 ? "border-l border-[var(--border-dark)] md:border-l-0" : ""}`}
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
                  className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{item.sublabel}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-0.5 text-xs text-slate-300">{item.sublabel}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
