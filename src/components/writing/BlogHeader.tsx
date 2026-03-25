import { COLOR_BAR, TAG_COLORS } from "@/lib/colors";
import type { PostMeta } from "@/lib/writing";

export default function BlogHeader({ meta }: { meta: PostMeta }) {
  const formattedDate = new Date(meta.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="mb-12">
      {/* Color bar */}
      <div
        className={`mb-8 h-2 w-24 rounded-full ${COLOR_BAR[meta.color] || "bg-mint"}`}
      />

      {/* Tag */}
      <span
        className={`inline-block rounded-full px-3 py-1 font-mono text-xs font-500 tracking-wider uppercase ${TAG_COLORS[meta.color] || "bg-mint/20 text-mint-deep"}`}
      >
        {meta.tag}
      </span>

      {/* Title */}
      <h1 className="mt-4 font-heading text-3xl leading-tight font-800 text-dark sm:text-4xl lg:text-5xl lg:leading-tight">
        {meta.title}
      </h1>

      {/* Meta */}
      <div className="mt-4 flex items-center gap-3 font-mono text-sm font-500 text-text-light">
        <time dateTime={meta.date}>{formattedDate}</time>
        <span className="text-dark/20">/</span>
        <span>{meta.readingTime} min read</span>
      </div>
    </header>
  );
}
