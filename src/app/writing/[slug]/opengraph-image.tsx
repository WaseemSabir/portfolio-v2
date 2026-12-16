import { notFound } from "next/navigation";
import { preview } from "@/lib/preview";
import { getPostBySlug } from "@/lib/writing";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { meta } = getPostBySlug((await params).slug) ?? notFound();
  return preview(meta.title, "Waseem Sabir · " + meta.tag);
}
