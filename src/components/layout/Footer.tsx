import { Logo } from "@/components/ui/Logo";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { getContactEnquiryHref } from "@/lib/enquiry";

export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Logo footer />
          <p>Based in Bangalore. Operating since {site.servicesSince}.</p>
        </div>
        <div>
          <h2>Quick links</h2>
          <nav aria-label="Footer quick links">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/industries">Industries</Link>
            <Link href={getContactEnquiryHref()}>Contact</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
        <div>
          <h2>Our services</h2>
          <nav className="footer-services" aria-label="Footer services">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.name}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          {site.contact.phones.map((phone) => (
            <a className="footer-phone" href={`tel:${phone.replace(/[^\d+]/g, "")}`} key={phone}>
              <Phone size={16} aria-hidden="true" />
              {phone}
            </a>
          ))}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          <p>{site.contact.address}</p>
        </div>
        <div className="copyright">
          <span>
            © 2026 {site.name}
            {" "}
            <span className="copyright-separator">·</span>{" "}
            <a
              className="developer-link"
              href="https://www.serio.social/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image src="/images/serio-social-logo-mark.png" alt="" width={18} height={18} />
              Developed by Serio Social
            </a>
          </span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
