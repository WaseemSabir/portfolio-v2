import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.classList.add('dark')}catch(e){}})()`}
        </Script>
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
