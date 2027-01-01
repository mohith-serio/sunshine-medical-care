import { HomepageRedesign } from "@/components/home/HomepageRedesign";
import { JsonLd } from "@/components/seo/JsonLd";
import { canonicalUrl, organizationId } from "@/lib/seo";

const introVideoStructuredData = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Sunshine Medical Care introduction",
  description: "A one-minute introduction to our services for industries and corporate companies.",
  thumbnailUrl: canonicalUrl("/images/sunshine-introduction-poster.webp"),
  contentUrl: canonicalUrl("/videos/sunshine-introduction.mp4"),
  uploadDate: "2026-12-31T21:43:06+05:30",
  duration: "PT57S",
  inLanguage: "en",
  publisher: { "@id": organizationId },
};

export default function Home() {
  return (
    <>
      <JsonLd data={introVideoStructuredData} />
      <HomepageRedesign />
    </>
  );
}
