import type { Metadata } from "next";
import { PageHeader, sectionBase, tagClass } from "@/components/ui/section";
import { PROJECTS } from "@/lib/projects";
import { PROFILES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project Talal Majeed has built: AI platforms, web apps, games and client work.",
  alternates: { canonical: "/projects" },
};

const years = [...new Set(PROJECTS.map((project) => project.year))].sort((a, b) => b - a);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title={
          <>
            Everything I&apos;ve <span className="accent">built.</span>
          </>
        }
        lede={`${PROJECTS.length} projects, newest first. Most of the code is on GitHub.`}
      />

      <section className={`${sectionBase} !pt-6`}>
        {years.map((year) => (
          <div key={year} className="mb-14 grid gap-6 md:grid-cols-[120px_minmax(0,1fr)]">
            <h2 className="reveal [font-family:var(--display)] text-[32px] font-medium tracking-[-0.03em] text-[var(--muted)] md:sticky md:top-28 md:self-start">
              {year}
            </h2>
            <ul className="grid list-none border-t border-[var(--line)] p-0">
              {PROJECTS.filter((project) => project.year === year).map((project) => (
                <li
                  key={project.name}
                  className="reveal grid gap-3 border-b border-[var(--line)] py-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8"
                >
                  <div className="min-w-0">
                    <h3 className="mb-1.5 [font-family:var(--display)] text-[22px] font-medium tracking-[-0.02em]">
                      {project.name}
                    </h3>
                    <p className="mb-3 max-w-[640px] text-[15px] leading-relaxed text-[var(--muted)]">{project.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span className={tagClass} key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-5 [font-family:var(--mono)] text-[13px] md:pt-1">
                    {project.live ? (
                      <a href={project.live} target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline" data-link>
                        Live ↗
                      </a>
                    ) : null}
                    {project.repo ? (
                      <a href={project.repo} target="_blank" rel="noopener" className="text-[var(--muted)] hover:text-[var(--text)]" data-link>
                        Code ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="reveal [font-family:var(--mono)] text-[13px] text-[var(--muted)]">
          More on{" "}
          <a href={PROFILES.github} target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline" data-link>
            GitHub ↗
          </a>
        </p>
      </section>
    </>
  );
}
