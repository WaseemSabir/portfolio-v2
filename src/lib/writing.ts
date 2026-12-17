import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const directory = path.join(process.cwd(), "src/content/writing");

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tag: string;
  slug: string;
  readingTime: number;
}

export function getPostBySlug(slug: string) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(directory, slug + ".mdx");
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  if (data.published === false) return null;
  const meta: PostMeta = {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    updated: data.updated,
    tag: data.tag,
    readingTime: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)),
  };
  return { meta, content };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((name) => name.endsWith(".mdx"))
    .flatMap((name) => getPostBySlug(name.slice(0, -4))?.meta ?? [])
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
