import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

// Posts are Markdown files in content/writing/<slug>.md with a small header:
// ---
// title: How I cut a cluster's cost by 30%
// date: 2026-12-05
// summary: One sentence for the list and search results.
// kind: essay | story | note
// draft: true      (optional: drafts show in dev only)
// ---
export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  kind: string;
  draft: boolean;
  html: string;
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "content", "writing");

function parse(slug: string, raw: string): Post {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta: Record<string, string> = {};
  for (const line of (match?.[1] ?? "").split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  const body = match?.[2] ?? raw;
  return {
    slug,
    title: meta.title ?? slug,
    date: meta.date ?? "",
    summary: meta.summary ?? "",
    kind: meta.kind ?? "essay",
    draft: meta.draft === "true",
    html: marked.parse(body, { async: false }),
    readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)),
  };
}

export async function getPosts(): Promise<Post[]> {
  let files: string[] = [];
  try {
    files = (await readdir(DIR)).filter((file) => file.endsWith(".md") && !file.startsWith("_"));
  } catch {
    return [];
  }
  const posts = await Promise.all(
    files.map(async (file) => parse(file.replace(/\.md$/, ""), await readFile(path.join(DIR, file), "utf8"))),
  );
  return posts
    .filter((post) => !post.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
