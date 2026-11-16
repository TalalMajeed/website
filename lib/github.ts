import { PROFILES } from "@/lib/site";

export type ContributionDay = { date: string; level: number };
export type Contributions = { days: ContributionDay[]; total: number | null };

const USERNAME = PROFILES.github.split("/").pop();

// GitHub's public contributions calendar (the same one on the profile page).
// Refreshed once a day; returns null when GitHub can't be reached so the
// page shows a link instead of made-up data.
export async function getContributions(): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const days = Array.from(
      html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g),
      ([, date, level]) => ({ date, level: Number(level) }),
    ).sort((a, b) => a.date.localeCompare(b.date));
    if (days.length === 0) return null;

    const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
    return { days, total: total ? Number(total[1].replace(/,/g, "")) : null };
  } catch {
    return null;
  }
}
