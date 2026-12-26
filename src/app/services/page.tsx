import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchImage } from "@/components/ui/ArchImage";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { heroImage } from "@/data/hero-image";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";
import { getContactEnquiryHref } from "@/lib/enquiry";

const pageDescription =
  "Explore workplace healthcare services for organisations, including occupational health centres, workforce checkups, diagnostics, ambulance support, staffing, training and senior care.";

export const metadata: Metadata = {
  title: "Workplace Healthcare Services",
  description: pageDescription,
  ...canonicalMetadata("/services", "Workplace Healthcare Services", pageDescription),
};

export default function ServicesPage() {
  return (
    <main className="services-overview">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        }}
      />
      <section className="page-hero services-hero" aria-labelledby="services-hero-heading">
        <Container className="services-hero-layout">
          <div className="services-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / Services
            </nav>
            <p className="eyebrow">Sunshine Medical Care</p>
            <h1 id="services-hero-heading">Healthcare support for workplaces and organisations</h1>
            <p>
              Explore workplace health, checkups, diagnostics, emergency support,
              compliance, training and senior care service areas.
            </p>
            <div className="services-hero-actions">
              <Link className="button button-primary" href={getContactEnquiryHref()}>Talk to our team</Link>
              <Link className="services-text-link" href="#service-list">
                View service areas <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ArchImage
            image={heroImage}
            className="services-hero-image"
            priority
          />
        </Container>
      </section>

      <section className="section services-overview-list" id="service-list" aria-labelledby="service-list-heading">
        <Container>
          <div className="services-section-intro">
            <p className="eyebrow">Our services</p>
            <h2 className="section-heading" id="service-list-heading">Support for different workplace health needs</h2>
            <p>Review the service areas and choose what you would like to discuss.</p>
          </div>
          <div className="services-grid" data-entrance-group>
            {services.map((service) => (
              <article className="service-card" data-entrance="card" key={service.slug}>
                {service.overviewImage.src &&
                  service.overviewImage.width &&
                  service.overviewImage.height && (
                    <figure className="service-card-media">
                      <ArchImage
                        image={service.overviewImage}
                        className="service-card-image"
                      />
                      <figcaption>{service.imageLabel}</figcaption>
                    </figure>
                  )}
                <p className="service-number">Service {service.number}</p>
                <h2>{service.name}</h2>
                <p>{service.description}</p>
                <Link href={`/services/${service.slug}`}>
                  View service <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section services-audiences" aria-labelledby="services-audiences-heading">
        <Container>
          <div className="services-section-intro">
            <p className="eyebrow">Who we support</p>
            <h2 className="section-heading" id="services-audiences-heading">Service areas for organisations and institutions</h2>
            <p>Explore the sectors connected to the services above.</p>
          </div>
          <div className="service-audience-grid" data-entrance-group>
            {industries.map((industry) => (
              <Link
                className="service-audience-card"
                data-entrance="card"
                href={`/industries#${industry.slug}`}
                key={industry.slug}
              >
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
                <span>Explore industry <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section services-process" aria-labelledby="services-process-heading">
        <Container>
          <div className="services-section-intro">
            <p className="eyebrow">A clear starting point</p>
            <h2 className="section-heading" id="services-process-heading">How to get started</h2>
          </div>
          <ol className="service-process-steps">
            <li>
              <span>01</span>
              <h3>Share your requirements</h3>
              <p>Tell us which service area and organisation context you would like to discuss.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Discuss the scope</h3>
              <p>Talk through the setting, responsibilities and practical requirements.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Confirm next steps</h3>
              <p>Agree availability, scope and responsibilities before any service begins.</p>
            </li>
          </ol>
        </Container>
      </section>

      <section className="final-cta-section services-final-cta" aria-labelledby="services-cta-heading">
        <Container className="final-cta-layout">
          <div>
            <h2 id="services-cta-heading" data-entrance="heading">Start a conversation about your organisation</h2>
            <p>Share the service area you would like to discuss with our team.</p>
          </div>
          <Link className="button button-primary" href={getContactEnquiryHref()}>Talk to our team</Link>
        </Container>
      </section>
    </main>
  );
}
