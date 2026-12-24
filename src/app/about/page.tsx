import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { placeholders } from "@/data/placeholders";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: "Confirmed information about Sunshine Medical Care.",
  ...canonicalMetadata("/about"),
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / About
          </nav>
          <h1>About Sunshine Medical Care</h1>
          <p>
            Sunshine Medical Care has operated since {site.established} in
            corporate and industrial healthcare.
          </p>
        </Container>
      </section>
      <section className="section">
        <Container className="two-column">
          <div>
            <h2 className="section-heading">Confirmed facts</h2>
            <ul className="benefits-list">
              <li>Operating since {site.established}</li>
              <li>Corporate and industrial healthcare</li>
              <li>{site.serviceAreaCount} service areas</li>
              <li>{site.audienceCount} audience categories</li>
            </ul>
          </div>
          <div>
            <h2 className="section-heading">Company information</h2>
            <dl className="about-placeholders">
              <div><dt>Company history</dt><dd>{placeholders.companyHistory}</dd></div>
              <div><dt>Mission</dt><dd>{placeholders.mission}</dd></div>
              <div><dt>Vision</dt><dd>{placeholders.vision}</dd></div>
              <div><dt>Leadership</dt><dd>{placeholders.leadership}</dd></div>
            </dl>
          </div>
        </Container>
      </section>
    </main>
  );
}
