import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, type IndustrySlug } from "@/data/industries";
import { getService } from "@/data/services";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";
import styles from "./industries.module.css";

const pageTitle = "Healthcare for Industries and Companies";
const pageDescription =
  "Healthcare support for industries, corporate companies, hospitals, diagnostic centres and institutions.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...canonicalMetadata("/industries", pageTitle, pageDescription),
};

/** Keeps heads and rooflines inside the 16:9 crop. */
const photoPositions: Partial<Record<IndustrySlug, string>> = {
  "corporate-organisations": "50% 20%",
  hospitals: "50% 0%",
  "diagnostic-centres": "50% 0%",
  institutions: "80% 25%",
};

const phoneSize = "(max-width: 760px) calc(100vw - 36px)";
const largeCardSizes = `${phoneSize}, (max-width: 1648px) 49vw, 788px`;
const smallCardSizes = `${phoneSize}, (max-width: 1023px) 49vw, (max-width: 1648px) 33vw, 518px`;

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        }}
      />
      <section className={styles.hero} aria-labelledby="industries-page-heading">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> Industries
          </nav>
          <h1 id="industries-page-heading">Who we work with</h1>
          <p>{pageDescription}</p>
        </Container>
      </section>
      <section className={styles.section} aria-labelledby="industries-page-heading">
        <Container>
          <div className={styles.grid} data-entrance-group>
            {industries.map((industry, index) => (
              <article
                className={styles.card}
                data-entrance="card"
                id={industry.slug}
                key={industry.slug}
              >
                {industry.image?.src && (
                  <div className={styles.photo}>
                    <Image
                      src={industry.image.src}
                      alt={industry.image.alt}
                      fill
                      sizes={index < 2 ? largeCardSizes : smallCardSizes}
                      style={{ objectPosition: photoPositions[industry.slug] }}
                    />
                  </div>
                )}
                <div className={styles.copy}>
                  <h2>{industry.name}</h2>
                  <p>{industry.description}</p>
                  <div className={styles.services}>
                    <h3>Services</h3>
                    <ul>
                      {industry.serviceSlugs.map((slug) => {
                        const service = getService(slug);
                        return service ? (
                          <li key={service.slug}>
                            <Link href={`/services/${service.slug}`}>{service.name}</Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <FinalCTA />
    </main>
  );
}
