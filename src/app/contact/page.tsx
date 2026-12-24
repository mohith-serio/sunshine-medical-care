import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { services } from "@/data/services";
import { isRealValue, site } from "@/data/site";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sunshine Medical Care about organisational healthcare requirements.",
  ...canonicalMetadata("/contact"),
};

const socialLinks = [
  { name: "Facebook", value: site.social.facebook },
  { name: "Instagram", value: site.social.instagram },
  { name: "LinkedIn", value: site.social.linkedin },
];

function whatsappHref(value: string): string | null {
  if (!isRealValue(value)) return null;
  const number = value.replace(/\D/g, "");
  return number ? `https://wa.me/${number}` : null;
}

export default function ContactPage() {
  const whatsapp = whatsappHref(site.contact.whatsapp);
  const mapHref = isRealValue(site.contact.address)
    ? `https://maps.google.com/?q=${encodeURIComponent(site.contact.address)}`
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
      <section className="section">
        <Container className="contact-grid">
          <div className="contact-details">
            <h2 className="section-heading">Contact details</h2>
            <dl className="contact-list">
              <div>
                <dt>Phone</dt>
                <dd>{isRealValue(site.contact.phone)
                  ? <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
                  : site.contact.phone}</dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>{whatsapp
                  ? <a href={whatsapp} target="_blank" rel="noreferrer">{site.contact.whatsapp}</a>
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
                  ? <><span>{site.contact.address}</span> <a href={mapHref} target="_blank" rel="noreferrer">View map</a></>
                  : site.contact.address}</dd>
              </div>
              <div><dt>Office hours</dt><dd>{site.contact.officeHours}</dd></div>
              <div><dt>Legal name</dt><dd>{site.legalName}</dd></div>
              <div><dt>Privacy information</dt><dd>{site.privacyPolicyText}</dd></div>
            </dl>
            <div className="contact-social">
              {socialLinks.map(({ name, value }) => (
                isRealValue(value) ? (
                  <a href={value} aria-label={name} key={name} target="_blank" rel="noreferrer">
                    <ExternalLink aria-hidden="true" />
                    <span>{name}</span>
                  </a>
                ) : (
                  <p key={name}>{name}: {value}</p>
                )
              ))}
            </div>
            <p className="contact-placeholder">Enquiry endpoint: {site.formEndpoint}</p>
          </div>
          <div>
            <h2 className="section-heading">Send an enquiry</h2>
            <EnquiryForm
              serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
            />
          </div>
        </Container>
      </section>
    </main>
  );
}
