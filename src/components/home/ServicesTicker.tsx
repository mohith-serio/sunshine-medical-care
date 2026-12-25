import { services } from "@/data/services";

export function ServicesTicker() {
  const repeated = [...services, ...services];

  return (
    <aside className="services-ticker" aria-label="Service areas">
      <div className="ticker-track" tabIndex={0}>
        {repeated.map((service, index) => (
          <span className="ticker-item" key={`${service.slug}-${index}`}>
            {service.name}
            <b aria-hidden="true">→</b>
          </span>
        ))}
      </div>
    </aside>
  );
}
