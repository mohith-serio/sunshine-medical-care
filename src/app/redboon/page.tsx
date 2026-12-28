import type { Metadata } from "next";
import Link from "next/link";
import { getContactEnquiryHref } from "@/lib/enquiry";

export const metadata: Metadata = {
  title: "RedBoon",
  robots: { index: false, follow: false },
};

export default function RedBoonPage() {
  return (
    <main style={{ minHeight: "60vh", padding: "clamp(48px, 8vw, 96px) 24px" }}>
      <div style={{ width: "min(900px, 100%)", marginInline: "auto" }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
          <Link href="/">Home</Link>
          {" / "}
          <span aria-current="page">RedBoon</span>
        </nav>
        <h1>RedBoon</h1>
        <p style={{ marginTop: 18, maxWidth: 650 }}>
          Blood donation information is coming soon. For questions, please contact our team.
        </p>
        <Link className="button button-primary" href={getContactEnquiryHref()} style={{ marginTop: 28 }}>
          Talk to our team
        </Link>
      </div>
    </main>
  );
}
