import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Waseem Sabir — Senior Software Engineer",
  description:
    "Senior Software Engineer building scalable systems. Currently at Tajir (YC W20), serving 100k+ stores.",
  openGraph: {
    title: "Waseem Sabir — Senior Software Engineer",
    description:
      "Senior Software Engineer building scalable systems. Currently at Tajir (YC W20), serving 100k+ stores.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
