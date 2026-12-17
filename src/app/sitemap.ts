import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/writing";
import seo from "@/content/seo.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  if (!posts.length) return [{ url: seo.siteUrl }];

  return [
    { url: seo.siteUrl },
    { url: seo.siteUrl + "/writing" },
    ...posts.map((post) => ({
      url: seo.siteUrl + "/writing/" + post.slug,
      lastModified: new Date(post.updated ?? post.date),
    })),
  ];
}
