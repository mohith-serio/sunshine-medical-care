import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { getWhatsAppDigits } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const digits = getWhatsAppDigits(site.contact.whatsapp);
  if (!digits) return null;

  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/${digits}?text=${encodeURIComponent("Hello Sunshine Medical Care")}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Sunshine Medical Care on WhatsApp"
    >
      <MessageCircle aria-hidden="true" size={26} />
    </a>
  );
}
