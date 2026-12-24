import type { MetadataRoute } from "next";
import { canonicalOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = canonicalOrigin();
  if (!origin) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", origin).toString(),
  };
}
