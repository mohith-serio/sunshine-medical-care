import { getImageProps } from "next/image";
import Link from "next/link";
import { EmergencyLights } from "@/components/services/EmergencyLights";
import { Container } from "@/components/ui/Container";
import { TeamButton } from "@/components/ui/TeamButton";
import type { Service, ServiceBannerContent } from "@/data/services";
import { getContactEnquiryHref } from "@/lib/enquiry";
import styles from "./ServiceBanner.module.css";

/** Full-width night banner with working emergency lights. */
export function ServiceBanner({
  service,
  banner,
}: {
  service: Service;
  banner: ServiceBannerContent;
}) {
  const { desktop, mobile, alt } = banner;
  const { props: desktopPhoto } = getImageProps({
    src: desktop.src,
    alt,
    width: desktop.width,
    height: desktop.height,
    // The photo is three times as wide as the banner is tall (at least 440px).
    sizes: "(min-width: 2000px) 2040px, (min-width: 1295px) 102vw, 1320px",
  });
  const { props: mobilePhoto } = getImageProps({
    src: mobile.src,
    alt,
    width: mobile.width,
    height: mobile.height,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section className={styles.banner}>
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <nav className={`breadcrumb ${styles.breadcrumb}`} aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </nav>
          <p className={`eyebrow ${styles.eyebrow}`}>Service {service.number}</p>
          <h1>{service.name}</h1>
          <p className={styles.tagline}>{banner.tagline}</p>
          <div className={styles.actions}>
            <TeamButton href={getContactEnquiryHref(service.slug)} />
            <Link className={`button button-outline ${styles.outline}`} href="/services">
              All services
            </Link>
          </div>
        </div>
      </Container>
      <div className={styles.media}>
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={desktopPhoto.srcSet}
            sizes={desktopPhoto.sizes}
            width={desktopPhoto.width}
            height={desktopPhoto.height}
          />
          <img {...mobilePhoto} alt={alt} className={styles.photo} />
        </picture>
        <EmergencyLights
          overlays={[
            {
              ...desktop.lights,
              width: desktop.width,
              height: desktop.height,
              align: "xMaxYMid",
              className: styles.desktopLights,
            },
            {
              ...mobile.lights,
              width: mobile.width,
              height: mobile.height,
              align: "xMaxYMid",
              className: styles.mobileLights,
            },
          ]}
        />
      </div>
    </section>
  );
}
