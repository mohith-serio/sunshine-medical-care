import { placeholders } from "@/data/placeholders";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

type WhatsAppButtonProps = {
  serviceName: string;
};

export function WhatsAppButton({ serviceName }: WhatsAppButtonProps) {
  const href = getWhatsAppHref(placeholders.whatsapp, serviceName);
  if (!href) return null;

  return (
    <a
      className="button button-outline whatsapp-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ask about ${serviceName} on WhatsApp (opens in a new tab)`}
    >
      <WhatsAppIcon />
      WhatsApp
    </a>
  );
}
