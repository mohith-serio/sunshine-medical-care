import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutFactsStrip } from "@/components/about/AboutFactsStrip";
import { AboutFieldSection } from "@/components/about/AboutFieldSection";
import { AboutPhoto } from "@/components/about/AboutPhoto";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { TeamSection } from "@/components/about/TeamSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { aboutCopy, aboutImages } from "@/data/about";
import { breadcrumbStructuredData, canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: aboutCopy.metadataDescription,
  ...canonicalMetadata("/about", "About", aboutCopy.metadataDescription),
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
      <section className="about-hero" aria-labelledby="about-page-heading">
        <Container className="about-hero-layout">
          <div className="about-hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span> About
            </nav>
            <h1 id="about-page-heading">{aboutCopy.hero.heading}</h1>
            <p>{aboutCopy.hero.description}</p>
          </div>
          <AboutPhoto
            image={aboutImages.hero}
            className="about-hero-image"
            sizes="(max-width: 360px) min(400px, calc(100vw - 24px)), (max-width: 760px) min(400px, calc(100vw - 36px)), (max-width: 1023px) min(560px, calc(100vw - 48px)), 560px"
            priority
          />
        </Container>
      </section>

      <section className="about-story-section" aria-labelledby="about-story-heading">
        <Container className="about-story-layout">
          <div className="about-story-visual">
            <AboutPhoto
              image={aboutImages.story}
              className="about-story-image"
              sizes="(max-width: 360px) min(400px, calc(100vw - 24px)), (max-width: 760px) min(400px, calc(100vw - 36px)), (max-width: 1023px) min(500px, calc(100vw - 48px)), 500px"
              objectPosition="35% 50%"
            />
          </div>
          <div className="about-story-copy">
            <p className="about-eyebrow">{aboutCopy.story.eyebrow}</p>
            <h2 className="section-heading" id="about-story-heading">
              {aboutCopy.story.heading.lead}
              <span>{aboutCopy.story.heading.accent}</span>
            </h2>
            {aboutCopy.story.paragraphs.map((paragraph) => (
              <p className="about-copy-paragraph" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <AboutFactsStrip />
          </div>
        </Container>
      </section>

      <AboutFieldSection />
      <LeadershipSection />
      <TeamSection />
      <FinalCTA />
    </main>
  );
}
