import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label={`${site.name} home`}>
      <Image
        className="brand-mark"
        src="/sunshine-medical-care-logo.png"
        alt=""
        width={36}
        height={36}
      />
      <span className="brand-copy">
        <span className="brand-name">{site.name}</span>
        <span className={footer ? "brand-tagline footer-tagline" : "brand-tagline"}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
