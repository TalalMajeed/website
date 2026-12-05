import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Params) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/writing/${post.slug}`,
    author: { "@id": `${SITE_URL}/#person`, name: SITE_NAME },
  };

  return (
    <article className="mx-auto max-w-[760px] px-[var(--gutter)] pb-24 pt-[clamp(140px,20vh,200px)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/writing" className="mb-10 inline-block [font-family:var(--mono)] text-[12px] text-[var(--muted)] hover:text-[var(--text)]" data-link>
        ← All writing
      </Link>
      <div className="mb-5 [font-family:var(--mono)] text-[12px] tracking-[0.04em] text-[var(--muted)]">
        {formatDate(post.date)} · {post.kind[0].toUpperCase() + post.kind.slice(1)} · {post.readingMinutes} min read
      </div>
      <h1 className="mb-12 [font-family:var(--display)] text-[clamp(36px,5.4vw,64px)] font-medium leading-[1.02] tracking-[-0.035em]">
        {post.title}
      </h1>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
