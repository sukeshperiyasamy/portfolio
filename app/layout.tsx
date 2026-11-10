import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { defaultTitle, pageMetadata, siteUrl } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    ...pageMetadata({ description: site.home.description, path: "/" }),
    metadataBase: new URL(siteUrl),
    title: { default: defaultTitle, template: `%s | ${site.name}` },
    authors: [{ name: site.name }],
    creator: site.name,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-accent"
        >
          {site.common.skip}
        </a>
        <Header name={site.name} nav={site.nav} labels={site.common} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer
          name={site.name}
          email={site.email}
          links={site.links}
          labels={{ ...site.contact, nav: site.common.footerNav }}
        />
      </body>
    </html>
  );
}
