import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { privacyPolicySections } from "@/data/privacy-policy";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How the Sunshine Medical Care website currently handles information.",
  ...canonicalMetadata("/privacy"),
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Privacy Policy
          </nav>
          <h1>Privacy Policy</h1>
          <p>Information about the website as it currently operates.</p>
        </Container>
      </section>
      <section className="section">
        <Container className="privacy-sections">
          {privacyPolicySections.map(({ title, paragraphs }, index) => (
            <section
              aria-labelledby={`privacy-section-${index}`}
              key={title}
            >
              <h2 className="section-heading" id={`privacy-section-${index}`}>
                {title}
              </h2>
              {paragraphs.map((paragraph) => (
                <p className="privacy-copy" key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </Container>
      </section>
    </main>
  );
}
