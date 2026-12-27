import { MapPin } from "lucide-react";
import { placeholders } from "@/data/placeholders";

export function MapLink() {
  if (!placeholders.mapConfirmed) return null;

  let url: URL;
  try {
    url = new URL(placeholders.mapUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  return (
    <a
      className="map-link"
      href={placeholders.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View Sunshine Medical Care on Google Maps (opens in a new tab)"
    >
      <MapPin aria-hidden="true" />
      View on map
    </a>
  );
}
