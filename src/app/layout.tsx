import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";
import Script from "next/script";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-syne",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-dm-sans",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const fontVariables = `${syne.variable} ${dmSans.variable} ${jetBrainsMono.variable}`;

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
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={seo.themeColor} />
        {/* framer-motion server-renders `opacity:0` on entrance-animated
            elements. Without JS those styles are never cleared, so the page
            would appear blank to no-JS visitors and some crawlers. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}})()`,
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
