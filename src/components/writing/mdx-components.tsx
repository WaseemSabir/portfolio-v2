import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { TRAFFIC_LIGHTS } from "@/lib/colors";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export const mdxComponents: MDXComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className="mt-12 mb-4 font-heading text-4xl leading-tight font-800 text-dark"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => {
    const id = typeof props.children === "string" ? slugify(props.children) : undefined;
    return (
      <h2
        id={id}
        // Short coral rule above, echoing the color bar in BlogHeader
        className="relative mt-14 mb-5 pt-6 font-heading text-3xl leading-snug font-700 text-dark before:absolute before:top-0 before:left-0 before:h-[5px] before:w-12 before:rounded-full before:bg-coral before:content-['']"
        {...props}
      />
    );
  },
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-10 mb-3 font-heading text-2xl leading-snug font-700 text-dark"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mb-5 text-text" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      className="link-fancy font-500 text-coral-deep"
      target={props.href?.startsWith("http") ? "_blank" : undefined}
      rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mb-5 ml-6 list-disc space-y-1.5 text-text" {...props} />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mb-5 ml-6 list-decimal space-y-1.5 text-text" {...props} />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => <li {...props} />,
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="mb-5 border-l-4 border-coral pl-5 italic text-text-muted"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => {
    // rehype-pretty-code sets data-language on code blocks; inline code lacks it
    const isBlock = (props as Record<string, unknown>)["data-language"] !== undefined;
    if (!isBlock) {
      return (
        <code className="rounded-md bg-dark/5 px-1.5 py-0.5 font-mono text-[0.9em] font-400 text-dark dark:bg-dark/20">
          {props.children}
        </code>
      );
    }
    return <code {...props} />;
  },
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <div className="mb-6 overflow-hidden rounded-xl border-[2.5px] border-dark shadow-brutal-sm">
      {/* Browser dots */}
      <div className="flex items-center gap-2 border-b-[2px] border-black/20 bg-[#252540] px-4 py-2.5">
        {TRAFFIC_LIGHTS.map((dot) => (
          <span key={dot} className={`h-3 w-3 rounded-full ${dot}`} />
        ))}
      </div>
      <pre
        className="overflow-x-auto bg-[#1a1a2e] p-5 font-mono text-sm leading-relaxed text-always-light dark:bg-[#0c0c18]"
        {...props}
      />
    </div>
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-700 text-dark" {...props} />
  ),
  hr: () => <hr className="my-10 border-t-[2px] border-dark/10" />,
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <figure className="mb-6 overflow-hidden rounded-xl border-[2.5px] border-dark shadow-brutal-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w-full" alt={props.alt || ""} {...props} />
      {props.alt && (
        <figcaption className="border-t-[2px] border-dark/10 bg-dark/5 px-4 py-2 text-center font-mono text-xs text-text-muted">
          {props.alt}
        </figcaption>
      )}
    </figure>
  ),
};
