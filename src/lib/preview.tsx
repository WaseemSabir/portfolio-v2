import { ImageResponse } from "next/og";

export function preview(title: string, label: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#102536",
        color: "#fff",
        padding: "70px 86px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 32, color: "#83ead0" }}>
        <span style={{ marginRight: 26, fontWeight: 700, fontSize: 56, letterSpacing: -4 }}>
          ws.
        </span>
        {label}
      </div>
      <div
        style={{
          fontWeight: 700,
          fontSize: title.length > 25 ? 76 : 102,
          lineHeight: 1.12,
          letterSpacing: -4,
        }}
      >
        {title}
      </div>
      <div
        style={{ display: "flex", fontSize: 28, borderTop: "2px solid #496477", paddingTop: 27 }}
      >
        waseemsabir.com
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
