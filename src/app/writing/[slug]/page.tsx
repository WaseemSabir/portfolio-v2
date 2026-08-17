import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getPostBySlug, getAdjacentPosts } from "@/lib/writing";
import BlogHeader from "@/components/writing/BlogHeader";
import MDXContent from "@/components/writing/MDXContent";
import PostNavigation from "@/components/writing/PostNavigation";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.meta.title} — ${profile.name.full}`,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: "article",
      publishedTime: post.meta.date,
      url: `${seo.siteUrl}/writing/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.meta.title,
    description: post.meta.description,
    datePublished: post.meta.date,
    author: {
      "@type": "Person",
      name: profile.name.full,
      url: seo.siteUrl,
    },
    url: `${seo.siteUrl}/writing/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-[42rem] px-8 py-16 lg:py-24">
        <BlogHeader meta={post.meta} />
        <MDXContent source={post.content} />
        <PostNavigation prev={prev} next={next} />
      </article>
    </>
  );
}
