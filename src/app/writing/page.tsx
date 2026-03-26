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
    <div className="mx-auto max-w-[1400px] px-8 py-16 lg:px-16 lg:py-24">
      {/* Header */}
      <div className="mb-12">
        <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-coral px-5 py-2 font-heading text-xs font-700 tracking-wider text-always-dark uppercase">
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
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
