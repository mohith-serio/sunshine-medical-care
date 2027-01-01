import type { Metadata } from "next";
import { site } from "@/data/site";

export type ShareImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

const defaultShareImage: ShareImage = {
  url: site.openGraphImage,
  width: 1200,
  height: 630,
  alt: "Doctor consulting with a patient",
};

/** Joins every page's structured data to the one organisation record. */
export const organizationId = `${site.canonicalDomain}/#organization`;

export function canonicalOrigin(): URL {
  return new URL(site.canonicalDomain);
}

export function canonicalUrl(path: string): string {
  const url = new URL(path, canonicalOrigin());
  return url.pathname === "/" && !url.search && !url.hash
    ? url.origin
    : url.toString();
}

export function canonicalMetadata(
  path: string,
  title: string,
  description: string,
  image: ShareImage = defaultShareImage,
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const url = canonicalUrl(path);
  const socialTitle = `${title} | ${site.name}`;

  return {
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: socialTitle,
      description,
      siteName: site.name,
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbStructuredData(
  items: readonly BreadcrumbItem[],
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: canonicalUrl(path),
    })),
  };
}
