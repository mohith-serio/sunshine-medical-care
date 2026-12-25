import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArchImage } from "@/components/ui/ArchImage";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Industries",
  description: "Five audience categories shown for Sunshine Medical Care services.",
  ...canonicalMetadata("/industries"),
};

export default function IndustriesPage() {
  return (
    <main>
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Industries
          </nav>
          <h1>Who we work with</h1>
          <p>Five audience categories shown across the service areas.</p>
        </Container>
      </section>
      <section className="section industries-section">
        <Container>
          <div className="industries-grid industry-page-grid" data-entrance-group>
            {industries.map((industry) => (
              <article
                className="industry-card"
                data-entrance="card"
                id={industry.slug}
                key={industry.slug}
              >
                <ArchImage image={industry.image} className="industry-card-image" />
                <h2>{industry.name}</h2>
                <p>{industry.description}</p>
                <div className="industry-service-links">
                  {industry.serviceSlugs.map((slug) => {
                    const service = getService(slug);
                    return service ? (
                      <Link className="chip" href={`/services/${service.slug}`} key={service.slug}>
                        {service.name}
                      </Link>
                    ) : null;
                  })}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
