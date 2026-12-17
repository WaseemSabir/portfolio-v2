import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";
import { getAllPosts } from "@/lib/writing";
import "./globals.css";

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
});
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--heading",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  authors: [{ name: profile.name }],
  icons: { icon: "/favicon.svg" },
  manifest: "/manifest.json",
};

const initialTheme = `try {
  const preference = localStorage.getItem('theme');
  if (preference === 'dark' || (!preference && matchMedia('(prefers-color-scheme: dark)').matches))
    document.documentElement.classList.add('dark');
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable + " " + manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
        <noscript>
          <style>{`.menu-toggle, .theme-toggle {display:none!important} #navigation {display:flex;position:static;flex-wrap:wrap;gap:16px} .bar {height:auto;padding-block:16px}`}</style>
        </noscript>
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navbar hasPosts={getAllPosts().length > 0} />
        <main id="main" className="wrap">
          {children}
        </main>
        <Footer />
        <Script src={seo.analytics} strategy="afterInteractive" />
      </body>
    </html>
  );
}
