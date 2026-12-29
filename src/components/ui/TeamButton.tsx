import { Users } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

/** The page-level "Talk to our team" button, styled to match the header button. */
export function TeamButton({ href, style }: { href: string; style?: CSSProperties }) {
  return (
    <Link className="button button-primary team-button" href={href} style={style}>
      <Users aria-hidden="true" size={18} />
      Talk to our team
    </Link>
  );
}
