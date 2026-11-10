import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * The public address of the site, used for canonical links, Open Graph and the sitemap.
 * Set NEXT_PUBLIC_SITE_URL when deploying. On Vercel the production domain is used if it is not set.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const defaultTitle = `${site.name}: ${site.headline}`;

type PageMeta = {
  /** Page title without the site name. Leave out on the home page. */
  title?: string;
  description: string;
  /** Route path, for example "/projects". */
  path: string;
};

/** Title, description, canonical link and share tags for one page. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const shareTitle = title ? `${title} | ${site.name}` : defaultTitle;
  // The share image is used only once a file exists in assets/og/.
  const ogImage = getContent().site.ogImage;
  const images = ogImage ? [{ url: `/${ogImage}`, alt: defaultTitle }] : undefined;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      title: shareTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: shareTitle,
      description,
      images: images?.map((image) => image.url),
    },
  };
}
