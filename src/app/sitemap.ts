import type { MetadataRoute } from "next";
import { credentials } from "@/data/credentials";
import { services } from "@/data/services";
import { canonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/industries",
    "/redboon",
    "/contact",
    "/privacy",
    ...(credentials.some((credential) => credential.status === "verified")
      ? ["/credentials"]
      : []),
  ];

  return paths.map((path) => ({
    url: canonicalUrl(path),
  }));
}
