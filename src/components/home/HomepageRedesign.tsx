import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Building2,
  Factory,
  HeartPulse,
  Mail,
  MapPin,
  Microscope,
  PersonRunning,
  Phone,
  School,
  UserRound,
  Users,
} from "lucide-react";
import { AboutFactsStrip } from "@/components/about/AboutFactsStrip";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { MapLink } from "@/components/contact/MapLink";
import { PhoneActions } from "@/components/contact/PhoneActions";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { TrustSection } from "@/components/home/TrustSection";
import { ButtonLink } from "@/components/ui/Button";
import { getService, services } from "@/data/services";
import { industries } from "@/data/industries";
import { team } from "@/data/team";
import { aboutCopy } from "@/data/about";
import { type ImageAsset } from "@/data/images";
import { site } from "@/data/site";
import { getContactEnquiryHref } from "@/lib/enquiry";
import styles from "./HomepageRedesign.module.css";

type PhotoProps = {
  image: ImageAsset;
  className: string;
  sizes: string;
  priority?: boolean;
  objectPosition?: string;
};

function Photo({
  image,
  className,
  sizes,
  priority = false,
  objectPosition,
}: PhotoProps) {
  if (!image.src || !image.width || !image.height) return null;

  return (
    <div className={`${styles.photo} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        fetchPriority={priority ? "high" : undefined}
        style={objectPosition ? { objectPosition } : undefined}
      />
    </div>
  );
}

function RelatedServices({ slugs }: { slugs: string[] }) {
  return (
    <div className={styles.relatedServices}>
      {slugs.map((slug) => {
        const service = getService(slug);
        return service ? (
          <Link href={`/services/${service.slug}`} key={service.slug} prefetch={false}>
            {service.name}
          </Link>
        ) : null;
      })}
    </div>
  );
}

// Drawn in hundredths of the heading's font size, so the arc scales with the
// heading and keeps the same clearance from the text and the doctor.
function HeroIconArc() {
  return (
    <svg
      className={styles.heroIcons}
      viewBox="450 -360 820 380"
      aria-hidden="true"
      focusable="false"
    >
      <path className={styles.heroIconRing} d="M530 -85A335 265 0 0 1 1194 -92" />
      <g className={styles.heroIconSoft}>
        <circle cx="530" cy="-85" r="58" fill="#a9c8e8" />
        <UserRound x={497} y={-118} width={66} height={66} fill="#fff" stroke="#fff" strokeWidth={1} />
      </g>
      <g className={styles.heroIconSoft}>
        <circle cx="642" cy="-226" r="60" fill="#a3c4e8" />
        <Factory x={608} y={-262} width={68} height={68} fill="#fff" stroke="#a3c4e8" strokeWidth={2.2} />
      </g>
      <g className={styles.heroIconSoft}>
        <circle cx="860" cy="-290" r="60" fill="#8fcfae" />
        <PersonRunning x={823} y={-327} width={74} height={74} stroke="#fff" strokeWidth={2.2} />
      </g>
      <g className={styles.heroIconSoft}>
        <circle cx="850" cy="-122" r="96" fill="#a5dcd6" />
        <HeartPulse x={785} y={-186} width={130} height={130} fill="#fff" stroke="#a5dcd6" strokeWidth={1.3} />
      </g>
      <g className={styles.heroIconSoft}>
        <circle cx="1076" cy="-222" r="60" fill="#b39ad6" />
        <svg x="1036" y="-264" width="80" height="80" viewBox="0 0 24 24">
          <g fill="#fff" stroke="#b39ad6" strokeWidth="0.7">
            {[-66, 66, -34, 34, 0].map((angle) => (
              <path
                key={angle}
                d="M12 5.2c2 2.2 3 4.5 3 6.8 0 2.5-1 4.7-3 6.5-2-1.8-3-4-3-6.5 0-2.3 1-4.6 3-6.8z"
                transform={`rotate(${angle} 12 18.5)`}
              />
            ))}
          </g>
        </svg>
      </g>
      <g className={styles.heroIconSoft}>
        <circle cx="1194" cy="-92" r="60" fill="#52b4e4" />
        <Brain x={1158} y={-128} width={72} height={72} stroke="#fff" strokeWidth={1.6} />
      </g>
    </svg>
  );
}

export function HomepageRedesign() {
  const founder = team.find((member) => member.slug === "dr-vageesh");
  const heroAlt = "Doctor consulting with a patient";
  // The desktop photo is always twice as wide as the hero is tall
  // (--hero-height in the stylesheet).
  const { props: desktopHero } = getImageProps({
    alt: heroAlt,
    width: 1774,
    height: 887,
    sizes: "(min-width: 1861px) 1600px, (min-width: 1117px) 86vw, 960px",
    src: "/images/hero-doctor-patient-desktop.webp",
  });
  const { props: mobileHero } = getImageProps({
    alt: heroAlt,
    width: 887,
    height: 887,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
    src: "/images/hero-doctor-patient-mobile.webp",
  });

  return (
    <main className={styles.home}>
      <section className={styles.hero} id="hero" aria-labelledby="hero-heading">
        <picture className={styles.heroMedia}>
          <source
            media="(min-width: 1024px)"
            srcSet={desktopHero.srcSet}
            sizes={desktopHero.sizes}
            width={desktopHero.width}
            height={desktopHero.height}
          />
          <img {...mobileHero} alt={heroAlt} className={styles.heroImage} />
        </picture>
        <div className={`${styles.container} ${styles.heroInner}`}>
          <div className={styles.heroCopy} data-entrance-group>
            <HeroIconArc />
            <h1 id="hero-heading" className={styles.heroHeading}>
              <span className={styles.heroHeadingLine}>Corporate and industrial</span>{" "}
              <span className={styles.heroHeadingLine}>healthcare</span>
            </h1>
            <p className={styles.heroDescription} data-entrance="hero">
              Healthcare services for manufacturers, corporate organisations,
              hospitals, diagnostic centres and institutions.
            </p>
            <div className={styles.heroActions} data-entrance="hero">
              <ButtonLink href={getContactEnquiryHref()}>
                <Users aria-hidden="true" size={18} />
                Talk to our team
              </ButtonLink>
              <ButtonLink href="#services" variant="outline">Explore services</ButtonLink>
            </div>
          </div>
        </div>
        <svg
          className={styles.heroWave}
          viewBox="0 0 1655 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 54 C310 135 590 2 900 62 C1160 112 1410 28 1655 48 L1655 120 L0 120 Z" fill="#163f72" />
          <path d="M0 86 C310 167 590 34 900 94 C1160 144 1410 60 1655 80 L1655 120 L0 120 Z" fill="#f28a38" />
        </svg>
      </section>

      <section className={styles.serviceTicker} aria-label="Our services">
        <div
          className={styles.serviceTickerViewport}
          role="region"
          aria-label="Service names"
          tabIndex={0}
        >
          <div className={styles.serviceTickerTrack}>
            {[false, true].map((duplicate) => (
              <ul
                className={styles.serviceTickerList}
                aria-hidden={duplicate || undefined}
                key={String(duplicate)}
              >
                {services.map((service) => (
                  <li key={service.slug}>{service.name}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.company} aria-labelledby="company-heading">
        <div className={`${styles.container} ${styles.companyGrid}`}>
          {founder && (
            <figure className={styles.founderFigure}>
              <Photo
                image={founder.image}
                className={styles.founderPhoto}
                sizes="(max-width: 320px) calc(100vw - 39px), (max-width: 860px) 300px, 360px"
              />
              <figcaption>{aboutCopy.homepage.founderCaption}</figcaption>
            </figure>
          )}
          <div className={styles.companyCopy}>
            <p className={styles.sectionLabel}>{aboutCopy.homepage.eyebrow}</p>
            <h2 id="company-heading" data-entrance="heading">
              {aboutCopy.story.heading.lead}
              {aboutCopy.story.heading.accent}
            </h2>
            {aboutCopy.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <AboutFactsStrip />
            <Link className={styles.textLink} href="/about">
              {aboutCopy.homepage.link} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.services} id="services" aria-labelledby="services-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionLabel}>What We Do</p>
              <h2 id="services-heading" data-entrance="heading">Our Services</h2>
              <p>Comprehensive healthcare solutions designed around your organisation&apos;s needs.</p>
            </div>
          </div>
          <div className={styles.servicesGrid} data-entrance-group>
            {services.map((service) => {
              const featured = service.slug === "ohc-management-services";
              const photoFeature = service.slug === "ambulance-subscription";
              const cardImage = service.cardImage.src
                ? service.cardImage
                : service.overviewImage;

              return (
                <Link
                  className={[
                    styles.serviceCard,
                    featured ? styles.featuredService : "",
                    photoFeature ? styles.featuredPhotoService : "",
                    photoFeature ? styles.ambulanceService : "",
                  ].filter(Boolean).join(" ")}
                  href={`/services/${service.slug}`}
                  key={service.slug}
                  prefetch={false}
                  data-entrance="card"
                >
                  {cardImage.src && (
                    <Photo
                      image={cardImage}
                      className={styles.servicePhoto}
                      sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1100px) 48vw, 640px"
                    />
                  )}
                  <div className={styles.serviceCopy}>
                    <span className={styles.serviceNumber}>{service.number}</span>
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <span className={styles.serviceAction}>
                      View service <ArrowRight aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.audiences} aria-labelledby="audiences-heading">
        <div className={styles.container}>
          <div className={styles.audienceHeadingRow}>
            <div>
              <h2 id="audiences-heading" data-entrance="heading">Who we work with</h2>
              <p className={styles.audienceSubtitle}>
                Healthcare support for organisations, facilities and institutions.
              </p>
            </div>
            <Link className={styles.audienceSeeAll} href="/industries">
              See all industries <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.audienceBento} data-entrance-group>
            {industries.map((industry) => {
                const imageSrc = industry.image?.src?.trim() || null;
                const number =
                  industry.slug === "manufacturing-and-industries"
                    ? "01"
                    : industry.slug === "corporate-organisations"
                      ? "02"
                      : industry.slug === "hospitals"
                        ? "03"
                        : industry.slug === "diagnostic-centres"
                          ? "04"
                          : "05";
                const imageSize =
                  industry.slug === "manufacturing-and-industries"
                    ? { width: 1280, height: 640 }
                    : industry.slug === "corporate-organisations"
                      ? { width: 740, height: 416 }
                      : { width: 800, height: 450 };
                const Watermark =
                  industry.slug === "hospitals"
                    ? Building2
                    : industry.slug === "diagnostic-centres"
                      ? Microscope
                      : School;
                const brandTone =
                  industry.slug === "diagnostic-centres"
                    ? styles.audienceBrandLight
                    : styles.audienceBrandDark;
                return (
                  <article
                    className={imageSrc
                      ? `${styles.audienceTile} ${styles.audiencePhotoTile}`
                      : `${styles.audienceTile} ${styles.audienceBrandTile} ${brandTone}`}
                    data-industry={industry.slug}
                    data-entrance="card"
                    key={industry.slug}
                  >
                    {imageSrc ? (
                      <Image
                        className={styles.audienceImage}
                        src={imageSrc}
                        alt={industry.image?.alt ?? ""}
                        width={imageSize.width}
                        height={imageSize.height}
                        sizes={
                          industry.slug === "hospitals" ||
                          industry.slug === "diagnostic-centres" ||
                          industry.slug === "institutions"
                            ? "(max-width: 767px) calc(100vw - 36px), (max-width: 1099px) 48vw, (max-width: 1440px) 32vw, 420px"
                            : industry.slug === "manufacturing-and-industries"
                              ? "(max-width: 767px) calc(100vw - 36px), (max-width: 1099px) calc(100vw - 48px), (max-width: 1440px) 66vw, 900px"
                              : "(max-width: 767px) calc(100vw - 36px), (max-width: 1099px) calc(100vw - 48px), (max-width: 1440px) 34vw, 520px"
                        }
                        loading="lazy"
                        style={{
                          objectPosition:
                            industry.slug === "manufacturing-and-industries"
                              ? "56% 28%"
                              : industry.slug === "corporate-organisations"
                                ? "78% 58%"
                                : industry.slug === "hospitals"
                                  ? "42% 55%"
                                  : industry.slug === "diagnostic-centres"
                                    ? "34% 50%"
                                    : "50% 50%",
                        }}
                      />
                    ) : (
                      <Watermark className={styles.audienceWatermark} aria-hidden="true" />
                    )}
                    {imageSrc && <div className={styles.audiencePhotoGradient} aria-hidden="true" />}
                    <span className={styles.audienceTileNumber}>{number}</span>
                    <div className={imageSrc ? styles.audiencePhotoCopy : styles.audienceBrandCopy}>
                      <h3>{industry.name}</h3>
                      <p>{industry.description}</p>
                      <RelatedServices slugs={industry.serviceSlugs} />
                    </div>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      <TrustSection />

      {site.showDigitalTeaser && (
        <section className={styles.teaser} aria-labelledby="teaser-heading">
          <div className={`${styles.container} ${styles.teaserInner}`}>
            <div className={styles.teaserHeader}>
              <span className={styles.teaserPill}>{site.teaser.label}</span>
              <h2 id="teaser-heading" data-entrance="heading">{site.teaser.heading}</h2>
            </div>
            <p>{site.teaser.text}</p>
            <Link className={styles.teaserLink} href={site.teaser.href}>
              {site.teaser.linkLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
        <div className={`${styles.container} contact-layout`}>
          <div className={styles.contactCopy}>
            <p className={styles.sectionLabel}>Contact</p>
            <h2 id="contact-heading" data-entrance="heading">Start a conversation about your organisation’s needs</h2>
            <p>
              Share a little about your organisation and the service you would
              like to discuss.
            </p>
            <dl className={styles.contactDetails}>
              {site.contact.phoneActions.map(({ phone, whatsappNumber }) => (
                <div key={phone}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <Phone />
                  </span>
                  <dd>
                    <span className={styles.phoneNumber}>{phone}</span>
                    <PhoneActions phone={phone} whatsappNumber={whatsappNumber} />
                  </dd>
                </div>
              ))}
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <Mail />
                </span>
                <dd>
                  <a className={styles.emailLink} href={`mailto:${site.contact.email}`}>
                    {site.contact.email.slice(0, site.contact.email.indexOf("@"))}
                    <wbr />@{site.contact.email.slice(site.contact.email.indexOf("@") + 1)}
                  </a>
                </dd>
              </div>
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <MapPin />
                </span>
                <dd className={styles.addressText}>
                  {site.contact.address}
                  <MapLink />
                </dd>
              </div>
            </dl>
          </div>
          <div className={styles.contactForm}>
            <h3>Send an enquiry</h3>
            <EnquiryForm
              serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
            />
          </div>
        </div>
      </section>

      <StickyMobileCTA />
    </main>
  );
}
