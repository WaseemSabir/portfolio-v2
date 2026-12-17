import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type PostMeta } from "@/lib/writing";

export default function Writing({
  posts,
  archive = false,
}: {
  posts: PostMeta[];
  archive?: boolean;
}) {
  if (!posts.length) return null;
  const Heading = archive ? "h2" : "h3";
  return (
    <section id="writing">
      {archive ? (
        <h1>
          Writing<span>.</span>
        </h1>
      ) : (
        <div className="section-heading">
          <h2>Writing</h2>
          <Link href="/writing">
            All posts <ArrowRight />
          </Link>
        </div>
      )}
      {(archive ? posts : posts.slice(0, 3)).map((post) => (
        <Link key={post.slug} href={"/writing/" + post.slug} className="row post">
          <span>
            {post.tag} · {post.readingTime} min
          </span>
          <div>
            <Heading>{post.title}</Heading>
            {archive && (
              <>
                <p>{post.description}</p>
                <span>
                  {formatDate(post.date)}
                  {post.updated && " · Updated " + formatDate(post.updated)}
                </span>
              </>
            )}
          </div>
          <ArrowRight />
        </Link>
      ))}
    </section>
  );
}
