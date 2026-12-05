import type { Metadata } from "next";
import { PageHeader, sectionBase } from "@/components/ui/section";
import { PostList } from "@/components/ui/post-list";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and stories by Talal Majeed on AI research, engineering and building things.",
  alternates: { canonical: "/writing", types: { "application/rss+xml": "/rss.xml" } },
};

export default async function WritingPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title={
          <>
            Essays <span className="accent">and stories.</span>
          </>
        }
        lede="Notes on research, engineering and what I learn building things."
      />
      <section className={`${sectionBase} !pt-6`}>
        <PostList posts={posts} />
      </section>
    </>
  );
}
