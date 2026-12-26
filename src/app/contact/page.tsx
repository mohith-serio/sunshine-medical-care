import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import { isRealValue, site } from "@/data/site";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";

type ContactPageProps = {
  searchParams: Promise<{ service?: string | string[] }>;
};

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sunshine Medical Care to discuss workplace health, occupational health centres, workforce checkups, diagnostics or other organisational healthcare needs.",
  ...canonicalMetadata(
    "/contact",
    "Contact",
    "Contact Sunshine Medical Care to discuss workplace health, occupational health centres, workforce checkups, diagnostics or other organisational healthcare needs.",
  ),
};

async function ServiceAwareEnquiryForm({ searchParams }: ContactPageProps) {
  const query = await searchParams;
  const requestedService = Array.isArray(query.service) ? query.service[0] : query.service;
  const preselectedService = services.find(({ slug }) => slug === requestedService)?.slug;
  const serviceOptions = services.map(({ slug, name }) => ({ slug, name }));

  return (
    <EnquiryForm
      preselectedService={preselectedService}
      serviceOptions={serviceOptions}
    />
  );
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const mapHref = isRealValue(site.contact.mapQuery)
    ? `https://maps.google.com/?q=${encodeURIComponent(site.contact.mapQuery)}`
    : null;
  const serviceOptions = services.map(({ slug, name }) => ({ slug, name }));

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        }}
      />
      <section className="page-hero">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / Contact
          </nav>
          <h1>Talk to our team</h1>
          <p>Share your organisation&apos;s requirements with Sunshine Medical Care.</p>
        </Container>
      </section>
      <section className="section contact-page-section">
        <Container className="contact-grid">
          <div className="contact-details">
            <h2 className="section-heading">Contact details</h2>
            <dl className="contact-list">
              <div>
                <dt>Phone</dt>
                <dd className="contact-phone-list">
                  {site.contact.phones.map((phone) => isRealValue(phone) ? (
                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} key={phone}>{phone}</a>
                  ) : (
                    <span key={phone}>{phone}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{site.contact.email}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{mapHref
                  ? <><span>{site.contact.address}</span> <a href={mapHref} target="_blank" rel="noopener noreferrer">View map</a></>
                  : site.contact.address}</dd>
              </div>
              <div><dt>Office hours</dt><dd>{site.contact.officeHours}</dd></div>
              <div><dt>Legal name</dt><dd>{site.legalName}</dd></div>
            </dl>
          </div>
          <section
            className="contact-enquiry"
            id="enquiry"
            aria-labelledby="contact-enquiry-heading"
          >
            <h2 className="section-heading" id="contact-enquiry-heading">Send an enquiry</h2>
            <Suspense fallback={<EnquiryForm serviceOptions={serviceOptions} />}>
              <ServiceAwareEnquiryForm searchParams={searchParams} />
            </Suspense>
          </section>
        </Container>
      </section>
    </main>
  );
}
