import { getWhatsAppDigits } from "@/lib/whatsapp";

const genericWhatsAppMessage =
  "Hello Sunshine Medical Care! I would like to enquire about your services.";

type PhoneActionsProps = {
  phone: string;
  whatsappNumber: string;
};

export function PhoneActions({ phone, whatsappNumber }: PhoneActionsProps) {
  const tel = phone.replace(/[^\d+]/g, "");
  const whatsappDigits = getWhatsAppDigits(whatsappNumber);

  return (
    <span className="phone-actions">
      <a href={`tel:${tel}`} aria-label={`Call ${phone}`}>Call</a>
      {whatsappDigits && (
        <a
          href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(genericWhatsAppMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${phone} (opens in a new tab)`}
        >
          WhatsApp
        </a>
      )}
    </span>
  );
}
