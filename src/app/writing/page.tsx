import { notFound } from "next/navigation";
import Writing from "@/components/Writing";
import { getAllPosts } from "@/lib/writing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Writing — Waseem Sabir",
  "Notes on software engineering by Waseem Sabir.",
  "/writing",
);

export default function WritingPage() {
  const posts = getAllPosts();
  if (!posts.length) notFound();
  return <Writing posts={posts} archive />;
}
