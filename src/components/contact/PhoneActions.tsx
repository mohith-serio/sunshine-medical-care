import { Phone } from "lucide-react";
import { getWhatsAppDigits } from "@/lib/whatsapp";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.4-4.2a8.5 8.5 0 1 1 15.6-4.6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 7.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.6 1 2.8c.1.2 1.8 2.8 4.4 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.8-1.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

const genericWhatsAppMessage =
  "Hello Sunshine Medical Care! I would like to enquire about your services.";

type PhoneActionsProps = {
  phone: string;
  whatsappNumber?: string;
};

export function PhoneActions({ phone, whatsappNumber }: PhoneActionsProps) {
  const tel = phone.replace(/[^\d+]/g, "");
  const whatsappDigits = getWhatsAppDigits(whatsappNumber);

  return (
    <span className="phone-actions">
      <a className="phone-action" href={`tel:${tel}`} aria-label={`Call ${phone}`}>
        <Phone aria-hidden="true" />
        Call
      </a>
      {whatsappDigits && (
        <a
          className="phone-action"
          href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(genericWhatsAppMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${phone} (opens in a new tab)`}
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      )}
    </span>
  );
}
