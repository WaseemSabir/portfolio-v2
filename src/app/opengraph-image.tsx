import { ImageResponse } from "next/og";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";

export const alt = profile.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#111111",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              backgroundColor: "#5EEAD4",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
              color: "#111111",
              marginRight: "20px",
            }}
          >
            W
          </div>
          <div style={{ fontSize: "24px", color: "#999999" }}>
            {seo.siteUrl.replace("https://", "")}
          </div>
        </div>
        <div
          style={{
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: "20px",
          }}
        >
          {profile.name.full}
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "#5EEAD4",
            marginBottom: "16px",
          }}
        >
          {profile.title}
        </div>
        <div
          style={{
            fontSize: "22px",
            color: "#999999",
            lineHeight: 1.5,
            maxWidth: "800px",
          }}
        >
          {profile.meta.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
