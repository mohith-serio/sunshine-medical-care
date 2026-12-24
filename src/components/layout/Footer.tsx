import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { isRealValue, site } from "@/data/site";
import { services } from "@/data/services";
import { credentials } from "@/data/credentials";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Logo footer />
          <p>Operating since 2016.</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <nav aria-label="Footer quick links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            {credentials.length > 0 && <Link href="/credentials">Credentials</Link>}
            <Link href="/contact">Contact</Link>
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
            <p>{site.contact.phone}</p>
          )}
          {isRealValue(site.contact.email) ? (
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          ) : (
            <p>{site.contact.email}</p>
          )}
          <p>{site.contact.address}</p>
          <p>{site.contact.officeHours}</p>
        </div>
        <p className="copyright">
          © 2026 {site.name}
        </p>
      </div>
    </footer>
  );
}
