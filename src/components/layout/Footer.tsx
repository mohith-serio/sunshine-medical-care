import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { isRealValue, site } from "@/data/site";
import { services } from "@/data/services";
import { credentials } from "@/data/credentials";
import { getWhatsAppHref } from "@/lib/whatsapp";

export function Footer() {
  const whatsappHref = getWhatsAppHref(site.contact.whatsapp, "your services");
  const mapHref = isRealValue(site.contact.address)
    ? `https://maps.google.com/?q=${encodeURIComponent(site.contact.address)}`
    : null;
  const socialLinks = [
    { label: "Facebook", value: site.social.facebook },
    { label: "Instagram", value: site.social.instagram },
    { label: "LinkedIn", value: site.social.linkedin },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Logo footer />
          <p>Operating since 2016.</p>
          <p>Imagery is illustrative.</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <nav aria-label="Footer quick links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            {credentials.length > 0 && <Link href="/credentials">Credentials</Link>}
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
        <div>
          <h2>Our services</h2>
          <nav aria-label="Footer services">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          {isRealValue(site.contact.phone) ? (
            <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
          ) : (
            <p>Phone: {site.contact.phone}</p>
          )}
          {whatsappHref ? (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              WhatsApp: {site.contact.whatsapp}
            </a>
          ) : (
            <p>WhatsApp: {site.contact.whatsapp}</p>
          )}
          {isRealValue(site.contact.email) ? (
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          ) : (
            <p>Email: {site.contact.email}</p>
          )}
          {mapHref ? (
            <a href={mapHref} target="_blank" rel="noopener noreferrer">{site.contact.address}</a>
          ) : (
            <p>Address: {site.contact.address}</p>
          )}
          <p>Office hours: {site.contact.officeHours}</p>
          <p>Legal name: {site.legalName}</p>
          <div className="footer-social">
            {socialLinks.map(({ label, value }) => (
              isRealValue(value) ? (
                <a href={value} aria-label={label} key={label} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden="true" />
                </a>
              ) : (
                <p key={label}>{label}: {value}</p>
              )
            ))}
          </div>
        </div>
        <p className="copyright">
          © 2026 {site.name}
        </p>
      </div>
    </footer>
  );
}
