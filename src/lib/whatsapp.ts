/** Used by every WhatsApp button on the RedBoon page. */
export const redBoonWhatsAppMessage = [
  "Hello Sunshine Medical Care, I am contacting you about blood donation (RedBoon).",
  "",
  "I want to: Donate blood / Request blood",
  "Name:",
  "Blood group:",
  "Location:",
].join("\n");

export function getWhatsAppDigits(value: string | null | undefined): string | null {
  if (!value) return null;
  const digits = value.replace(/[\s+-]/g, "");
  return /^\d{11,15}$/.test(digits) ? digits : null;
}

export function getWhatsAppMessageHref(
  destination: string | null | undefined,
  message: string,
): string | null {
  const digits = getWhatsAppDigits(destination);
  if (!digits) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
