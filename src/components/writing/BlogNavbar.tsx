"use client";

import Link from "next/link";
import ThemeToggle from "../ThemeToggle";

export default function BlogNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b-[2.5px] border-dark bg-bg/95 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-8 py-3 lg:px-16 lg:py-4">
        <Link
          href="/"
          className="group font-heading text-[15px] font-600 text-dark transition-colors duration-300"
        >
          <span className="inline-flex items-center">
            <span className="inline-block -translate-x-2 font-mono text-sm font-500 text-coral opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100">
              [
            </span>
            <span className="px-0.5">Home</span>
            <span className="inline-block translate-x-2 font-mono text-sm font-500 text-coral opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100">
              ]
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/writing"
            className="group font-heading text-[15px] font-600 text-dark transition-colors duration-300"
          >
            <span className="inline-flex items-center">
              <span className="inline-block -translate-x-2 font-mono text-sm font-500 text-coral opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100">
                [
              </span>
              <span className="px-0.5">All Posts</span>
              <span className="inline-block translate-x-2 font-mono text-sm font-500 text-coral opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100">
                ]
              </span>
            </span>
          </Link>
          <ThemeToggle scrolled={true} />
        </div>
      </nav>
    </header>
  );
}
