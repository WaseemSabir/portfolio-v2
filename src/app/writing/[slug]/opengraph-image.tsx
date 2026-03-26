import { ImageResponse } from "next/og";
import { getPostBySlug, getAllSlugs } from "@/lib/writing";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";

export const alt = "Writing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLOR_MAP: Record<string, string> = {
  mint: "#6ee7b7",
  coral: "#fb7185",
  lavender: "#c4b5fd",
  sunbeam: "#fde68a",
  sky: "#7dd3fc",
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function OGImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#1a1a2e",
            color: "#fff",
            fontSize: 48,
            fontFamily: "sans-serif",
          }}
        >
          Post not found
        </div>
      ),
      { ...size }
    );
  }

  const accentColor = COLOR_MAP[post.meta.color] || "#6ee7b7";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#1a1a2e",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Color bar */}
          <div
            style={{
              width: "80px",
              height: "8px",
              borderRadius: "4px",
              backgroundColor: accentColor,
              marginBottom: "32px",
            }}
          />

          {/* Tag */}
          <div
            style={{
              display: "flex",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                fontSize: "16px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: accentColor,
              }}
            >
              {post.meta.tag}
            </span>
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: "900px",
            }}
          >
            {post.meta.title}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: accentColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                color: "#1a1a2e",
              }}
            >
              {profile.name.first[0]}
            </div>
            <span style={{ fontSize: "22px", color: "#999999" }}>
              {seo.siteUrl.replace(/^https?:\/\//, "")}
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#999999" }}>
            {new Date(post.meta.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
