import { site } from "@/data/site";

export function CompanyIntroduction() {
  return (
    <section className="section intro-section" aria-labelledby="intro-heading">
      <div className="container intro-layout">
        <h2 id="intro-heading">One point of contact for organisational healthcare</h2>
        <div>
          <p>
            From occupational health centres and checkups to training and
            manpower, discuss your requirements with one team.
          </p>
          <a href="/about">About {site.name}</a>
        </div>
      </div>
    </section>
  );
}
