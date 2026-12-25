import type { Metadata } from "next";
import { site } from "@/data/site";

export function canonicalOrigin(): URL {
  return new URL(site.canonicalDomain);
}

export function canonicalMetadata(
  path: string,
): Pick<Metadata, "alternates" | "openGraph"> {
  const origin = canonicalOrigin();
  const url = new URL(path, origin).toString();
  return {
    alternates: { canonical: url },
    openGraph: { url },
  };
}
