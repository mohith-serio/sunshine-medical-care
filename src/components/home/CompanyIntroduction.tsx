import { site } from "@/data/site";

export function CompanyIntroduction() {
  return (
    <section className="section intro-section" aria-labelledby="intro-heading">
      <div className="container intro-layout">
        <h2 id="intro-heading">One point of contact for organisational healthcare</h2>
        <div>
          <p>
            From organisational health services and checkups to training and
            coordinated care, our nine service areas are available for discussion
            with businesses and institutions.
          </p>
          <a href="/about">About {site.name}</a>
        </div>
      </div>
    </section>
  );
}
