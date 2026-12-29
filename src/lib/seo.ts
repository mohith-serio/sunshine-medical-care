import type { Metadata } from "next";
import { site } from "@/data/site";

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
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  const url = canonicalUrl(path);
  const socialTitle = `${site.name} | ${title}`;
  const image = {
    url: site.openGraphImage,
    width: 1280,
    height: 640,
    alt: "Workplace healthcare support from Sunshine Medical Care",
  };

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
      images: [image.url],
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
