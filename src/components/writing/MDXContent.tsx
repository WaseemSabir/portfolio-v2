import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";

export default function MDXContent({ source }: { source: string }) {
  return (
    <div className="prose">
      <MDXRemote
        source={source}
        components={{
          h2: ({ children }) => (
            <h2
              id={
                typeof children === "string"
                  ? children.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                  : undefined
              }
            >
              {children}
            </h2>
          ),
        }}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]],
          },
        }}
      />
    </div>
  );
}
