import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  School,
} from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { AboutFactsStrip } from "@/components/about/AboutFactsStrip";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { TrustSection } from "@/components/home/TrustSection";
import { ButtonLink } from "@/components/ui/Button";
import { getService, services } from "@/data/services";
import { industries } from "@/data/industries";
import { team } from "@/data/team";
import { aboutCopy } from "@/data/about";
import { processedImageAsset, type ImageAsset } from "@/data/images";
import { placeholders } from "@/data/placeholders";
import { site } from "@/data/site";
import { getWhatsAppHref } from "@/lib/whatsapp";
import styles from "./HomepageRedesign.module.css";

const heroDirectorImage = processedImageAsset(
  "/images/team/dr-surekha-hero-clinical.png",
  "Dr. Surekha in a clinical setting wearing a stethoscope.",
  768,
  882,
);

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

export function HomepageRedesign() {
  const founder = team.find((member) => member.slug === "dr-vageesh");
  const primaryWhatsAppHref = getWhatsAppHref(placeholders.whatsapp, "your services");
  const secondaryWhatsAppHref = getWhatsAppHref(placeholders.secondaryPhone, "your services");

  return (
    <main className={styles.home}>
      <section className={styles.hero} id="hero" aria-labelledby="hero-heading">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="hero-heading">
                Corporate and industrial{" "}
                <span className={styles.heroAccent}>healthcare</span> for{" "}
                <span className={styles.heroAccent}>people at work</span>
              </h1>
              <p className={styles.heroDescription}>
                Healthcare services for manufacturers, corporate organisations,
                hospitals, diagnostic centres and institutions.
              </p>
              <div className={styles.heroActions}>
                <ButtonLink href="/contact">Talk to our team</ButtonLink>
                <ButtonLink href="/services" variant="outline">Explore services</ButtonLink>
              </div>
            </div>
            <Photo
              image={heroDirectorImage}
              className={styles.heroPhoto}
              sizes="(max-width: 360px) calc(100vw - 24px), (max-width: 760px) calc(100vw - 36px), (max-width: 1100px) 44vw, (max-width: 1600px) 42vw, 600px"
              priority
            />
          </div>
        </div>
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
            <h2 id="company-heading">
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

      <section className={styles.services} aria-labelledby="services-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <h2 id="services-heading">Our services</h2>
          </div>
          <div className={styles.servicesGrid}>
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
              <h2 id="audiences-heading">Who we work with</h2>
              <p className={styles.audienceSubtitle}>
                Healthcare support for organisations, facilities and institutions.
              </p>
            </div>
            <Link className={styles.audienceSeeAll} href="/industries">
              See all industries <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.audienceBento}>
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
              <h2 id="teaser-heading">{site.teaser.heading}</h2>
            </div>
            <p>{site.teaser.text}</p>
            <Link className={styles.teaserLink} href={site.teaser.href}>
              {site.teaser.linkLabel}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      <section className={styles.contact} aria-labelledby="contact-heading">
        <div className={`${styles.container} ${styles.contactGrid}`}>
          <div className={styles.contactCopy}>
            <p className={styles.sectionLabel}>Contact</p>
            <h2 id="contact-heading">Start a conversation about your organisation’s needs</h2>
            <p>
              Share a little about your organisation and the service you would
              like to discuss.
            </p>
            <dl className={styles.contactDetails}>
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <Phone />
                </span>
                <dd>
                  <span>{placeholders.phone}</span>
                  <span className={styles.contactActions}>
                    <a
                      href={`tel:${placeholders.phone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${placeholders.phone}`}
                    >
                      Call
                    </a>
                    {primaryWhatsAppHref && (
                      <a
                        href={primaryWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat on WhatsApp with ${placeholders.phone}`}
                      >
                        WhatsApp
                      </a>
                    )}
                  </span>
                </dd>
              </div>
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <MessageCircle />
                </span>
                <dd>
                  <span>{placeholders.secondaryPhone}</span>
                  <span className={styles.contactActions}>
                    <a
                      href={`tel:${placeholders.secondaryPhone.replace(/[^\d+]/g, "")}`}
                      aria-label={`Call ${placeholders.secondaryPhone}`}
                    >
                      Call
                    </a>
                    {secondaryWhatsAppHref && (
                      <a
                        href={secondaryWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat on WhatsApp with ${placeholders.secondaryPhone}`}
                      >
                        WhatsApp
                      </a>
                    )}
                  </span>
                </dd>
              </div>
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <Mail />
                </span>
                <dd>
                  <a href={`mailto:${placeholders.email}`}>{placeholders.email}</a>
                </dd>
              </div>
              <div>
                <span className={styles.contactIcon} aria-hidden="true">
                  <MapPin />
                </span>
                <dd>{placeholders.address}</dd>
              </div>
            </dl>
          </div>
          <div className={styles.contactForm}>
            <EnquiryForm
              compact
              serviceOptions={services.map(({ slug, name }) => ({ slug, name }))}
            />
          </div>
        </div>
      </section>

      <StickyMobileCTA />
    </main>
  );
}
