import Link from "next/link";
import type { PostMeta } from "@/lib/writing";

interface Props {
  prev: PostMeta | null;
  next: PostMeta | null;
}

export default function PostNavigation({ prev, next }: Props) {
  if (!prev && !next) return null;

  return (
    <nav className="mt-16 grid grid-cols-1 gap-4 border-t-[2.5px] border-dark/10 pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={`/writing/${prev.slug}`}
          className="group rounded-xl border-[2.5px] border-dark bg-bg p-5 shadow-brutal-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-brutal"
        >
          <span className="font-mono text-xs font-500 text-text-muted uppercase">
            &larr; Previous
          </span>
          <p className="mt-1 font-heading text-sm font-700 text-dark line-clamp-2">
            {prev.title}
          </p>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          href={`/writing/${next.slug}`}
          className="group rounded-xl border-[2.5px] border-dark bg-bg p-5 text-right shadow-brutal-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-brutal"
        >
          <span className="font-mono text-xs font-500 text-text-muted uppercase">
            Next &rarr;
          </span>
          <p className="mt-1 font-heading text-sm font-700 text-dark line-clamp-2">
            {next.title}
          </p>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
