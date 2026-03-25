import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "./mdx-components";

interface Props {
  source: string;
}

export default function MDXContent({ source }: Props) {
  return (
    <div className="prose-brutal">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              [
                rehypePrettyCode,
                {
                  theme: "github-dark",
                  keepBackground: false,
                  defaultLang: "plaintext",
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
