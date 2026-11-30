import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function MentorsSection() {
  const { eyebrow, headline, subheadline, mentors } = siteConfig.mentorsSection;

  return (
    <section
      id="mentors"
      aria-labelledby="mentors-heading"
      className="r2r-paper-mesh relative overflow-hidden bg-[var(--bg-paper)] py-14 md:py-20"
    >
      <Container className="relative z-10">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-laurel)]">
            {eyebrow}
          </p>
          <h2
            id="mentors-heading"
            className="mt-2.5 font-serif-display text-[1.625rem] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--ink-navy)] sm:text-[2.375rem]"
          >
            {headline}
          </h2>
          <p className="mt-2.5 text-base leading-[1.6] text-[var(--ink-body)]">{subheadline}</p>
        </Reveal>

        <div className="mt-9 grid gap-6 md:grid-cols-3 lg:gap-8">
          {mentors.map((mentor) => (
            <article
              key={mentor.name}
              className={`r2r-card-elevated group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-0.5 ${
                mentor.isFounder
                  ? "border-[var(--accent-laurel)]/45 ring-1 ring-[var(--accent-laurel)]/10"
                  : "border-[var(--border-light)]"
              }`}
            >
              {mentor.isFounder ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-[var(--accent-laurel)] via-[#2d7a47] to-[var(--accent-gold)]"
                />
              ) : null}
              {/* Crisp 1:1 Portrait from R2R */}
              <div className="relative aspect-square w-full overflow-hidden bg-[var(--bg-sand)]">
                <Image
                  src={mentor.photo}
                  alt={mentor.photoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                {mentor.isFounder ? (
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--ink-navy)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold-light)] backdrop-blur-xs">
                    Founder
                  </span>
                ) : null}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-serif-display text-xl font-semibold text-[var(--ink-navy)] sm:text-2xl">
                    {mentor.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--accent-laurel)]">
                    {mentor.role}
                  </p>
                  <p className="mt-3 border-t border-[var(--border-light)] pt-3 text-sm font-medium leading-relaxed text-[var(--ink-navy)]">
                    {mentor.credentials}
                  </p>
                </div>

                {mentor.approach ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-body)]">
                    {mentor.approach}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
