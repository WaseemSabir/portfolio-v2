import { notFound } from "next/navigation";
import { getAllPosts } from "@/lib/writing";
import { preview } from "@/lib/preview";

export default function Image() {
  if (!getAllPosts().length) notFound();
  return preview("Engineering notes", "Writing by Waseem Sabir");
}
