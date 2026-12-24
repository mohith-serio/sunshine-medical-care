import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { industries } from "@/data/industries";
import { getService, services } from "@/data/services";
import { canonicalMetadata } from "@/lib/seo";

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
    description: service.description,
    ...canonicalMetadata(`/services/${service.slug}`),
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

  return (
    <main>
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </nav>
          <div className="service-detail-layout">
            <div>
              <p className="eyebrow">Service {service.number}</p>
              <h1><span className="highlight">{service.name}</span></h1>
              <p>{service.description}</p>
              <div className="service-detail-actions">
                <a className="button button-primary" href="#enquiry">Talk to our team</a>
                <Link className="button button-outline" href="/services">All services</Link>
              </div>
            </div>
            <div className="service-hero-visual">
              <ArchImage image={service.detailImage} label={service.name} priority />
              <span className="service-number-badge">{service.number}</span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="overview-heading">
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
                <a className="chip" href={`/industries#${industry.slug}`} key={industry.slug}>
                  {industry.name}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section" aria-labelledby="involvement-heading">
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

      <section className="section" aria-labelledby="benefits-heading">
        <Container>
          <h2 className="section-heading" id="benefits-heading">Potential benefits</h2>
          <ul className="benefits-list">
            {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </Container>
      </section>

      <section className="section" aria-labelledby="started-heading">
        <Container>
          <h2 className="section-heading" id="started-heading">How to get started</h2>
          <ol className="steps-list">
            <li><strong>01</strong><span>Send an enquiry</span></li>
            <li><strong>02</strong><span>Our team gets in touch</span></li>
            <li><strong>03</strong><span>Discuss your requirements</span></li>
          </ol>
        </Container>
      </section>

      <section className="section" aria-labelledby="faq-heading">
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

      <section className="section" aria-labelledby="related-heading">
        <Container>
          <h2 className="section-heading" id="related-heading">Related services</h2>
          <div className="related-grid">
            {relatedServices.map((related) => (
              <Link className="card related-card" href={`/services/${related.slug}`} key={related.slug}>
                <ArchImage
                  image={related.cardImage}
                  label={related.name}
                  className="related-card-image"
                />
                <p className="service-number">{related.number}</p>
                <h3>{related.name}</h3>
                <p>{related.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="final-cta-section" id="enquiry" aria-labelledby="service-enquiry-heading">
        <Container className="final-cta-layout">
          <div>
            <h2 id="service-enquiry-heading">Discuss {service.name}</h2>
            <p>Share your requirements with our team.</p>
          </div>
          <div className="service-enquiry-methods">
            <EnquiryForm
              preselectedService={service.slug}
              serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
            />
            <WhatsAppButton serviceName={service.name} />
          </div>
        </Container>
      </section>
    </main>
  );
}
