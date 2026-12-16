import Writing from "@/components/Writing";
import { getAllPosts } from "@/lib/writing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Writing — Waseem Sabir",
  "Engineering notes on routing, delivery systems and software security by Waseem Sabir.",
  "/writing",
);

export default function WritingPage() {
  return <Writing posts={getAllPosts()} archive />;
}
