import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/writing";
import seo from "@/content/seo.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: seo.siteUrl },
    { url: seo.siteUrl + "/writing" },
    ...getAllPosts().map((post) => ({
      url: seo.siteUrl + "/writing/" + post.slug,
      lastModified: new Date(post.updated ?? post.date),
    })),
  ];
}
