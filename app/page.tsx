import { Button } from "@/components/ui/button";
import { ContactNetwork } from "@/components/ui/network";
import Link from "next/link";
import { WorkCarousel } from "@/components/ui/carousel";
import { PostList } from "@/components/ui/post-list";
import { getPosts } from "@/lib/posts";
import { FEATURED_PROJECTS } from "@/lib/projects";
import { ContributionGraph } from "@/components/ui/contributions";
import { getContributions } from "@/lib/github";
import { eyebrowClass, sectionBase, sectionTitleClass } from "@/components/ui/section";
import { EMAIL, PROFILES, RESEARCH_AREAS, SITE_ROLE, VISION } from "@/lib/site";

const skillRows = [
  [
    "TypeScript",
    "Python",
    "C / C++",
    "Java",
    "JavaScript",
    "SQL",
    "Kubernetes",
    "Docker",
    "Azure",
    "AWS",
    "Google Cloud",
    "Vertex AI",
    "Jenkins",
    "CI / CD",
    "Kafka",
  ],
  [
    "ReactJS",
    "Next.js",
    "NestJS",
    "Spring",
    "Django",
    "FastAPI",
    "PyTorch",
    "n8n",
    "Hadoop",
    "PowerBI",
    "Grafana · Loki",
    "Prometheus",
    "Redis",
    "LiveKit",
    "Twilio",
  ],
];

const experiences = [
  {
    period: "SEP 2026 → NOW",
    locale: "REMOTE · PART-TIME",
    country: "→ UNITED KINGDOM",
    role: "Software Engineer",
    company: "Codedevza AI",
    field: "Waste management · SaaS",
    bullets: [
      "Reworked the UI of Wastify AI, a waste-management platform.",
      "Shipped new features: analytics, in-app support and user manuals.",
      "Made the system faster through database query optimization.",
    ],
    stack: ["React", "TypeScript", "Express", "TypeORM", "SQL"],
  },
  {
    period: "MAR → AUG 2026",
    locale: "REMOTE · CONTRACT",
    country: "→ IRELAND",
    role: "Software & DevOps Engineer",
    company: "Data Pulse Technologies",
    field: "Banking",
    bullets: [
      "Reshaped the production AKS cluster for cost — kept SLOs, cut the bill.",
      "Stood up observability with Grafana, Loki, Promtail, Prometheus, Azure Blob.",
      "Wired Jenkins CI/CD into Kubernetes with proper liveness & readiness probes.",
      "Built a custom VPN topology for inter-resource and end-user traffic.",
    ],
    stack: ["Kubernetes", "Jenkins", "Azure CLI", "VMSS", "NodeJS", "Spring", "Next.js"],
  },
  {
    period: "MAY → AUG 2025",
    locale: "REMOTE · FREELANCE",
    country: "→ DUBAI",
    role: "AI & Backend Engineer",
    company: "Qureos LLC",
    field: "Hiring · Voice AI",
    bullets: [
      "Shipped IRIS — a voice-first AI that helps candidates find jobs.",
      "Wrote a custom STT → LLM → TTS pipeline on LiveKit with Redis caching.",
      "Connected SIM-based calls through Twilio so candidates could phone in.",
      "Built the RAG layer that grounded the agent in live hiring data.",
    ],
    stack: ["LiveKit", "Redis", "RAG", "Twilio", "Kubernetes", "Python"],
  },
  {
    period: "JUL 2024 → MAR 2025",
    locale: "REMOTE · FULL-TIME",
    country: "→ KARACHI",
    role: "Full Stack Engineer",
    company: "Objectual Systems Ltd",
    field: "Fintech · SaaS",
    bullets: [
      "Built a daily NASDAQ-100 scrape + visualization platform for investors.",
      "Maintained Spotit — an AWS-deployed inventory system in PHP / Laravel.",
      "Owned the deploy story across EC2, Mongo, and a Flutter companion.",
    ],
    stack: ["Next.js", "Express", "Puppeteer", "MongoDB", "AWS EC2", "Flutter"],
  },
  {
    period: "SEP 2023 → SEP 2027",
    locale: "ON-CAMPUS",
    country: "→ PAKISTAN",
    role: "B.S. Computer Science",
    company: "NUST Islamabad",
    field: "CGPA 3.36 / 4",
    bullets: [
      "Coursework across ML, deep learning, big data, computer vision, advanced DS&A.",
      "Mentor at Edunautics — coaching students on problem-solving fundamentals.",
      "Coursera ML Specialization. Always something half-built on the side.",
    ],
    stack: ["Machine Learning", "Deep Learning", "Big Data", "Computer Vision"],
  },
];

