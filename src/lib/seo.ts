import type { Metadata } from "next";
import { isPlaceholder, site } from "@/data/site";

export function canonicalOrigin(): URL | null {
  if (isPlaceholder(site.canonicalDomain)) return null;
  const domain = site.canonicalDomain.startsWith("http")
    ? site.canonicalDomain
    : `https://${site.canonicalDomain}`;
  return new URL(domain);
}

export function canonicalMetadata(path: string): Pick<Metadata, "alternates"> {
  const origin = canonicalOrigin();
  return origin
    ? { alternates: { canonical: new URL(path, origin).toString() } }
    : {};
}
