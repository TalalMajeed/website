import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, sectionBase } from "@/components/ui/section";
import { EMAIL, RESEARCH_AREAS, VISION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research",
  description: "Computer vision, efficient AI and reliable AI: what Talal Majeed is researching and why.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title={
          <>
            Making AI <span className="accent">efficient and reliable.</span>
          </>
        }
        lede={VISION}
      />

      <section className={`${sectionBase} !pt-10`}>
        <div className="grid gap-6">
          {RESEARCH_AREAS.map((area, index) => (
            <article
              id={area.slug}
              key={area.slug}
              className="reveal grid scroll-mt-28 gap-8 border border-[var(--line)] bg-[var(--ink-2)] p-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] max-[640px]:p-6"
            >
              <div>
                <div className="mb-4 [font-family:var(--mono)] text-[11px] tracking-[0.1em] text-[var(--accent)]">
                  0{index + 1}
                </div>
                <h2 className="mb-3 [font-family:var(--display)] text-[clamp(28px,3.2vw,44px)] font-medium leading-[1.05] tracking-[-0.03em]">
                  {area.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[var(--muted)]">{area.summary}</p>
              </div>
              <div className="border-t border-[var(--line)] pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <div className="mb-3 [font-family:var(--mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Work in this area
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--muted)]">
                  Papers, experiments and write-ups will be listed here as they are published.
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-10">
          <p className="max-w-[560px] text-base leading-relaxed text-[var(--muted)]">
            Working on something in these areas, or hosting research interns? I&apos;d like to hear from you.
          </p>
          <div className="flex flex-wrap gap-6 [font-family:var(--mono)] text-[13px]">
            <a href={`mailto:${EMAIL}`} className="text-[var(--accent)] hover:underline" data-link>
              {EMAIL} ↗
            </a>
            <Link href="/writing" className="text-[var(--muted)] hover:text-[var(--text)]" data-link>
              Read the writing →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
