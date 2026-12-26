export function getWhatsAppDigits(value: string | null | undefined): string | null {
  if (!value) return null;
  const digits = value.replace(/[\s+-]/g, "");
  return /^\d{11,15}$/.test(digits) ? digits : null;
}
