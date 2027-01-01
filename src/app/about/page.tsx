import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutFactsStrip } from "@/components/about/AboutFactsStrip";
import { AboutFieldSection } from "@/components/about/AboutFieldSection";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { GuardiansSection } from "@/components/about/GuardiansSection";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { TeamSection } from "@/components/about/TeamSection";
import styles from "@/components/about/About.module.css";
import { FinalCTA } from "@/components/home/FinalCTA";
import { aboutCopy, aboutImages } from "@/data/about";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";

const pageTitle = "About Our Workplace Healthcare Team";

export const metadata: Metadata = {
  title: pageTitle,
  description: aboutCopy.metadataDescription,
  ...canonicalMetadata("/about", pageTitle, aboutCopy.metadataDescription),
};

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbStructuredData([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        }}
      />
      <section className={styles.hero} aria-labelledby="about-page-heading">
        <Container>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span aria-hidden="true">/</span> About
          </nav>
          <div className={styles.heroLayout}>
            <div>
              <h1 id="about-page-heading">{aboutCopy.hero.heading}</h1>
              <p>{aboutCopy.hero.description}</p>
            </div>
            <AboutPhoto
              image={aboutImages.hero}
              className={styles.heroPhoto}
              sizes="(max-width: 860px) min(600px, calc(100vw - 36px)), (max-width: 1290px) 47vw, 600px"
              priority
            />
          </div>
        </Container>
      </section>

      <section className={styles.section} aria-labelledby="about-story-heading">
        <Container className={styles.storyLayout}>
          <AboutPhoto
            image={aboutImages.story}
            className={styles.storyPhoto}
            sizes="(max-width: 480px) calc(100vw - 36px), 440px"
          />
          <div className={styles.storyCopy}>
            <p className={styles.eyebrow}>{aboutCopy.story.eyebrow}</p>
            <h2 id="about-story-heading" data-entrance="heading">
              {aboutCopy.story.heading.lead}
              {aboutCopy.story.heading.accent}
            </h2>
            {aboutCopy.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <AboutFactsStrip />
          </div>
        </Container>
      </section>

      <LeadershipSection />
      <TeamSection />
      <GuardiansSection />
      <AboutFieldSection />
      <FinalCTA />
    </main>
  );
}
