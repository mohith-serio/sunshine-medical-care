import type { Metadata } from "next";
import Link from "next/link";
import { Baby, Dna, Droplets, MessageCircle, Ribbon, Siren, Users } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { RedBoonIcon } from "@/components/ui/RedBoonIcon";
import { site } from "@/data/site";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";
import { getWhatsAppMessageHref } from "@/lib/whatsapp";
import styles from "./redboon.module.css";

const pageDescription =
  "RedBoon is a social initiative by Sunshine Medical Care to help people who need blood in an emergency.";

export const metadata: Metadata = {
  title: "RedBoon",
  description: pageDescription,
  ...canonicalMetadata("/redboon", "RedBoon", pageDescription),
};

const bloodNeeds = [
  { title: "Emergency surgery", Icon: Siren },
  { title: "Postpartum haemorrhage", Icon: Baby },
  { title: "Thalassaemia", Icon: Droplets },
  { title: "Sickle cell disease", Icon: Dna },
  { title: "Cancer", Icon: Ribbon },
];

const whatsappHref = getWhatsAppMessageHref(
  site.contact.whatsapp,
  "Hello Sunshine Medical Care! I would like to know more about RedBoon.",
);

// "919606621233" is shown as "96066 21233".
const whatsappLabel = `WhatsApp ${site.contact.whatsapp.replace(/^91(\d{5})(\d{5})$/, "$1 $2")}`;

function RedBoonActions() {
  return (
    <div className={styles.actions}>
      <a
        className={`button ${styles.primary}`}
        href={site.redboonWhatsappGroupUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join us on WhatsApp (opens in a new tab)"
      >
        <Users aria-hidden="true" size={18} />
        Join us
      </a>
      {whatsappHref && (
        <a
          className={`button ${styles.outline}`}
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${whatsappLabel} (opens in a new tab)`}
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span style={{ whiteSpace: "nowrap" }}>{whatsappLabel}</span>
        </a>
      )}
    </div>
  );
}

export default function RedBoonPage() {
  return (
    <main className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "RedBoon", path: "/redboon" },
          ]),
        }}
      />
      <section className={styles.hero} aria-labelledby="redboon-page-heading">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> RedBoon
          </nav>
          <div className={styles.heroLayout}>
            <div>
              <h1 id="redboon-page-heading">RedBoon</h1>
              <p className={styles.tagline}>A blood donor today may need blood tomorrow.</p>
              <p className={styles.description}>{pageDescription}</p>
              <RedBoonActions />
            </div>
            <div className={styles.emblem} aria-hidden="true">
              <RedBoonIcon className={styles.emblemIcon} />
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="redboon-needs-heading">
        <Container>
          <h2 id="redboon-needs-heading" data-entrance="heading">When blood is needed most</h2>
          <ul className={styles.needs} data-entrance-group>
            {bloodNeeds.map(({ title, Icon }) => (
              <li className={styles.need} data-entrance="card" key={title}>
                <span className={styles.needIcon}><Icon aria-hidden="true" size={26} /></span>
                {title}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} aria-labelledby="redboon-why-heading">
        <Container className={styles.why}>
          <h2 id="redboon-why-heading" data-entrance="heading">Why we started RedBoon</h2>
          <p>
            At Sunshine, we long dreamed of creating a platform to support people when they are in
            need. Our efforts resulted in RedBoon.
          </p>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="redboon-join-heading">
        <Container className={styles.closing}>
          <div>
            <h2 id="redboon-join-heading" data-entrance="heading">Join us and help save lives together</h2>
            <p className={styles.note}>
              In an emergency, please contact your hospital or the nearest blood bank first.
            </p>
          </div>
          <RedBoonActions />
        </Container>
      </section>
    </main>
  );
}
