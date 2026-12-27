import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { MapLink } from "@/components/contact/MapLink";
import { PhoneActions } from "@/components/contact/PhoneActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import { site } from "@/data/site";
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
        <Container className="contact-grid contact-layout">
          <div className="contact-details">
            <h2 className="section-heading">Contact details</h2>
            <dl className="contact-list">
              {site.contact.phoneActions.map(({ phone, whatsappNumber }) => (
                <div className="contact-detail-row" key={phone}>
                  <span className="contact-detail-icon" aria-hidden="true"><Phone /></span>
                  <div className="contact-detail-content">
                    <dt>Phone</dt>
                    <dd className="contact-phone-list">
                      <span className="contact-phone-number">{phone}</span>
                      <PhoneActions phone={phone} whatsappNumber={whatsappNumber} />
                    </dd>
                  </div>
                </div>
              ))}
              <div className="contact-detail-row">
                <span className="contact-detail-icon" aria-hidden="true"><Mail /></span>
                <div className="contact-detail-content">
                  <dt>Email</dt>
                  <dd>
                    <a className="contact-email" href={`mailto:${site.contact.email}`}>
                      {site.contact.email.slice(0, site.contact.email.indexOf("@"))}
                      <wbr />@{site.contact.email.slice(site.contact.email.indexOf("@") + 1)}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="contact-detail-row">
                <span className="contact-detail-icon" aria-hidden="true"><MapPin /></span>
                <div className="contact-detail-content">
                  <dt>Address</dt>
                  <dd className="contact-address">
                    {site.contact.address}
                    <MapLink />
                  </dd>
                </div>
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
