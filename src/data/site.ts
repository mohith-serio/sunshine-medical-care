import { placeholders } from "./placeholders";

export type PrivacyStatus = "pending-client-approval" | "approved";

export const site = {
  name: "Sunshine Medical Care",
  tagline: "You deserve best care.",
  established: "2017",
  serviceAreaCount: 9,
  audienceCount: 5,
  companyHistory: placeholders.companyHistory,
  contact: {
    phones: [placeholders.phone, placeholders.secondaryPhone],
    whatsapp: placeholders.whatsapp,
    email: placeholders.email,
    address: placeholders.address,
    mapQuery: placeholders.mapQuery,
    officeHours: placeholders.officeHours,
  },
  legalName: placeholders.legalName,
  social: placeholders.social,
  privacyPolicyText: placeholders.privacyPolicyText,
  privacyStatus: "pending-client-approval" as PrivacyStatus,
  formEndpoint: placeholders.formEndpoint,
  canonicalDomain: placeholders.canonicalDomain,
  openGraphImage: placeholders.openGraphImage,
  showHospitalTieUps: true,
  showTestimonials: true,
  showDigitalTeaser: true,
  teaser: {
    text: "Digital services for organisations: coming soon.",
  },
} as const;

export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || /^\[PLACEHOLDER:/i.test(value);
}

export function isRealValue(value: string | null | undefined): boolean {
  return !isPlaceholder(value);
}
