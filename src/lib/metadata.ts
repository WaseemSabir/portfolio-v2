import type { Metadata } from "next";
import profile from "@/content/profile.json";
import type { PostMeta } from "./writing";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  article?: PostMeta,
): Metadata {
  const image = {
    url: (path === "/" ? "" : path) + "/opengraph-image",
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: profile.name,
      images: [image],
      ...(article
        ? {
            type: "article",
            publishedTime: article.date,
            modifiedTime: article.updated ?? article.date,
            authors: [profile.name],
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
