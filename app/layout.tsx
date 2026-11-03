import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site-config";
import "./globals.css";
import "./monochrome.css";
const headingFont = localFont({
  src: [
    {path:"../public/fonts/poppins-latin-700-normal.woff2",weight:"700"},
    {path:"../public/fonts/poppins-latin-800-normal.woff2",weight:"800"},
  ],
  variable:"--font-bold", display:"swap",
});
const brandFont = localFont({
  src: [
    { path: "../public/fonts/montserrat-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fonts/montserrat-latin-500-normal.woff2", weight: "500" },
    { path: "../public/fonts/montserrat-latin-600-normal.woff2", weight: "600" },
    { path: "../public/fonts/montserrat-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-brand",
  display: "swap",
});
export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  ...(site.url
    ? { metadataBase: new URL(site.url), alternates: { canonical: site.url } }
    : {}),
  robots: { index: site.indexable, follow: site.indexable },
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    siteName: site.name,
    ...(site.url ? { url: site.url } : {}),
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${brandFont.variable} ${headingFont.variable}`}>
      <body>
        {children}
        <noscript>
          <style>{`.menu-toggle,.carousel-controls,.reel-play,.hero-actions button{display:none!important}.mobile-nav{display:flex!important;position:static;flex-wrap:wrap;gap:12px}.header{flex-wrap:wrap;height:auto;min-height:100px;padding:15px 0}.mobile-nav a{font-size:12px}@media(min-width:601px){.mobile-nav{display:none!important}}`}</style>
          <p className="no-script-note">
            Project films have not been supplied yet. All services and pricing
            are available on this page.
          </p>
        </noscript>
      </body>
    </html>
  );
}
