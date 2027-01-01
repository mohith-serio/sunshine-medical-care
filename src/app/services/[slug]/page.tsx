import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Factory, Hospital, Microscope, School } from "lucide-react";
import { notFound } from "next/navigation";
import { ServiceBanner } from "@/components/services/ServiceBanner";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { TeamButton } from "@/components/ui/TeamButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, type IndustrySlug } from "@/data/industries";
import { getService, services } from "@/data/services";
import { getContactEnquiryHref } from "@/lib/enquiry";
import {
  breadcrumbStructuredData,
  canonicalMetadata,
  canonicalUrl,
  organizationId,
} from "@/lib/seo";
import styles from "./service-detail.module.css";

const industryIcons: Record<IndustrySlug, typeof Factory> = {
  "manufacturing-and-industries": Factory,
  "corporate-organisations": Building2,
  hospitals: Hospital,
  "diagnostic-centres": Microscope,
  institutions: School,
};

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

  const description = service.seoDescription ?? service.overviewParagraphs[0];
  // A banner photo is too wide to share, so those services use their card photo.
  const { src, width, height, alt } = service.banner ? service.cardImage : service.detailImage;

  return {
    title: service.seoTitle,
    description,
    ...canonicalMetadata(
      `/services/${service.slug}`,
      service.seoTitle,
      description,
      src && width && height ? { url: src, width, height, alt } : undefined,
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

  return (
    <main className={styles.page}>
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
              areaServed: service.areaServed ?? "Bangalore, Karnataka",
            },
            breadcrumbStructuredData([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.name, path: `/services/${service.slug}` },
            ]),
          ],
        }}
      />
      {service.banner ? (
        <ServiceBanner service={service} banner={service.banner} />
      ) : (
        <section className={styles.hero}>
          <Container>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
            </nav>
            <div className={styles.heroLayout}>
              <div>
                <h1>{service.name}</h1>
                <p className={styles.description}>{service.description}</p>
                <div className={styles.actions}>
                  <TeamButton href={getContactEnquiryHref(service.slug)} />
                  <Link className={`button button-outline ${styles.pill}`} href="/services">
                    All services
                  </Link>
                </div>
              </div>
              <div className={styles.heroVisual}>
                <ArchImage image={service.detailImage} className={styles.heroImage} priority />
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className={styles.section} aria-labelledby="overview-heading">
        <Container className={styles.overview}>
          <div>
            <h2 id="overview-heading" data-entrance="heading">{service.overviewHeading}</h2>
            {service.overviewParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className={styles.audience}>
            <h2 id="audience-heading">Who it&apos;s for</h2>
            <ul
              className={styles.audienceList}
              data-count={relevantIndustries.length}
              aria-labelledby="audience-heading"
            >
              {relevantIndustries.map((industry) => {
                const Icon = industryIcons[industry.slug];
                return (
                  <li key={industry.slug}>
                    <Link className={styles.audienceCard} href={`/industries#${industry.slug}`}>
                      <span className={styles.audienceIcon}><Icon aria-hidden="true" size={24} /></span>
                      {industry.name}
                      <ArrowRight className={styles.audienceArrow} aria-hidden="true" size={18} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="offerings-heading">
        <Container>
          <h2 id="offerings-heading" data-entrance="heading">
            {service.offeringsHeading ?? "What we provide"}
          </h2>
          <div className={styles.offerings} data-count={service.offerings.length} data-entrance-group>
            {service.offerings.map((offering) => (
              <article className={styles.offering} data-entrance="card" key={offering.title}>
                <h3>{offering.title}</h3>
                <p>{offering.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="faq-heading">
        <Container>
          <h2 id="faq-heading" data-entrance="heading">Frequently asked questions</h2>
          <div className={`faq-list ${styles.faqs}`}>
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="related-heading">
        <Container>
          <h2 id="related-heading" data-entrance="heading">Related services</h2>
          <div className={styles.related} data-entrance-group>
            {relatedServices.map((related) => (
              <ServiceCard
                service={related}
                image={related.overviewImage}
                sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1600px) 32vw, 530px"
                key={related.slug}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="service-enquiry-heading">
        <Container className={styles.enquiry}>
          <div>
            <h2 id="service-enquiry-heading" data-entrance="heading">Discuss {service.name}</h2>
            <p>Share your requirements with our team.</p>
          </div>
          <Link
            className={`button button-primary ${styles.pill}`}
            href={getContactEnquiryHref(service.slug)}
          >
            Enquire about this service
          </Link>
        </Container>
      </section>
    </main>
  );
}
