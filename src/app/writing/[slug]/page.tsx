import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import MDXContent from "@/components/writing/MDXContent";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";
import { pageMetadata } from "@/lib/metadata";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { meta } = getPostBySlug(slug) ?? notFound();
  return pageMetadata(
    meta.title + " — " + profile.name,
    meta.description,
    "/writing/" + slug,
    meta,
  );
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const { meta, content } = getPostBySlug(slug) ?? notFound();
  const related = getAllPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, 2);
  const url = seo.siteUrl + "/writing/" + slug;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    author: { "@type": "Person", name: profile.name, url: seo.siteUrl },
    datePublished: meta.date,
    dateModified: meta.updated ?? meta.date,
    url,
    image: url + "/opengraph-image",
  };

  return (
    <article className="article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Link className="back" href="/writing">
        <ArrowLeft />
        All writing
      </Link>
      <header>
        <p className="eyebrow">{meta.tag}</p>
        <h1>{meta.title}</h1>
        <p className="byline">
          {profile.name} · {meta.readingTime} min read · {formatDate(meta.date)}
          {meta.updated && " · Updated " + formatDate(meta.updated)}
        </p>
      </header>
      <MDXContent source={content} />
      {related.length > 0 && (
        <section className="more">
          <h2>Keep reading</h2>
          {related.map((post) => (
            <Link key={post.slug} href={"/writing/" + post.slug}>
              {post.title}
              <ArrowRight />
            </Link>
          ))}
        </section>
      )}
    </article>
  );
}
