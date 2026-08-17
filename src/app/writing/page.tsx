import type { Metadata } from "next";
import { getAllPosts } from "@/lib/writing";
import BlogPostCard from "@/components/writing/BlogPostCard";
import profile from "@/content/profile.json";

export const metadata: Metadata = {
  title: `Writing — ${profile.name.full}`,
  description:
    "Writing on software architecture, engineering, and security research.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-section-writing px-8 py-16 lg:px-16 lg:py-24">
      {/* Decorative motifs, echoing the home page Writing section */}
      <div className="pointer-events-none absolute -right-10 top-20 h-40 w-40 rounded-full border-[4px] border-dark/8 lg:h-64 lg:w-64" />
      <div className="pointer-events-none absolute -left-6 bottom-28 h-28 w-28 rotate-45 bg-dark/5 lg:h-44 lg:w-44" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 hidden h-20 w-20 rotate-12 rounded-2xl border-[4px] border-dark/8 lg:block" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-12">
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider uppercase text-coral">
            Writing
          </span>
          <h1 className="mt-6 font-heading text-4xl font-800 text-dark sm:text-5xl">
            All Posts
          </h1>
          <p className="mt-3 max-w-xl text-lg text-text-muted">
            Thoughts on architecture, engineering, and the occasional research
            deep-dive.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
