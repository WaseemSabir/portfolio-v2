"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DOT_COLORS, TAG_COLORS } from "@/lib/colors";
import type { PostMeta } from "@/lib/writing";

export default function BlogPostCard({ post }: { post: PostMeta }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/writing/${post.slug}`} className="block">
        <motion.article
          whileHover={{ y: -6, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex h-full flex-col overflow-hidden rounded-2xl border-[2.5px] border-dark bg-bg shadow-brutal transition-shadow duration-200 hover:shadow-brutal-hover"
        >
          {/* Browser bar */}
          <div className="flex items-center gap-2.5 border-b-[2px] border-dark/10 px-6 py-4">
            <span
              className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[post.color] || "bg-mint"}`}
            />
            <span
              className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[post.color] || "bg-mint"}`}
            />
            <span
              className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[post.color] || "bg-mint"}`}
            />
            <span
              className={`ml-auto rounded-full px-3 py-0.5 font-mono text-[10px] font-500 tracking-wider uppercase ${TAG_COLORS[post.color] || "bg-mint/20 text-mint-deep"}`}
            >
              {post.tag}
            </span>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
            <div>
              <h2 className="font-heading text-xl leading-snug font-800 text-dark sm:text-2xl">
                {post.title}
              </h2>
              <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-text-muted">
                {post.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6">
              <div className="flex items-center gap-3 font-mono text-sm font-500 text-text-light">
                <span>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <span className="text-dark/20">/</span>
                <span>{post.readingTime} min read</span>
              </div>
              <span className="link-fancy font-heading text-sm font-700 text-dark">
                Read post &rarr;
              </span>
            </div>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
}
