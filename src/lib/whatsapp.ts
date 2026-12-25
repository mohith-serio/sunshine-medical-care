export function getWhatsAppDigits(value: string | null | undefined): string | null {
  if (!value) return null;
  const digits = value.replace(/[\s+-]/g, "");
  return /^\d{11,15}$/.test(digits) ? digits : null;
}

export function getWhatsAppHref(
  value: string | null | undefined,
  serviceName: string,
): string | null {
  const digits = getWhatsAppDigits(value);
  if (!digits) return null;

  const message = `Hello Sunshine Medical Care, I would like to ask about ${serviceName}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const whatsappContactMessage =
  "Hello Sunshine Medical Care! I visited your website and would like to enquire about your services. Please assist me.";

export function getWhatsAppContactHref(value: string | null | undefined): string | null {
  const digits = getWhatsAppDigits(value);
  if (!digits) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(whatsappContactMessage)}`;
}
