import { getWhatsAppDigits } from "@/lib/whatsapp";

export type EnquiryDetails = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

export const enquiryEmailRecipient = "sunshine1caremark@gmail.com";
export const MAX_EXTERNAL_ENQUIRY_HREF_LENGTH = 8_000;

export function getContactEnquiryHref(serviceSlug?: string): string {
  if (!serviceSlug) return "/contact#enquiry";
  return `/contact?service=${encodeURIComponent(serviceSlug)}#enquiry`;
}

export function formatEnquiryMessage(details: EnquiryDetails): string {
  return [
    "Hello Sunshine Medical Care!",
    "",
    "I would like to enquire about your services.",
    "",
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
    `Service: ${details.service}`,
    "",
    "Message:",
    details.message,
    "",
    "Please assist me with my enquiry.",
  ].join("\n");
}

export function getWhatsAppEnquiryHref(
  destination: string | null | undefined,
  details: EnquiryDetails,
): string | null {
  const digits = getWhatsAppDigits(destination);
  if (!digits) return null;

  return `https://wa.me/${digits}?text=${encodeURIComponent(formatEnquiryMessage(details))}`;
}

export function getEmailEnquiryHref(details: EnquiryDetails): string {
  const subject = "Website Enquiry — Sunshine Medical Care";
  const body = formatEnquiryMessage(details);
  return `mailto:${enquiryEmailRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
