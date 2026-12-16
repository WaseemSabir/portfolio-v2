import { preview } from "@/lib/preview";
import profile from "@/content/profile.json";

export default function Image() {
  return preview(profile.name, profile.title);
}
