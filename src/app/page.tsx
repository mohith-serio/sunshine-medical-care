import { Hero } from "@/components/home/Hero";
import { ServicesTicker } from "@/components/home/ServicesTicker";
import { Statistics } from "@/components/home/Statistics";
import { CompanyIntroduction } from "@/components/home/CompanyIntroduction";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { TrustSection } from "@/components/home/TrustSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesTicker />
      <Statistics />
      <CompanyIntroduction />
      <ServicesGrid />
      <IndustriesGrid />
      <TrustSection />
      <FinalCTA />
      <StickyMobileCTA />
    </main>
  );
}
