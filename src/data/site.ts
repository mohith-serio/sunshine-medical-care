import { placeholders } from "./placeholders";

export type PrivacyStatus = "pending-client-approval" | "approved";

export const site = {
  name: "Sunshine Medical Care",
  tagline: "You deserve best care.",
  established: "2016",
  serviceAreaCount: 9,
  audienceCount: 5,
  contact: {
    phone: placeholders.phone,
    whatsapp: placeholders.whatsapp,
    email: placeholders.email,
    address: placeholders.address,
    officeHours: placeholders.officeHours,
  },
  legalName: placeholders.legalName,
  social: placeholders.social,
  privacyPolicyText: placeholders.privacyPolicyText,
  privacyStatus: "pending-client-approval" as PrivacyStatus,
  formEndpoint: placeholders.formEndpoint,
  canonicalDomain: placeholders.canonicalDomain,
  openGraphImage: placeholders.openGraphImage,
} as const;

export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /^\[PLACEHOLDER:/i.test(value);
}

export function isRealValue(value: string | null | undefined): boolean {
  return !isPlaceholder(value);
}
