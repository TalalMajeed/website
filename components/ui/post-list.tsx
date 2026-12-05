import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";
import { PROFILES, X_HANDLE } from "@/lib/site";

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <div className="reveal border border-[var(--line)] bg-[var(--ink-2)] p-9 max-[640px]:p-6">
        <p className="mb-3 [font-family:var(--display)] text-[24px] font-medium tracking-[-0.02em]">The first posts are on the way.</p>
        <p className="text-[15px] leading-relaxed text-[var(--muted)]">
          Essays on research and engineering, and stories from building things. Follow{" "}
          <a href={PROFILES.x} target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline" data-link>
            {X_HANDLE}
          </a>{" "}
          or subscribe to the{" "}
          <a href="/rss.xml" className="text-[var(--accent)] hover:underline" data-link>
            RSS feed
          </a>{" "}
          to hear when they go up.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid list-none border-t border-[var(--line)] p-0">
      {posts.map((post) => (
        <li key={post.slug} className="reveal border-b border-[var(--line)]">
          <Link
            href={`/writing/${post.slug}`}
            className="group grid gap-2 py-7 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
            data-link
          >
            <span className="[font-family:var(--mono)] text-[12px] tracking-[0.04em] text-[var(--muted)]">
              {formatDate(post.date)}
            </span>
            <span className="min-w-0">
              <span className="mb-1.5 block [font-family:var(--display)] text-[24px] font-medium tracking-[-0.02em] transition-colors group-hover:text-[var(--accent)]">
                {post.title}
                {post.draft ? <span className="ml-3 align-middle [font-family:var(--mono)] text-[11px] text-[var(--gold)]">draft</span> : null}
              </span>
              <span className="block max-w-[640px] text-[15px] leading-relaxed text-[var(--muted)]">{post.summary}</span>
            </span>
            <span className="[font-family:var(--mono)] text-[12px] text-[var(--muted)]">
              {post.kind[0].toUpperCase() + post.kind.slice(1)} · {post.readingMinutes} min
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
