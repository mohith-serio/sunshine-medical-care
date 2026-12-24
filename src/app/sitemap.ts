import type { MetadataRoute } from "next";
import { credentials } from "@/data/credentials";
import { services } from "@/data/services";
import { canonicalOrigin } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = canonicalOrigin();
  if (!origin) return [];

  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/industries",
    "/contact",
    "/privacy",
    ...(credentials.some((credential) => credential.status === "verified")
      ? ["/credentials"]
      : []),
  ];

  return paths.map((path) => ({
    url: new URL(path, origin).toString(),
  }));
}
