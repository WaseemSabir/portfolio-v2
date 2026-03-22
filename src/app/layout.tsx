import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import profile from "@/data/profile.json";
import seo from "@/data/seo.json";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: profile.meta.title,
  description: profile.meta.description,
  keywords: seo.keywords,
  authors: [{ name: profile.name.full }],
  creator: profile.name.full,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  openGraph: {
    title: profile.meta.title,
    description: profile.meta.description,
    url: seo.siteUrl,
    siteName: seo.openGraph.siteName,
    type: "website",
    locale: seo.locale,
    images: [
      {
        url: seo.openGraph.image,
        width: 1200,
        height: 630,
        alt: profile.meta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.meta.title,
    description: profile.meta.description,
    images: [seo.openGraph.image],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: seo.siteUrl,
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
        <meta name="theme-color" content={seo.themeColor} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seo.structuredData),
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={seo.tracking.simpleAnalytics.noscriptUrl}
            alt=""
            referrerPolicy="no-referrer-when-downgrade"
          />
        </noscript>
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
      <Script
        src={seo.tracking.simpleAnalytics.scriptUrl}
        strategy="afterInteractive"
      />
    </html>
  );
}
