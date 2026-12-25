import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label={`${site.name} home`}>
      <Image
        className="brand-mark"
        src="/images/sunshine-medical-care-logo.webp"
        alt=""
        width={512}
        height={512}
        sizes={
          footer
            ? "(max-width: 360px) 28px, 36px"
            : "(max-width: 360px) 44px, (max-width: 860px) 48px, 60px"
        }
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
