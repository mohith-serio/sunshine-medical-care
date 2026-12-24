import { statistics } from "@/data/statistics";

export function Statistics() {
  return (
    <section className="statistics-section" aria-label="Company statistics">
      <div className="container statistics-grid">
        {statistics.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
