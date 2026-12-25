import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { services } from "@/data/services";
import { isRealValue, site } from "@/data/site";
import { canonicalMetadata } from "@/lib/seo";
import { getWhatsAppHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sunshine Medical Care about organisational healthcare requirements.",
  ...canonicalMetadata("/contact"),
};

export default function ContactPage() {
  const whatsapp = getWhatsAppHref(site.contact.whatsapp, "your services");
  const mapHref = isRealValue(site.contact.mapQuery)
    ? `https://maps.google.com/?q=${encodeURIComponent(site.contact.mapQuery)}`
    : null;

  return (
    <main>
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
                <dt>WhatsApp</dt>
                <dd>{whatsapp
                  ? <a href={whatsapp} target="_blank" rel="noopener noreferrer">{site.contact.whatsapp}</a>
                  : site.contact.whatsapp}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{isRealValue(site.contact.email)
                  ? <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                  : site.contact.email}</dd>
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
          <div>
            <h2 className="section-heading">Send an enquiry</h2>
            <EnquiryForm
              serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
            />
            <WhatsAppButton serviceName="your services" />
          </div>
        </Container>
      </section>
    </main>
  );
}
