import { BadgeCheck, Layers3, MapPin } from "lucide-react";
import { aboutCopy } from "@/data/about";
import { services } from "@/data/services";

const factItems = [
  { label: aboutCopy.facts.location, Icon: MapPin },
  { label: aboutCopy.facts.registration, Icon: BadgeCheck },
  { label: `${services.length} ${aboutCopy.facts.serviceAreas}`, Icon: Layers3 },
];

export function AboutFactsStrip() {
  return (
    <ul className="about-facts-strip" aria-label="Organisation facts">
      {factItems.map(({ label, Icon }) => (
        <li key={label}>
          <Icon aria-hidden="true" focusable="false" />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
