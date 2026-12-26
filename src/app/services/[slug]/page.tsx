import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries } from "@/data/industries";
import { getService, services } from "@/data/services";
import { getContactEnquiryHref } from "@/lib/enquiry";
import {
  breadcrumbStructuredData,
  canonicalMetadata,
  canonicalOrigin,
  canonicalUrl,
} from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.overviewParagraphs[0],
    ...canonicalMetadata(
      `/services/${service.slug}`,
      service.name,
      service.overviewParagraphs[0],
    ),
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relevantIndustries = industries.filter((industry) =>
    service.relevantIndustries.includes(industry.slug),
  );
  const relatedServices = service.relatedServiceSlugs
    .map((relatedSlug) => getService(relatedSlug))
    .filter((related): related is typeof services[number] => Boolean(related));
  const pageUrl = canonicalUrl(`/services/${service.slug}`);
  const organizationId = new URL("/#organization", canonicalOrigin()).toString();

  return (
    <main className="service-detail-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${pageUrl}#service`,
              name: service.name,
              description: service.overviewParagraphs[0],
              serviceType: service.name,
              url: pageUrl,
              provider: { "@id": organizationId },
            },
            breadcrumbStructuredData([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.name, path: `/services/${service.slug}` },
            ]),
          ],
        }}
      />
      <section className="page-hero service-detail-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </nav>
          <div className="service-detail-layout">
            <div>
              <p className="eyebrow">Service {service.number}</p>
              <h1><span className="highlight">{service.name}</span></h1>
              <p>{service.description}</p>
              <p className="service-scope-note">
                Service information is indicative and subject to confirmation of scope and availability.
              </p>
              <div className="service-detail-actions">
                <Link className="button button-primary" href={getContactEnquiryHref(service.slug)}>
                  Talk to our team
                </Link>
                <Link className="button button-outline" href="/services">All services</Link>
              </div>
            </div>
            <figure className="service-hero-visual">
              <ArchImage
                image={service.detailImage}
                className="service-detail-image"
                priority
              />
              <figcaption>
                <strong>{service.imageLabel}</strong>
                <span>{service.imageDisclosure}</span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="overview-heading">
        <Container className="two-column">
          <div>
            <h2 className="section-heading" id="overview-heading">{service.overviewHeading}</h2>
            {service.overviewParagraphs.map((paragraph) => (
              <p key={paragraph} style={{ marginTop: 16, color: "var(--muted)", lineHeight: 1.7 }}>
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="section-heading">Relevant for</h2>
            <div className="chip-list" aria-label="Relevant industries">
              {relevantIndustries.map((industry) => (
                <Link className="chip" href={`/industries#${industry.slug}`} key={industry.slug}>
                  {industry.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="involvement-heading">
        <Container>
          <h2 className="section-heading" id="involvement-heading">What it can involve</h2>
          <div className="involvement-grid">
            {service.involvement.map((item, index) => (
              <article className="card involvement-card" key={item}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="benefits-heading">
        <Container>
          <h2 className="section-heading" id="benefits-heading">Potential benefits</h2>
          <ul className="benefits-list">
            {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </Container>
      </section>

      <section className="section service-detail-content service-planning" aria-labelledby="planning-heading">
        <Container>
          <div className="service-section-intro">
            <p className="eyebrow">Before getting started</p>
            <h2 className="section-heading" id="planning-heading">Points to confirm</h2>
          </div>
          <ul className="service-planning-list">
            {service.planningConsiderations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="started-heading">
        <Container>
          <h2 className="section-heading" id="started-heading">How to get started</h2>
          <ol className="steps-list">
            {service.processSteps.map((step, index) => (
              <li key={step}><strong>{String(index + 1).padStart(2, "0")}</strong><span>{step}</span></li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="faq-heading">
        <Container>
          <h2 className="section-heading" id="faq-heading">Frequently asked questions</h2>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="section service-detail-content" aria-labelledby="related-heading">
        <Container>
          <h2 className="section-heading" id="related-heading">Related services</h2>
          <div className="related-grid" data-entrance-group>
            {relatedServices.map((related) => (
              <Link
                className="card related-card"
                data-entrance="card"
                href={`/services/${related.slug}`}
                key={related.slug}
              >
                <ArchImage
                  image={related.overviewImage}
                  className="related-card-image"
                />
                <span className="related-image-label">{related.imageLabel}</span>
                <p className="service-number">{related.number}</p>
                <h3>{related.name}</h3>
                <p>{related.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="final-cta-section" aria-labelledby="service-enquiry-heading">
        <Container className="final-cta-layout">
          <div>
            <h2 id="service-enquiry-heading" data-entrance="heading">Discuss {service.name}</h2>
            <p>Share your requirements with our team.</p>
          </div>
          <Link className="button button-primary" href={getContactEnquiryHref(service.slug)}>
            Enquire about this service
          </Link>
        </Container>
      </section>
    </main>
  );
}
