import type { ReactNode } from "react";

// Shared section styles so every page reads as one site.
export const sectionBase =
  "relative mx-auto max-w-[var(--maxw)] px-[var(--gutter)] py-[clamp(80px,12vh,140px)]";
export const eyebrowClass =
  "eyebrow reveal mb-6 flex items-center gap-3 [font-family:var(--mono)] text-[13px] uppercase tracking-[0.15em] text-[var(--muted)]";
export const sectionTitleClass =
  "section-title reveal mb-[60px] [font-family:var(--display)] text-[clamp(40px,6.4vw,84px)] font-medium leading-none tracking-[-0.04em]";
export const tagClass =
  "border border-[var(--line)] px-2.5 py-1 [font-family:var(--mono)] text-[10.5px] tracking-[0.04em] text-[var(--muted)]";

// Title block for inner pages (/research, /projects, /writing).
export function PageHeader({ eyebrow, title, lede }: { eyebrow: string; title: ReactNode; lede?: ReactNode }) {
  return (
    <header className="mx-auto max-w-[var(--maxw)] px-[var(--gutter)] pb-10 pt-[clamp(140px,20vh,200px)]">
      <div className={eyebrowClass}>
        <span>{eyebrow}</span>
      </div>
      <h1 className="reveal mb-8 [font-family:var(--display)] text-[clamp(44px,7vw,96px)] font-medium leading-[0.95] tracking-[-0.04em]">
        {title}
      </h1>
      {lede ? (
        <p className="reveal delay-1 max-w-[680px] text-[clamp(15px,1.35vw,18px)] leading-[1.6] text-[var(--muted)]">{lede}</p>
      ) : null}
    </header>
  );
}