// Carousel cards come from the featured projects in lib/projects.ts.
const cases = FEATURED_PROJECTS.map((project, index) => {
  const words = project.name.split(" ");
  return {
    glyph: project.tags.slice(0, 2).join("\n").toUpperCase(),
    num: `CS / ${String(index + 1).padStart(3, "0")}`,
    title: [words.slice(0, -1).join(" ") || words[0], words.length > 1 ? words[words.length - 1] : ""],
    desc: project.summary,
    stack: project.tags,
    status: String(project.year),
    url: project.live ?? project.repo,
  };
});

export default async function Home() {
  const [contributions, posts] = await Promise.all([getContributions(), getPosts()]);

  return (
    <>
      <section
        className="hero relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-[var(--gutter)] py-[96px] text-center"
        id="top"
      >
        <div className="hero-glow" />
        <div className="hero-glow b" />

        <h1 className="hero-headline mb-10 [font-family:var(--display)] text-[clamp(72px,9.6vw,146px)] font-medium leading-[0.9] tracking-[-0.05em] max-[520px]:text-[clamp(56px,14.5vw,82px)]">
          <span className="line whitespace-nowrap">
            <span className="line-inner">
              Talal{" "}
              <span className="accent">Majeed</span>
            </span>
          </span>
          <span className="line leading-[0.82]">
            <span className="line-inner">
              <span className="quiet text-[0.46em] font-light leading-[0.95] text-[var(--muted)] max-[520px]:text-[0.58em]">
                {SITE_ROLE}
              </span>
            </span>
          </span>
        </h1>

        <p className="hero-sub mx-auto mb-10 max-w-[900px] text-[clamp(15px,1.35vw,18px)] leading-[1.5] text-[var(--muted)] [&_strong]:font-medium [&_strong]:text-[var(--text)]">
          Working toward AI that is <strong>efficient</strong>,{" "}
          <strong>sustainable</strong> and <strong>reliable</strong>. I research
          computer vision, efficient AI and reliable AI, and ship production
          software as an engineer at Codedevza AI.
        </p>

        <div className="hero-actions flex flex-wrap justify-center gap-4">
          <Button href="/research" variant="primary" className="w-[240px] justify-center max-[520px]:w-full">
            See my research{" "}
            <span className="arrow transition-transform duration-300 group-hover:translate-x-1">
              -&gt;
            </span>
          </Button>
          <Button href="/projects" variant="ghost" className="w-[240px] justify-center max-[520px]:w-full">
            See my projects
          </Button>
        </div>

        <div className="hero-scroll absolute bottom-10 left-1/2 flex -translate-x-1/2 items-center gap-3 [font-family:var(--mono)] text-[10px] tracking-[0.2em] text-[var(--muted)]">
          <span>SCROLL</span>
          <span className="line" />
        </div>
      </section>

      <section className={sectionBase} id="about">
        <div className={eyebrowClass}>
          <span>01 - About</span>
        </div>
        <div className="about-grid grid grid-cols-[1.05fr_1fr] gap-20 max-[880px]:grid-cols-1 max-[880px]:gap-[50px]">
          <div className="about-terminal reveal" data-terminal>
            <div className="terminal-top">
              <div className="terminal-controls" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="terminal-title">talal — -zsh — 120x24</div>
            </div>
            <div className="terminal-screen" aria-label="About terminal">
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="cat profile.md" />
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="Software Engineer @ Codedevza AI" />
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="cloud infrastructure, intelligent agents, full-stack platforms" />
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="shipping Wastify AI: UI, analytics, support, speed" />
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="production systems one week, retrieval pipelines the next" />
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">&gt;</span>
                <span data-line="always building, measuring, and tightening the loop" />
              </div>
            </div>
          </div>
          <div className="about-side flex flex-col gap-7 pt-5">
            <p className="reveal delay-1 text-base leading-[1.7] text-[var(--muted)] [&_strong]:font-medium [&_strong]:text-[var(--text)]">
              Currently a <strong>Software Engineer</strong> at Codedevza AI,
              building Wastify AI. Before that I ran production Azure Kubernetes
              for a banking platform at Data Pulse Technologies in Ireland, built
              voice AI for a hiring platform in Dubai, and full-stack products
              for Objectual Systems in Karachi.
            </p>
            <p className="reveal delay-2 text-base leading-[1.7] text-[var(--muted)] [&_strong]:font-medium [&_strong]:text-[var(--text)]">
              Studying CS at <strong>NUST Islamabad</strong>, graduating September 2027. I
              mentor at Edunautics on the side and like the parts of engineering
              most people skip past—observability, cost shape, the geometry of a
              clean Jenkins pipeline.
            </p>
            <div className="about-stats reveal delay-3 mt-4 grid grid-cols-2 gap-5 border-t border-[var(--line)] pt-8">
              <div>
                <div className="stat-num mb-1.5 [font-family:var(--display)] text-[52px] font-medium leading-none tracking-[-0.03em] text-[var(--accent)]">
                  3+
                </div>
                <div className="stat-label [font-family:var(--mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Yrs shipping
                </div>
              </div>
              <div>
                <div className="stat-num mb-1.5 [font-family:var(--display)] text-[52px] font-medium leading-none tracking-[-0.03em] text-[var(--accent)]">
                  3
                </div>
                <div className="stat-label [font-family:var(--mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Countries · 1 remote desk
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionBase} id="research">
        <div className={eyebrowClass}>
          <span>02 - Research</span>
        </div>
        <h2 className={sectionTitleClass}>
          Efficient, <span className="accent">reliable AI.</span>
        </h2>
        <p className="reveal mb-12 max-w-[760px] text-[clamp(16px,1.5vw,20px)] leading-[1.6] text-[var(--muted)]">{VISION}</p>
        <div className="grid gap-5 md:grid-cols-3">
          {RESEARCH_AREAS.map((area, index) => (
            <Link
              key={area.slug}
              href={`/research#${area.slug}`}
              className={`reveal delay-${index + 1} group flex min-h-[220px] flex-col justify-between border border-[var(--line)] bg-[var(--ink-2)] p-8 transition-colors duration-300 hover:border-[var(--accent)]`}
              data-link
            >
              <span className="[font-family:var(--mono)] text-[11px] tracking-[0.1em] text-[var(--accent)]">0{index + 1}</span>
              <span>
                <span className="mb-2 block [font-family:var(--display)] text-[28px] font-medium tracking-[-0.03em]">{area.title}</span>
                <span className="block text-[15px] leading-relaxed text-[var(--muted)]">{area.summary}</span>
              </span>
              <span className="mt-6 [font-family:var(--mono)] text-[12px] text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]">
                Read more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="skills" className="skills relative mx-auto max-w-full py-[clamp(80px,12vh,140px)]">
        <div className="skills-inner mx-auto max-w-[var(--maxw)] px-[var(--gutter)]">
          <div className={eyebrowClass}>
            <span>03 - Stack</span>
          </div>
          <h2 className={sectionTitleClass}>
            The tools I <span className="accent">reach for.</span>
          </h2>
        </div>

        {skillRows.map((row, index) => (
          <div
            className={`skills-marquee reveal ${index === 1 ? "delay-1" : ""}`}
            key={index}
          >
            <div className={`skills-track ${index === 1 ? "reverse fast" : ""}`}>
              {[...row, ...row].map((skill, skillIndex) => (
                <div
                  className="skill cursor-pointer border border-[var(--line)] bg-[var(--ink-2)] px-[22px] py-3.5 [font-family:var(--mono)] text-sm tracking-[0.01em] text-[var(--text)] transition-all duration-300"
                  data-link
                  key={`${skill}-${skillIndex}`}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className={sectionBase} id="experience">
        <div className={eyebrowClass}>
          <span>04 - Experience</span>
        </div>
        <h2 className={sectionTitleClass}>
          Where I&apos;ve <span className="accent">shipped.</span>
        </h2>

        <div className="exp-flow" id="expFlow">
          <div className="exp-spine-live" />
          <div className="exp-cards relative z-[2] flex flex-col gap-[60px] max-[880px]:gap-10">
            {experiences.map((item, index) => (
              <div
                className={`exp-card ${index % 2 === 0 ? "left" : "right"} w-[calc(50%-50px)] border border-[var(--line)] bg-[var(--ink-2)] px-[30px] py-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent)] max-[880px]:w-[calc(100%-60px)] max-[880px]:self-end max-[880px]:px-[22px] max-[880px]:py-6`}
                data-link
                key={item.role}
              >
                <div className="exp-card-head mb-4 flex items-start justify-between gap-4">
                  <div className="exp-period [font-family:var(--mono)] text-[11px] tracking-[0.08em] text-[var(--accent)]">
                    {item.period}
                  </div>
                  <div className="exp-locale text-right [font-family:var(--mono)] text-[10px] tracking-[0.08em] text-[var(--muted)]">
                    {item.locale}
                    <span className="country block text-[var(--accent)]">
                      {item.country}
                    </span>
                  </div>
                </div>
                <h3 className="exp-role mb-1.5 [font-family:var(--display)] text-[clamp(20px,2.2vw,26px)] font-medium leading-tight tracking-[-0.02em] transition-colors duration-300">
                  {item.role}
                </h3>
                <div className="exp-company mb-[18px] [font-family:var(--mono)] text-[13px] tracking-[0.03em] text-[var(--muted)] [&_strong]:font-medium [&_strong]:text-[var(--text)]">
                  <strong>{item.company}</strong> · {item.field}
                </div>
                <ul className="exp-bullets mb-[18px] grid list-none gap-2 p-0">
                  {item.bullets.map((bullet) => (
                    <li
                      className="relative pl-4 text-sm leading-[1.55] text-[var(--muted)] before:absolute before:left-0 before:text-[var(--accent)] before:content-['—']"
                      key={bullet}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
                {item.stack.length > 0 ? (
                  <div className="exp-stack flex flex-wrap gap-1.5 border-t border-[var(--line)] pt-[18px]">
                    {item.stack.map((tech) => (
                      <span
                        className="border border-[var(--line)] px-2.5 py-1 [font-family:var(--mono)] text-[10.5px] tracking-[0.04em] text-[var(--muted)]"
                        key={tech}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={sectionBase} id="work">
        <div className={eyebrowClass}>
          <span>05 - Projects</span>
        </div>
        <h2 className={sectionTitleClass}>
          Some things I&apos;ve <span className="accent">built recently.</span>
        </h2>

        <WorkCarousel cases={cases} />
        <Link
          href="/projects"
          className="reveal mt-10 inline-flex [font-family:var(--mono)] text-[13px] tracking-[0.04em] text-[var(--accent)] hover:underline"
          data-link
        >
          All projects →
        </Link>
      </section>

      <section className={sectionBase} id="writing">
        <div className={eyebrowClass}>
          <span>06 - Writing</span>
        </div>
        <h2 className={sectionTitleClass}>
          Essays <span className="accent">and stories.</span>
        </h2>
        <PostList posts={posts.slice(0, 3)} />
        {posts.length > 3 ? (
          <Link
            href="/writing"
            className="reveal mt-10 inline-flex [font-family:var(--mono)] text-[13px] tracking-[0.04em] text-[var(--accent)] hover:underline"
            data-link
          >
            All writing →
          </Link>
        ) : null}
      </section>

      <section id="activity" className={`${sectionBase} activity`}>
        <div className={eyebrowClass}>
          <span>07 - Activity</span>
        </div>
        <h2 className={sectionTitleClass}>
          A year of <span className="accent">commits.</span>
        </h2>
        <div className="contrib-card reveal delay-1 overflow-hidden border border-[var(--line)] bg-[var(--ink-2)] p-8 max-[640px]:p-5">
          <div className="contrib-card-head mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="label [font-family:var(--mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
              <a href={PROFILES.github} target="_blank" rel="noopener" className="accent-text text-[var(--accent)]" data-link>
                @TalalMajeed
              </a>{" "}
              · github.com
            </div>
            <div className="label [font-family:var(--mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--muted)]">
              {contributions?.total != null
                ? `${contributions.total.toLocaleString("en-US")} contributions · last 12 months`
                : "Last 12 months"}
            </div>
          </div>
          <div className="contrib-graph-wrap overflow-x-auto pb-2">
            <div className="contrib-graph" id="contribGraph">
              {contributions ? (
                <ContributionGraph days={contributions.days} />
              ) : (
                <a href={PROFILES.github} target="_blank" rel="noopener" className="text-sm text-[var(--muted)] underline" data-link>
                  See my activity on GitHub ↗
                </a>
              )}
            </div>
          </div>
          <div className="contrib-legend mt-[18px] flex items-center justify-end gap-2 [font-family:var(--mono)] text-[10px] tracking-[0.05em] text-[var(--muted)]">
            <span>Less</span>
            <div className="legend-cells flex gap-[3px]">
              {[0, 1, 2, 3, 4].map((level) => (
                <div className={`contrib-cell level-${level}`} key={level} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className={`${sectionBase} contact py-[clamp(80px,12vh,160px)] text-left`}
      >
        <div className="contact-layout grid items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
          <div>
            <div className={eyebrowClass}>
              <span>08 - Contact</span>
            </div>
            <h1 className="contact-headline reveal mb-[50px] [font-family:var(--display)] text-[clamp(32px,5.2vw,72px)] font-medium leading-[0.98] tracking-[-0.04em]">
              Have something <br /><span className="accent">worth building?</span>
              <br />
              <span className="quiet font-light text-[var(--muted-2)]">
                Let&apos;s talk.
              </span>
            </h1>

            <a
              href={`mailto:${EMAIL}`}
              className="contact-email reveal delay-1 mb-[60px] inline-flex items-center gap-3.5 border-b border-[var(--line)] pb-3 [font-family:var(--display)] text-[clamp(24px,3vw,40px)] font-medium tracking-[-0.02em] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              data-link
            >
              m.talal.majeed@gmail.com <span className="arrow text-[0.8em]">↗</span>
            </a>

            <div className="contact-socials reveal delay-2 flex flex-wrap gap-9 [font-family:var(--mono)] text-[13px] tracking-[0.04em]">
              <a
                href="https://github.com/TalalMajeed"
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 pb-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                data-link
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/talalmajeed/"
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 pb-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                data-link
              >
                LinkedIn
              </a>
              <a
                href={PROFILES.x}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 pb-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                data-link
              >
                X
              </a>
              <a
                href="https://www.upwork.com/freelancers/muhammadtalalm"
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 pb-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                data-link
              >
                Upwork
              </a>
              <a
                href="mailto:m.talal.majeed@gmail.com"
                className="flex items-center gap-2 pb-0.5 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
                data-link
              >
                Email
              </a>
            </div>
          </div>
          <ContactNetwork />
        </div>
      </section>
    </>
  );
}
