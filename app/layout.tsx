import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ThemeScript } from "@/components/ThemeScript";
import { SiteShell } from "@/components/SiteShell";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.website),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.title}`,
  },
  description: SITE.description,
  authors: [{ name: SITE.author, url: SITE.website }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.website,
    siteName: SITE.title,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  alternates: {
    types: {
      "application/rss+xml": `${SITE.website}/rss.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE.lang} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <SiteShell>{children}</SiteShell>
        <Analytics />
      </body>
    </html>
  );
}
