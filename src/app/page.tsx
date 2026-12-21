import Image from "next/image";
import {
  Activity,
  Ambulance,
  Building2,
  FlaskConical,
  ShieldCheck,
  Umbrella,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Countdown from "./countdown";

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "OHC Management",
    description: "On-site health centres run for your plant or office.",
    icon: Building2,
  },
  {
    title: "Health Checkups",
    description: "Pre-employment and periodic employee screening.",
    icon: Activity,
  },
  {
    title: "Diagnostic Services",
    description: "Lab tests and diagnostics for your teams.",
    icon: FlaskConical,
  },
  {
    title: "Ambulance Services",
    description: "Emergency transport support for worksites.",
    icon: Ambulance,
  },
  {
    title: "Healthcare Compliance",
    description: "Help meeting occupational health requirements.",
    icon: ShieldCheck,
  },
  {
    title: "Manpower Solutions",
    description: "Medical staff for your facility.",
    icon: UsersRound,
  },
  {
    title: "Insurance Services",
    description: "Health cover guidance for organisations.",
    icon: Umbrella,
  },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Sunshine Medical Care home">
      <svg
        className="brand-mark"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="6.5" fill="var(--color-brand-orange)" />
        <path
          d="M20 3.5v4M20 32.5v4M36.5 20h-4M7.5 20h-4M31.67 8.33l-2.83 2.83M11.16 28.84l-2.83 2.83m23.34 0-2.83-2.83M11.16 11.16 8.33 8.33"
          stroke="var(--color-brand-blue)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="brand-copy">
        <span className="brand-name">Sunshine Medical Care</span>
        <span className="brand-tagline">You deserve best care.</span>
      </span>
    </a>
  );
}

function TeamCta({ className = "" }: { className?: string }) {
  return (
    <a className={`button button-primary ${className}`} href="#contact">
      Talk to our team
    </a>
  );
}

function ServiceCard({
  service,
  featured = false,
}: {
  service: (typeof services)[number];
  featured?: boolean;
}) {
  const Icon = service.icon;

  return (
    <article className={`service-card${featured ? " service-card-featured" : ""}`}>
      <span className="service-icon">
        <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header" id="top">
        <div className="container header-content">
          <Brand />
          <nav aria-label="Main navigation">
            <TeamCta className="header-cta" />
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="launch-announcement">
                <span className="announcement-dot" aria-hidden="true" />
                <time dateTime="2026-12-27">
                  Full website coming 27 December 2026
                </time>
              </p>
              <h1 id="hero-title">
                Building a Healthier Future for Every Workforce.
              </h1>
              <p className="hero-description">
                Comprehensive healthcare solutions for industries, corporates
                and healthcare institutions. Your trusted healthcare partner
                since 2016.
              </p>
              <TeamCta className="hero-cta" />
              <Countdown />
            </div>

            <figure className="hero-visual">
              <div className="hero-image-frame">
                <Image
                  src="/workplace-health.webp"
                  alt="A healthcare professional checks a patient's blood pressure during a routine health check."
                  fill
                  preload
                  sizes="(max-width: 760px) 100vw, (max-width: 1200px) 46vw, 560px"
                  className="hero-image"
                />
              </div>
              <figcaption className="photo-credit">
                Photo by{" "}
                <a
                  href="https://unsplash.com/photos/a-doctor-checking-a-patients-blood-pressure-dcBO4nt4MRE"
                  target="_blank"
                  rel="noreferrer"
                >
                  Nappy on Unsplash
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="about-section" aria-labelledby="about-title">
          <div className="container about-layout">
            <h2 id="about-title">Healthcare built around the workplace</h2>
            <p>
              Since 2016, Sunshine has focused on corporate and industrial
              healthcare, helping organisations look after their people and
              meet occupational health requirements.
            </p>
          </div>
        </section>

        <section className="services-section" aria-labelledby="services-title">
          <div className="container">
            <h2 id="services-title">Our services</h2>
            <div className="services-grid">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  service={service}
                  featured={index === 0}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="launch-section" aria-labelledby="launch-title">
          <div className="container launch-content">
            <h2 id="launch-title">
              A complete digital experience is on its way
            </h2>
            <p>
              Detailed services, industries we support and easier ways to reach
              us arrive on 27 December.
            </p>
            <TeamCta className="launch-cta" />
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-content">
          <div className="footer-brand">
            <Brand />
          </div>

          <section className="footer-contact" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <dl>
              <div>
                <dt>Phone</dt>
                <dd>To be added</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>To be added</dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>To be added</dd>
              </div>
            </dl>
          </section>

          <section className="footer-social" aria-labelledby="social-title">
            <h2 id="social-title">Follow us</h2>
            <ul>
              <li aria-label="LinkedIn link coming soon">LinkedIn</li>
              <li aria-label="Instagram link coming soon">Instagram</li>
              <li aria-label="Facebook link coming soon">Facebook</li>
            </ul>
          </section>

          <p className="copyright">© 2026 Sunshine Medical Care</p>
        </div>
      </footer>
    </>
  );
}
